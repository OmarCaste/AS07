// BaseManager.js

import { connectDB } from './db.config.js';
import { ObjectId } from 'mongodb'; 

/**
 * Clase genérica para gestionar las operaciones CRUD en cualquier colección de MongoDB.
 * Promueve la reutilización y la modularidad para las 9 entidades.
 */
export class BaseManager {
    
    /**
     * @param {string} collectionName - El nombre de la colección a gestionar (e.g., 'Clients', 'Orders').
     */
    constructor(collectionName) {
        this.collectionName = collectionName;
        this.collection = null;
    }


    async init() {
        if (this.collection) return;
        const db = await connectDB();
        this.collection = db.collection(this.collectionName);
      
    }

    // --- 1. REGISTRAR (CREATE) ---

    async registrar(data) {
        await this.init();
        try {
            const result = await this.collection.insertOne(data);
            return result.insertedId; 
        } catch (error) {
            console.error(`Error al registrar en ${this.collectionName}:`, error.message);
            throw new Error(`No se pudo insertar el documento en ${this.collectionName}.`);
        }
    }

    // --- 2. LISTAR POR ID (READ - ONE) ---

    async obtenerPorId(id) {
        await this.init();
        try {
            const objectId = new ObjectId(id);
            const document = await this.collection.findOne({ _id: objectId });
            return document;
        } catch (error) {
            console.error(`Error al obtener documento por ID ${id} en ${this.collectionName}:`, error.message);
            return null; 
        }
    }

    // --- 2. LISTAR TODOS (READ - ALL) ---

    async obtenerTodos() {
        await this.init();
        try {
            const documents = await this.collection.find({}).toArray();
            return documents;
        } catch (error) {
            console.error(`Error al obtener todos los documentos en ${this.collectionName}:`, error);
            return [];
        }
    }

    // --- 3. ACTUALIZAR (UPDATE) ---

    async actualizar(id, nuevosDatos) {
        await this.init();
        try {
            const objectId = new ObjectId(id);
            const result = await this.collection.updateOne(
                { _id: objectId },
                { $set: nuevosDatos } 
            );
            return result.modifiedCount === 1;
        } catch (error) {
            console.error(`Error al actualizar documento ${id} en ${this.collectionName}:`, error);
            return false;
        }
    }

    // --- 4. BORRAR (DELETE) ---

    async borrar(id) {
        await this.init();
        try {
            const objectId = new ObjectId(id);
            const result = await this.collection.deleteOne({ _id: objectId });
            return result.deletedCount === 1; 
        } catch (error) {
            console.error(`Error al eliminar documento ${id} en ${this.collectionName}:`, error);
            return false;
        }
    }
}