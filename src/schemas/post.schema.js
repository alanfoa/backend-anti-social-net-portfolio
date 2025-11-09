const Joi = require('joi');

const newPostSchema = Joi.object({
    descripcion: Joi.string().required().max(200).messages({
        "any.required": 'El texto es obligatorio',
        "string.max": 'El maximo es de {#limit} caracteres',
        "string.empty": 'El texto no puede estar vacio'
    }),
    usuario: Joi.required().messages({
        "any.require": 'No debe crearse un post sin usuario'
    }),
    tag: Joi.array()
})