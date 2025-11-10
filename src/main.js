console.log("UnaHur - Anti-Social net");

//Importacion de dependencias
const express = require('express');
const { conexionMongoDB } = require('./db/mongoose');
require('dotenv').config();
const { URI } = require('./config');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./docs/swagger.yaml');

//Importacion de rutas
const userRoutes = require('./routes/user.routes');
const postRoutes = require('./routes/post.routes');
const commentRoutes = require('./routes/comment.routes');
const tagRoutes = require('./routes/tag.routes');

const app = express();
app.use(express.json());

app.use('/users', userRoutes);
app.use('/posts', postRoutes);
app.use('/comments', commentRoutes);
app.use('/tags', tagRoutes);

const USER = process.env.USER || 'admin';
const PASS = process.env.PASS || '123';
const DB = process.env.DB || 'redsocialdb';

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
    await conexionMongoDB(URI);
    // await connectRedis();
    // console.log('Redis conectado');
    console.log('Servidor corriendo en el puerto ' + PORT);
    console.log('La documentacion se puede visualizar en localhost:' + PORT + '/api-docs');
})


swaggerDocument.servers = [
    {
        url: `http://localhost:${PORT}`,
        description: `Servidor de desarrollo (corriendo en el puerto ${PORT})`
    }
];

app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);