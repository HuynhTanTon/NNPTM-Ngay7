const { logger } = require('../utils/logger');
const { AppError } = require('../utils/AppError');

function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    logger.warn(err.message, { statusCode: err.statusCode, path: req.path });
    return res.status(err.statusCode).json({ message: err.message });
  }

  if (err.name === 'CastError') {
    logger.warn('CastError', { path: req.path, kind: err.kind });
    return res.status(400).json({ message: 'Invalid id' });
  }

  logger.error(err.message, { stack: err.stack, path: req.path });
  const status = err.statusCode || 500;
  const message = status === 500 ? 'Internal server error' : err.message;
  res.status(status).json({ message });
}

module.exports = { errorHandler };
