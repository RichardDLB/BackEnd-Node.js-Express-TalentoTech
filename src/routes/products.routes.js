import { Router } from 'express';
import {
    createProduct,
    getProducts,
    getProductById,
    deleteProduct,
    updateProduct
} from '../controllers/products.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', getProducts);
router.get('/:id', authenticate, getProductById);
router.post('/create', authenticate, createProduct);
router.put('/:id', authenticate, updateProduct);
router.delete('/:id', authenticate, deleteProduct);

export default router;
