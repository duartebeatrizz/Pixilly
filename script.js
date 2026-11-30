
/* =================================
   PIXILLY - CATÁLOGO E CARRINHO
================================= */

const WHATSAPP_NUMBER = "5515991458174";
const PIX_KEY = "48170260817";

// CLOUDINARY
const CLOUDINARY_CLOUD_NAME = "lvyebczt";
const CLOUDINARY_UPLOAD_PRESET = "pixilly_upload";

// PRODUTOS

const photoCardBase = "Photo Card (mandar a foto desejada no pedido)";

const produtos = [
    { nome: "Cartman South Park", imagens: ["Cartman South Park.jpg"], preco: 10.00 },
    { nome: "Charmander", imagens: ["Charmander.jpg"], preco: 10.00 },
    { nome: "Duplinha Spider Man", imagens: ["Duplinha Spider Man.jpg"], preco: 10.00 },
    { nome: "Gatinha Marrie", imagens: ["Gatinha Marrie.jpg"], preco: 12.90 },
    { nome: "Gatinho Bananinha", imagens: ["Gatinho Bananinha.jpg"], preco: 10.00 },
    { nome: "Gatinho com Florzinha", imagens: ["Gatinho com Florzinha.jpg"], preco: 10.00 },
    { nome: "Gatinho Moranguinho", imagens: ["Gatinho Moranguinho.jpg"], preco: 10.00 },
    { nome: "Hello Kitty Musculosa", imagens: ["Hello Kitty Musculosa.jpg"], preco: 10.00 },

    {
        nome: "Hello Kitty Praiana",
        imagens: ["Hello Kitty Praiana.jpg", "Hello Kitty Praiana 2.jpg"],
        preco: 12.90
    },

    { nome: "Hello Kitty Tradicional", imagens: ["Hello Kitty Tradicional.jpg"], preco: 10.00 },
    { nome: "Hello Kitty Bruxinha", imagens: ["Hello Kitty Bruxinha.jpg"], preco: 12.90 },
    { nome: "Kenny South Park", imagens: ["Kenny South Park.jpg"], preco: 10.00 },

    {
        nome: "Kit Casal Hello Kitty e Homem-Aranha",
        imagens: ["Kit Casal Hello Kitty e Homem Aranha.jpg"],
        preco: 20.00
    },

    { nome: "Kuromi Tradicional", imagens: ["Kuromi Tradicional.jpg"], preco: 10.00 },
    { nome: "Kuromi Vampira", imagens: ["Kuromi Vampira.jpg"], preco: 12.90 },
    { nome: "Kyle South Park", imagens: ["Kyle South Park.jpg"], preco: 10.00 },

    { nome: "Marca Páginas Gatinho", imagens: ["Marca Páginas Gatinho.jpg"], preco: 8.90 },
    { nome: "Marca Páginas Ghost Face", imagens: ["Marca Páginas Ghost Face.jpg"], preco: 15.00 },
    { nome: "Marca Páginas Hello Kitty", imagens: ["Marca Páginas Hello Kitty.jpg"], preco: 15.00 },
    { nome: "Marca Páginas Noite Estrelada", imagens: ["Marca Páginas Noite Estrelada.jpg"], preco: 15.00 },

    { nome: "Obras de Arte", imagens: ["Obras de Arte.jpg"], preco: 10.00 },

    {
        nome: "Photo Card",
        imagens: [
            `${photoCardBase}.jpg`,
            `${photoCardBase} 2.jpg`,
            `${photoCardBase} 3.jpg`
        ],
        preco: 14.00,
        observacao: "A foto escolhida será enviada junto com o pedido."
    },

    { nome: "Pikachu", imagens: ["Pikachu.jpg"], preco: 10.00 },
    { nome: "Quarteto South Park", imagens: ["Quarteto South Park.jpg"], preco: 12.90 },
    { nome: "Snoop", imagens: ["Snoop.jpg"], preco: 10.00 },
    { nome: "Trio Monstros S.A", imagens: ["Trio Monstros S A.jpg"], preco: 12.90 }
];

