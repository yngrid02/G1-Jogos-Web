const express = require('express');
const router = express.Router();
const db = require('../database');

//add
router.post('/', (req, res) => {
    const { nome, cpf, email } = req.body;
    const sql = `INSERT INTO usuarios (nome, cpf, email) VALUES (?, ?, ?)`;

    db.run(sql, [nome, cpf, email], function(err) {
        if (err) return res.status(400).json({ erro: "CPF ou email já existem ou dados inválidos" });
        res.status(201).json({ mensagem: "Usuário cadastrado", id: this.lastID });
    });
});

//atualizar tudo
router.put('/:id', (req, res) => {
    const { status } = req.body;
    db.run(`UPDATE usuarios SET status = ? WHERE id = ?`, [status, req.params.id], (err) => {
        if (err) return res.status(400).json({ erro: err.message });
        res.send("Usuário atualizado");
    });
});

//procurar por cpf
router.get('/cpf/:cpf', (req, res) => {
    const sql = `SELECT * FROM usuarios WHERE cpf = ?`;
    db.get(sql, [req.params.cpf], (err, row) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (!row) return res.status(404).json({ mensagem: "Usuário não encontrado" });
        
        console.log("=== *-* USUÁRIO ENCONTRADO *-* ===");
        console.table(row);
        res.json(row);
    });
});

//deletar conta
router.delete('/:id', (req, res) => {
    db.run(`DELETE FROM usuarios WHERE id = ?`, [req.params.id], (err) => {
        if (err) return res.status(400).json({ erro: err.message });
        res.send("Usuário removido");
    });
});

module.exports = router;