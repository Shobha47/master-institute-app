// 
import rateLimit from 'express-rate-limit';

// Create rate limiter middleware
export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later.',
  standardHeaders: true, // return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // disable `X-RateLimit-*` headers
});

// OR to apply to specific routes only:
// app.use('/api/', limiter);
