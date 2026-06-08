const express = require('express');
const app = express();

const trabajadorlRouter = require('./src/router/trabajadorlRouter');
const libroRouter = require('./src/router/libroRouter');
const usuarioRouter = require('./src/router/usuarioRouter');
const transaccionRouter = require('./src/router/transaccionRouter');
const rolRouter = require('./src/router/rolRouter');
const copiaLibroRouter = require('./src/router/copiaLibroRouter');

app.use(express.json());

app.use('/api/trabajadores', trabajadorlRouter);
app.use('/api/libros', libroRouter);
app.use('/api/usuarios', usuarioRouter);
app.use('/api/transacciones', transaccionRouter);
app.use('/api/roles', rolRouter);
app.use('/api/copias', copiaLibroRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});