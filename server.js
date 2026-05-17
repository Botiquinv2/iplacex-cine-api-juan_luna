import express from 'express';
import cors from 'cors';
import { connectDB } from './src/common/db.js';
import { peliculaRoutes } from './src/pelicula/routes.js';
import { ActorRoutes } from './src/actor/routes.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send("Bienvenido al cine Iplacex");
});

app.use('/api', peliculaRoutes);
app.use('/api', ActorRoutes);

// Validación de arranque: Solo levantar si la conexión a Atlas es correcta
connectDB()
    .then(() => {
        // Si la conexión es exitosa, se muestra mensaje y se levanta el servidor
        app.listen(PORT, () => {
            console.log(`¡Éxito! Servidor de Express ejecutándose en el puerto ${PORT}`);
        });
    })
    .catch((error) => {
        // Si falla la conexión, se muestra el mensaje de error solicitado
        console.error("No se pudo levantar el servidor Express por fallo en la conexión a Atlas.", error);
    });