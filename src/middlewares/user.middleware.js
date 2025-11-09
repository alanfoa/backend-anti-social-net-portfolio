const { User } = require('../models/user.model');
const Joi = require('joi')

const crearUsuarioSchema = Joi.object({
  nickName: Joi.string().alphanum().trim(false).min(5).max(15),
  nombre: Joi.string().trim(false).required(),
  apellido: Joi.string().trim(false).required()
})

const validarCrearUsuario = (req, res, next) => {
  const { error, value } = crearUsuarioSchema.validate(req.body);
  if(error){
    return res.status(400).json({msg: "Error de validacion", message: error.details[0].message})
  }
  next();
}

const validUser = async (req, res, next) => {
    try{ 
        const { id } = req.params; 
        const user = await User.findById(id);
        if(!user) return res.status(400).json({message: `usuario ${id} no encontrado`});
        next()
    }catch(err){
        return res.status(500).json({message: "Servidor: Error al validar el usuario"})
    }
}

module.exports = { 
    validarCrearUsuario,
    validUser 
}