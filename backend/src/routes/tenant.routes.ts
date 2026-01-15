// routes/tenantRoutes.ts
import { Router } from 'express';
import { createTenantController, getTenantController } from '../controllers/tenant.controller';

const router = Router();

router.post('/tenants', createTenantController);

router.get('/tenants', getTenantController);

export default router;
