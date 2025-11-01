const { User } = require('../models/user.model');

const obtenerUsuarios = async(req, res) => {
  try {
    const usuarios = await User.find();
    res.status(200).json(usuarios);
  } catch (error) {
    console.log(error)
    res.status(500).json({mensaje: "Servidor: Error al obtener los usuarios"});
  }
}

const crearUsuarios = async(req, res) => {
  try {
    const newUsuario = await new User(req.body);
    const guardado = await newUsuario.save();
    res.status(201).json(guardado);
  } catch (error) {
    console.log(error);
    res.status(500).json("Servidor: Error al crear usuario");
  }
}

module.exports = {
  obtenerUsuarios, 
  crearUsuarios
}