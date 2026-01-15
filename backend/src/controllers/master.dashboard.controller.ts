// src/controllers/dashboardController.ts
import { Request, Response } from 'express';
import { centralPrisma } from '../prisma-client/central-client';
import { generatePassword } from '../utils/password';
import bcrypt from 'bcryptjs';

export async function getClientAdmin(req: Request, res: Response) {
  try {
    const user = req.superAdmin;

    if ( !user || typeof user === 'string') {
      return res.status(401).json({ error: 'Unauthorized request' });
    }

    const email = user.email;

    // Get client admin for this user
    const clientAdmin = await centralPrisma.superAdmin.findUnique({
      where: { email },
    });

    if (!clientAdmin) {
      return res.status(404).json({ error: 'Client admin not found' });
    }

    // Stats

    return res.status(200).json({userdata: clientAdmin}); 
  } catch (err) {
    console.error('Error fetching follow-up stats:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

export async function createCustomerController(req: Request, res: Response) {
  const { serialNo, uniqueKey } = req.body;

  if (!serialNo || !uniqueKey) {
    return res.status(400).json({ error: 'Missing serial number, unique key, or email' });
  }

  try {
    const customerClientAdmin = await centralPrisma.tenant.create({
      data: {
        serialNo,
        uniqueKey,
      },
    });

    console.log("✅ Tenant created:", customerClientAdmin);

    return res.status(201).json({
      message: 'Tenant created successfully',
      customerClientAdmin,
    });
  } catch (err) {
    console.error('❌ Error creating tenant:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getCustomerAdmin(req: Request, res: Response) {
  try {
    const user = req.superAdmin;

    if ( !user || typeof user === 'string') {
      return res.status(401).json({ error: 'Unauthorized request' });
    }

    const email = user.email;

    // Get client admin for this user
    const clientAdmin = await centralPrisma.tenant.findMany({
    });

    if (!clientAdmin) {
      return res.status(404).json({ error: 'Client admin not found' });
    }

    // Stats

    return res.status(200).json({customer: clientAdmin}); 
  } catch (err) {
    console.error('Error fetching follow-up stats:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

