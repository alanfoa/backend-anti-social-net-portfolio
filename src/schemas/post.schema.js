const Joi = require('joi');

// Helper for validating MongoDB ObjectId-like hex strings
const objectId = () => Joi.string().length(24).hex().messages({
    'string.length': 'El id debe tener {#limit} caracteres hexadecimales',
    'string.hex': 'El id debe ser un string hexadecimal'
});

const newPostSchema = Joi.object({
    descripcion: Joi.string().trim().min(5).max(200).required().messages({
        'any.required': 'El texto es obligatorio',
        'string.max': 'El máximo es de {#limit} caracteres',
        'string.min': 'El mínimo es de {#limit} caracteres',
        'string.empty': 'El texto no puede estar vacío'
    }),
    usuario: objectId().required().messages({
        'any.required': 'No debe crearse un post sin usuario'
    }),
    tag: Joi.array().items(objectId()).optional().messages({
        'array.base': 'Tag debe ser un array de ids'
    }),
    imagen: Joi.array().items(
        Joi.object({
            url: Joi.string().uri().required().messages({
                'string.uri': 'Imagen.url debe ser una URL válida',
                'any.required': 'Imagen.url es obligatoria'
            })
        })
    ).optional().messages({
        'array.base': 'Imagen debe ser un array de objetos { url }'
    })
}).options({ abortEarly: false, allowUnknown: false });

module.exports = { newPostSchema };