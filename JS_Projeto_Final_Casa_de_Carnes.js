const LIMITE_ESTOQUE_BAIXO = 10; 

// Carrega os dados do localStorage ao iniciar, ou começa com array vazia se não houver dados
let produtos = JSON.parse(localStorage.getItem('estoque_carnes')) || [];

// Chama a função para renderizar o que já estiver salvo ao carregar a página
window.onload = atualizarTela;

function adicionarProduto() {
    const nome = document.getElementById('inputNome').value.trim();
    const qtd = Number(document.getElementById('inputQtd').value);
    const preco = Number(document.getElementById('inputPreco').value);

    if (nome === "" || qtd <= 0 || preco <= 0) {
        alert("Por favor, preencha todos os campos corretamente!");
        return;
    }

    const novoProduto = {
        id: Date.now(),
        nome: nome,
        qtd: qtd,
        preco: preco
    };

    produtos.push(novoProduto);
    salvarDados(); // Salva no localStorage
    
    // Limpa campos
    document.getElementById('inputNome').value = "";
    document.getElementById('inputQtd').value = "";
    document.getElementById('inputPreco').value = "";

    atualizarTela();
}

function salvarDados() {
    localStorage.setItem('estoque_carnes', JSON.stringify(produtos));
}

function atualizarTela() {
    const listaEl = document.getElementById('listaProdutos');
    const valorTotalEl = document.getElementById('valorInventario');
    const totalItensEl = document.getElementById('totalItens');
    const alertaEl = document.getElementById('alertaGeral');
    const mensagemVaziaEl = document.getElementById('mensagemVazia');

    listaEl.innerHTML = "";
    let valorTotalInventario = 0;
    let temEstoqueBaixo = false;

    produtos.forEach(item => {
        const valorItem = item.qtd * item.preco;
        valorTotalInventario += valorItem;

        const estaBaixo = item.qtd < LIMITE_ESTOQUE_BAIXO;
        if (estaBaixo) temEstoqueBaixo = true;

        listaEl.innerHTML += `
            <li class="${estaBaixo ? 'estoque-baixo' : ''}">
                <div class="info-produto">
                    <strong>${item.nome}</strong>
                    <small>${item.qtd} kg × R$ ${item.preco.toFixed(2)}</small>
                </div>
                <div style="display: flex; align-items: center;">
                    <span class="valor-produto">R$ ${valorItem.toFixed(2)}</span>
                    <button class="btn-remover" onclick="removerItem(${item.id})">×</button>
                </div>
            </li>
        `;
    });

    valorTotalEl.innerText = `R$ ${valorTotalInventario.toFixed(2)}`;
    totalItensEl.innerText = `${produtos.length} corte(s) cadastrado(s)`;

    // Gerenciar alertas e classes visuais [cite: 95, 96, 97]
    temEstoqueBaixo ? alertaEl.classList.remove('oculto') : alertaEl.classList.add('oculto');
    produtos.length === 0 ? mensagemVaziaEl.classList.remove('oculto') : mensagemVaziaEl.classList.add('oculto');
}

function removerItem(id) {
    produtos = produtos.filter(item => item.id !== id);
    salvarDados(); // Atualiza o localStorage após remover
    atualizarTela();
}