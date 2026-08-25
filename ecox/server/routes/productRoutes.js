import express from 'express';
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import { verifyAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', verifyAuth, createProduct);
router.put('/:id', verifyAuth, updateProduct);
router.delete('/:id', verifyAuth, deleteProduct);

export default router;
