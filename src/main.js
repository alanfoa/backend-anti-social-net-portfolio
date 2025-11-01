console.log("UnaHur - Anti-Social net");

//Importacion de dependencias
const express = require('express'); 
const { conexionMongoDB } = require('./db/mongoose');
require('dotenv').config();

//Importacion de rutas
const userRoutes = require('./routes/user.routes');

const app = express();
app.use(express.json());

app.use('/users', userRoutes);

const USER = process.env.USER || 'admin';
const PASS = process.env.PASS || '123';
const DB = process.env.DB || 'redsocialdb';

const URI = `mongodb://${USER}:${PASS}@localhost:27017/${DB}?authSource=admin`;

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
    await conexionMongoDB(URI);
    // await connectRedis();
    // console.log('Redis conectado');
    console.log('Servidor corriendo en el puerto ' + PORT);
})