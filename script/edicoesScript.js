"use strict";

function AbrirPopup(){    
    const checkbox = hamburguerMenu.querySelector('.checkbox-toggle');
    checkbox.checked = false;

    const telaPreta = document.querySelector("#fundoPopup")
    const containerPopup = document.querySelector(".popupInscricao")
    const dataInicial = new Date("2026/08/24 00:00:00");
    const dataFinal   = new Date("2026/08/28 23:59:59");
    const agora = new Date;

    const estaNoIntervalo = agora >= dataInicial && agora <= dataFinal;
    if (estaNoIntervalo) {
        document.querySelector("#fundoPopup1").style.display = "flex";
    } else {
        document.querySelector("#fundoPopup2").style.display = "flex";
    }
}

function fecharPopup(){
    document.querySelector("#fundoPopup1").style.display = "none";
    document.querySelector("#fundoPopup2").style.display = "none";
}

function abrirInta(){
    fecharPopup();
    window.location.href = 'https://www.instagram.com/setecpoli/';
}


// 1. CONFIGURAÇÕES

const CONFIG = {
    caminhoJSON: "./dados/fotos_edicoes_setec.json",
    imagensPorCarregamento: 8,
    quantidadeCapasPreCarregadas: 1
};

const STORAGE_KEYS = {
    edicao: "setec_edicaoSelecionada",
    categoria: "setec_categoriaSelecionada",
    quantidade: "setec_imagensCarregadas",
    scroll: "setec_scrollPosition"
};

// 2. ELEMENTOS HTML

const elementos = {
    carrossel: document.querySelector("#containerCarrossel"),
    anterior: document.querySelector("#edicaoAnterior"),
    proxima: document.querySelector("#proximaEdicao"),

    galeria: document.querySelector("#galeriaImagens"),
    categorias: document.querySelector("#categoriasGaleria"),
    verMais: document.querySelector("#verMais")
};

// 3. ESTADO DA APLICAÇÃO

let edicoes = [];

let estado = {
    indiceEdicao: 0,
    categoria: "todas",
    imagensCarregadas: 0,
    imagensFiltradas: [],
    restaurando: false
};

// 4. INICIALIZAÇÃO

document.addEventListener("DOMContentLoaded", iniciarPagina);

