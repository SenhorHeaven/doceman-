// ===== Sempre começar no topo ao atualizar a página =====
// Impede o navegador de voltar para a posição em que a pessoa estava antes
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

function irParaOTopo() {
    // Remove o "#sobre", "#contato" etc. do endereço para a página não descer sozinha
    if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

irParaOTopo();
window.addEventListener("load", irParaOTopo);

// Menu do celular (abrir/fechar)
const navbar = document.querySelector(".navbar");
const menuBotao = document.querySelector(".menu-botao");
const menu = document.querySelector("#menu-principal");

function fecharMenu() {
    menu.classList.remove("aberto");
    menuBotao.setAttribute("aria-expanded", "false");
    menuBotao.setAttribute("aria-label", "Abrir menu");
}

menuBotao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    menuBotao.setAttribute("aria-expanded", String(aberto));
    menuBotao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

// Fecha o menu ao clicar em um link ou apertar Esc
menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menu.querySelectorAll("a").forEach((a) => a.classList.remove("ativo"));
        link.classList.add("ativo");
        fecharMenu();
    });
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharMenu();
});

// Sombra na barra quando a página rola
window.addEventListener("scroll", () => {
    navbar.classList.toggle("rolando", window.scrollY > 10);
}, { passive: true });

// ===== Animação de entrada (texto aparecendo) =====
// Cada elemento com a classe "revelar" aparece suavemente quando chega na tela.
// Depois de aparecer, ele deixa de ser observado: a animação acontece só na primeira vez.
document.documentElement.classList.add("js");

const elementosRevelar = document.querySelectorAll(".revelar");

// Pequeno atraso em sequência dentro de cada seção, para os textos surgirem um após o outro
document.querySelectorAll(".passos, .sobre, .depoimentos, .duvidas, .rodape").forEach((secao) => {
    secao.querySelectorAll(".revelar").forEach((el, i) => {
        el.style.setProperty("--atraso", `${i * 0.12}s`);
    });
});

if ("IntersectionObserver" in window) {
    const observadorRevelar = new IntersectionObserver((entradas, observador) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.15 });

    elementosRevelar.forEach((el) => observadorRevelar.observe(el));
} else {
    elementosRevelar.forEach((el) => el.classList.add("visivel"));
}

// ===== Destaca no menu a seção que está na tela =====
const linksMenu = menu.querySelectorAll('a[href^="#"]');
const secoes = [...linksMenu]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

function atualizarLinkAtivo() {
    const posicao = window.scrollY + window.innerHeight * 0.35;
    let atual = secoes[0];

    secoes.forEach((secao) => {
        if (secao.offsetTop <= posicao) atual = secao;
    });

    // No fim da página, o rodapé (Contato) fica ativo
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        atual = secoes[secoes.length - 1];
    }

    linksMenu.forEach((link) => {
        link.classList.toggle("ativo", link.getAttribute("href") === `#${atual.id}`);
    });
}

window.addEventListener("scroll", atualizarLinkAtivo, { passive: true });
atualizarLinkAtivo();
