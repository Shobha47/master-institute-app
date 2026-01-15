// src/routes/dashboard.routes.ts
import express from 'express';
import { masterLoginController } from '../controllers/master.auth.controller';

const router = express.Router();

router.post('/auth/login', masterLoginController);

export default router;
