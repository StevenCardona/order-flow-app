import http from 'http';
import app from './app';
import { PORT } from './infrastructure/config/env.config';
import { checkDatabaseConnection } from './persistence/prisma/config/check-connection';

async function bootstrap() {
  try {
    await checkDatabaseConnection();
    console.log('✅ Database connection established');
  } catch (error) {
    console.error('❌ Could not connect to the database:', error);
    process.exit(1);
  }

  const server = http.createServer(app);

  server.listen(PORT, () => {
    console.log(`🚀 Server is running on port: ${PORT}`);
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Stop the other process or change SERVICE_PORT.`);
      process.exit(1);
    }

    console.error('Unable to start SERVICE server:', error);
    process.exit(1);
  });
}

bootstrap();
