const express = require("express");

const mysql = require("mysql2/promise");

async function conectar() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: "test",
        port: 3306
    });
    return connection;
}

async function consultarDados() {
    const connection = await conectar();
    try {
        const [rows, fields] = await connection.execute('SELECT * FROM sua_tabela');
        console.log(rows);
    } catch (err) {
        console.error('Erro ao executar a consulta:', err);
    } finally {
        connection.end();
    }
}

const app = express();

app.use(express.json());

app.get("/", () => {
    console.log("rota raiz acessada ! ");
});

app.get("/users", (req, resp) => {
    resp.send({ data: [{ "username": "jose", "userpsw": "123" }, { "username": "carlos", "userpsw": "123" }] });
})

app.get("/roles", (req, resp) => {
    resp.send({ data: [{ "role": "CLIENT", "ativo": true }, { "role": "ADMIN", "ativo": true }] });
})

const Port = 3500;

const conn = conectar();

app.listen(Port, () => { console.log(`servidor rodando na porta: ${Port} !`) });