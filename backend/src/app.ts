import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cron from 'node-cron'
import { PrismaClient } from '../prisma-client/generated/central'

import tenantRoutes from '../src/routes/tenant.routes'
import { limiter } from './middlewares/rate.limiter'
import MasterRoute from "../src/routes/master.dashboard.routes"
import { masterAuthMiddleware } from './middlewares/master.auth.middleware'
import MasterAuth from "../src/routes/master.auth.routes"
import CustomerRoute from "../src/routes/customer.routes"
dotenv.config()

// Load correct .env based on environment
dotenv.config({
  path: process.env.NODE_ENV === 'production' ? '.env.production' : '.env',
});

const app = express() 
app.use(cors()) 
app.use(express.json())

const prisma = new PrismaClient();

// // 🔥 Dynamic CORS Middleware
// const dynamicCors = async (req: any, callback: any) => {
//   const origin = req.header('Origin');

//   try {
//     const tenants = await prisma.tenant.findMany({
//       select: {
//         customDomain: true,
//       },
//     });

//     const allowedOrigins = tenants
//       .map((tenant) => tenant.customDomain)
//       .filter(Boolean); // remove nulls

//       // 🔥 Include localhost for dev tools or local testing
//     allowedOrigins.push('localhost:5001'); // <-- Only the hostname part

//     const isAllowed = origin && allowedOrigins.includes(new URL(origin).hostname);

//     if (isAllowed) {
//       callback(null, {
//         origin: true,
//         credentials: true,
//       });
//     } else {
//       callback(new Error('Not allowed by CORS'));
//     }
//   } catch (err) {
//     console.error('CORS error:', err);
//     callback(new Error('CORS error'));
//   }
// };

// // Attach CORS middleware with dynamic logic
// app.use(cors(dynamicCors));

// // Core middleware
// app.use(express.json());

// Schedule to run every 15 minutes

app.use('/api', MasterAuth);
app.use('/api/customer', CustomerRoute);

app.use('/api/master', MasterRoute);

// Apply rate limiter middleware globally or to specific routes
app.use(limiter);


export default app  