import { MongoClient } from 'mongodb';

// Tu cadena de conexión real
const uri = 'mongodb+srv://juanluna:195VaE789@eva-u3-express.rsmtgmp.mongodb.net/?appName=eva-u3-express';

// Generamos el cliente de conexión
const client = new MongoClient(uri);

// Función asíncrona para conectar a la base de datos
export const connectDB = async () => {
    try {
        await client.connect();
        console.log("¡Éxito! Conectado correctamente al clúster de Atlas eva-u3-express");
        return client.db("cine-db");
    } catch (error) {
        console.error("Error crítico: No se pudo conectar a MongoDB Atlas", error);
        process.exit(1); // Detiene la aplicación si hay un error
    }
};

// Exportamos el cliente por si lo necesitamos en otra parte
export const getClient = () => client;