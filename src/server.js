require('dotenv').config();

const mongoose = require('mongoose');
const app = require('./app');
const { connectDatabase } = require('./config/database');
const { logger } = require('./utils/logger');

const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  logger.error('MONGODB_URI is not set');
  process.exit(1);
}

async function main() {
  await connectDatabase(MONGODB_URI);
  app.listen(PORT, () => {
    logger.info(`Server listening on port ${PORT}`);
  });
}

main().catch((err) => {
  logger.error(err.message, { stack: err.stack });
  mongoose.connection.close().finally(() => process.exit(1));
});
