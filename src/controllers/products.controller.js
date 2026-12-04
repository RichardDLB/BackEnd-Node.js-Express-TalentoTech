import * as productsService from '../services/products.service.js';

const validateProductPayload = (body) => {
    const { name, price, categoriaId } = body ?? {};

    if (typeof name !== 'string' || !name.trim()) {
        return 'El nombre (name) es requerido y debe ser un texto válido';
    }

    if (typeof price !== 'number' || Number.isNaN(price) || price < 0) {
        return 'El precio (price) es requerido y debe ser un número mayor o igual a 0';
    }

    if (
        categoriaId === undefined ||
        categoriaId === null ||
        categoriaId === '' ||
        (typeof categoriaId === 'number' && (Number.isNaN(categoriaId) || categoriaId < 0))
    ) {
        return 'La categoría (categoriaId) es requerida';
    }

    return null;
};

export const getProducts = async (req, res) => {
    try {
        const categoriaId = req.query.categoriaId;
        const products = await productsService.getAllProducts(categoriaId);
        res.status(200).json(products);
    } catch (error) {
        console.error('Error al obtener productos:', error);
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
};

export const getProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await productsService.getProductById(productId);

        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        res.status(200).json(product);
    } catch (error) {
        console.error('Error al obtener el producto:', error);
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
};

export const createProduct = async (req, res) => {
    try {
        const validationError = validateProductPayload(req.body);
        if (validationError) {
            return res.status(400).json({ error: validationError });
        }

        const { name, price, categoriaId } = req.body;
        const newProduct = await productsService.createProduct({
            name: name.trim(),
            price,
            categoriaId
        });

        res.status(201).json(newProduct);
    } catch (error) {
        console.error('Error al crear el producto:', error);
        res.status(500).json({ error: 'Error al crear el producto' });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const validationError = validateProductPayload(req.body);
        if (validationError) {
            return res.status(400).json({ error: validationError });
        }

        const { name, price, categoriaId } = req.body;
        const updatedProduct = await productsService.updateProduct(id, {
            name: name.trim(),
            price,
            categoriaId
        });

        if (!updatedProduct) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        res.status(200).json(updatedProduct);
    } catch (error) {
        console.error('Error al actualizar el producto:', error);
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const removedProduct = await productsService.deleteProduct(id);

        if (!removedProduct) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        res.status(200).json({
            message: 'Producto eliminado correctamente',
            product: removedProduct
        });
    } catch (error) {
        console.error('Error al eliminar el producto:', error);
        res.status(500).json({ error: 'Error al eliminar el producto' });
    }
};
