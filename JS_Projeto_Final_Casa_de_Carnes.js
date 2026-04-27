const LIMITE_ESTOQUE_BAIXO = 10; 

let produtos = [];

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

    document.getElementById('inputNome').value = "";
    document.getElementById('inputQtd').value = "";
    document.getElementById('inputPreco').value = "";

    atualizarTela();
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

    for (let i = 0; i < produtos.length; i++) {
        const item = produtos[i];
        const valorItem = item.qtd * item.preco;
        valorTotalInventario += valorItem;

        const estaBaixo = item.qtd < LIMITE_ESTOQUE_BAIXO;
        if (estaBaixo) temEstoqueBaixo = true;

        // Inserir HTML do item
        listaEl.innerHTML += `
            <li class="${estaBaixo ? 'estoque-baixo' : ''}">
                <div class="info-produto">
                    <strong>${item.nome}</strong>
                    <small>${item.qtd} kg × R$ ${item.preco.toFixed(2)}</small>
                </div>
                <div>
                    <span class="valor-produto">R$ ${valorItem.toFixed(2)}</span>
                    <button class="btn-remover" onclick="removerItem(${item.id})">×</button>
                </div>
            </li>
        `;
    }

    valorTotalEl.innerText = `R$ ${valorTotalInventario.toFixed(2)}`;
    totalItensEl.innerText = `${produtos.length} corte(s) cadastrado(s)`;

    if (temEstoqueBaixo) {
        alertaEl.classList.remove('oculto');
    } else {
        alertaEl.classList.add('oculto');
    }

    // Gerenciar mensagem de lista vazia
    if (produtos.length === 0) {
        mensagemVaziaEl.classList.remove('oculto');
    } else {
        mensagemVaziaEl.classList.add('oculto');
    }
}

function removerItem(id) {
    produtos = produtos.filter(item => item.id !== id);
    atualizarTela();
}