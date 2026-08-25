import express from 'express';
import { register, login, getProfile } from '../controllers/authController.js';
import { verifyAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', (req, res) => res.json({ success: true, message: 'Logged out' }));
router.get('/profile', verifyAuth, getProfile);

export default router;