let carrinho = [];

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// CONTADOR

function atualizarContador() {
    const contador = document.getElementById("contador-carrinho");

    const quantidade = carrinho.reduce(
        (total, item) => total + item.quantidade, 0
    );

    contador.textContent = quantidade;
}

// CARRINHO

function adicionarAoCarrinho(nomeProduto, fotoEscolhida = null) {
    const itemExistente = carrinho.find(item => item.nome === nomeProduto);

    if (itemExistente) {
        itemExistente.quantidade++;

        if (fotoEscolhida) {
            itemExistente.foto = fotoEscolhida;
        }
    } else {
        const produto = produtos.find(item => item.nome === nomeProduto);
        if (!produto) return;

        carrinho.push({
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1,
            observacao: produto.observacao || "",
            foto: fotoEscolhida
        });
    }

    atualizarCarrinho();
    abrirCarrinho();
}

function removerDoCarrinho(nomeProduto) {
    carrinho = carrinho.filter(item => item.nome !== nomeProduto);
    atualizarCarrinho();
}

function alterarQuantidade(nomeProduto, alteracao) {
    const item = carrinho.find(produto => produto.nome === nomeProduto);
    if (!item) return;

    item.quantidade += alteracao;

    if (item.quantidade <= 0) {
        removerDoCarrinho(nomeProduto);
        return;
    }

    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById("carrinho-itens");
    const totalElemento = document.getElementById("carrinho-total");
    const botaoFinalizar = document.getElementById("enviar-pedido");

    lista.innerHTML = "";
    atualizarContador();

    if (carrinho.length === 0) {
        lista.innerHTML = `
            <p class="carrinho-vazio">
                Seu carrinho está vazio! ♡<br>
                Que tal escolher algum produtinho?
            </p>
        `;

        totalElemento.textContent = formatarPreco(0);
        botaoFinalizar.disabled = true;
        return;
    }

    botaoFinalizar.disabled = false;

    carrinho.forEach(item => {
        const elemento = document.createElement("div");
        elemento.className = "carrinho-item";

        elemento.innerHTML = `
            <div class="carrinho-item-info">
                <h3>${item.nome}</h3>
                <p>${formatarPreco(item.preco * item.quantidade)}</p>
                <small>${formatarPreco(item.preco)} cada</small>
                ${item.observacao ? `<small>${item.observacao}</small>` : ""}
                ${item.nome === "Photo Card"
                    ? `<small>${item.foto ? "♡ Foto selecionada" : "⚠ Foto ainda não selecionada"}</small>`
                    : ""}
            </div>

            <div class="carrinho-item-controles">
                <button type="button" class="controle-quantidade"
                    data-acao="diminuir">−</button>

                <span class="quantidade-item">${item.quantidade}</span>

                <button type="button" class="controle-quantidade"
                    data-acao="aumentar">+</button>

                <button type="button" class="remover-item"
                    data-acao="remover">🗑</button>
            </div>
        `;

        elemento.querySelector('[data-acao="diminuir"]')
            .addEventListener("click", () => alterarQuantidade(item.nome, -1));

        elemento.querySelector('[data-acao="aumentar"]')
            .addEventListener("click", () => alterarQuantidade(item.nome, 1));

        elemento.querySelector('[data-acao="remover"]')
            .addEventListener("click", () => removerDoCarrinho(item.nome));

        lista.appendChild(elemento);
    });

    const total = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade, 0
    );

    totalElemento.textContent = formatarPreco(total);
}

// ABRIR E FECHAR CARRINHO

const carrinhoModal = document.getElementById("carrinho-modal");

function abrirCarrinho() {
    carrinhoModal.classList.add("ativo");
    carrinhoModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("carrinho-aberto");
}

function fecharCarrinho() {
    carrinhoModal.classList.remove("ativo");
    carrinhoModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("carrinho-aberto");
}

document.getElementById("abrir-carrinho").addEventListener("click", abrirCarrinho);
document.getElementById("fechar-carrinho").addEventListener("click", fecharCarrinho);
document.getElementById("fechar-carrinho-fundo").addEventListener("click", fecharCarrinho);
document.getElementById("continuar-comprando").addEventListener("click", fecharCarrinho);

