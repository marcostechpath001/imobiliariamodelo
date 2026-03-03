/* ========================= */
/* MENU MOBILE */
/* ========================= */

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
  if (nav.style.display === "flex") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
  }
});

/* Fecha menu ao clicar em link (mobile) */
const navLinks = document.querySelectorAll("#nav a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      nav.style.display = "none";
    }
  });
});


/* ========================= */
/* BUSCA DE IMÓVEIS */
/* ========================= */

const btnBuscar = document.getElementById("btn-buscar");

btnBuscar.addEventListener("click", () => {

  const tipo = document.getElementById("filtro-tipo").value;
  const bairro = document.getElementById("filtro-bairro").value;
  const valorMax = document.getElementById("filtro-valor").value;

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    const cardTipo = card.dataset.tipo;
    const cardBairro = card.dataset.bairro;
    const cardValor = parseInt(card.dataset.valor);

    let mostrar = true;

    if (tipo && cardTipo !== tipo) {
      mostrar = false;
    }

    if (bairro && cardBairro !== bairro) {
      mostrar = false;
    }

    if (valorMax && cardValor > parseInt(valorMax)) {
      mostrar = false;
    }

    card.style.display = mostrar ? "block" : "none";

  });

});


/* ========================= */
/* WHATSAPP AUTOMÁTICO POR IMÓVEL */
/* ========================= */

const botoes = document.querySelectorAll(".btn-card");

botoes.forEach(botao => {

  botao.addEventListener("click", (e) => {
    e.preventDefault();

    const codigo = botao.dataset.codigo;
    const numero = "5544999999999"; // 🔥 TROQUE PELO NÚMERO REAL

    const mensagem = `Olá, tenho interesse no imóvel código ${codigo}. Poderia me passar mais informações?`;

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");
  });

});


/* ========================= */
/* ANIMAÇÃO SUAVE AO ROLAR */
/* ========================= */

const elements = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight * 0.85;

  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < trigger) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
});

/* Estado inicial da animação */
elements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "all 0.6s ease";
});