const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.db');

db.serialize(() => {
    
    db.run(`CREATE TABLE IF NOT EXISTS jogos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        preco INTEGER NOT NULL,
        FOREIGN KEY (id_produtoras) REFERENCES produtoras(id)
    )`);

  
    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cpf TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL
    )`);

    
    db.run(`CREATE TABLE IF NOT EXISTS produtoras (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cnpj INTEGER NOT NULL,
        website TEXT NOT NULL,
        
        
        
    )`);

     db.run(`CREATE TABLE IF NOT EXISTS biblioteca (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        FOREIGN KEY (id_jogos) REFERENCES jogos(id),
        FOREIGN KEY (id_usuarios) REFERENCES usuarios(id),
        horasjogadas INTEGER NOT NULL
        
        
    )`);
    


    db.all("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'", [], (err, tables) => {
        if (err) {
            console.error("Erro ao listar tabelas:", err);
            return;
        }
        console.log("\n TABELAS CRIADAS NO BANCO DE DADOS ");
        console.table(tables);
        console.log("----\n");
    });
});

module.exports = db;