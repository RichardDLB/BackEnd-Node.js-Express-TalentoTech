import { Router } from 'express';
import { createProduct, getProducts, getProductById, deleteProduct, updateProduct } from '../controllers/products.controller.js'; 
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

router.get("/", getProducts);
router.post("/", authenticate, createProduct);
router.get("/:id", authenticate, getProductById);
router.put("/:id", authenticate, updateProduct);
router.delete("/:id", authenticate, deleteProduct);

export default router;