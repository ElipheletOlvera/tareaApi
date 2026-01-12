const express = require('express');
const { engine } = require('express-handlebars');
const myconnection = require('express-myconnection');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const tasksRoutes = require('./routes/tasks');

const app = express();
app.set('port', 4000);

// Configuración de plantillas (Vistas)
app.set('views', __dirname + '/views');
app.engine('.hbs', engine({ extname: '.hbs' }));
app.set('view engine', 'hbs');

// Middlewares (Configuración de conexión y lectura de datos)
app.use(bodyParser.urlencoded({ extended: true }));
app.use(myconnection(mysql, {
  host: 'localhost',
  user: 'root',
  password: '', // Pon aquí tu contraseña de MySQL si tienes
  port: 3306,
  database: 'crud_db'
}, 'single'));

// Usar las rutas
app.use('/', tasksRoutes);

app.listen(app.get('port'), () => {
  console.log('Servidor escuchando en el puerto', app.get('port'));
});