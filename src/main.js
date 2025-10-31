console.log("UnaHur - Anti-Social net");

const express = require('express'); 
const { conexionMongoDB } = require('./db/mongoose')
require('dotenv').config();

const app = express()
app.use(express.json())

const USER = process.env.USER || 'admin'
const PASS = process.env.PASS || '123'
const DB = process.env.DB || 'redsocialdb'

const URI = `mongodb://${USER}:${PASS}@localhost:27017/${DB}?authSource=admin`

const PORT = 3000
app.listen(PORT, async () => {
    await conexionMongoDB(URI);
    // await connectRedis();
    console.log('Redis conectado');
    console.log('Servidor corriendo en el puerto ' + PORT);
})