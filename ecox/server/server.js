import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import recommendRoutes from './routes/recommendRoutes.js';
import impactRoutes from './routes/impactRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import { seedServices } from './data/seedData.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logger for development
app.use((req, res, next) => {
  console.log(`[API] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/recommend', recommendRoutes);
app.use('/api/impact', impactRoutes);
app.use('/api/orders', orderRoutes);

// Services / Partners directory endpoint
app.get('/api/services', (req, res) => {
  res.json({ success: true, data: seedServices });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    app: 'EcoX API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Error]', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

app.listen(PORT, () => {
  console.log(`🌿 EcoX Server active and listening on http://localhost:${PORT}`);
});
