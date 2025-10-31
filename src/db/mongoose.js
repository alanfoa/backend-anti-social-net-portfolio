const mongoose = require('mongoose');

const conexionMongoDB = async (URI) => {
  try {
    await mongoose.connect(URI);
    console.log('Conectado a MongoDB');
  } catch (error) {
    console.error('Error al conectar a la base de datos: ', error);
  }
}

module.exports = { conexionMongoDB };