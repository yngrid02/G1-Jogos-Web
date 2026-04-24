const express = require('express');
const router = express.Router();
const db = require('../database');

//add
router.post('/', (req, res) => {
    const { titulo, preco, id_produtora } = req.body;
    const sql = `INSERT INTO jogos (titulo, preco, id_produtora) VALUES (?, ?, ?)`;

    db.run(sql, [titulo, preco, id_produtora], function(err) {
        if (err) return res.status(400).json({ erro: "Título de jogo já cadastrado." });
        res.status(201).json({ mensagem: "Jogo cadastrado!", id: this.lastID });
    });
});

//atualizar preço
router.put('/jogos/:id', (req, res) => {
    const { status } = req.body;
    db.run(`UPDATE preco SET status = ? WHERE id = ?`, [status, req.params.id], (err) => {
        if (err) return res.status(400).json({ erro: err.message });
        res.send("Preco jogo atualizado");
    });
});

//funcao listar todos 


//aqui tem que ter uma condição de buscar por preco e aparecer todos os resultados abaixo de um valor X
router.get('/preco/:preco', (req, res) => {
    const sql = `SELECT * FROM jogos WHERE preco = ?`;
    db.get(sql, [req.params.preco], (err, row) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (!row) return res.status(404).json({ mensagem: "Valor de jogo não encontrado." });
        
        console.log("== JOGO ENCONTRADO ==");
        console.table(row);
        res.json(row);
    });
});


module.exports = router;