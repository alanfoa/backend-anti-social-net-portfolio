const mongoose = require('mongoose');
const {Schema} = mongoose;

const UserSchema = new Schema({
    nickName: {
        type: String,
        required: [true, 'El nickName es obligatorio'],
        unique: true,   
        trim: true,      
        lowercase: true, 
        index: true      
    },

    nombre: { 
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true
    },
    
    apellido: {
        type: String,
        required: [true, 'El apellido es obligatorio'],
        trim: true
    },
}, {
    timestamps: true,
    
    toJSON: {
        virtuals: true,
        transform: (doc, ret) => {
            ret.id = ret._id; 
            delete ret._id;
            delete ret.__v;
        }
    }
    // ------------------------------------
});

module.exports = mongoose.model('User', UserSchema);