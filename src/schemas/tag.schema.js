const Joi = require('joi');

const tagSchema = Joi.object({
    nombre: Joi.string().trim(true).min(2).max(25).required().messages({
        'any.required': 'El nombre de la etiqueta es obligatorio',
        'string.min': 'El nombre debe tener al menos {#limit} caracteres',
        'string.max': 'El nombre no puede exceder {#limit} caracteres',
        'string.empty': 'El nombre no puede estar vacío'
    })

}).options({ abortEarly: false, allowUnknown: false });

module.exports = { tagSchema };