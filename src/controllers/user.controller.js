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


const obtenerUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        res.status(200).json(user);
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: "Servidor: Error al obtener el usuario" });
    }
}

const modificarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = await User.findByIdAndUpdate(id, req.body);
        res.status(200).json(usuario);
    } catch (error) {
        res.status(500).json({ mensaje: "Servidor: Error al modificar el usuario" });
    }
}

const crearUsuario = async(req, res) => {
  try {
    const newUsuario = await new User(req.body);
    const guardado = await newUsuario.save();
    res.status(201).json(guardado);
  } catch (error) {
    console.log(error);
    res.status(500).json("Servidor: Error al crear usuario");
  }
}

const eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        await User.findByIdAndDelete(id);
        res.status(200).json({mensaje: 'Usuario eliminado con exito'});
    } catch (error) {
        console.log(error);
        res.status(500).json("Servidor: Error al eliminar usuario");
    }
}

module.exports = {
  obtenerUsuarios, 
  obtenerUsuario,
  modificarUsuario,
  eliminarUsuario,
  crearUsuario
}