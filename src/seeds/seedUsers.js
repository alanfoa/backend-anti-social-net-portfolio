require('dotenv').config();
const mongoose = require('mongoose'); 
const { conexionMongoDB } = require('../db/mongoose');
const { User } = require('../models/user.model');

const URI = `mongodb://${USER}:${PASS}@localhost:27017/${DB}?authSource=admin`;

async function run() {
  try {
    console.log('Iniciando seed...')
    await conexionMongoDB(URI);
    await User.deleteMany({});
    
    //Crear usuarios
    const usuarios = await User.insertMany([
      {nickName: 'SuperJuan', nombre: 'Juan', apellido: 'Perez'},
      {nickName: 'SuperPedro', nombre: 'Pedro', apellido: 'Picapiedra'},
      {nickName: 'SuperPablo', nombre: 'Pablo', apellido: 'Algo'}
    ])

  } catch (error) {
    console.log("Error al crear la semilla usuario", error);
  }
}