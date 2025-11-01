const mongoose = require('mongoose');

const tagSchema = new mongoose.Schema({
  nombre: { 
    type: String, 
    trim: true,
    required: true 
  }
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
  url: { 
    type: String, 
    required: true 
  }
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
  fechaPublicacion: { 
    type: Date, 
    default: Date.now 
  },
  descripcion: { 
    type: String 
  },
  usuario: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true
  },
  tag: [tagSchema],             //Por incrustacion.
  imagen: [postImagenesSchema] //Por incrustacion.
}, {
  toJSON: {
    strict: true, //Lo agrego por ser mas declarativo
    virtuals: true, 
    transform: (_, ret) => {
      ret.postId = ret._id
      delete ret._id
      delete ret.__v
    }
  }
});

postSchema.virtual('comentarios', {
  ref: 'Comentario',
  localField: '_id',
  foreignField: ''
})
const Post = mongoose.model('Post', postSchema);

module.exports = { Post };