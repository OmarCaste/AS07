import { MongoClient } from 'mongodb';


const MONGODB_URI = 'mongodb://localhost:27017'; 
const DB_NAME = 'pickup'; 

let client;
let database;


export async function connectDB() {
    if (database) {
        return database;
    }
    
    try {
        console.log("Intentando conectar a MongoDB...");
        client = new MongoClient(MONGODB_URI);
        await client.connect();
        database = client.db(DB_NAME);
        console.log(`Conectado exitosamente a la base de datos: ${DB_NAME}`);
        return database;
    } catch (error) {
        console.error("Error al conectar a MongoDB:", error);
        throw error;
    }
}

/**
 * Cierra la conexión de MongoDB.
 */
export async function closeDB() {
    if (client) {
        await client.close();
        console.log("Conexión a MongoDB cerrada.");
        client = null;
        database = null;
    }
}