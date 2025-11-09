const { Comentario } = require('../models/comment.model');

const obtenerComentarios = async (req, res) => {
    try {
        const mesesMaximos = parseInt(process.env.COMMENT_EXPIRATION_MONTHS, 10) || 6;
        const fechaLimite = new Date();
        fechaLimite.setMonth(fechaLimite.getMonth() - mesesMaximos);

        const comments = await Comentario.find({
            fechaComentario: { $gte: fechaLimite }
        }).populate('usuario', 'nickName'); 
        res.status(200).json(comments);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener los comentarios" });
    }
}

const obtenerComentario = async (req, res) => {
    try {
        const { id } = req.params;
        const comment = await Comentario.findById(id).populate('usuario', 'nickName');
        
        if (!comment) {
             return res.status(404).json({ mensaje: "Comentario no encontrado" });
        }
        res.status(200).json(comment);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener el comentario" });
    }
}

const modificarComentario = async (req, res) => {
    try {
        const { id } = req.params;
        const comentario = await Comentario.findByIdAndUpdate(id, req.body, { new: true });
        
        if (!comentario) {
             return res.status(404).json({ mensaje: "Comentario no encontrado" });
        }
        res.status(200).json(comentario);
    } catch (error) {
        res.status(500).json({ mensaje: "Servidor: Error al modificar el comentario" });
    }
}

const crearComentario = async (req, res) => {
    try {
        const newComment = new Comentario(req.body); 
        const guardado = await newComment.save();
        res.status(201).json(guardado);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al crear comentario" });
    }
}

const eliminarComentario = async (req, res) => {
    try {
        const { id } = req.params;
        const comentarioEliminado = await Comentario.findByIdAndDelete(id);

        if (!comentarioEliminado) {
             return res.status(404).json({ mensaje: "Comentario no encontrado" });
        }
        res.status(200).json({mensaje: 'Comentario eliminado con exito'});
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al eliminar comentario" });
    }
}

module.exports = {
    obtenerComentarios,
    obtenerComentario,
    modificarComentario,
    crearComentario,
    eliminarComentario
}