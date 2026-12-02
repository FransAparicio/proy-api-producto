const express = require('express');
const Route = require('./routers/index');

const app = express();

const PORT = 3000;

app.use("/api", );

app.listen(PORT, function() {
    console.log(`Servidor iniciado en el puerto http://127.0.0.1:${PORT}`);
});