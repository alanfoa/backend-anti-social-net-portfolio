const { Comentario } = require('../models/comment.model');
const Joi = require('joi');

// Validar el body al crear comentario
const crearComentarioSchema = Joi.object({
    contenido: Joi.string().trim().min(1).max(150).required()
});

const validarCrearComentario = (req, res, next) => {
    const { error } = crearComentarioSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            error: "Error de validación al crear el comentario",
            message: error.details[0].message
        });
    }

    next();
};

const validComment = async (req, res, next) => {
    try {
        const { id } = req.params;

        const comment = await Comentario.findById(id);

        if (!comment) {
            return res.status(400).json({ message: `Comentario ${id} no encontrado` });
        }

        next();
    } catch (err) {
        return res.status(500).json({ message: "Servidor: Error al validar el comentario" });
    }
};

module.exports = {
    validarCrearComentario,
    validComment
};