async function iniciarPagina() {
    try {
        const caminhoJSON = new URL(
            CONFIG.caminhoJSON,
            document.baseURI
        );

        const resposta = await fetch(caminhoJSON);

        if (!resposta.ok) {
            throw new Error(`Erro HTTP ${resposta.status}`);
        }

        const dados = await resposta.json();

        if (!Array.isArray(dados.edicoes)) {
            throw new Error("Formato inválido do JSON.");
        }

        // Preenche a variável global utilizada pela galeria
        edicoes = dados.edicoes
            .filter(edicao => edicao && Number.isFinite(Number(edicao.ano)))
            .sort((a, b) => Number(b.ano) - Number(a.ano));

        if (edicoes.length === 0) {
            throw new Error("Nenhuma edição encontrada.");
        }

        restaurarEstado();

        // Inicializa os eventos dos botões
        criarEventos();

        // Atualiza a galeria
        atualizarGaleria();

        // O carrossel continua sendo inicializado
        // pela sua própria função
        iniciarCarrosselEdicoes();

    } catch (erro) {
        console.error("Erro ao inicializar a página:", erro);
    }

    const empresas = [
        { nome: "Andrade Guitierges", area: "Infraestrutura e construção", logo: "../assets/imagens/Logo_AG.png", link: "https://www.andradegutierrez.com.br/" },
        { nome: "Concremat", area: "Todas as áreas", logo: "../assets/imagens/concremat_logo.png", link: "https://www.concremat.com.br/" },
        { nome: "Tesis", area: "Construção Civil", logo: "../assets/imagens/intertek_tesis_logo_on-wht-rgb.png", link: "https://www.tesistpq.com.br/site/" },
        { nome: "MMF", area: "Infraestrutura e construção", logo: "../assets/imagens/MMF_logo.png", link: "https://mmfprojetos.com.br/" },
        { nome: "TETO", area: "Voluntariado em construção de moradias", logo: "../assets/imagens/TETO_logo.png", link: "https://br.techo.org/" },
        { nome: "FCTH", area: "Engenharia Hidráulica", logo: "../assets/imagens/FCTH_logo.jpg", link: "https://www.fcth.br/" },
        { nome: "IEME", area: "Estruturas e Desenvolvimento Urbano", logo: "../assets/imagens/IEME_logo.jpg", link: "https://iemebrasil.com.br/" },
        { nome: "O.L.G", area: "Estruturas e Infraestrutura Viária", logo: "../assets/imagens/OLG_logo.jpg", link: "https://www.olg-engenharia.com/" },
        { nome: "Ecourbis", area: "Saneamento e Gestão de Resíduos", logo: "../assets/imagens/ECOURBIS_logo.webp", link: "https://www.ecourbis.com.br/" },
        { nome: "Vital Engenharia", area: "Engenharia Ambiental e Gestão de Resíduos", logo: "../assets/imagens/vital_logo.png", link: "https://www.vitalambiental.com.br/" },
        { nome: "Jerônimo da Veiga", area: "Incorporação e Construção Imobiliária", logo: "../assets/imagens/jeronimo_logo.jpg", link: "https://jeronimodaveiga.com.br/" },
        { nome: "ABECE", area: "Engenharia Estrutural", logo: "../assets/imagens/abece_logo.jpg", link: "https://site.abece.com.br/" },
        { nome: "IBEE", area: "Engenharia Estrutural", logo: "../assets/imagens/ibee_logo.webp", link: "https://ibee.tec.br/" },
        { nome: "Enfil", area: "Engenharia Ambiental e Saneamento", logo: "../assets/imagens/enfil_logo.png", link: "https://enfil.com.br/pt/principal/" },
        { nome: "Tenda", area: "Construção Civil e Habitação Popular", logo: "../assets/imagens/tenda_logo.png", link: "https://tenda.com/" },
        { nome: "MRV", area: "Construção Civil e Incorporação Imobiliária", logo: "../assets/imagens/mrv_logo.png", link: "https://www.mrv.com.br/" },
        { nome: "Pacaembu Construtora", area: "Construção Civil e Habitação Popular", logo: "../assets/imagens/pacaembu_logo.png", link: "https://pacaembu.com/" },
        { nome: "Milplan", area: "Engenharia e Montagem Industrial", logo: "../assets/imagens/milplan_logo.png", link: "https://milplan.com.br/" },
        { nome: "Construide", area: "Voluntariado em construção de moradias", logo: "../assets/imagens/contruide_logo.avif", link: "https://www.construide.org/" },
        { nome: "Acciona", area: "Infraestrutura, Energia e Construção", logo: "../assets/imagens/acciona_logo.png", link: "https://www.acciona.com.br/" },
        { nome: "BTC", area: "Negócios, Finanças, Pricing e Modelagem", logo: "../assets/imagens/BTC_logo.png", link: "https://www.btcompany.com.br/" },
        { nome: "Gerdau", area: "Siderurgia e Produção de Aço", logo: "../assets/imagens/gerdau_logo.jpg", link: "https://www2.gerdau.com.br/" },
        { nome: "TPF", area: "Engenharia Consultiva e Infraestrutura", logo: "../assets/imagens/tpf_logo.png", link: "https://www.tpfengenharia.com.br/" },
        { nome: "Mecalor", area: "Engenharia Térmica e Refrigeração Industrial", logo: "../assets/imagens/mecalor_logo.jpg", link: "https://www.mecalor.com/" },
        { nome: "Arteris", area: "Concessões Rodoviárias e Infraestrutura", logo: "../assets/imagens/arteris_logo.png", link: "https://www.arteris.com.br/" },
        { nome: "Plaenge", area: "Construção Civil e Incorporação Imobiliária", logo: "../assets/imagens/plaenge_logo.png", link: "https://www.plaenge.com.br/" },
        { nome: "Racional", area: "Engenharia e Construção de Edificações", logo: "../assets/imagens/racional_logo.png", link: "https://racional.com/" },
        { nome: "ROHR", area: "Andaimes, Fôrmas e Escoramentos", logo: "../assets/imagens/rohr_logo.png", link: "https://rohr.com.br/" },
    ];

    const container = document.getElementById("containerEmpresas");

    if (container) {

        // Cria os cartões
        container.innerHTML = empresas.map(empresa => `
            <div class="cartao-empresa" onclick="window.open('${empresa.link}', '_blank', 'noopener,noreferrer')">
                <div class="logo-container">
                    <img src="${empresa.logo}" alt="Logo da ${empresa.nome}">
                </div>

                <div class="infos">
                    <h3>${empresa.nome}</h3>
                    <p>${empresa.area}</p>
                </div>
            </div>
        `).join("");

        // Configura o carrossel
        container.classList.add("carrosselEmpresas");

        // Cria os controles
        const controles = document.createElement("div");
        controles.className = "controlesEmpresas";

        controles.innerHTML = `
            <button class="botaoEmpresa anteriorEmpresa" aria-label="Empresas anteriores">
                &#10094;
            </button>

            <div class="indicadoresEmpresas">
                <span class="indicadorEmpresa ativo"></span>
                <span class="indicadorEmpresa"></span>
                <span class="indicadorEmpresa"></span>
                <span class="indicadorEmpresa"></span>
                <span class="indicadorEmpresa"></span>
                <span class="indicadorEmpresa"></span>
                <span class="indicadorEmpresa"></span>
                <span class="indicadorEmpresa"></span>
                <span class="indicadorEmpresa"></span>
            </div>

            <button class="botaoEmpresa proximaEmpresa" aria-label="Próximas empresas">
                &#10095;
            </button>
        `;

        container.insertAdjacentElement("afterend", controles);

        const botaoAnterior = controles.querySelector(".anteriorEmpresa");
        const botaoProxima = controles.querySelector(".proximaEmpresa");
        const indicadores = controles.querySelectorAll(".indicadorEmpresa");

        // Navegação
        function moverCarrossel(direcao) {

            const cartao = container.querySelector(".cartao-empresa");

            if (!cartao) return;

            const distancia = cartao.offsetWidth + 24;

            container.scrollBy({
                left: distancia * direcao,
                behavior: "smooth"
            });
        }

        botaoAnterior.addEventListener("click", () => moverCarrossel(-1));
        botaoAnterior.disabled = false;
        botaoProxima.addEventListener("click", () => moverCarrossel(1));

        function atualizarControles() {
            const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);

            const noInicio = container.scrollLeft <= empresas.length;
            const noFim = container.scrollLeft >= maxScroll - 5;

            botaoAnterior.disabled = noInicio;
            botaoProxima.disabled = noFim;

            const progresso = maxScroll > 0 ? container.scrollLeft / maxScroll : 0;
            const indice = Math.min(
                indicadores.length - 1,
                Math.round(progresso * (indicadores.length - 1))
            );

            indicadores.forEach((indicador, i) => {
                indicador.classList.toggle("ativo", i === indice);
            });
        }

        container.addEventListener("scroll", atualizarControles);

        atualizarControles();

    } else {
        console.error("A div com ID 'containerEmpresas' não foi encontrada no HTML.");
    }
}

