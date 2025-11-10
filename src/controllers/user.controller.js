const { User } = require('../models/user.model');
const { Post } = require('../models/post.model');
const { Comentario } = require('../models/comment.model');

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
    const newUsuario = new User(req.body);
    const guardado = await newUsuario.save();
    res.status(201).json(guardado);
  } catch (error) {
    if (error.code === 11000) {
            return res.status(500).json({ mensaje: "El nickname ya esta usado" });
        }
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

const crearPostDeUsuario = async(req, res) => {
  try {
    const {descripcion, tag, imagen} = req.body;
    const post = {
      descripcion,
      usuario: req.params.userId,
      tag,
      imagen
    }
    const newPost = new Post(post);
    const guardado = await newPost.save();
    res.status(201).json(guardado);
  } catch (error) {
    console.log(error);
    res.status(500).json("Servidor: Error al crear post de usuario");
  }
}

const modificarPostDeUsuario = async(req, res) => {
  try {
    const modPost = new Post(req.body);
    const guardado = await modPost.save();
    res.status(201).json(guardado);
  } catch (error) {
    console.log(error);
    res.status(500).json("Servidor: Error al modificar post de usuario");
  }
}

const crearComentarioPropioEnPost = async(req, res) => { 
  try {
    const postId = req.params.postId;
    const post = await Post.findById(postId)
    const { contenido } = req.body
    const newComment = {
      contenido,
      post: post._id,
      usuario: req.params.userId
    }
    const comment = new Comentario(newComment);
    const guaradado = await comment.save()
    res.status(201).json(guaradado)
  } catch (error) {
    console.log(error);
    res.status(500).json("Servidor: Error al crear un comentario de usuario")
  }
}

const eliminarComentarioDeUsuario = async(req, res) => { 
  try {
    const {userId, postId} = req.params;
    await Comentario.deleteOne({usuario: userId, post: postId});
    res.status(200).json({mensaje: "Comentario de usuario eliminado con exito"})
  } catch (error) {
    console.log(error);
    res.status(500).json("Servidor: Error al eliminar un comentario de usuario")
  }
}


module.exports = {
  obtenerUsuarios, 
  obtenerUsuario,
  modificarUsuario,
  eliminarUsuario,
  crearUsuario,
  crearPostDeUsuario,
  modificarPostDeUsuario,
  crearComentarioPropioEnPost,
  eliminarComentarioDeUsuario
}