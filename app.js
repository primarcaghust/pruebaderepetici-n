const express = require('express');
const app = express();
const productoRoutes = require('./routes/productoroutes');

app.use(express.json());
app.use('/', productoRoutes);

app.listen(8080, () => {
  console.log('Servidor corriendo en http://localhost:8080');
});


