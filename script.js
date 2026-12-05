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
    { nome: "Cartman South Park", imagens: ["Cartman South Park.jpg"], preco: 12.9 },
    { nome: "Charmander", imagens: ["Charmander.jpg"], preco: 12.9 },
    { nome: "Coraline", imagens: ["Coraline.jpg"], preco: 12.9 },
    { nome: "Deadpool e Rainbow Dash", imagens: ["Deadpool e Rainbow Dash.png"], preco: 15.9 },
    { nome: "Duplinha Amigos Toy Story", imagens: ["Duplinha Amigos Toy Story.jpg"], preco: 20 },
    { nome: "Duplinha Spider Man", imagens: ["Duplinha Spider Man.jpg"], preco: 12.9 },
    { nome: "Gatinha Marrie", imagens: ["Gatinha Marrie.jpg"], preco: 15.9 },
    { nome: "Gatinho Bananinha", imagens: ["Gatinho Bananinha.jpg"], preco: 12.9 },
    { nome: "Gatinho com Florzinha", imagens: ["Gatinho com Florzinha.jpg"], preco: 12.9 },
    { nome: "Gatinho Moranguinho", imagens: ["Gatinho Moranguinho.jpg"], preco: 15 },
    { nome: "Hello Kitty Musculosa", imagens: ["Hello Kitty Musculosa.jpg"], preco: 14 },
    {
        nome: "Hello Kitty Praiana",
        imagens: ["Hello Kitty Praiana.jpg", "Hello Kitty Praiana 2.jpg"],
        preco: 16.9
    },
    { nome: "Hello Kitty Tradicional", imagens: ["Hello Kitty Tradicional.jpg"], preco: 12.9 },
    { nome: "Hello Kitty Bruxinha", imagens: ["Hello Kitty Bruxinha.jpg"], preco: 15 },
    { nome: "Kenny South Park", imagens: ["Kenny South Park.jpg"], preco: 12.9 },
    {
        nome: "Kit Casal Hello Kitty e Homem-Aranha",
        imagens: ["Kit Casal Hello Kitty e Homem Aranha.jpg"],
        preco: 20
    },
    { nome: "Kuromi Tradicional", imagens: ["Kuromi Tradicional.jpg"], preco: 12.9 },
    { nome: "Kuromi Vampira", imagens: ["Kuromi Vampira.jpg"], preco: 15 },
    { nome: "Kyle South Park", imagens: ["Kyle South Park.jpg"], preco: 12.9 },
    { nome: "Marca Páginas Gatinho", imagens: ["Marca Páginas Gatinho.jpg"], preco: 20 },
    { nome: "Marca Páginas Ghost Face", imagens: ["Marca Páginas Ghost Face.jpg"], preco: 20 },
    { nome: "Marca Páginas Hello Kitty", imagens: ["Marca Páginas Hello Kitty.jpg"], preco: 20 },
    { nome: "Marca Páginas Noite Estrelada", imagens: ["Marca Páginas Noite Estrelada.jpg"], preco: 20 },
    { nome: "Obras de Arte", imagens: ["Obras de Arte.jpg"], preco: 12.9 },
    {
        nome: "Photo Card",
        imagens: [
            `${photoCardBase}.jpg`,
            `${photoCardBase} 2.jpg`,
            `${photoCardBase} 3.jpg`
        ],
        preco: 16,
        observacao: "A foto escolhida será enviada junto com o pedido."
    },
    { nome: "Pikachu", imagens: ["Pikachu.jpg"], preco: 12.9 },
    { nome: "Quarteto South Park", imagens: ["Quarteto South Park.jpg"], preco: 15 },
    { nome: "Snoop", imagens: ["Snoop.jpg"], preco: 12.9 },
    { nome: "Trio Monstros S.A", imagens: ["Trio Monstros S A.jpg"], preco: 15 }
];

let carrinho = [];

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// =================================
// CLOUDINARY
// =================================

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"];
const TAMANHO_MAXIMO = 5 * 1024 * 1024;
const LIMITE_FOTOS_ENCOMENDA = 10;

function validarFoto(arquivo) {
    if (!TIPOS_PERMITIDOS.includes(arquivo.type)) {
        throw new Error(`A imagem "${arquivo.name}" precisa estar em JPG, PNG ou WEBP.`);
    }

    if (arquivo.size > TAMANHO_MAXIMO) {
        throw new Error(`A imagem "${arquivo.name}" ultrapassa o limite de 5 MB.`);
    }
}