async function iniciarCarrosselEdicoes() {
    const container = document.getElementById("containerCarrossel");
    const botaoAnterior = document.getElementById("edicaoAnterior");
    const botaoProxima = document.getElementById("proximaEdicao");

    if (!container || !botaoAnterior || !botaoProxima) {
        console.warn("Carrossel de edições: elementos HTML não encontrados.");
        return;
    }

    let indiceAtual = estado.indiceEdicao;

    // Busca o JSON a partir da localização da página HTML.
    try {
        const caminhoJSON = new URL("./dados/fotos_edicoes_setec.json", document.baseURI);
        const resposta = await fetch(caminhoJSON);

        if (!resposta.ok) {
            throw new Error(`Erro HTTP ${resposta.status} ao buscar ${caminhoJSON}`);
        }

        const dados = await resposta.json();

        if (!Array.isArray(dados.edicoes)) {
            throw new Error("O JSON precisa possuir uma propriedade 'edicoes' em formato de lista.");
        }

        edicoes = dados.edicoes
            .filter(edicao => edicao && Number.isFinite(Number(edicao.ano)))
            .sort((a, b) => Number(b.ano) - Number(a.ano));
        if (edicoes.length === 0) {
            throw new Error("Nenhuma edição válida foi encontrada no JSON.");
        }

    } catch (erro) {
        console.error("Não foi possível carregar as edições:", erro);

        container.innerHTML = `
            <p class="erroCarrossel">
                Não foi possível carregar as edições. Tente novamente mais tarde.
            </p>
        `;

        botaoAnterior.hidden = true;
        botaoProxima.hidden = true;
        return;
    }

    // Cria a estrutura visual de cada card.
    function criarCard(edicao, posicao) {
        const card = document.createElement("article");
        card.className = `cardEdicao ${posicao}`;

        const capaURL = edicao.capa?.url || "";
        const capaAlt = edicao.capa?.alt || `Imagem da ${edicao.titulo || "edição"}`;

        if (capaURL) {
            card.style.backgroundImage =
                `linear-gradient(to right, #3a1367 2%,rgba(123, 44, 191, 0)), url("${capaURL}")`;
        }

        card.setAttribute("aria-label", edicao.titulo || `SeTEC ${edicao.id}`);

        card.innerHTML = `
            <div class="conteudoCardEdicao">
                <span class="numeroEdicao">
                    ${edicao.titulo || `SeTEC ${edicao.id || ""}`}
                </span>

                <h3>${edicao.ano}</h3>

                <p>${edicao.descricao || ""}</p>

                <span class="indicadorEdicao"></span>
            </div>
        `;

        if (capaURL) {
            card.style.setProperty("--imagem-alt", `"${capaAlt}"`);
        }

        return card;
    }
    
    let animando = false;

    function atualizarCarrossel(animar = false, direcao = 0) {
        const indicesVisiveis = [];

        if (indiceAtual - 1 >= 0) indicesVisiveis.push(indiceAtual - 1);
        indicesVisiveis.push(indiceAtual);
        if (indiceAtual + 1 < edicoes.length) indicesVisiveis.push(indiceAtual + 1);

        const cardsExistentes = [
            ...container.querySelectorAll(".cardEdicao")
        ];

        // Reaproveita os cards que já estão na tela
        const mapaCards = new Map(
            cardsExistentes.map(card => [
                Number(card.dataset.indiceEdicao),
                card
            ])
        );

        // Remove somente os cards que deixarão de aparecer
        cardsExistentes.forEach(card => {
            const indice = Number(card.dataset.indiceEdicao);

            if (!indicesVisiveis.includes(indice)) {
                if (animar) {
                    card.animate(
                        [
                            { opacity: getComputedStyle(card).opacity, translate: "0 0" },
                            {
                                opacity: 0,
                                translate: `${direcao === 1 ? "-70px" : "70px"} 0`
                            }
                        ],
                        {
                            duration: 280,
                            easing: "ease-in-out",
                            fill: "forwards"
                        }
                    );

                    setTimeout(() => card.remove(), 280);
                } else {
                    card.remove();
                }
            }
        });

        // Cria ou reposiciona os cards necessários
        indicesVisiveis.forEach(indice => {
            let card = mapaCards.get(indice);

            if (!card) {
                const posicao =
                    indice === indiceAtual
                        ? "ativa"
                        : indice < indiceAtual
                            ? "anterior"
                            : "proxima";

                card = criarCard(edicoes[indice], posicao);
                card.dataset.indiceEdicao = indice;

                // Os novos cards entram deslizando
                if (animar) {
                    card.style.opacity = "0";

                    card.style.translate =
                        `${direcao === 1 ? "70px" : "-70px"} 0`;

                    container.appendChild(card);

                    card.offsetHeight;

                    card.animate(
                        [
                            {
                                opacity: 0,
                                translate: `${direcao === 1 ? "70px" : "-70px"} 0`
                            },
                            {
                                opacity: posicao === "ativa" ? 1 : 0.55,
                                translate: "0 0"
                            }
                        ],
                        {
                            duration: 350,
                            easing: "ease-in-out",
                            fill: "none"
                        }
                    );

                    card.style.opacity = "";
                    card.style.translate = "";
                } else {
                    container.appendChild(card);
                }
            }

            // Atualiza a posição do card sem recriá-lo
            card.classList.remove("anterior", "ativa", "proxima");

            if (indice === indiceAtual) {
                card.classList.add("ativa");
            } else if (indice < indiceAtual) {
                card.classList.add("anterior");
            } else {
                card.classList.add("proxima");
            }

            const indicador = card.querySelector(".indicadorEdicao");

            if (indicador) {
                indicador.textContent = `${indice + 1}/${edicoes.length}`;
            }
        });

        botaoAnterior.hidden = indiceAtual === 0;
        botaoProxima.hidden = indiceAtual === edicoes.length - 1;
    }

    function navegarCarrossel(direcao) {
        if (animando) return;

        const novoIndice = indiceAtual + direcao;

        if (novoIndice < 0 || novoIndice >= edicoes.length) return;

        animando = true;

        indiceAtual = novoIndice;

        // Sincroniza o estado global com o carrossel
        estado.indiceEdicao = indiceAtual;

        // Reinicia a quantidade de imagens carregadas
        estado.imagensCarregadas = CONFIG.imagensPorCarregamento;

        // Atualiza o carrossel visual com a animação atual
        atualizarCarrossel(true, direcao);

        // Atualiza as imagens da edição selecionada
        atualizarGaleria();

        // Salva a edição selecionada no localStorage
        salvarEstado();

        setTimeout(() => {
            animando = false;
        }, 450);
    }

    botaoAnterior.addEventListener("click", () => navegarCarrossel(-1));
    botaoProxima.addEventListener("click", () => navegarCarrossel(1));

    atualizarCarrossel();
}

