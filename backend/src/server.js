const app = require('./app');
const connectDB = require('./config/database');
const appConfig = require('./config/app.config');

// Connect to database
connectDB();

// Start server
const PORT = appConfig.port;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${appConfig.nodeEnv} mode`);
  console.log(`API available at http://localhost:${PORT}/api/v1`);
});

