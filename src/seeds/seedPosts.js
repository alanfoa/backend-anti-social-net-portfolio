const mongoose = require('mongoose'); 
const { conexionMongoDB } = require('../db/mongoose');
const { Post } = require('../models/post.model');
const { User } = require('../models/user.model');


async function run() {
  try {
    console.log('Iniciando seed...')
    await conexionMongoDB(URI);
    await Post.deleteMany({});
    
    //Crear usuarios
    const posts = [
      {
        descripcion: "Primera publicacion de Juan",
        usuario: 
      },
      
    ]

  } catch (error) {
    
  }
}