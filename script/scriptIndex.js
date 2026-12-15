document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".checkbox-toggle");
    const atualizarScroll = () => {
        const valor = menuToggle && menuToggle.checked ? "hidden" : "";
        document.documentElement.style.overflow = valor;
        document.body.style.overflow = valor;
    };

    if (menuToggle) {
        menuToggle.addEventListener("change", atualizarScroll);
    }

    document.querySelectorAll("#hamburguerMenu .menu a").forEach((link) => {
        link.addEventListener("click", () => {
            if (menuToggle) {
                menuToggle.checked = false;
                atualizarScroll();
            }
        });
    });

    const empresas = [
        { nome: "Andrade Guitierges", area: "Infraestrutura e construção", logo: "../assets/imagens/Logo_AG.png", link: "https://www.andradegutierrez.com.br/" },
        { nome: "Concremat", area: "Todas as áreas", logo: "../assets/imagens/concremat_logo.png", link: "https://www.concremat.com.br/" },
        { nome: "Tesis", area: "Construção Civil", logo: "../assets/imagens/intertek_tesis_logo_on-wht-rgb.png", link: "https://www.tesistpq.com.br/site/" },
        { nome: "MMF", area: "Infraestrutura e construção", logo: "../assets/imagens/MMF_logo.png", link: "https://mmfprojetos.com.br/" },
        { nome: "TETO", area: "Voluntariado em construção de moradias", logo: "../assets/imagens/TETO_logo.png", link: "https://br.techo.org/" },
        { nome: "FCTH", area: "Engenharia Hidráulica", logo: "../assets/imagens/FCTH_logo.jpg", link: "https://www.fcth.br/" },
        { nome: "IEME", area: "Estruturas e Desenvolvimento Urbano", logo: "../assets/imagens/IEME_logo.jpg", link: "https://iemebrasil.com.br/" },
        { nome: "O.L.G", area: "Estruturas e Infraestrutura Viária", logo: "../assets/imagens/OLG_logo.jpg", link: "https://www.olg-engenharia.com/" }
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
})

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

function fecharPopup(popup){
    document.querySelector("#fundoPopup1").style.display = "none";
    document.querySelector("#fundoPopup2").style.display = "none";
}

function abrirInta(){
    document.querySelector("#fundoPopup1").style.display = "none";
    document.querySelector("#fundoPopup2").style.display = "none";
    window.location.href = 'https://www.instagram.com/setecpoli/';
}