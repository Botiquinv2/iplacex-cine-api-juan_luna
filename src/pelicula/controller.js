import { ObjectId } from 'mongodb';
import { getClient } from '../common/db.js';

// Constante global para acceder a la base de datos y colección
const peliculaCollection = getClient().db("cine-db").collection("pelicula");

// 1. Agregar una película
export const handleInsertPeliculaRequest = async (req, res) => {
    const { nombre, generos, anioEstreno } = req.body;
    const nuevaPelicula = { nombre, generos, anioEstreno };

    peliculaCollection.insertOne(nuevaPelicula)
        .then((result) => res.status(201).send(result))
        .catch((error) => res.status(500).send({ error: "Error al insertar película" }));
};

// 2. Obtener todas las películas
export const handleGetPeliculasRequest = async (req, res) => {
    peliculaCollection.find().toArray()
        .then((peliculas) => res.status(200).send(peliculas))
        .catch((error) => res.status(500).send({ error: "Error al obtener películas" }));
};

// 3. Obtener película por ID
export const handleGetPeliculaByIdRequest = async (req, res) => {
    try {
        const id = new ObjectId(req.params.id); // Implementa try-catch para transformación a ObjectId
        
        peliculaCollection.findOne({ _id: id })
            .then((pelicula) => {
                if (pelicula) {
                    res.status(200).send(pelicula);
                } else {
                    res.status(404).send({ error: "Película no encontrada" });
                }
            })
            .catch((error) => res.status(500).send({ error: "Error de servidor" }));
    } catch (e) {
        res.status(400).send({ error: "Id mal formado" });
    }
};

// 4. Actualizar película por ID usando $set
export const handleUpdatePeliculaByIdRequest = async (req, res) => {
    try {
        const id = new ObjectId(req.params.id);
        const datosActualizar = { $set: req.body }; // Uso obligatorio de $set

        peliculaCollection.updateOne({ _id: id }, datosActualizar)
            .then((result) => {
                if (result.matchedCount > 0) {
                    res.status(200).send({ message: "Película actualizada con éxito" });
                } else {
                    res.status(404).send({ error: "Película no encontrada" });
                }
            })
            .catch((error) => res.status(500).send({ error: "Error al actualizar" }));
    } catch (e) {
        res.status(400).send({ error: "Id mal formado" });
    }
};

// 5. Eliminar película por ID
export const handleDeletePeliculaByIdRequest = async (req, res) => {
    try {
        const id = new ObjectId(req.params.id);

        peliculaCollection.deleteOne({ _id: id })
            .then((result) => {
                if (result.deletedCount > 0) {
                    res.status(200).send({ message: "Película eliminada con éxito" });
                } else {
                    res.status(404).send({ error: "Película no encontrada" });
                }
            })
            .catch((error) => res.status(500).send({ error: "Error al eliminar" }));
    } catch (e) {
        res.status(400).send({ error: "Id mal formado" });
    }
};