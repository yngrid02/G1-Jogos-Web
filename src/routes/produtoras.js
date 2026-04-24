const express = require('express');
const router = express.Router();
const db = require('../database');


router.post('/', (req, res) => {
    const { id_jogos, id_usuario, nome, cnpj, website } = req.body;
    const sql = `INSERT INTO produtoras (id_livro, id_usuario, nome, cnpj, website) 
                 VALUES (?, ?, ?, ?, ?)`;

    db.run(sql, [id_jogos, id_usuario, nome, cnpj, website], function(err) {
        if (err) return res.status(400).json({ erro: err.message });
        res.status(201).json({ mensagem: "Produtora registrada", id: this.lastID });
    });
});

//listar todas


module.exports = router;