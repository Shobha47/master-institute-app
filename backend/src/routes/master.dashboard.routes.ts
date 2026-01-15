// src/routes/dashboard.routes.ts
import express from 'express';
import {
  createCustomerController,
  getClientAdmin,
  getCustomerAdmin,
} from '../controllers/master.dashboard.controller';
import { masterAuthMiddleware } from '../middlewares/master.auth.middleware';

const router = express.Router();

router.get('/master-user', masterAuthMiddleware, getClientAdmin);
router.post('/create-customer', masterAuthMiddleware, createCustomerController)
router.get('/customer', masterAuthMiddleware, getCustomerAdmin)

export default router;
