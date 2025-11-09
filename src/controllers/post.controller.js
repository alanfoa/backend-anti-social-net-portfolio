const { Post } = require('../models/post.model');

const obtenerPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate('usuario', 'nickName') // Ya que estamos, mostramos el nick del autor
            .populate('tag', 'nombre');      // <--- ESTO ES LO QUE PIDES
        res.status(200).json(posts);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener los posteos" });
    }
}

const obtenerPost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id)
            .populate('usuario', 'nickName')
            .populate('tag', 'nombre');      // <--- ESTO TAMBIÉN
        res.status(200).json(post);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener el posteo" });
    }
}

const modificarPost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findByIdAndUpdate(id, req.body);
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ mensaje: "Servidor: Error al modificar el post" });
    }
}

const crearPost = async (req, res) => {
    try {
        const newPost = await new Post(req.body);
        const guardado = await newPost.save();
        res.status(201).json(guardado);
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al crear post");
    }
}

const eliminarPost = async (req, res) => {
    try {
        const { id } = req.params;
        await Post.findByIdAndDelete(id);
        res.status(200).json({mensaje: 'Post eliminado con exito'});
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al eliminar post");
    }
}

module.exports = {
    obtenerPosts,
    obtenerPost,
    modificarPost,
    crearPost,
    eliminarPost
}