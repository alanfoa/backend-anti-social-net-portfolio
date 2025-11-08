const { Post } = require('../models/post.model');

const obtenerPosts = async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json(posts);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener los usuarios" });
    }
}

const obtenerPost = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await Post.findById(id);
        res.status(200).json(user);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener los usuarios" });
    }
}

const modificarPost = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await Post.findByIdAndUpdate(id, req.body);
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ mensaje: "Servidor: Error al modificar el usuario" });
    }
}

const crearPost = async (req, res) => {
    try {
        const newPost = await new Post(req.body);
        const guardado = await newPost.save();
        res.status(201).json(guardado);
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al crear usuario");
    }
}

const eliminarPost = async (req, res) => {
    try {
        const { id } = req.params;
        await Post.findByIdAndDelete(id);
        res.status(200).json({mensaje: 'Post eliminado con exito'});
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al eliminar usuario");
    }
}

module.exports = {
    obtenerPosts,
    obtenerPost,
    modificarPost,
    crearPost,
    eliminarPost
}