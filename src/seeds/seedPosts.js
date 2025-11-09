const mongoose = require('mongoose');
const { conexionMongoDB } = require('../db/mongoose');
const { URI } = require('../config');

const { Post } = require('../models/post.model');
const { User } = require('../models/user.model'); 
const { Tag } = require('../models/tag.model'); 

async function runPosts() {
  try {
    console.log('Iniciando seed posteos...');
    await conexionMongoDB(URI);

    await Post.deleteMany({});

    const usuarios = await User.find();
    const tags = await Tag.find();
    //Crear usuarios
    const posts = [
      {
        descripcion: "Primera publicacion de Vilma",
        usuario: usuarios[0]._id,
        tag: [
          tags[0]._id,
          tags[2]._id
        ],
        imagen: [
          {url: 'https://cdn.pixabay.com/photo/2025/11/05/20/57/monastery-9939590_1280.jpg'}
        ]
      },
      {
        descripcion: "Primera publicacion de Pedro",
        usuario: usuarios[1]._id,
        tag: [
          tags[1]._id
        ],
        imagen: [
          {url: 'https://cdn.pixabay.com/photo/2025/11/05/20/57/monastery-9939590_1280.jpg'}
        ]
      },
      {
        descripcion: "Primera publicacion de Pablo",
        usuario: usuarios[2]._id,
        tag: [
          tags[2]._id
        ],
        imagen: [
          {url: 'https://cdn.pixabay.com/photo/2025/11/05/20/57/monastery-9939590_1280.jpg'}
        ]
      }
    ]
    console.log(typeof posts[0].tag, posts[0].tag);
    await Post.insertMany(posts);
    console.log('Seed posts completada con exito')
  } catch (err) {
    console.error("Error al correr la semilla post", err);
  } finally {
    await mongoose.connection.close();
    console.log("conexion cerrada");
  }
}

module.exports = { runPosts }