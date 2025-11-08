const { Comentario } = require('../models/comment.model');

const obtenerComentarios = async (req, res) => {
    try {
        const comments = await Comentario.find();
        res.status(200).json(comments);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener los comentarios" });
    }
}

const obtenerComentario = async (req, res) => {
    try {
        const { id } = req.params;
        const comment = await Comentario.findById(id);
        res.status(200).json(comment);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener el comentario" });
    }
}

const modificarComentario = async (req, res) => {
    try {
        const { id } = req.params;
        const comentario = await Comentario.findByIdAndUpdate(id, req.body);
        res.status(200).json(comentario);
    } catch (error) {
        res.status(500).json({ mensaje: "Servidor: Error al modificar el comentario" });
    }
}

const crearComentario = async (req, res) => {
    try {
        const newComment = await new Comentario(req.body);
        const guardado = await newComment.save();
        res.status(201).json(guardado);
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al crear comentario");
    }
}

const eliminarComentario = async (req, res) => {
    try {
        const { id } = req.params;
        await Comentario.findByIdAndDelete(id);
        res.status(200).json({mensaje: 'Comentario eliminado con exito'});
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al eliminar comentario");
    }
}

module.exports = {
    obtenerComentarios,
    obtenerComentario,
    modificarComentario,
    crearComentario,
    eliminarComentario
}