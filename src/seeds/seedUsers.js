const mongoose = require('mongoose');
const { conexionMongoDB } = require('../db/mongoose');
const { URI } = require('../config');

const { User } = require('../models/user.model');

async function runUsers() {
  try {
    console.log('Iniciando seed usuarios...');
    await conexionMongoDB(URI);

    await User.deleteMany({});

    //Crear usuarios
    await User.insertMany([
      { nickName: 'SuperVilma', nombre: 'Vilma', apellido: 'Picapiedra' },
      { nickName: 'SuperPedro', nombre: 'Pedro', apellido: 'Picapiedra' },
      { nickName: 'SuperPablo', nombre: 'Pablo', apellido: 'Marmol' }
    ])
    console.log('Seed usuarios completada con exito')
  } catch (err) {
    console.error("Error al correr la semilla usuario", err);
  } finally {
    await mongoose.connection.close();
    console.log("conexion cerrada")
  }
}

module.exports = { runUsers }