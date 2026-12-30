// Padaria & Confeitaria Village | versão 2
// Configure o WhatsApp com DDI + DDD + número, somente dígitos.
const WHATSAPP_NUMBER = "5561981377997";
const CART_STORAGE_KEY = "village_cart_v2";

const products = {
  "pao-doce": {
    name: "Pão Doce", price: 2.50, unit: "unidade",
    description: "Pão macio, levemente adocicado e perfeito para acompanhar seu café.",
    image: "assets/pao-doce.jpg", options: []
  },
  "bolo-chocolate": {
    name: "Bolo de Chocolate", price: 12.00, unit: "fatia",
    description: "Bolo fofinho com cobertura especial de chocolate e morangos.",
    image: "assets/bolo-chocolate.jpg",
    options: [{ id: "portion", label: "Preferência", type: "select", choices: ["Fatia tradicional", "Fatia generosa"] }]
  },
  "suspiro": {
    name: "Suspiro", price: 3.00, unit: "unidade",
    description: "Doce leve e crocante, ideal para adoçar seu dia.",
    image: "assets/suspiro.jpg", options: []
  },
  "mini-sanduiche": {
    name: "Mini Sanduíche", price: 6.50, unit: "unidade",
    description: "Mini sanduíche preparado para um lanche prático e saboroso.",
    image: "assets/mini-sanduiche.jpg",
    options: [{ id: "filling", label: "Preferência", type: "select", choices: ["Frango", "Presunto e queijo", "Sem preferência"] }]
  },
  "pao-frances": {
    name: "Pão Francês", price: 0.80, unit: "unidade",
    description: "Pão francês fresquinho, crocante por fora e macio por dentro.",
    image: "assets/hero-paes.jpg", options: []
  },
  "bolo-decorado": {
    name: "Bolo Decorado", price: 85.00, unit: "kg",
    description: "Bolo decorado para comemorações. Consulte disponibilidade e detalhes da encomenda.",
    image: "assets/bolo-village.jpg",
    options: [
      { id: "flavor", label: "Sabor", type: "select", choices: ["Chocolate", "Ninho", "Morango", "Dois amores"] },
      { id: "size", label: "Tamanho", type: "select", choices: ["1 kg", "2 kg", "3 kg", "A combinar"] }
    ]
  },
  "suco-natural": {
    name: "Suco Natural", price: 7.00, unit: "copo",
    description: "Suco natural preparado na hora. Escolha o sabor e como prefere.",
    image: null,
    options: [
      { id: "flavor", label: "Escolha o sabor", type: "select", choices: ["Laranja", "Maracujá", "Limão", "Abacaxi", "Acerola"] },
      { id: "sugar", label: "Açúcar", type: "select", choices: ["Com açúcar", "Sem açúcar", "Adoçante"] }
    ]
  },
  "salgado-especial": {
    name: "Salgado Especial", price: 8.00, unit: "unidade",
    description: "Salgado preparado com cuidado para deixar seu lanche ainda melhor.",
    image: "assets/mini-sanduiche.jpg",
    options: [{ id: "flavor", label: "Sabor", type: "select", choices: ["Frango", "Queijo", "Presunto e queijo"] }]
  }
};

let cart = loadCart();
let activeProductId = null;
let modalQuantity = 1;

const productModal = bootstrap.Modal.getOrCreateInstance(document.getElementById("productModal"));
const cartPanel = bootstrap.Offcanvas.getOrCreateInstance(document.getElementById("cartPanel"));
const toast = bootstrap.Toast.getOrCreateInstance(document.getElementById("cartToast"));

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(item => item && item.id && products[item.id]) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function money(value) {
  return Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function cartQuantity() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function cartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCart() {
  const count = cartQuantity();
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartPanelCount").textContent = count;
  document.getElementById("cartSubtotal").textContent = money(cartTotal());

  const container = document.getElementById("cartItems");
  if (!cart.length) {
    container.innerHTML = `<div class="cart-empty"><i class="bi bi-bag-x"></i><h3>Seu carrinho está vazio</h3><p>Escolha seus produtos favoritos no cardápio.</p><button class="btn btn-outline-wine" data-bs-dismiss="offcanvas">Ver cardápio</button></div>`;
    return;
  }

  container.innerHTML = cart.map((item, index) => {
    const product = products[item.id];
    const options = Object.entries(item.options || {}).map(([key, value]) => `<small>${escapeHTML(key)}: ${escapeHTML(value)}</small>`).join("");
    const note = item.note ? `<small>Obs.: ${escapeHTML(item.note)}</small>` : "";
    return `<article class="cart-item">
      <img src="${product.image || "assets/hero-paes.jpg"}" alt="${escapeHTML(product.name)}">
      <div class="cart-item-main">
        <div class="d-flex justify-content-between gap-2"><strong>${escapeHTML(product.name)}</strong><button class="remove-item" data-index="${index}" aria-label="Remover ${escapeHTML(product.name)}"><i class="bi bi-trash"></i></button></div>
        ${options}${note}
        <div class="d-flex justify-content-between align-items-center mt-2"><div class="quantity-stepper compact"><button data-action="decrease" data-index="${index}" aria-label="Diminuir">−</button><strong>${item.quantity}</strong><button data-action="increase" data-index="${index}" aria-label="Aumentar">+</button></div><b>${money(item.price * item.quantity)}</b></div>
      </div>
    </article>`;
  }).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function showProduct(id) {
  const product = products[id];
  if (!product) return;
  activeProductId = id;
  modalQuantity = 1;
  document.getElementById("modalQty").textContent = modalQuantity;
  document.getElementById("productModalTitle").textContent = product.name;
  document.getElementById("modalProductDescription").textContent = product.description;
  document.getElementById("modalProductPrice").textContent = `${money(product.price)} / ${product.unit}`;
  document.getElementById("productObservation").value = "";

  const image = document.getElementById("modalProductImage");
  image.src = product.image || "assets/hero-paes.jpg";
  image.alt = product.name;

  const options = document.getElementById("modalProductOptions");
  options.innerHTML = product.options.map(option => `
    <div class="mb-3">
      <label class="form-label" for="option-${option.id}">${option.label}</label>
      <select class="form-select product-option" id="option-${option.id}" data-option-label="${option.label}">
        ${option.choices.map((choice, index) => `<option value="${escapeHTML(choice)}" ${index === 0 ? "selected" : ""}>${escapeHTML(choice)}</option>`).join("")}
      </select>
    </div>`).join("");

  productModal.show();
}

document.querySelectorAll(".product-card").forEach(card => {
  card.addEventListener("click", event => {
    if (event.target.closest(".favorite-btn")) return;
    const trigger = card.querySelector("[data-product-id]");
    if (trigger) showProduct(trigger.dataset.productId);
  });
});

document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    showProduct(button.dataset.productId);
  });
});

