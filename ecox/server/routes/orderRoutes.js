import express from 'express';
import { createOrder, getOrders } from '../controllers/orderController.js';
import { verifyAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/', createOrder);
router.get('/', getOrders);

export default router;
