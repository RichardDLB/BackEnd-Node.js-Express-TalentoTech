import * as productsModel from '../models/products.model.js';

export const getAllProducts = async (categoriaId) => {
    return await productsModel.findAll(categoriaId);
};

export const getProductById = async (id) => {
    return await productsModel.findById(id);
};

export const createProduct = async (productData) => {
    return await productsModel.create(productData);
};

export const updateProduct = async (id, productData) => {
    return await productsModel.update(id, productData);
};

export const deleteProduct = async (id) => {
    return await productsModel.remove(id);
};