import express from 'express';
import { getImpact, updateImpact } from '../controllers/impactController.js';

const router = express.Router();

router.get('/', getImpact);
router.post('/update', updateImpact);

export default router;