// COPIAR PIX

document.getElementById("copiar-pix").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(PIX_KEY);
        alert("Chave Pix copiada! ♡");
    } catch {
        alert("Sua chave Pix é: " + PIX_KEY);
    }
});

// ENVIO DE FOTO PARA O CLOUDINARY

async function enviarFotoCloudinary(arquivo) {
    const tiposPermitidos = ["image/jpeg", "image/png", "image/webp"];

    if (!tiposPermitidos.includes(arquivo.type)) {
        throw new Error("Escolha uma imagem JPG, PNG ou WEBP.");
    }

    if (arquivo.size > 5 * 1024 * 1024) {
        throw new Error("A imagem deve ter no máximo 5 MB.");
    }

    const dados = new FormData();
    dados.append("file", arquivo);
    dados.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const resposta = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
            method: "POST",
            body: dados
        }
    );

    const resultado = await resposta.json();

    if (!resposta.ok || !resultado.secure_url) {
        console.error("Erro no Cloudinary:", resultado);
        throw new Error("Não foi possível enviar a foto. Tente novamente.");
    }

    return resultado.secure_url;
}

// ENVIAR PEDIDO PELO WHATSAPP

async function enviarPedido() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const photoCard = carrinho.find(item => item.nome === "Photo Card");

    if (photoCard && !photoCard.foto) {
        alert("Você precisa escolher a foto do Photo Card antes de finalizar!");
        fecharCarrinho();

        document.getElementById("grade-produtos")
            .scrollIntoView({ behavior: "smooth" });

        return;
    }

    // Abre uma janela imediatamente para evitar bloqueio do navegador
    const janelaWhatsApp = window.open("about:blank", "_blank");

    const botaoFinalizar = document.getElementById("enviar-pedido");
    const textoOriginal = botaoFinalizar.textContent;

    botaoFinalizar.disabled = true;
    botaoFinalizar.textContent = "Enviando foto... ♡";

    try {
        let linkFoto = "";

        if (photoCard && photoCard.foto) {
            linkFoto = await enviarFotoCloudinary(photoCard.foto);
        }

        const total = carrinho.reduce(
            (soma, item) => soma + item.preco * item.quantidade, 0
        );

        const listaProdutos = carrinho.map(item => {
            let texto = `• ${item.nome} x${item.quantidade} - ${formatarPreco(item.preco * item.quantidade)}`;

            if (item.nome === "Photo Card" && linkFoto) {
                texto += `\n  Foto escolhida: ${linkFoto}`;
            }

            if (item.observacao) {
                texto += `\n  OBS: ${item.observacao}`;
            }

            return texto;
        }).join("\n");

        const mensagem =
`♡ Olá! Quero fazer um pedido na Pixilly!

MEU PEDIDO:

${listaProdutos}

-------------------------
TOTAL: ${formatarPreco(total)}
-------------------------

Minha forma de pagamento será Pix.

Gostaria de confirmar meu pedido. Obrigada! ♡`;

        const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

        if (janelaWhatsApp) {
            janelaWhatsApp.location.href = link;
        } else {
            window.location.href = link;
        }

    } catch (erro) {
        if (janelaWhatsApp) janelaWhatsApp.close();

        alert(erro.message || "Ocorreu um erro ao enviar o pedido.");
    } finally {
        botaoFinalizar.disabled = false;
        botaoFinalizar.textContent = textoOriginal;
    }
}

document.getElementById("enviar-pedido")
    .addEventListener("click", enviarPedido);

// VISUALIZADOR DE FOTOS

const visualizador = document.createElement("div");
visualizador.className = "visualizador";
visualizador.setAttribute("aria-hidden", "true");

visualizador.innerHTML = `
    <button class="visualizador-fechar" type="button">×</button>
    <button class="visualizador-seta visualizador-anterior" type="button">‹</button>

    <div class="visualizador-conteudo">
        <img class="visualizador-imagem" src="" alt="">
        <p class="visualizador-nome"></p>
        <p class="visualizador-contador"></p>
    </div>

    <button class="visualizador-seta visualizador-proxima" type="button">›</button>
`;