async function enviarFotoCloudinary(arquivo) {
    validarFoto(arquivo);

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
        throw new Error("Não foi possível enviar uma das fotos. Tente novamente.");
    }

    return resultado.secure_url;
}

// =================================
// CONTADOR DO CARRINHO
// =================================

function atualizarContador() {
    const contador = document.getElementById("contador-carrinho");

    const quantidade = carrinho.reduce(
        (total, item) => total + item.quantidade,
        0
    );

    contador.textContent = quantidade;
}

// =================================
// ADICIONAR AO CARRINHO
// =================================

function adicionarAoCarrinho(nomeProduto, fotoEscolhida = null) {
    const produto = produtos.find(item => item.nome === nomeProduto);
    if (!produto) return;

    let itemExistente = carrinho.find(item => item.nome === nomeProduto);

    if (nomeProduto === "Photo Card") {
        if (!fotoEscolhida) return;

        if (itemExistente) {
            itemExistente.fotos.push(fotoEscolhida);
            itemExistente.quantidade++;
        } else {
            carrinho.push({
                nome: produto.nome,
                preco: produto.preco,
                quantidade: 1,
                observacao: produto.observacao || "",
                fotos: [fotoEscolhida]
            });
        }
    } else {
        if (itemExistente) {
            itemExistente.quantidade++;
        } else {
            carrinho.push({
                nome: produto.nome,
                preco: produto.preco,
                quantidade: 1,
                observacao: produto.observacao || "",
                fotos: []
            });
        }
    }

    atualizarCarrinho();
    abrirCarrinho();
}

// =================================
// REMOVER E ALTERAR QUANTIDADE
// =================================

function removerDoCarrinho(nomeProduto) {
    carrinho = carrinho.filter(item => item.nome !== nomeProduto);
    atualizarCarrinho();
}

function alterarQuantidade(nomeProduto, alteracao) {
    const item = carrinho.find(produto => produto.nome === nomeProduto);
    if (!item) return;

    if (nomeProduto === "Photo Card" && alteracao > 0) {
        alert("Para adicionar outro Photo Card, escolha outra foto no catálogo. ♡");
        return;
    }

    item.quantidade += alteracao;

    if (nomeProduto === "Photo Card" && alteracao < 0) {
        item.fotos.pop();
    }

    if (item.quantidade <= 0) {
        removerDoCarrinho(nomeProduto);
        return;
    }

    atualizarCarrinho();
}

// =================================
// ATUALIZAR CARRINHO
// =================================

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

        const fotoInfo = item.nome === "Photo Card"
            ? `<small>♡ ${item.fotos.length} foto(s) selecionada(s)</small>`
            : "";

        elemento.innerHTML = `
            <div class="carrinho-item-info">
                <h3>${item.nome}</h3>
                <p>${formatarPreco(item.preco * item.quantidade)}</p>
                <small>${formatarPreco(item.preco)} cada</small>
                ${item.observacao ? `<small>${item.observacao}</small>` : ""}
                ${fotoInfo}
            </div>

            <div class="carrinho-item-controles">
                <button type="button" class="controle-quantidade"
                    data-acao="diminuir">−</button>

                <span class="quantidade-item">${item.quantidade}</span>

                <button type="button" class="controle-quantidade"
                    data-acao="aumentar"
                    ${item.nome === "Photo Card" ? "disabled" : ""}>+</button>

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
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    totalElemento.textContent = formatarPreco(total);
}

// =================================
// ABRIR E FECHAR CARRINHO
// =================================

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

document.getElementById("abrir-carrinho")
    .addEventListener("click", abrirCarrinho);

document.getElementById("fechar-carrinho")
    .addEventListener("click", fecharCarrinho);

document.getElementById("fechar-carrinho-fundo")
    .addEventListener("click", fecharCarrinho);

document.getElementById("continuar-comprando")
    .addEventListener("click", fecharCarrinho);

// =================================
// COPIAR PIX
// =================================

document.getElementById("copiar-pix").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(PIX_KEY);
        alert("Chave Pix copiada! ♡");
    } catch {
        alert("Sua chave Pix é: " + PIX_KEY);
    }
});

// =================================
// WHATSAPP
// =================================

function abrirWhatsApp(mensagem, janela) {
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

    if (janela && !janela.closed) {
        janela.location.href = link;
    } else {
        window.location.href = link;
    }
}

// =================================
// ENVIAR PEDIDO DO CARRINHO
// =================================

async function enviarPedido() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const photoCard = carrinho.find(item => item.nome === "Photo Card");

    if (photoCard && photoCard.fotos.length !== photoCard.quantidade) {
        alert("Confira as fotos dos seus Photo Cards antes de finalizar.");
        return;
    }

    const janelaWhatsApp = window.open("about:blank", "_blank");

    const botaoFinalizar = document.getElementById("enviar-pedido");
    const textoOriginal = botaoFinalizar.textContent;

    botaoFinalizar.disabled = true;
    botaoFinalizar.textContent = "Enviando fotos... ♡";

    try {
        const linksPhotoCard = [];

        if (photoCard) {
            for (const foto of photoCard.fotos) {
                const link = await enviarFotoCloudinary(foto);
                linksPhotoCard.push(link);
            }
        }

        const total = carrinho.reduce(
            (soma, item) => soma + item.preco * item.quantidade,
            0
        );

        const listaProdutos = carrinho.map(item => {
            let texto =
                `• ${item.nome} x${item.quantidade} - ${formatarPreco(item.preco * item.quantidade)}`;

            if (item.nome === "Photo Card") {
                linksPhotoCard.forEach((link, indice) => {
                    texto += `\n  Foto ${indice + 1}: ${link}`;
                });
            }

            if (item.observacao) {
                texto += `\n  OBS: ${item.observacao}`;
            }

            return texto;
        }).join("\n\n");

        const mensagem =
`♡ Olá! Quero fazer um pedido na Pixilly!

