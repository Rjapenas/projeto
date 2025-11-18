// ---------- CARRINHO ----------
const carrinho = {};
const itensCarrinho = document.getElementById("itensCarrinho");
const totalEl = document.getElementById("total");

// Formatador BRL
const formatar = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Puxa todos os produtos e registra os botões
document.querySelectorAll(".product").forEach((produto, index) => {
    const nome = produto.querySelector("h3").textContent;
    const preco = parseFloat(
        produto.querySelector(".price").textContent
            .replace("R$", "")
            .replace(/\./g, "")
            .replace(",", ".")
    );

    produto.querySelector("button").onclick = () => addCarrinho(index, nome, preco);
});

// Adicionar ao carrinho
function addCarrinho(id, nome, preco) {
    if (!carrinho[id]) carrinho[id] = { nome, preco, quantidade: 0 };
    carrinho[id].quantidade++;
    renderCarrinho();
}

// Renderizar carrinho
function renderCarrinho() {
    itensCarrinho.innerHTML = "";
    let total = 0;

    Object.values(carrinho).forEach((item, idx) => {
        total += item.preco * item.quantidade;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <span>${item.nome} x${item.quantidade}</span>
            <button class="btn-remover" onclick="remover(${idx})">-</button>
        `;
        itensCarrinho.appendChild(div);
    });

    totalEl.textContent = "Total: " + formatar(total);
}

// Remover
function remover(id) {
    const chave = Object.keys(carrinho)[id];
    if (!chave) return;

    if (carrinho[chave].quantidade > 1) carrinho[chave].quantidade--;
    else delete carrinho[chave];

    renderCarrinho();
}

// Abrir / fechar carrinho
document.getElementById("carrinho1").onclick = () =>
    document.getElementById("carrinho").classList.toggle("aberto");

document.getElementById("fecharCarrinho").onclick = () =>
    document.getElementById("carrinho").classList.remove("aberto");

// ---------- QR CODE GERADO PELO TOTAL ----------
document.getElementById("gerarQR").onclick = () => {
    // pega o texto do total (ex: "Total: R$ 3.000.000,00")
    let valor = totalEl.textContent.replace("Total: R$", "").trim();

    // API do QR
    const api = "https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=";

    // cria um texto simulando pagamento
    const dados = "Pagamento AstroTECH - Valor: R$ " + valor;

    // gera QR com o valor do carrinho
    document.getElementById("QRCodeImage").src =
        api + encodeURIComponent(dados);    
};