document.body.appendChild(visualizador);

const imagemAmpliada = visualizador.querySelector(".visualizador-imagem");
const nomeAmpliado = visualizador.querySelector(".visualizador-nome");
const contadorAmpliado = visualizador.querySelector(".visualizador-contador");

let produtoVisualizado = null;
let indiceImagemVisualizada = 0;

function abrirVisualizador(produto, indice = 0) {
    produtoVisualizado = produto;
    indiceImagemVisualizada = indice;
    atualizarVisualizador();

    visualizador.classList.add("ativo");
    visualizador.setAttribute("aria-hidden", "false");
    document.body.classList.add("visualizador-aberto");
}

function atualizarVisualizador() {
    if (!produtoVisualizado) return;

    imagemAmpliada.src = `Catalogos/${produtoVisualizado.imagens[indiceImagemVisualizada]}`;
    imagemAmpliada.alt = produtoVisualizado.nome;
    nomeAmpliado.textContent = produtoVisualizado.nome;

    contadorAmpliado.textContent =
        produtoVisualizado.imagens.length > 1
            ? `${indiceImagemVisualizada + 1} de ${produtoVisualizado.imagens.length}`
            : "";
}

function fecharVisualizador() {
    visualizador.classList.remove("ativo");
    visualizador.setAttribute("aria-hidden", "true");
    document.body.classList.remove("visualizador-aberto");
}

function mudarImagemVisualizada(direcao) {
    if (!produtoVisualizado) return;

    const total = produtoVisualizado.imagens.length;
    indiceImagemVisualizada =
        (indiceImagemVisualizada + direcao + total) % total;

    atualizarVisualizador();
}

visualizador.querySelector(".visualizador-fechar")
    .addEventListener("click", fecharVisualizador);

visualizador.querySelector(".visualizador-anterior")
    .addEventListener("click", () => mudarImagemVisualizada(-1));

visualizador.querySelector(".visualizador-proxima")
    .addEventListener("click", () => mudarImagemVisualizada(1));

visualizador.addEventListener("click", evento => {
    if (evento.target === visualizador) fecharVisualizador();
});

document.addEventListener("keydown", evento => {
    if (!visualizador.classList.contains("ativo")) return;

    if (evento.key === "Escape") fecharVisualizador();
    if (evento.key === "ArrowRight") mudarImagemVisualizada(1);
    if (evento.key === "ArrowLeft") mudarImagemVisualizada(-1);
});

// GALERIA DOS PRODUTOS

