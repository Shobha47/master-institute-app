// controllers/resetCustomerPassword.ts
import { Request, Response } from 'express';
import { centralPrisma } from '../prisma-client/central-client';
import bcrypt from 'bcryptjs';

export async function resetCustomerPassword(req: Request, res: Response) {
  const { email, currentPassword, newPassword } = req.body;

  if (!email || !currentPassword || !newPassword) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const tenant = await centralPrisma.tenant.findUnique({
      where: { email },
    });
    if (!tenant || !tenant.password) {
      return res.status(404).json({ error: "User not found" });
    }

    const valid = await bcrypt.compare(currentPassword, tenant.password);
    if (!valid) {
      return res.status(401).json({ error: "Current password incorrect" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    await centralPrisma.tenant.update({
      where: { id: tenant.id },
      data: {
        password: hashed,
      },
    });

    return res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Error in resetCustomerPassword:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
