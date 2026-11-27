export function errorHandler(err, req, res, next) {
  console.error('[UNHANDLED SERVER ERROR]', {
    method: req.method,
    url: req.originalUrl,
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Sunucuda beklenmeyen bir hata meydana geldi. Sistem koruması aktif.',
    timestamp: new Date().toISOString()
  });
}