// 5. LOCALSTORAGE

function restaurarEstado() {
    const edicaoSalva = localStorage.getItem(STORAGE_KEYS.edicao);
    const categoriaSalva = localStorage.getItem(STORAGE_KEYS.categoria);
    const quantidadeSalva = Number(
        localStorage.getItem(STORAGE_KEYS.quantidade)
    );

    // Verifica se o usuário veio de uma edição específica da página principal
    const tituloSelecionado = localStorage.getItem(
        "setec_edicaoTituloSelecionado"
    );

    const indicePorTitulo = tituloSelecionado
        ? edicoes.findIndex(edicao => edicao.titulo === tituloSelecionado)
        : -1;

    // Se veio de uma edição específica, ela tem prioridade.
    // Caso contrário, mantém a última edição salva.
    const indiceSalvo = edicoes.findIndex(
        edicao => edicao.id === edicaoSalva
    );

    estado.indiceEdicao = indicePorTitulo >= 0
        ? indicePorTitulo
        : indiceSalvo >= 0
            ? indiceSalvo
            : 0;

    // Limpa a seleção temporária para não interferir nas próximas visitas
    localStorage.removeItem("setec_edicaoTituloSelecionado");

    const categoriasValidas = [
        "todas",
        "palestras",
        "workshops",
        "visitasTecnicas",
        "empresas",
        "momentos"
    ];

    estado.categoria = categoriasValidas.includes(categoriaSalva)
        ? categoriaSalva
        : "todas";

    estado.imagensCarregadas =
        Number.isFinite(quantidadeSalva) && quantidadeSalva >= 0
            ? quantidadeSalva
            : CONFIG.imagensPorCarregamento;
}

