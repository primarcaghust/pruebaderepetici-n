const db = require('../config/db');

exports.createProducto = (req, res) => {
  const { nombre, precio, stock } = req.body;
  db.query('INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)',
    [nombre, precio, stock],
    (err, result) => {
      if (err) throw err;
      res.send('Producto creado');
    });
};

exports.getProductos = (req, res) => {
  db.query('SELECT * FROM productos', (err, rows) => {
    if (err) throw err;
    res.json(rows);
  });
};

exports.updateProducto = (req, res) => {
  const { id } = req.params;
  const { nombre, precio, stock } = req.body;
  db.query('UPDATE productos SET nombre=?, precio=?, stock=? WHERE id=?',
    [nombre, precio, stock, id],
    (err, result) => {
      if (err) throw err;
      res.send('Producto actualizado');
    });
};


exports.deleteProducto = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM productos WHERE id=?', [id], (err, result) => {
    if (err) throw err;
    res.send('Producto eliminado');
  });
};
