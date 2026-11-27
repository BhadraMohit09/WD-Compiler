import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import projectRoutes from './routes/projectRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'WD Compiler Cloud API'
  });
});

// Project endpoints
app.use('/api', projectRoutes);

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`[WD Compiler Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
