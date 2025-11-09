const mongoose = require('mongoose');

const tagSchema = new mongoose.Schema({
  nombre: { 
    type: String, 
    trim: true,
    required: true 
  },
}, {
  toJSON: {
    virtuals: true,
    transform: (_, ret) => {
      ret.tagId = ret._id
      delete ret._id
      delete ret.__v
    }
  }
});

tagSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'tag'
})


const Tag = mongoose.model('Tag', tagSchema);

module.exports = { Tag };