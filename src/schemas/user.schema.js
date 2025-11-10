const Joi = require('joi');

const objectId = () => Joi.string().length(24).hex().messages({
    'string.length': 'El id debe tener {#limit} caracteres hexadecimales',
    'string.hex': 'El id debe ser un string hexadecimal'
});

const userSchema = Joi.object({
    nickName: Joi.string().alphanum().trim(false).min(5).max(15).required().messages({
        'any.required': 'El NickName es obligatorio',
        'string.alphanum': 'El NickName solo debe contener letras y números',
        'string.min': 'El NickName debe tener al menos {#limit} caracteres',
        'string.max': 'El NickName no puede exceder {#limit} caracteres'
    }),
    nombre: Joi.string().trim(false).required().messages({
        'any.required': 'El nombre es obligatorio'
    }),
    apellido: Joi.string().trim(false).required().messages({
        'any.required': 'El apellido es obligatorio'
    }),

    posts: Joi.array().items(objectId()).optional().messages({
        'array.base': 'Posts debe ser un array de IDs'
    }),
    comments: Joi.array().items(objectId()).optional().messages({
        'array.base': 'Comments debe ser un array de IDs'
    })
}).options({ abortEarly: false, allowUnknown: false });

module.exports = { userSchema };