function criarGaleria(produto) {
    const galeria = document.createElement("div");
    galeria.classList.add("produto-galeria");

    const imagem = document.createElement("img");
    imagem.classList.add("produto-imagem");
    imagem.src = `Catalogos/${produto.imagens[0]}`;
    imagem.alt = produto.nome;
    imagem.tabIndex = 0;
    imagem.setAttribute("role", "button");
    imagem.setAttribute("aria-label", `Ampliar foto de ${produto.nome}`);

    let imagemAtual = 0;
    let toqueInicial = 0;

    imagem.addEventListener("click", () => {
        abrirVisualizador(produto, imagemAtual);
    });

    imagem.addEventListener("keydown", evento => {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            abrirVisualizador(produto, imagemAtual);
        }
    });

    imagem.addEventListener("touchstart", evento => {
        toqueInicial = evento.changedTouches[0].screenX;
    }, { passive: true });

    imagem.addEventListener("touchend", evento => {
        if (produto.imagens.length <= 1) return;

        const toqueFinal = evento.changedTouches[0].screenX;
        const diferenca = toqueFinal - toqueInicial;

        if (Math.abs(diferenca) > 40) {
            mostrarImagem(imagemAtual + (diferenca < 0 ? 1 : -1));
        }
    }, { passive: true });

    imagem.onerror = function () {
        this.alt = `Imagem não encontrada: ${produto.imagens[0]}`;
    };

    galeria.appendChild(imagem);

    if (produto.imagens.length > 1) {
        const anterior = document.createElement("button");
        anterior.className = "galeria-seta galeria-anterior";
        anterior.type = "button";
        anterior.textContent = "‹";
        anterior.setAttribute("aria-label", "Foto anterior");

        const proxima = document.createElement("button");
        proxima.className = "galeria-seta galeria-proxima";
        proxima.type = "button";
        proxima.textContent = "›";
        proxima.setAttribute("aria-label", "Próxima foto");

        const indicadores = document.createElement("div");
        indicadores.className = "galeria-indicadores";

        const pontos = [];

        function mostrarImagem(indice) {
            imagemAtual = (indice + produto.imagens.length) % produto.imagens.length;

            imagem.src = `Catalogos/${produto.imagens[imagemAtual]}`;
            imagem.alt = `${produto.nome}, foto ${imagemAtual + 1}`;

            pontos.forEach((ponto, i) => {
                ponto.classList.toggle("ativo", i === imagemAtual);
            });
        }

        produto.imagens.forEach((arquivo, indice) => {
            const ponto = document.createElement("button");
            ponto.className = "galeria-ponto";
            ponto.type = "button";
            ponto.setAttribute("aria-label", `Ver foto ${indice + 1}`);

            ponto.addEventListener("click", () => mostrarImagem(indice));

            pontos.push(ponto);
            indicadores.appendChild(ponto);
        });

        anterior.addEventListener("click", () => mostrarImagem(imagemAtual - 1));
        proxima.addEventListener("click", () => mostrarImagem(imagemAtual + 1));

        galeria.appendChild(anterior);
        galeria.appendChild(proxima);
        galeria.appendChild(indicadores);

        mostrarImagem(0);
    }

    return galeria;
}

// MOSTRAR PRODUTOS

function mostrarProdutos() {
    const grade = document.getElementById("grade-produtos");
    grade.innerHTML = "";

    produtos.forEach(produto => {
        const card = document.createElement("article");
        card.classList.add("produto-card");

        const galeria = criarGaleria(produto);

        const informacoes = document.createElement("div");
        informacoes.classList.add("produto-info");

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const preco = document.createElement("p");
        preco.classList.add("preco");
        preco.textContent = formatarPreco(produto.preco);

        // CAMPO DE FOTO EXCLUSIVO DO PHOTO CARD
        let campoFoto = null;
        let arquivoPhotoCard = null;

        if (produto.nome === "Photo Card") {
            const areaFoto = document.createElement("div");
            areaFoto.style.margin = "12px 0";
            areaFoto.style.textAlign = "center";

            const textoFoto = document.createElement("p");
            textoFoto.textContent = "Escolha a foto que deseja colocar no seu Photo Card ♡";
            textoFoto.style.fontSize = "13px";
            textoFoto.style.marginBottom = "8px";

            campoFoto = document.createElement("input");
            campoFoto.type = "file";
            campoFoto.accept = "image/jpeg,image/png,image/webp";
            campoFoto.id = "foto-photo-card";
            campoFoto.style.width = "100%";
            campoFoto.style.fontSize = "12px";

            const preview = document.createElement("img");
            preview.alt = "Prévia da foto escolhida";
            preview.style.display = "none";
            preview.style.width = "100%";
            preview.style.maxWidth = "150px";
            preview.style.maxHeight = "150px";
            preview.style.objectFit = "contain";
            preview.style.margin = "10px auto";
            preview.style.borderRadius = "10px";

            const aviso = document.createElement("small");
            aviso.textContent = "JPG, PNG ou WEBP • Até 5 MB";
            aviso.style.display = "block";
            aviso.style.fontSize = "11px";
            aviso.style.marginTop = "5px";

            campoFoto.addEventListener("change", () => {
                const arquivo = campoFoto.files[0];

                arquivoPhotoCard = null;
                preview.style.display = "none";

                if (!arquivo) return;

                const tiposPermitidos = [
                    "image/jpeg",
                    "image/png",
                    "image/webp"
                ];

                if (!tiposPermitidos.includes(arquivo.type)) {
                    alert("Escolha uma imagem JPG, PNG ou WEBP.");
                    campoFoto.value = "";
                    return;
                }

                if (arquivo.size > 5 * 1024 * 1024) {
                    alert("A imagem deve ter no máximo 5 MB.");
                    campoFoto.value = "";
                    return;
                }

                arquivoPhotoCard = arquivo;

                const enderecoTemporario = URL.createObjectURL(arquivo);
                preview.src = enderecoTemporario;
                preview.style.display = "block";

                preview.onload = () => URL.revokeObjectURL(enderecoTemporario);
            });

            areaFoto.appendChild(textoFoto);
            areaFoto.appendChild(campoFoto);
            areaFoto.appendChild(preview);
            areaFoto.appendChild(aviso);

            informacoes.appendChild(nome);
            informacoes.appendChild(preco);
            informacoes.appendChild(areaFoto);

            const botao = document.createElement("button");
            botao.classList.add("botao-produto");
            botao.type = "button";
            botao.textContent = "Adicionar ao carrinho ♡";

            botao.addEventListener("click", () => {
                if (!arquivoPhotoCard) {
                    alert("Escolha a foto desejada antes de adicionar o Photo Card ao carrinho! ♡");
                    campoFoto.click();
                    return;
                }

                adicionarAoCarrinho(produto.nome, arquivoPhotoCard);
            });

            informacoes.appendChild(botao);
        } else {
            const botao = document.createElement("button");
            botao.classList.add("botao-produto");
            botao.type = "button";
            botao.textContent = "Adicionar ao carrinho ♡";

            botao.addEventListener("click", () => {
                adicionarAoCarrinho(produto.nome);
            });

            informacoes.appendChild(nome);
            informacoes.appendChild(preco);
            informacoes.appendChild(botao);
        }

        card.appendChild(galeria);
        card.appendChild(informacoes);

        grade.appendChild(card);
    });
}

