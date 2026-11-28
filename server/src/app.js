const express = require('express');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());
app.use('/api/products', productRoutes);
// El manejador de errores va al final
app.use(errorHandler);

module.exports = app;
