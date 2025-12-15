// test_all_crud.js

import { BaseManager } from './BaseManager.js';
import { closeDB } from './db.config.js';

// 1. Instanciación de los managers para tres entidades de ejemplo.
const clientManager = new BaseManager('Clients');
const orderManager = new BaseManager('Orders');
const storeManager = new BaseManager('Stores');

async function probarCRUDSimple(manager, collectionName, testData) {
    let newId = null;
    const separator = "=".repeat(40);
    console.log(`\n${separator}`);
    console.log(`--- PRUEBAS CRUD para la Colección: ${collectionName} ---`);
    console.log(separator);

    try {
        // --- CREATE ---
        console.log(`1. Registrando nuevo ${collectionName.slice(0, -1)}...`);
        newId = await manager.registrar(testData.create);
        console.log(`   Registrado con ID: ${newId}`);

        // --- READ ONE ---
        console.log(`2. Obteniendo ${collectionName.slice(0, -1)} por ID...`);
        let doc = await manager.obtenerPorId(newId.toString());
        
        console.log(`   Leído. Campo 'name' o 'state': ${doc.name || doc.state || doc.address}`); 

        // --- UPDATE ---
        console.log(`3. Actualizando ${collectionName.slice(0, -1)}...`);
        const updated = await manager.actualizar(newId.toString(), testData.update);
        if (updated) {
            doc = await manager.obtenerPorId(newId.toString());
            console.log(`Actualizado con éxito. Nuevo valor: ${doc.name || doc.state || doc.address}`);
        } else {
            console.log(`Error al actualizar ${collectionName.slice(0, -1)}.`);
        }

        // --- DELETE ---
        console.log(`4. Eliminando ${collectionName.slice(0, -1)}...`);
        const deleted = await manager.borrar(newId.toString());
        if (deleted) {
            console.log(`Eliminado con éxito.`);
        } else {
            console.log(` Error al eliminar ${collectionName.slice(0, -1)}.`);
        }

    } catch (error) {
        console.error(`ERROR EN PRUEBA DE ${collectionName} :`, error.message);
    }
}


async function ejecutarPruebas() {
    
    const testDataSet = {
        'Clients': {
            create: { name: "Luis Hernandez", email: "luis.h@mail.com", phone: "555-1234", password: "hashed_pwd" },
            update: { phone: "555-9999", address: "Av. Principal 101" }
        },
        'Orders': {
            
            create: { order_date: new Date(), state: 'PENDING', total: 150.75, client_id: 'C001', store_id: 'S001' },
            update: { state: 'READY', pickup_code: 'XYZ123' }
        },
        'Stores': {
            
            create: { name: "Tienda Central", address: "Calle Falsa 123", phone: "555-3000", schedule: "9-20h" },
            update: { phone: "555-3001", address: "Calle Falsa 123, Piso 2" }
        }
    };


    try {
      
        await probarCRUDSimple(clientManager, 'Clients', testDataSet['Clients']);
        await probarCRUDSimple(orderManager, 'Orders', testDataSet['Orders']);
        await probarCRUDSimple(storeManager, 'Stores', testDataSet['Stores']);

        console.log("\n LECTURA DE TODOS ");
        const totalStores = await storeManager.obtenerTodos();
        console.log(`Total de tiendas en DB después de pruebas: ${totalStores.length}`);
        
    } catch (error) {
        console.error("Fallo general en la ejecución de pruebas:", error.message);
    } finally {
        await closeDB();
    }
}

ejecutarPruebas();