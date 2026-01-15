// controllers/loginCustomer.ts
import { Request, Response } from 'express';
import { centralPrisma } from '../prisma-client/central-client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function loginCustomer(req: Request, res: Response) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Missing email or password" });
  }

  try {
    const tenant = await centralPrisma.tenant.findUnique({
      where: { email },
    });

    if (!tenant || !tenant.password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const valid = await bcrypt.compare(password, tenant.password);
    if (!valid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Successful login using OTP. Issue a JWT or session indicating tenant login.
    const token = jwt.sign(
      { tenantId: tenant.id, email: tenant.email },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (err) {
    console.error("Error in loginCustomer:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
