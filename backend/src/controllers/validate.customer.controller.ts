// controllers/loginCustomer.ts
import { Request, Response } from 'express';
import { centralPrisma } from '../prisma-client/central-client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { generatePassword } from '../utils/password';
import { sendMail } from '../utils/mailer';

export async function validateCustomerRegistration(req: Request, res: Response) {
  const { serialNo, uniqueKey, email } = req.body;

  if (!serialNo || !uniqueKey || !email) {
    return res.status(400).json({ error: "Missing credentials." });
  }

  try {
    const tenant = await centralPrisma.tenant.findFirst({
      where: {
        serialNo,
        uniqueKey,
        status: "unused",
      },
    });

    if (!tenant) {
      return res
        .status(404)
        .json({ error: "Invalid credentials or already used." });
    }

    // Generate OTP / temp password
    const oneTimePassword = generatePassword(10);  // e.g. "Ab12XyZ98Q"
    const hashed = await bcrypt.hash(oneTimePassword, 10);

    // Update tenant: set status = "used", set email, set password
    await centralPrisma.tenant.update({
      where: { id: tenant.id },
      data: {
        status: "used",
        email: email,
        password: hashed,
      },
    });

    // Send email to user with the OTP
    // await sendEmail({
    //   to: email,
    //   subject: "Your one-time login password",
    //   html: `<p>Hello,</p><p>Your one-time password is: <strong>${oneTimePassword}</strong></p>`,
    // });

    await sendMail({
      to: email,
      subject: "Your one-time login password",
      emailHtml: `<p>Hello,</p><p>Your one-time password for ${email} is: <strong>${oneTimePassword}</strong></p><p> Please Do not share this with any one</p>`,
    });

    return res.status(200).json({
      message: "Verified; OTP sent to your email.",
      password: oneTimePassword, // ⬅️ Add this ONLY for development
    });
  } catch (err) {
    console.error("Error in validateCustomerRegistration:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
}