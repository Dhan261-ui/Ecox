import express from 'express';
import { analyzeProduct, getRecommendationHistory } from '../controllers/recommendController.js';

const router = express.Router();

router.post('/', analyzeProduct);
router.get('/history', getRecommendationHistory);

export default router;
