import * as productsService from '../services/products.service.js';

export const getProducts = async (req, res) => {
    const categoriaId = req.query.categoriaId;
    const filteredProducts = await productsService.getAllProducts(categoriaId);
    res.json(filteredProducts);
};

export const getProductById = async (req, res) => {
    try {

        const productId = req.params.id;
        const product = await productsService.getProductById(productId);

        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        res.json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
};
    export const createProduct = async (req, res) => {
        try {
            const { name, price, categoriaId } = req.body ?? {};

            if (!name || price === undefined || !categoriaId) {
                return res.status(422).json({ error: 'Faltan datos del producto' });
            }

            const newProduct = await productsService.createProduct({ name, price, categoriaId });
            res.status(201).json(newProduct);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al crear el producto' });
        }
    };
    export const updateProduct = async (req, res) => {
        const { id } = req.params;
        const { name, price, categoriaId } = req.body ?? {};

        if (!name || !price === undefined || price < 0 || !categoriaId === undefined || categoriaId < 0) {
            return res.status(422).json({ error: 'Faltan datos del producto' });
        }

        const updatedProduct = await productsService.updateProduct(id, { name, price, categoriaId });

        if (!updatedProduct) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        res.json(updatedProduct);
    };

    export const deleteProduct = async (req, res) => {
        const { id } = req.params;
        const removedProduct = await productsService.deleteProduct(id);

        if (!removedProduct) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        res.json(removedProduct);
    };