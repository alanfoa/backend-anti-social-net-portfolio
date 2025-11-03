const mongoose = require('mongoose');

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
  tag: [{
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Tag',
    required: true
  }],             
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
  foreignField: 'post'
})

const Post = mongoose.model('Post', postSchema);

module.exports = { Post };