// ----------------------
// 📦 Importação de módulos
// ----------------------
import express from "express";         // Framework web minimalista para Node.js
import mysql from "mysql2";            // Driver MySQL moderno e rápido (melhor que o 'mysql' antigo)
import path from "path";               // Manipulação de caminhos (ajuda com diretórios)
import { fileURLToPath } from "url";   // Necessário para usar __dirname em módulos ES (import/export)
import "dotenv/config";
// ----------------------
// 📁 Configuração de diretórios
// ----------------------
const __dirname = path.dirname(fileURLToPath(import.meta.url)); // Obtém o diretório atual do arquivo
const app = express(); // Cria a aplicação Express

// ----------------------
// ⚙️ Middlewares globais
// ----------------------
app.use(express.json());
// Faz o Express entender requisições com corpo em JSON (necessário para POST/PUT).

app.use(express.static(path.join(__dirname, "public")));
// Torna a pasta "public" acessível via navegador (serve HTML, CSS, JS, imagens).
// Ex: http://localhost:3000/index.html → abre /public/index.html.

// ----------------------
// 🗄️ Conexão com o banco MySQL
// ----------------------
const conexao = mysql.createConnection({
    process.env.DATABASE_URL
});

// Tenta conectar e exibe mensagem de sucesso/erro
conexao.connect(err => {
    if (err) throw err;  // Se der erro, o app quebra (melhor tratar com mais elegância em produção)
    console.log("✅ Conectado ao MySQL!");
});

// ----------------------
// 🔹 ROTAS DO CRUD
// ----------------------

// 👉 Cadastrar produto (CREATE)
app.post("/enviar", (req, res) => {
    const { nome, valor, estoque, imagem } = req.body;
    // Extrai os campos do corpo JSON enviado pelo front-end

    const sql = "INSERT INTO produtos (nome, valor, estoque, imagem) VALUES (?, ?, ?, ?)";
    // SQL preparado com placeholders (?) evita injeção de SQL

    conexao.query(sql, [nome, valor, estoque, imagem], err => {
        if (err) throw err; // Em produção, evite 'throw' — use res.status(500).json({erro: ...})
        res.json({ mensagem: `Produto ${nome} cadastrado com sucesso!` });
    });
});

// 👉 Listar produtos (READ)
app.get("/listar", (req, res) => {
    conexao.query("SELECT * FROM produtos", (err, resultados) => {
        if (err) throw err;
        // Retorna a lista completa de produtos como JSON
        res.json(resultados);
    });
});

// 👉 Excluir produto (DELETE)
app.delete("/excluir/:id", (req, res) => {
    const id = req.params.id; // Captura o ID da URL
    conexao.query("DELETE FROM produtos WHERE id = ?", [id], (err, resultado) => {
        if (err)
            return res.status(500).json({ erro: "Erro ao excluir o produto." });
        // Tratamento de erro genérico

        if (resultado.affectedRows === 0)
            return res.status(404).json({ mensagem: "Produto não encontrado." });
        // Se nenhum registro foi afetado, significa que o ID não existe

        res.json({ mensagem: "Produto excluído com sucesso." });
    });
});

// 👉 Atualizar produto (UPDATE)
app.put("/atualizar/:id", (req, res) => {
    const id = req.params.id;
    const { nome, valor, estoque, imagem } = req.body;

    const sql = "UPDATE produtos SET nome=?, valor=?, estoque=?, imagem=? WHERE id=?";
    // Atualiza o produto pelo ID recebido na URL

    conexao.query(sql, [nome, valor, estoque, imagem, id], (err, resultado) => {
        if (err)
            return res.status(500).json({ erro: "Erro ao atualizar o produto." });

        if (resultado.affectedRows === 0)
            return res.status(404).json({ mensagem: "Produto não encontrado." });

        res.json({ mensagem: "Produto atualizado com sucesso." });
    });
});

// ----------------------
// 🚀 Inicialização do servidor
// ----------------------
app.listen(3000, () =>
    console.log("🚀 Servidor rodando em http://localhost:3000")
);
// Escuta na porta 3000 — você acessa o app via navegador nesse endereço.