function salvarEstado() {
    localStorage.setItem(
        STORAGE_KEYS.edicao,
        edicoes[estado.indiceEdicao].id
    );

    localStorage.setItem(
        STORAGE_KEYS.categoria,
        estado.categoria
    );

    localStorage.setItem(
        STORAGE_KEYS.quantidade,
        estado.imagensCarregadas
    );
}

// 6. CARROSSEL DE EDIÇÕES

function atualizarCarrossel() {
    elementos.carrossel.innerHTML = "";
    const edicaoAtual = edicoes[estado.indiceEdicao];

    edicoes.forEach((edicao, indice) => {
        const card = document.createElement("article");
        card.className = "cardEdicao";

        if (indice === estado.indiceEdicao) {
            card.classList.add("ativa");
        }

        const imagem = document.createElement("img");

        imagem.src = edicao.capa.url;
        imagem.alt = edicao.capa.alt || edicao.titulo;

        if (indice === estado.indiceEdicao) {
            imagem.loading = "eager";
            imagem.fetchPriority = "high";
        } else {
            imagem.loading = "lazy";
        }

        const titulo = document.createElement("h3");

        titulo.textContent = edicao.titulo;

        card.append(imagem, titulo);

        card.addEventListener("click", () => {
            if (indice !== estado.indiceEdicao) {
                selecionarEdicao(indice);
            }
        });

        elementos.carrossel.appendChild(card);
    });

    elementos.anterior.hidden = estado.indiceEdicao === 0;

    elementos.proxima.hidden =
        estado.indiceEdicao === edicoes.length - 1;

    elementos.anterior.disabled = estado.indiceEdicao === 0;

    elementos.proxima.disabled =
        estado.indiceEdicao === edicoes.length - 1;
}

