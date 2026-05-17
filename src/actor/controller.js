import { ObjectId } from 'mongodb';
import { getClient } from '../common/db.js';

// Constantes globales solicitadas
const actorCollection = getClient().db("cine-db").collection("actor");
const peliculaCollection = getClient().db("cine-db").collection("pelicula");

// 1. Agregar actor (Con validación de película existente)
export const handleInsertActorRequest = async (req, res) => {
    const { idPelicula, nombre, edad, estaRetirado, premios } = req.body;

    try {
        // verificar que la película exista
        const idObjetoPelicula = new ObjectId(idPelicula);
        
        peliculaCollection.findOne({ _id: idObjetoPelicula })
            .then((peliculaEncontrada) => {
                if (!peliculaEncontrada || !peliculaEncontrada.nombre) {
                    return res.status(404).send({ error: "La película asignada no existe en el registro" });
                }

                // Si la película existe, procedemos a insertar el actor usando el schema
                const nuevoActor = { idPelicula, nombre, edad, estaRetirado, premios };
                
                actorCollection.insertOne(nuevoActor)
                    .then((result) => res.status(201).send(result))
                    .catch((error) => res.status(500).send({ error: "Error al insertar actor" }));
            })
            .catch((error) => res.status(500).send({ error: "Error de servidor al validar película" }));

    } catch (e) {
        res.status(400).send({ error: "Id de película mal formado" });
    }
};

// 2. Obtener todos los actores
export const handleGetActoresRequest = async (req, res) => {
    actorCollection.find().toArray()
        .then((actores) => res.status(200).send(actores))
        .catch((error) => res.status(500).send({ error: "Error al obtener actores" }));
};

// 3. Obtener actor por ID
export const handleGetActorByIdRequest = async (req, res) => {
    try {
        const id = new ObjectId(req.params.id);
        
        actorCollection.findOne({ _id: id })
            .then((actor) => {
                if (actor) {
                    res.status(200).send(actor);
                } else {
                    res.status(404).send({ error: "Actor no encontrado" });
                }
            })
            .catch((error) => res.status(500).send({ error: "Error de servidor" }));
    } catch (e) {
        res.status(400).send({ error: "Id mal formado" });
    }
};

// 4. Obtener actores por el ID de la película
export const handleGetActoresByPeliculaIdRequest = async (req, res) => {
    // Aquí no necesitamos try-catch
    const idBusqueda = req.params.pelicula;
    
    actorCollection.find({ idPelicula: idBusqueda }).toArray()
        .then((actores) => res.status(200).send(actores))
        .catch((error) => res.status(500).send({ error: "Error al obtener actores de la película" }));
};