// PRÉ-VISUALIZAÇÃO DAS FOTOS DA ENCOMENDA PERSONALIZADA

const campoFotos = document.getElementById("fotos-encomenda");
const previewFotos = document.getElementById("preview-fotos");

campoFotos.addEventListener("change", () => {
    previewFotos.innerHTML = "";

    Array.from(campoFotos.files).forEach(arquivo => {
        if (!arquivo.type.startsWith("image/")) return;

        const item = document.createElement("div");
        item.classList.add("preview-item");

        const imagem = document.createElement("img");
        const enderecoTemporario = URL.createObjectURL(arquivo);

        imagem.src = enderecoTemporario;
        imagem.alt = arquivo.name;
        imagem.onload = () => URL.revokeObjectURL(enderecoTemporario);

        const nome = document.createElement("p");
        nome.textContent = arquivo.name;

        item.appendChild(imagem);
        item.appendChild(nome);
        previewFotos.appendChild(item);
    });
});

// ENVIAR ENCOMENDA PERSONALIZADA

const formulario = document.getElementById("form-encomenda");

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const nome = document.getElementById("nome-cliente").value.trim();
    const tamanho = document.querySelector('input[name="tamanho"]:checked');
    const observacoes = document.getElementById("observacoes").value.trim();
    const fotos = Array.from(campoFotos.files);

    if (!nome || !tamanho) {
        alert("Preencha seu nome e escolha o tamanho da encomenda.");
        return;
    }

    const nomesFotos = fotos.length
        ? fotos.map(foto => `- ${foto.name}`).join("\n")
        : "Nenhuma foto selecionada.";

    const mensagem =
`♡ Oi! Quero fazer uma encomenda personalizada na Pixilly!

Nome: ${nome}

Tamanho escolhido: ${tamanho.value}

Fotos de referência:
${nomesFotos}

Observações:
${observacoes || "Nenhuma observação."}

Vou enviar as fotos selecionadas aqui na conversa. Obrigada! ♡`;

    const link =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");
});

// INICIALIZAR

mostrarProdutos();
atualizarCarrinho();

console.log(`Bem-vindo à Pixilly! ♡ ${produtos.length} produtos carregados.`);
