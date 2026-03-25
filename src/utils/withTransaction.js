const mongoose = require('mongoose');

function isTransactionUnsupportedError(err) {
  const msg = String(err?.message || '');
  return (
    msg.includes('replica set') ||
    msg.includes('mongos') ||
    msg.includes('Transaction numbers are only allowed')
  );
}

/**
 * Runs fn with a Mongo session + transaction when the deployment supports it
 * (replica set / sharded cluster). On standalone MongoDB, runs fn(null) once.
 *
 * @param {(session: import('mongoose').ClientSession | null) => Promise<T>} fn
 * @returns {Promise<T>}
 * @template T
 */
async function withTransaction(fn) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const result = await fn(session);
    await session.commitTransaction();
    return result;
  } catch (err) {
    await session.abortTransaction().catch(() => {});
    if (isTransactionUnsupportedError(err)) {
      return fn(null);
    }
    throw err;
  } finally {
    session.endSession();
  }
}

module.exports = { withTransaction };
