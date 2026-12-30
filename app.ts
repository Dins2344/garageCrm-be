import express from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import os from 'os';
import swaggerUi from 'swagger-ui-express';

import errorHandler from './middleware/errorHandler';
import logger from './utils/logger';
import swaggerSpec from './config/swagger';

import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import customerRoutes from './routes/customers';
import expenseRoutes from './routes/expenses';
import vehicleRoutes from './routes/vehicles';
import jobCardRoutes from './routes/jobCards';
import inventoryRoutes from './routes/inventory';
import invoiceRoutes from './routes/invoices';
import dashboardRoutes from './routes/dashboard';
import reminderRoutes from './routes/reminders';
import notificationRoutes from './routes/notifications';
import changeRequestRoutes from './routes/changeRequests';
import garageRoutes from './routes/garage';
import publicRoutes from './routes/public';
import metaRoutes from './routes/meta';
import adminRoutes from './routes/admin';
import { mygarageRoutes } from './mygarage';
import { mgErrorHandler } from './mygarage/middleware/errorHandler';

const app = express();

// nginx forwards every request, so without this req.ip is the nginx container
// and all visitors share one rate limit. Only a private address (nginx) is
// believed: a hop count of 1 would let anyone who reached port 5000 directly
// forge X-Forwarded-For and dodge the limits.
app.set('trust proxy', ['loopback', 'uniquelocal']);

// ── Swagger API Documentation (mounted before helmet to avoid CSP issues) ──
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'GaragePulse API Docs'
}));
app.get('/api-docs.json', (_req, res) => res.json(swaggerSpec));

// 1. CORS — Always at the very top to handle preflights correctly
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// 2. Body Parser — Must come BEFORE security/sanitization
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());

// 3. Security headers. No body sanitiser (every query is parameterised SQL),
// no hpp (repeated query keys are a feature — see utils/query.ts listParam —
// and Express 5's read-only req.query made it a no-op anyway), no compression
// (nginx gzips in front of the container).
app.use(helmet());

// MyGarage mounts before the shared limiter on purpose: it has its own limiters,
// and mobile carriers put many phones behind one IP, so a shared per-IP cap would misfire.
app.use('/api/mygarage', mygarageRoutes);
// Body-parser errors on MyGarage paths skip the router above, so they need this too.
app.use('/api/mygarage', mgErrorHandler);

// 4. Rate Limiting (Protects server from 1M+ user spam)
const limiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 1000,
  message: { success: false, message: 'Too many requests from this IP' }
});
app.use('/api', limiter);

// 5. No HTTP caching of API responses. On a 304, Android's OkHttp cache
// rebuilds the response from the stored copy and merges in its headers —
// including a days-old X-Token, which the app then saves as its session.
// That signed users out seconds after login. No ETag means no 304; no-store
// means nothing is cached to replay.
app.set('etag', false);
app.use('/api', (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

// HTTP request logging via morgan -> winston
const morganStream = {
  write: (message: string) => {
    const trimmed = message.trim();
    logger.info(trimmed, { service: 'HTTP' });
  }
};

app.use(morgan(':method :url :status :response-time ms - :res[content-length]', { stream: morganStream }));

// Static files (for uploaded photos)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/jobcards', jobCardRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/reminders', reminderRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/change-requests', changeRequestRoutes);
app.use('/api/garage', garageRoutes);
app.use('/api/meta', metaRoutes);     // No auth — static reference data
app.use('/api/public', publicRoutes); // No auth — token-secured
app.use('/api/admin', adminRoutes);   // Platform-wide admin

// Health check — liveness only. Deliberately no DB query: Docker polls this
// every 30s, and a query that often keeps Neon's compute from ever scaling to
// zero (it burned the free plan's monthly CU-hours in two weeks). The DB check
// lives on /api/admin/health.
app.get('/api/health', (_req, res) => {
  const memUsage = process.memoryUsage();
  const formatMB = (bytes: number) => (bytes / 1024 / 1024).toFixed(2) + ' MB';

  res.json({
    success: true,
    message: 'GaragePulse API is running',
    timestamp: new Date(),
    uptime: {
      process: Math.floor(process.uptime()) + 's',
      system: Math.floor(os.uptime()) + 's'
    },
    memory: {
      heapUsed: formatMB(memUsage.heapUsed),
      heapTotal: formatMB(memUsage.heapTotal),
      rss: formatMB(memUsage.rss),
      systemTotal: formatMB(os.totalmem()),
      systemFree: formatMB(os.freemem())
    },
    cpu: {
      cores: os.cpus().length,
      model: os.cpus()[0]?.model,
      loadAvg: os.loadavg().map(l => l.toFixed(2))
    },
    platform: {
      node: process.version,
      os: `${os.type()} ${os.release()}`,
      arch: os.arch()
    },
    environment: process.env.NODE_ENV || 'development'
  });
});

// Error handler
app.use(errorHandler);

export default app;
