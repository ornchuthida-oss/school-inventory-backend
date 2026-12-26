const mongoose = require('mongoose');
const app = require('./app');
const config = require('./config/environment');

async function start() {
  await mongoose.connect(config.mongoUri);
  const server = app.listen(config.port, () => {
    console.log(`School inventory API listening on port ${config.port}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  };

  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

start().catch((error) => {
  console.error('Failed to start the API:', error.message);
  process.exitCode = 1;
});