MEU PEDIDO:

${listaProdutos}

-------------------------
TOTAL: ${formatarPreco(total)}
-------------------------

Minha forma de pagamento será Pix.

Gostaria de confirmar meu pedido. Obrigada! ♡`;

        abrirWhatsApp(mensagem, janelaWhatsApp);

    } catch (erro) {
        if (janelaWhatsApp) janelaWhatsApp.close();
        alert(erro.message || "Ocorreu um erro ao enviar as fotos.");
    } finally {
        botaoFinalizar.disabled = false;
        botaoFinalizar.textContent = textoOriginal;
    }
}

document.getElementById("enviar-pedido")
    .addEventListener("click", enviarPedido);

// =================================
// VISUALIZADOR DE FOTOS
// =================================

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

    imagemAmpliada.src =
        `Catalogos/${produtoVisualizado.imagens[indiceImagemVisualizada]}`;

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

// =================================
// GALERIA DOS PRODUTOS
// =================================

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
            imagemAtual =
                (indice + produto.imagens.length) % produto.imagens.length;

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

// =================================
// MOSTRAR PRODUTOS
// =================================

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

        informacoes.appendChild(nome);
        informacoes.appendChild(preco);

        if (produto.nome === "Photo Card") {
            const areaFoto = document.createElement("div");
            areaFoto.style.margin = "12px 0";
            areaFoto.style.textAlign = "center";

            const campoFoto = document.createElement("input");
            campoFoto.type = "file";
            campoFoto.accept = "image/jpeg,image/png,image/webp";
            campoFoto.id = "foto-photo-card";
            campoFoto.style.display = "none";

            const botaoSelecionarFoto = document.createElement("button");
            botaoSelecionarFoto.type = "button";
            botaoSelecionarFoto.textContent = "Selecionar foto";
            botaoSelecionarFoto.style.background = "#f4a6c8";
            botaoSelecionarFoto.style.color = "#ffffff";
            botaoSelecionarFoto.style.border = "none";
            botaoSelecionarFoto.style.borderRadius = "20px";
            botaoSelecionarFoto.style.padding = "10px 22px";
            botaoSelecionarFoto.style.fontSize = "14px";
            botaoSelecionarFoto.style.fontWeight = "600";
            botaoSelecionarFoto.style.cursor = "pointer";
            botaoSelecionarFoto.style.transition = "0.2s";

            botaoSelecionarFoto.addEventListener("mouseenter", () => {
                botaoSelecionarFoto.style.background = "#e98bb7";
            });

            botaoSelecionarFoto.addEventListener("mouseleave", () => {
                botaoSelecionarFoto.style.background = "#f4a6c8";
            });

            botaoSelecionarFoto.addEventListener("click", () => {
                campoFoto.click();
            });

            const preview = document.createElement("img");
            preview.alt = "Prévia da foto escolhida";
            preview.style.display = "none";
            preview.style.width = "100%";
            preview.style.maxWidth = "150px";
            preview.style.maxHeight = "150px";
            preview.style.objectFit = "contain";
            preview.style.margin = "10px auto";
            preview.style.borderRadius = "10px";

            let arquivoPhotoCard = null;

            campoFoto.addEventListener("change", () => {
                const arquivo = campoFoto.files[0];

                arquivoPhotoCard = null;
                preview.style.display = "none";

                if (!arquivo) return;

                try {
                    validarFoto(arquivo);
                } catch (erro) {
                    alert(erro.message);
                    campoFoto.value = "";
                    return;
                }

                arquivoPhotoCard = arquivo;

                const enderecoTemporario = URL.createObjectURL(arquivo);
                preview.src = enderecoTemporario;
                preview.style.display = "block";

                preview.onload = () => URL.revokeObjectURL(enderecoTemporario);
            });

            areaFoto.appendChild(botaoSelecionarFoto);
            areaFoto.appendChild(campoFoto);
            areaFoto.appendChild(preview);

            informacoes.appendChild(areaFoto);

            const botao = document.createElement("button");
            botao.classList.add("botao-produto");
            botao.type = "button";
            botao.textContent = "Adicionar ao carrinho ♡";

            botao.addEventListener("click", () => {
                if (!arquivoPhotoCard) {
                    alert("Selecione a foto desejada antes de adicionar o Photo Card! ♡");
                    campoFoto.click();
                    return;
                }

                adicionarAoCarrinho(produto.nome, arquivoPhotoCard);

                arquivoPhotoCard = null;
                campoFoto.value = "";
                preview.style.display = "none";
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

            informacoes.appendChild(botao);
        }

        card.appendChild(galeria);
        card.appendChild(informacoes);
        grade.appendChild(card);
    });
}

// =================================
// PRÉVIA DAS FOTOS PERSONALIZADAS
// =================================

const campoFotos = document.getElementById("fotos-encomenda");
const previewFotos = document.getElementById("preview-fotos");

campoFotos.addEventListener("change", () => {
    previewFotos.innerHTML = "";

    const arquivos = Array.from(campoFotos.files);

    if (arquivos.length > LIMITE_FOTOS_ENCOMENDA) {
        alert(`Você pode selecionar até ${LIMITE_FOTOS_ENCOMENDA} fotos.`);
        campoFotos.value = "";
        return;
    }

    try {
        arquivos.forEach(validarFoto);
    } catch (erro) {
        alert(erro.message);
        campoFotos.value = "";
        return;
    }

    arquivos.forEach(arquivo => {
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

// =================================
// ENCOMENDA PERSONALIZADA
// =================================

const formulario = document.getElementById("form-encomenda");

formulario.addEventListener("submit", async evento => {
    evento.preventDefault();

    const nome = document.getElementById("nome-cliente").value.trim();
    const tamanho = document.querySelector('input[name="tamanho"]:checked');
    const observacoes = document.getElementById("observacoes").value.trim();
    const fotos = Array.from(campoFotos.files);

    if (!nome || !tamanho) {
        alert("Preencha seu nome e escolha o tamanho da encomenda.");
        return;
    }

    if (fotos.length > LIMITE_FOTOS_ENCOMENDA) {
        alert(`Você pode enviar até ${LIMITE_FOTOS_ENCOMENDA} fotos.`);
        return;
    }

    try {
        fotos.forEach(validarFoto);
    } catch (erro) {
        alert(erro.message);
        return;
    }

    const botao = formulario.querySelector('button[type="submit"]');
    const textoOriginal = botao.textContent;

    const janelaWhatsApp = window.open("about:blank", "_blank");

    botao.disabled = true;
    botao.textContent = "Enviando suas fotos... ♡";

    try {
        const linksFotos = [];

        for (const foto of fotos) {
            const link = await enviarFotoCloudinary(foto);
            linksFotos.push(link);
        }

        const textoFotos = linksFotos.length
            ? linksFotos.map((link, indice) =>
                `Foto ${indice + 1}: ${link}`
            ).join("\n")
            : "Nenhuma foto selecionada.";

        const mensagem =
`♡ Oi! Quero fazer uma encomenda personalizada na Pixilly!

Nome: ${nome}

Tamanho escolhido: ${tamanho.value}

Fotos de referência:
${textoFotos}

Observações:
${observacoes || "Nenhuma observação."}

Obrigada! ♡`;

        abrirWhatsApp(mensagem, janelaWhatsApp);

    } catch (erro) {
        if (janelaWhatsApp) janelaWhatsApp.close();
        alert(erro.message || "Não foi possível enviar suas fotos.");
    } finally {
        botao.disabled = false;
        botao.textContent = textoOriginal;
    }
});

// =================================
// INICIALIZAR
// =================================

mostrarProdutos();
atualizarCarrinho();

console.log(`Bem-vindo à Pixilly! ♡ ${produtos.length} produtos carregados.`);