document.getElementById("modalQtyMinus").addEventListener("click", () => {
  modalQuantity = Math.max(1, modalQuantity - 1);
  document.getElementById("modalQty").textContent = modalQuantity;
});
document.getElementById("modalQtyPlus").addEventListener("click", () => {
  modalQuantity += 1;
  document.getElementById("modalQty").textContent = modalQuantity;
});

document.getElementById("confirmAddProduct").addEventListener("click", () => {
  if (!activeProductId) return;
  const product = products[activeProductId];
  const options = {};
  document.querySelectorAll("#modalProductOptions .product-option").forEach(select => {
    options[select.dataset.optionLabel] = select.value;
  });
  const note = document.getElementById("productObservation").value.trim();
  const optionKey = JSON.stringify(options);
  const existing = cart.find(item => item.id === activeProductId &&
    JSON.stringify(item.options || {}) === optionKey && item.note === note);

  if (existing) existing.quantity += modalQuantity;
  else cart.push({ id: activeProductId, quantity: modalQuantity, price: product.price, options, note });

  saveCart();
  renderCart();
  productModal.hide();
  document.getElementById("toastMessage").textContent = `${product.name} adicionado ao carrinho.`;
  toast.show();
});

document.getElementById("cartItems").addEventListener("click", event => {
  const remove = event.target.closest(".remove-item");
  if (remove) {
    cart.splice(Number(remove.dataset.index), 1);
    saveCart();
    renderCart();
    return;
  }
  const step = event.target.closest("[data-action]");
  if (!step) return;
  const item = cart[Number(step.dataset.index)];
  if (!item) return;
  if (step.dataset.action === "increase") item.quantity += 1;
  if (step.dataset.action === "decrease") item.quantity -= 1;
  if (item.quantity <= 0) cart.splice(Number(step.dataset.index), 1);
  saveCart();
  renderCart();
});

function sendWhatsAppOrder() {
  if (!cart.length) {
    alert("Seu carrinho está vazio. Escolha algum produto antes de enviar o pedido.");
    cartPanel.hide();
    document.getElementById("cardapio").scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (WHATSAPP_NUMBER === "0") {
    alert('Demonstração: configure o número real na variável WHATSAPP_NUMBER, no início do arquivo js/script.js.');
    return;
  }
  const lines = cart.map(item => {
    const product = products[item.id];
    const details = Object.entries(item.options || {}).map(([key, value]) => `${key}: ${value}`).join(" | ");
    return `• ${item.quantity}x ${product.name} - ${money(item.price * item.quantity)}${details ? `\n  ${details}` : ""}${item.note ? `\n  Observação: ${item.note}` : ""}`;
  });
  const message = `Olá! Gostaria de fazer um pedido na Padaria & Confeitaria Village:\n\n${lines.join("\n")}\n\n*Total: ${money(cartTotal())}*\n\nAguardo confirmação.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

document.getElementById("checkoutButton").addEventListener("click", sendWhatsAppOrder);
document.getElementById("mainOrder").addEventListener("click", () => cartPanel.show());
document.getElementById("clearCartButton").addEventListener("click", () => {
  if (!cart.length) return;
  if (confirm("Deseja remover todos os itens do carrinho?")) {
    cart = [];
    saveCart();
    renderCart();
  }
});

// Favoritos
document.querySelectorAll(".favorite-btn").forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    button.classList.toggle("active");
    button.innerHTML = button.classList.contains("active")
      ? '<i class="bi bi-heart-fill"></i>' : '<i class="bi bi-heart"></i>';
  });
});

// Filtros
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-column").forEach(column => {
      column.hidden = filter !== "todos" && column.dataset.category !== filter;
    });
  });
});
document.getElementById("showAll").addEventListener("click", () => {
  document.querySelector('[data-filter="todos"]').click();
  document.getElementById("cardapio").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("year").textContent = new Date().getFullYear();
renderCart();
