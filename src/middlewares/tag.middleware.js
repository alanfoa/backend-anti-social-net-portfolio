const Joi = require('joi');
const { Tag } = require('../models/tag.model');

const crearTagSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(25).required()
});

const validarCrearTag = (req, res, next) => {
  const { error } = crearTagSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      error: "Error de validación al crear el tag",
      message: error.details[0].message
    });
  }

  next();
};


const validTag = async (req, res, next) => {
    try {
        const { id } = req.params;
        const tag = await Tag.findById(id); 

        if (!tag) {
            return res.status(404).json({ message: `Tag con ID ${id} no encontrado` });
        }
        next();
    } catch (err) {

        return res.status(500).json({ message: "Servidor: Error al validar el Tag" }); 
    }
}


module.exports = {
  validarCrearTag,
  validTag 
};