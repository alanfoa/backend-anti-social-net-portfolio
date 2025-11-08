const mongoose = require('mongoose');
const { conexionMongoDB } = require('../db/mongoose');
const { URI } = require('../config');

const { Tag } = require('../models/Tag.model');

async function runTags() {
    try {
        console.log('Iniciando seed tags...');
        await conexionMongoDB(URI);

        await Tag.deleteMany({});

        await Tag.insertMany([
            {
                nombre: "picapiedra"
            },
            {
                nombre: "Dino"
            },
            {
                nombre: "marmol"
            }
        ])
        console.log('Seed tag completada con exito');
    } catch (err) {
        console.error("Error al correr la semilla tags", err);
    } finally {
        await mongoose.connection.close();
        console.log("conexion cerrada");
    }
}

module.exports = { runTags };