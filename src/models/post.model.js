const mongoose = require('mongoose');

const tagSchema = new mongoose.Schema({
  nombre: { type: String, required: true }
}, {
  toJSON: {
    transform: (_, ret) => {
      ret.tagId = ret._id
      delete ret._id
      delete ret.__v
    }
  }
});

const postImagenesSchema = new mongoose.Schema({
  url: { type: String, required: true }
}, {
  toJSON: {
    transform: (_, ret) => {
      ret.imagenId = ret._id
      delete ret._id
      delete ret.__v
    }
  }
});

const postSchema = new mongoose.Schema({
  fechaPublicacion: { type: Date, default: Date.now },
  descripcion: { type: String },
  tag: [tagSchema],             //Por incrustacion.
  imagen: [postImagenesSchema], //Por incrustacion.
  // comentrio: relacionado
  // usuario: relacionado, virtual ? 
}, {
  toJSON: {
    virtuals: true, 
    transform: (_, ret) => {
      ret.postId = ret._id
      delete ret._id
      delete ret.__v
    }
  }
});

const Post = mongoose.model('Post', postSchema);

module.exports = { Post };