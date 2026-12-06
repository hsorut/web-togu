// Turns unexpected errors into a short Turkish response. Internal details (database messages, stack traces)
// stay in the server log and never reach the visitor.
const CLIENT_ERRORS = {
  'entity.too.large': [413, 'Gönderilen veri çok büyük.'],
  'entity.parse.failed': [400, 'İstek okunamadı. Lütfen tekrar deneyin.'],
  'encoding.unsupported': [415, 'İstek biçimi desteklenmiyor.'],
  'charset.unsupported': [415, 'İstek biçimi desteklenmiyor.'],
};

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  const known = CLIENT_ERRORS[err.type];
  if (known) {
    const [status, message] = known;
    return res.status(status).json({ success: false, message });
  }

  console.error('[UNHANDLED SERVER ERROR]', {
    method: req.method,
    url: req.originalUrl,
    code: err.code,
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
  const status = Number.isInteger(err.statusCode) && err.statusCode >= 400 && err.statusCode < 500 ? err.statusCode : 500;
  return res.status(status).json({
    success: false,
    message: status < 500 && err.expose ? err.message : 'Sunucuda beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.',
  });
}
