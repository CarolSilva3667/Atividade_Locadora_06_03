let filmes = JSON.parse(localStorage.getItem("filmes")) || [];

document.addEventListener("DOMContentLoaded", renderizarTabela);

function abrirModal() {
    document.getElementById("modal").style.display = "block";
}

function fecharModal() {
    document.getElementById("modal").style.display = "none";
    limparCampos();
}

function salvarFilme() {
    const capa = document.getElementById("capa").value.trim();
    const nome = document.getElementById("nome").value.trim();
    const genero = document.getElementById("genero").value.trim();
    const classificacao = document.getElementById("classificacao").value.trim();
    const produtora = document.getElementById("produtora").value.trim();
    const ano = document.getElementById("Ano").value;

    if (!nome || !genero) {
        alert("Nome e Gênero são obrigatórios!");
        return;
    }

    const novoFilme = {
        id: Date.now(),
        capa,
        nome,
        genero,
        classificacao,
        produtora,
        ano
    };

    filmes.push(novoFilme);
    atualizarLocalStorage();
    renderizarTabela();
    fecharModal();
}

function renderizarTabela() {
    const tabela = document.getElementById("dados");
    tabela.innerHTML = "";

    filmes.forEach(filme => {
        tabela.innerHTML += `
        <tr>
            <td>
                ${filme.capa 
                    ? `<img src="${filme.capa}" alt="Capa do filme" style="width:80px; height:auto; border-radius:6px; box-shadow:0 2px 6px rgba(0,0,0,0.2);">` 
                    : "Sem capa"}
            </td>
            <td>${filme.nome}</td>
            <td>${filme.genero}</td>
            <td>${filme.ano}</td>
            <td>${filme.classificacao}</td>
            <td>${filme.produtora}</td>
            <td>
                <button onclick="excluirFilme(${filme.id})">Excluir</button>
            </td>
        </tr>
        `;
    });
}

function excluirFilme(id) {
    if (!confirm("Deseja realmente excluir este filme?")) return;

    filmes = filmes.filter(filme => filme.id !== id);
    atualizarLocalStorage();
    renderizarTabela();
}

function atualizarLocalStorage() {
    localStorage.setItem("filmes", JSON.stringify(filmes));
}

function limparCampos() {
    document.getElementById("capa").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("genero").value = "";
    document.getElementById("classificacao").value = "";
    document.getElementById("produtora").value = "";
    document.getElementById("Ano").value = "";
}

function filtrarGenero() {
    const filtro = document.getElementById("filtroGenero").value;
    const linhas = document.querySelectorAll("#dados tr");

    linhas.forEach(linha => {
        const genero = linha.querySelector("td:nth-child(3)").textContent;
        if (filtro === "" || genero === filtro) {
            linha.style.display = "";
        } else {
            linha.style.display = "none";
        }
    });
}