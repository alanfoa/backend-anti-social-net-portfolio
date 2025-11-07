// Archivo de configuracion
require('dotenv').config();

const USER = process.env.USER || 'admin';
const PASS = process.env.PASS || '123';
const DB = process.env.DB || 'redsocialdb';

const URI = `mongodb://${USER}:${PASS}@localhost:27017/${DB}?authSource=admin`;

module.exports = { URI };
