const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Estrutura em memória e gerador de ID
let usuarios = [
    { id: 1, nome: "Sandro Bezerra", email: "sandro@email.com" }
];
let proximoId = 2;

// Rota GET /usuarios (Listagem Geral)
app.get('/usuarios', (req, res) => {
    return res.status(200).json(usuarios);
});

// Rota GET /usuarios/:id (Busca por ID)
app.get('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({
            status: "fail",
            error: { mensagem: "Usuário não encontrado." }
        });
    }

    return res.status(200).json({ status: "success", data: usuario });
});

// Rota POST /usuarios (Cadastro com Validação)
app.post('/usuarios', (req, res) => {
    const { nome, email } = req.body;

    if (!nome || typeof nome !== 'string' || nome.trim() === '') {
        return res.status(400).json({
            status: "fail",
            error: { campo: "nome", mensagem: "O campo 'nome' é obrigatório." }
        });
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({
            status: "fail",
            error: { campo: "email", mensagem: "O campo 'email' é obrigatório e deve ser válido." }
        });
    }

    const novoUsuario = { id: proximoId++, nome: nome.trim(), email: email.trim() };
    usuarios.push(novoUsuario);

    return res.status(201).json({ status: "success", data: novoUsuario });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});