const Joi = require('joi');

const objectId = () => Joi.string().length(24).hex().messages({
    'string.length': 'El id debe tener {#limit} caracteres hexadecimales',
    'string.hex': 'El id debe ser un string hexadecimal'
});

const commentSchema = Joi.object({
    contenido: Joi.string().trim().min(1).max(150).required().messages({
        'any.required': 'El contenido del comentario es obligatorio',
        'string.min': 'El contenido debe tener al menos {#limit} caracteres',
        'string.max': 'El contenido no puede exceder {#limit} caracteres',
        'string.empty': 'El contenido no puede estar vacío'
    }),
    post: objectId().required().messages({
        'any.required': 'El comentario debe estar asociado a un Post'
    }),
    usuario: objectId().required().messages({
        'any.required': 'El comentario debe tener un Usuario asociado'
    })
}).options({ abortEarly: false, allowUnknown: false });

module.exports = { commentSchema };