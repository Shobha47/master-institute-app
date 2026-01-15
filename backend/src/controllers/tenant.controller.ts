// controllers/tenantController.ts
import { Request, Response } from 'express';
import { createTenant } from '../utils/createTenant';
import { centralPrisma } from '../prisma-client/central-client';

export async function createTenantController(req: Request, res: Response) {
  const { instituteName, email, password, customDomain } = req.body;

  if (!instituteName || !email || !password) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }

  try {
    const { dbName, dbUrl } = await createTenant(instituteName, email, password);
    return res.status(201).json({
      message: `Tenant "${instituteName}" created successfully.`,
      database: dbName,
      url: dbUrl,
      instituteName: instituteName,
      customDomain: customDomain,
    });
  } catch (err: any) {
    if (err.message.includes('A tenant with email')) {
      return res.status(400).json({
        error: 'Email already in use. Please use a different email address.',
      });
    }

    console.error('❌ Error creating tenant:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

export async function getTenantController(req: Request, res: Response) {

  try {
    const getTenant = await centralPrisma.tenant.findMany();
    console.log("Get All Tenant from Master Admin:", getTenant);

    return res.status(201).json({ message: 'All Tenants Fetched successfully', getTenant });
  } catch (err: any) {
    if (err.message.includes('A tenant with email')) {
      return res.status(400).json({
        error: 'Email already in use. Please use a different email address.',
      });
    }

    console.error('❌ Error creating tenant:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}