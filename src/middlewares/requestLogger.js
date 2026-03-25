const { logger } = require('../utils/logger');

function requestLogger(req, res, next) {
  const started = Date.now();
  res.on('finish', () => {
    logger.info('HTTP', {
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      ms: Date.now() - started,
    });
  });
  next();
}

module.exports = { requestLogger };
