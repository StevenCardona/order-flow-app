import cors, { CorsOptions } from 'cors';
import express from 'express';
import helmet from 'helmet';
import { CORS_ORIGIN } from './infrastructure/config/env';

const app = express();

const corsOptions: CorsOptions = {
  origin: CORS_ORIGIN,
  credentials: true,
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(helmet());

// Rutas

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'service is up' });
});

export default app;