function selecionarEdicao(indice) {
    if (indice < 0 || indice >= edicoes.length) return;

    estado.indiceEdicao = indice;

    estado.imagensCarregadas = CONFIG.imagensPorCarregamento;

    atualizarCarrossel();
    atualizarGaleria();
    salvarEstado();
}

// 7. GALERIA DINÂMICA

function atualizarGaleria() {
    const edicaoAtual = edicoes[estado.indiceEdicao];
    elementos.galeria.innerHTML = "";
    const imagens = Array.isArray(edicaoAtual.imagens)
        ? edicaoAtual.imagens
        : [];

    // Verifica se a categoria selecionada existe na edição atual
    if (estado.categoria !== "todas") {

        const categoriaExiste = imagens.some(imagem => {
            const categorias = Array.isArray(imagem.categoria)
                ? imagem.categoria
                : [imagem.categoria];

            return categorias.includes(estado.categoria);
        });

        // Se não existir, seleciona "todas"
        if (!categoriaExiste) {
            estado.categoria = "todas";
        }
    }

    // Filtra as imagens
    estado.imagensFiltradas = estado.categoria === "todas"
        ? imagens
        : imagens.filter(imagem => {
            const categorias = Array.isArray(imagem.categoria)
                ? imagem.categoria
                : [imagem.categoria];

            return categorias.includes(estado.categoria);
        });

    estado.imagensCarregadas = Math.min(
        Math.max(estado.imagensCarregadas, CONFIG.imagensPorCarregamento),
        estado.imagensFiltradas.length
    );

    carregarLoteImagens();
    atualizarBotaoVerMais();
    atualizarBotoesCategoria();
    salvarEstado();
}

