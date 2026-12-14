function logger(req, res, next) {
  // Zorunlu temel middleware: zaman, HTTP metodu ve endpoint.
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
}
module.exports = { logger };
