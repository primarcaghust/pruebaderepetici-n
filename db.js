const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost:8080',
  user: 'root',
  password: 'Admin',
  database: 'crud_mvc'
});

connection.connect(err => {
  if (err) throw err;
  console.log('Conectado a MySQL');
});

module.exports = connection;
