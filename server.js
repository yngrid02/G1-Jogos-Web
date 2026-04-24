const express = require('express');
const app = express();
app.use(express.json());

const rotasJogos = require('./src/routes/jogos');
const rotasUsuarios = require('./src/routes/usuarios');
const rotasProdutoras = require('./src/routes/produtoras');
app.use('/jogos', rotasJogos);
app.use('/usuarios', rotasUsuarios);
app.use('/produtoras', rotasProdutoras);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(` `);
    console.log(`Servidor rodando em http://localhost:${3000}`);
    console.log(`Pressione Ctrl + C para parar o servidor`);
    console.log(` `);
});