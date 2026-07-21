import express from 'express';
import cookieParser from 'cookie-parser';
import './config/db.js';
import { sessionsRouter } from './routes/sessions.router.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/sessions', sessionsRouter);

// Asegúrate de tener esta línea al final de src/app.js:
export default app;