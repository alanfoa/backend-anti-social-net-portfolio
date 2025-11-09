const { Comentario } = require('../models/comment.model');

const obtenerComentarios = async (req, res) => {
    try {
        const mesesMaximos = parseInt(process.env.COMMENT_EXPIRATION_MONTHS, 10) || 6;
        const fechaLimite = new Date();
        fechaLimite.setMonth(fechaLimite.getMonth() - mesesMaximos);

        const comments = await Comentario.find({
            fechaComentario: { $gte: fechaLimite }
        })
        .populate('usuario', 'nickName')
        .populate('post', 'descripcion');

        res.status(200).json(comments);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al obtener los comentarios" });
    }
};

const obtenerComentario = async (req, res) => {
    try {
        const { id } = req.params;
        const comment = await Comentario.findById(id)
        .populate('usuario', 'nickName')
        .populate('post', 'descripcion');

        res.status(200).json(comment);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al obtener el comentario" });
    }
};

const crearComentario = async (req, res) => {
    try {
        const nuevo = new Comentario(req.body);
        const guardado = await nuevo.save();

        res.status(201).json(guardado);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al crear comentario" });
    }
};

const modificarComentario = async (req, res) => {
    try {
        const { id } = req.params;
        const comentarioActualizado = await Comentario.findByIdAndUpdate(id, req.body, { new: true });

        res.status(200).json(comentarioActualizado);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al modificar el comentario" });
    }
};

const eliminarComentario = async (req, res) => {
    try {
        const { id } = req.params;
        await Comentario.findByIdAndDelete(id);

        res.status(200).json({ mensaje: "Comentario eliminado con éxito" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensaje: "Servidor: Error al eliminar comentario" });
    }
};

module.exports = {
    obtenerComentarios,
    obtenerComentario,
    crearComentario,
    modificarComentario,
    eliminarComentario
};
