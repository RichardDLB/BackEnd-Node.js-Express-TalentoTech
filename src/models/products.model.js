// Agrega doc y getDoc aquí:
import { collection, addDoc, getDocs, doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase.js';

const productsCollection = collection(db, 'products');

export const findAll = async (categoriaId) => {

    const productsSnapshot = await getDocs(productsCollection);
    const products = productsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    if (!categoriaId) {
        return products;
    }
    return products.filter((p) => p.categoriaId === parseInt(categoriaId));
};

export const findById = async (id) => {
    // const { products } = await readCatalogo();
    // return products.find((p) => p.id === parseInt(id));
    const docRef = doc(productsCollection, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        return null;
    }

    return { id: docSnap.id, ...docSnap.data() };

};

export const create = async ({ name, price, categoriaId }) => {

    const productRef = await addDoc(productsCollection, { name, price, categoriaId });

    return { id: productRef.id, name, price, categoriaId };
};

export const update = async (id, { name, price, categoriaId }) => {
    const docRef = doc(productsCollection, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        return null;
    }
    await updateDoc(docRef, { name, price, categoriaId });

    return { id: docRef.id, name, price, categoriaId };
}

export const remove = async (id) => {
    const docRef = doc(productsCollection, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        return null;
    }
    await deleteDoc(docRef);
    return { id: docSnap.id, ...docSnap.data() };
};



