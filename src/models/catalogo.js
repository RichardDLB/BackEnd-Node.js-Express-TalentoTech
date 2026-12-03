import fs from 'fs/promises';
import path from 'path';

const filePath = path.resolve('data/catalogo.json');

export const readCatalogo = async () => {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
};

export const writeCatalogo = async (catalogo) => {
    await fs.writeFile(filePath, JSON.stringify(catalogo, null, 2));
};
