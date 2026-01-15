// src/routes/dashboard.routes.ts
import express from 'express';
import {
    loginCustomer
} from '../controllers/customer.login.controller';
import { validateCustomerRegistration } from '../controllers/validate.customer.controller';
import { resetCustomerPassword } from '../controllers/resetCustomerPassword';

const router = express.Router();

router.post('/customer-first-login', loginCustomer);
router.post('/validate-register', validateCustomerRegistration);
router.post('/reset-password', resetCustomerPassword);

export default router;
