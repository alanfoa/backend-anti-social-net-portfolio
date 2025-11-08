const mongoose = require('mongoose');
const { conexionMongoDB } = require('../db/mongoose');
const { URI } = require('../config');

const { Comentario } = require('../models/comment.model');
const { User } = require('../models/user.model');
const { Post } = require('../models/post.model');

async function runComments() {
    try {
        console.log('Iniciando seed comentarios...');
        await conexionMongoDB(URI);

        await Comentario.deleteMany({});
        
        const usuarios = await User.find();
        const posteos = await Post.find();

        //Crear usuarios
        const comments = [
            {
                contenido: "Hola vilma soy Pedro",
                post: posteos[0]._id,
                usuario: usuarios[1]._id
            },
            {
                contenido: "Hola Pedro soy Pablo",
                post: posteos[1]._id,
                usuario: usuarios[2]._id
            },
            {
                contenido: "Hola Pablo soy Vilma",
                post: posteos[2]._id,
                usuario: usuarios[0]._id
            }
        ]
        await Comentario.insertMany(comments);
        console.log('Seed comentarios completada con exito')
    } catch (err) {
        console.error("Error al correr la semilla comments", err);
    } finally {
        await mongoose.connection.close();
        console.log("conexion cerrada")
    }
}

module.exports = { runComments }