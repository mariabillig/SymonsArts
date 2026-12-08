// Número comercial para redirecionamento (DDI + DDD + número)
const WHATSAPP_NUMBER = "5548988338464";

// 1. Menu Mobile
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

if (burger && nav) {
  burger.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

// 2. Botões de pedido no Catálogo (abrem WhatsApp em nova aba com o nome do produto)
document.querySelectorAll(".js-whatsapp").forEach((btn) => {
  const item = btn.getAttribute("data-item") || "um produto personalizado";
  const text = encodeURIComponent(`Olá! Vi o catálogo da Symon's Arts e gostaria de fazer um orçamento para: ${item}.`);
  btn.setAttribute("href", `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`);
  btn.setAttribute("target", "_blank");
  btn.setAttribute("rel", "noopener noreferrer");
});

// 3. Filtro do Catálogo (funciona pelos botões e também pela URL ?cat=drinkware ao abrir em nova aba)
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

function applyFilter(category) {
  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-filter") === category);
  });

  productCards.forEach((card) => {
    const cardCat = card.getAttribute("data-category");
    if (category === "all" || cardCat === category) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
}

if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-filter");
      applyFilter(category);
    });
  });

  // Lê parâmetro da URL caso o usuário tenha clicado em uma categoria específica na Home
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("cat");
  if (initialCategory) {
    applyFilter(initialCategory);
  }
}

// 4. Formulário da página de Orçamento (abre WhatsApp em nova aba)
const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const produto = document.getElementById("produto").value;
    const quantidade = document.getElementById("quantidade").value;
    const detalhes = document.getElementById("detalhes").value.trim();

    const message =
      `Olá! Gostaria de solicitar um orçamento na SYMON'S ARTS:\n` +
      `• Nome/Empresa: ${nome}\n` +
      `• Produto: ${produto}\n` +
      `• Quantidade: ${quantidade} unid.\n` +
      `• Detalhes: ${detalhes || "A definir"}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