function carregarLoteImagens() {
    const inicio = 0;

    const fim = Math.min(
        estado.imagensCarregadas,
        estado.imagensFiltradas.length
    );

    for (let i = inicio; i < fim; i++) {

        const imagem = estado.imagensFiltradas[i];

        const card = document.createElement("div");

        card.className = "cardImagemGaleria";

        const img = document.createElement("img");

        img.src = typeof imagem === "string"
            ? imagem
            : imagem.url;

        img.alt = typeof imagem === "string"
            ? "Fotografia da SeTEC"
            : imagem.alt || "Fotografia da SeTEC";

        img.loading = "lazy";

        img.decoding = "async";

        card.appendChild(img);

        elementos.galeria.appendChild(card);

    }

}

function carregarMaisImagens() {
    const total = estado.imagensFiltradas.length;

    if (estado.imagensCarregadas >= total) return;

    const quantidadeAnterior = estado.imagensCarregadas;

    estado.imagensCarregadas = Math.min(
        quantidadeAnterior + CONFIG.imagensPorCarregamento,
        total
    );

    for (
        let i = quantidadeAnterior;
        i < estado.imagensCarregadas;
        i++
    ) {
        const imagem = estado.imagensFiltradas[i];

        const card = document.createElement("div");

        card.className = "cardImagemGaleria";

        const img = document.createElement("img");

        img.src = typeof imagem === "string"
            ? imagem
            : imagem.url;

        img.alt = typeof imagem === "string"
            ? "Fotografia da SeTEC"
            : imagem.alt || "Fotografia da SeTEC";

        img.loading = "lazy";

        img.decoding = "async";

        card.appendChild(img);

        elementos.galeria.appendChild(card);
    }

    atualizarBotaoVerMais();
    salvarEstado();
}

// 8. BOTÃO VER MAIS

function atualizarBotaoVerMais() {
    const total = estado.imagensFiltradas.length;

    const carregadas = estado.imagensCarregadas;

    elementos.verMais.hidden = !(total > carregadas);
}

// 9. CATEGORIAS

function atualizarBotoesCategoria() {
    const botoes = elementos.categorias.querySelectorAll(".categoria");
    const edicaoAtual = edicoes[estado.indiceEdicao];
    const imagens = Array.isArray(edicaoAtual.imagens)
        ? edicaoAtual.imagens
        : [];

    botoes.forEach(botao => {
        const categoria = botao.dataset.categoria;

        // O botão "todas" sempre permanece visível
        if (categoria === "todas") {
            botao.hidden = false;
        } else {
            // Verifica se existe alguma imagem dessa categoria
            const temImagens = imagens.some(imagem => {
                const categorias = Array.isArray(imagem.categoria)
                    ? imagem.categoria
                    : [imagem.categoria];

                return categorias.includes(categoria);
            });

            // Esconde o botão caso não existam imagens
            botao.hidden = !temImagens;
        }

        // Mantém a categoria selecionada visualmente
        botao.classList.toggle(
            "ativa",
            categoria === estado.categoria
        );
    });
}

// 10. EVENTOS

function criarEventos() {
    elementos.anterior.addEventListener("click", () => {
        selecionarEdicao(estado.indiceEdicao - 1);
    });

    elementos.proxima.addEventListener("click", () => {
        selecionarEdicao(estado.indiceEdicao + 1);
    });

    elementos.verMais.addEventListener(
        "click",
        carregarMaisImagens
    );

    elementos.categorias.addEventListener("click", evento => {
        const botao = evento.target.closest(".categoria");

        if (!botao) return;

        estado.categoria = botao.dataset.categoria;

        estado.imagensCarregadas = CONFIG.imagensPorCarregamento;

        atualizarGaleria();
    });
}

// 11. RESTAURAÇÃO DO SCROLL

window.addEventListener("beforeunload", () => {
    localStorage.setItem(
        STORAGE_KEYS.scroll,
        window.scrollY
    );
});

window.addEventListener("load", () => {
    const posicaoSalva = Number(
        localStorage.getItem(STORAGE_KEYS.scroll)
    );

    if (Number.isFinite(posicaoSalva) && posicaoSalva > 0) {

        setTimeout(() => {
            window.scrollTo({
                top: posicaoSalva,
                behavior: "instant"
            });
        }, 300);
    }
});
