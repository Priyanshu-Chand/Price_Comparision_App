const app = require("./app");
const env = require("./config/env");
const { connectDatabase } = require("./config/db");

const startServer = async () => {
  await connectDatabase(env.mongoUri);

  app.listen(env.port, () => {
    console.info(`Backend server running on http://localhost:${env.port}`);
  });
};

startServer();
