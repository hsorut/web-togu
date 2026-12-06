import express from 'express';
import compression from 'compression';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import apiRoutes from './routes/apiRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicOrigin = process.env.PUBLIC_BASE_URL ? new URL(process.env.PUBLIC_BASE_URL) : null;
if (process.env.NODE_ENV === 'production') {
  for (const name of ['JWT_SECRET', 'PUBLIC_BASE_URL', 'SMTP_URL', 'MAIL_FROM']) {
    if (!process.env[name]?.trim()) throw new Error(`Missing environment variable: ${name}`);
  }
  if (publicOrigin.protocol !== 'https:' || publicOrigin.origin !== publicOrigin.href.replace(/\/$/, '')) {
    throw new Error('PUBLIC_BASE_URL must be an HTTPS origin');
  }
  if (Buffer.byteLength(process.env.JWT_SECRET) < 32) throw new Error('JWT_SECRET must be at least 32 bytes');
}

const app = express();
// Number of proxy hops ("1" behind a single ingress such as Northflank) or a list of trusted addresses.
const trustProxy = process.env.TRUST_PROXY?.trim();
if (trustProxy) app.set('trust proxy', /^\d+$/.test(trustProxy) ? Number(trustProxy) : trustProxy);

// Security and utility middlewares
app.use(helmet({
  contentSecurityPolicy: false, // Allow assets and media
}));
app.use(compression());

app.use('/api', (req, res, next) => {
  const origin = req.get('origin');
  if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && origin &&
      origin !== (publicOrigin?.origin || req.protocol + '://' + req.get('host'))) {
    return res.status(403).json({ success: false, message: 'Bu istek site dışından gönderilemez.' });
  }
  return next();
});

// Image uploads carry a base64 file of up to 5 MB; every other request body is small.
app.use('/api/upload', express.json({ limit: '8mb' }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev', { skip: req => /^\/(api\/verify\/|dogrula\/)/.test(req.path) }));
}

// 1. Mount API routes
app.use('/api', apiRoutes);
app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'İstenen kaynak bulunamadı.' }));

// Static uploads directory serving
const uploadsDir = path.resolve(__dirname, '../public/uploads');
const fallbackUploadsDir = path.resolve(__dirname, '../uploads');
for (const dir of [uploadsDir, fallbackUploadsDir]) {
  if (!fs.existsSync(dir)) {
    try { fs.mkdirSync(dir, { recursive: true }); } catch {}
  }
  app.use('/uploads', express.static(dir));
}

// 2. Serve Static Frontend SPA (Unified Single Container Architecture)
// Check both local dev path and container /app/public path
const publicPaths = [
  path.join(__dirname, '../public'),
  path.join(__dirname, '../../frontend/dist')
];

let activePublicPath = null;
for (const p of publicPaths) {
  if (fs.existsSync(path.join(p, 'index.html'))) {
    activePublicPath = p;
    break;
  }
}

if (activePublicPath) {
  console.log(`[STATIC ASSETS] Serving frontend from: ${activePublicPath}`);
  // Vite puts a content hash in every file name under /assets, so browsers may keep them for a year.
  // index.html must always be revalidated so a new deploy reaches visitors immediately.
  app.use(express.static(activePublicPath, {
    setHeaders(res, filePath) {
      res.set('Cache-Control', filePath.includes(`${path.sep}assets${path.sep}`)
        ? 'public, max-age=31536000, immutable' : 'no-cache');
    },
  }));

  // Any non-API route falls back to SPA index.html
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.set('Cache-Control', 'no-cache');
    res.sendFile(path.join(activePublicPath, 'index.html'));
  });
} else {
  // If static dist not found yet, provide root info
  app.get('/', (req, res) => {
    res.json({
      message: 'IEEE TOGÜ REST API Servisi',
      status: 'active',
      endpoints: {
        health: '/api/health',
        committees: '/api/committees',
        events: '/api/events',
        projects: '/api/projects',
        team: '/api/team',
        apply: '/api/applications'
      }
    });
  });
}

// Centralized Error Handler
app.use(errorHandler);

export default app;
