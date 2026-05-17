import express from 'express';
import {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaIdRequest
} from './controller.js';

// Instancia del router solicitada
export const ActorRoutes = express.Router();

// Definición de rutas según tabla de la rúbrica
ActorRoutes.post('/actor', handleInsertActorRequest);
ActorRoutes.get('/actores', handleGetActoresRequest);
ActorRoutes.get('/actor/:id', handleGetActorByIdRequest);
ActorRoutes.get('/actor/:pelicula', handleGetActoresByPeliculaIdRequest);