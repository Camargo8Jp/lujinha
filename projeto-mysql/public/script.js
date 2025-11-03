// ----------------------
// 🔧 Seleção de elementos do DOM
// ----------------------
const form = document.getElementById("formCadastro");  // Formulário principal
const lista = document.getElementById("lista");        // Div onde os produtos serão exibidos
const btnListar = document.getElementById("btnListar"); // Botão "Listar Produtos"

// Variáveis de controle de edição
let editando = false;           // Flag para saber se estamos editando um produto existente
let produtoEditadoId = null;    // Armazena o ID do produto em edição

// ----------------------
// 🔹 Cadastrar / Atualizar Produto
// ----------------------
form?.addEventListener("submit", async (e) => {
    e.preventDefault(); // Evita o comportamento padrão (recarregar a página)

    // Captura dos campos do formulário
    const nome = document.getElementById("nome").value.trim();
    const valor = parseFloat(document.getElementById("valor").value);
    const estoque = parseInt(document.getElementById("estoque").value);
    const imagem = document.getElementById("imagem").value.trim();

    // Validação básica
    if (!nome || isNaN(valor) || isNaN(estoque)) {
        alert("⚠️ Preencha todos os campos corretamente!");
        return;
    }

    // Monta objeto do produto
    const produto = { nome, valor, estoque, imagem };

    try {
        // Se estiver editando → método PUT
        // Se for novo cadastro → método POST
        const metodo = editando ? "PUT" : "POST";
        const url = editando ? `/atualizar/${produtoEditadoId}` : "/enviar";

        // Envia dados para o backend
        const resposta = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(produto),
        });

        // Verifica se o servidor respondeu corretamente
        if (!resposta.ok) throw new Error("Erro ao salvar o produto.");

        // Feedback visual para o usuário
        alert(editando ? "✅ Produto atualizado!" : "✅ Produto cadastrado!");

        // Limpa formulário e reseta estado
        form.reset();
        editando = false;
        produtoEditadoId = null;

        // Volta o botão ao estado original ("Cadastrar Produto")
        document.querySelector(".btn-cadastrar").innerHTML = `<i data-lucide="plus-circle"></i> Cadastrar Produto`;
        lucide.createIcons(); // Atualiza ícones

        // Atualiza lista automaticamente
        listarProdutos();

    } catch (error) {
        // Captura erros (ex: servidor fora do ar, rota errada, JSON inválido)
        alert(error.message);
    }
});

// ----------------------
// ✏️ Editar Produto
// ----------------------
function editarProduto(produto) {
    // Preenche os campos do formulário com dados do produto selecionado
    document.getElementById("nome").value = produto.nome;
    document.getElementById("valor").value = produto.valor;
    document.getElementById("estoque").value = produto.estoque;
    document.getElementById("imagem").value = produto.imagem || "";

    // Ativa modo de edição
    editando = true;
    produtoEditadoId = produto.id;

    // Muda o botão para “Atualizar Produto”
    document.querySelector(".btn-cadastrar").innerHTML = `<i data-lucide="edit"></i> Atualizar Produto`;
    lucide.createIcons();

    // Scroll automático para o topo (UX melhor)
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ----------------------
// ❌ Excluir Produto
// ----------------------
async function excluirProduto(id) {
    // Confirmação básica antes de excluir
    if (!confirm("Tem certeza que deseja excluir este produto?")) return;

    // Chama o backend para deletar o item
    const resposta = await fetch(`/excluir/${id}`, { method: "DELETE" });

    if (!resposta.ok) return alert("Erro ao excluir produto.");
    alert("🗑️ Produto excluído!");

    // Atualiza lista de produtos
    listarProdutos();
}

// ----------------------
// 📋 Listar Produtos
// ----------------------
async function listarProdutos() {
    // Chama o backend para pegar a lista
    const resposta = await fetch("/listar");

    // Converte resposta JSON
    const produtos = await resposta.json();

    // Limpa a área de exibição
    lista.innerHTML = "";

    // Caso não haja produtos cadastrados
    if (produtos.length === 0) {
        lista.innerHTML = "<p>Nenhum produto cadastrado ainda.</p>";
        return;
    }

    // Percorre e renderiza cada produto
    produtos.forEach(produto => {
        // Cria container principal do produto
        const card = document.createElement("div");
        card.classList.add("card");

        // Define imagem (usa Unsplash se o produto não tiver imagem)
        const imagemUrl = produto.imagem || `https://source.unsplash.com/280x180/?product&sig=${produto.id}`;

        // Cria conteúdo HTML do card
        card.innerHTML = `
            <img src="${imagemUrl}" alt="${produto.nome}" class="produto-img">
            <h3>${produto.nome}</h3>
            <p><strong>ID:</strong> ${produto.id}</p>
            <p><strong>Valor:</strong> R$ ${parseFloat(produto.valor).toFixed(2)}</p>
            <p><strong>Estoque:</strong> ${produto.estoque}</p>
        `;

        // Cria área dos botões (Editar / Excluir)
        const botoes = document.createElement("div");
        botoes.className = "botoes-card";

        // Insere os botões dentro do card
        botoes.innerHTML = `
            <button onclick='editarProduto(${JSON.stringify(produto)})'>
                <i data-lucide="edit"></i> Editar
            </button>
            <button onclick='excluirProduto(${produto.id})'>
                <i data-lucide="trash"></i> Excluir
            </button>
        `;

        // Adiciona botões ao card
        card.appendChild(botoes);

        // Adiciona card na lista
        lista.appendChild(card);

        // Atualiza ícones Lucide (eles são recriados dinamicamente)
        lucide.createIcons();
    });
    const modalLogin = document.getElementById("modalLogin");
const modalCadastro = document.getElementById("modalCadastro");

document.getElementById("btnLoginNav").onclick = () => modalLogin.style.display = "flex";
document.getElementById("closeLogin").onclick = () => modalLogin.style.display = "none";
document.getElementById("closeCadastro").onclick = () => modalCadastro.style.display = "none";

document.getElementById("btnIrCadastro").onclick = () => {
    modalLogin.style.display = "none";
    modalCadastro.style.display = "flex";
};

document.getElementById("btnVoltarLogin").onclick = () => {
    modalCadastro.style.display = "none";
    modalLogin.style.display = "flex";
};

}

// ----------------------
// ▶️ Evento: Listar produtos ao clicar no botão
// ----------------------
btnListar?.addEventListener("click", listarProdutos);
