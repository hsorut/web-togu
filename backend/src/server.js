import dotenv from 'dotenv';
import app from './app.js';
import { initializeDatabase, pool } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

// Anti-crash global handlers for mission-critical reliability
process.on('unhandledRejection', (reason, promise) => {
  console.error('[CRITICAL] Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('[CRITICAL] Uncaught Exception thrown:', error.message, error.stack);
});

async function startServer() {
  try {
    // Attempt database migration / connection
    await initializeDatabase();
  } catch (err) {
    if (process.env.NODE_ENV === 'production') throw err;
    console.warn('[SERVER START NOTICE]', err.message);
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`=======================================================`);
    console.log(`🚀 IEEE TOGU Backend API Servisi Yayında!`);
    console.log(`📡 URL: http://localhost:${PORT}`);
    console.log(`🩺 Health: http://localhost:${PORT}/api/health`);
    console.log(`🏛️ Komiteler: http://localhost:${PORT}/api/committees`);
    console.log(`=======================================================`);
  });

  // Graceful shutdown
  const shutdown = async (signal) => {
    console.log(`\n[SHUTDOWN] ${signal} sinyali alındı. Sunucu güvenli bir şekilde kapatılıyor...`);
    server.close(async () => {
      try {
        await pool.end();
        console.log('[SHUTDOWN] Veritabanı bağlantı havuzu kapatıldı.');
      } catch (e) {
        console.error('[SHUTDOWN ERROR]', e.message);
      }
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

startServer().catch(async (err) => {
  console.error('[SERVER START ERROR]', err.message);
  await pool.end();
  process.exitCode = 1;
});
