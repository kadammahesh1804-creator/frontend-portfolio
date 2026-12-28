const BAG_STORAGE_KEY = "bella_viita_bag_v1";

const PRODUCTS = {
  "bv-signature-100": {
    id: "bv-signature-100",
    name: "No. 01 Smoked Plum EDP",
    size: "100 ml",
    price: 4850,
    image: "assets/images/bella-viita-hero.png"
  },
  "bv-signature-50": {
    id: "bv-signature-50",
    name: "No. 01 Smoked Plum EDP",
    size: "50 ml",
    price: 3150,
    image: "assets/images/bella-viita-hand.png"
  },
  "bv-discovery": {
    id: "bv-discovery",
    name: "The Velvet Discovery Set",
    size: "3 × 10 ml",
    price: 1850,
    image: "assets/images/bella-viita-discovery.png"
  },
  "bv-nocturne": {
    id: "bv-nocturne",
    name: "No. 02 Oud Driftwood Extrait",
    size: "75 ml",
    price: 5900,
    image: "assets/images/bella-viita-dark.webp"
  },
  "bv-atelier-mist": {
    id: "bv-atelier-mist",
    name: "Linen & Iris Interior Mist",
    size: "150 ml",
    price: 2400,
    image: "assets/images/bella-viita-atelier.png"
  },
  "bv-amber-oil": {
    id: "bv-amber-oil",
    name: "Bergamot Resin Perfume Oil",
    size: "15 ml",
    price: 2150,
    image: "assets/images/bella-viita-ingredients.png"
  }
};

const ARTICLES = {
  "art-driftwood": {
    category: "Craft & Material",
    title: "Why we age our plum accord beside toasted driftwood",
    readTime: "4 min read",
    image: "assets/images/bella-viita-dark.webp",
    body: [
      "Modern perfumery often rushes the dry-down. Synthetic fixatives push sweetness forward within seconds, flattening the quiet architectural shift a great fragrance should reveal over an entire evening.",
      "Inside our small-batch maceration room, we rest the violet iris absolute and smoked agarwood resin together for six uninterrupted weeks at cellar temperature. The result is softer edges, richer projection, and a dry-down that sits close to warm skin rather than filling a hallway.",
      "Every matte plum flacon is then filled to order, sealed under a brushed brass collar, and allowed to settle once more before shipping."
    ]
  },
  "art-minimal-scent": {
    category: "Olfactory Philosophy",
    title: "Less noise, more presence: the case for a one-bottle wardrobe",
    readTime: "5 min read",
    image: "assets/images/bella-viita-hand.png",
    body: [
      "Instead of rotating through twelve fleeting sprays, a disciplined signature scent builds memory. Over time, a single well-balanced composition adjusts to season, pulse, and temperature.",
      "Bright green bergamot lifts early mornings while velvety iris and dry amber anchor twilight conversations. One thoughtful bottle replaces clutter with quiet certainty."
    ]
  },
  "art-raw-botanicals": {
    category: "Ingredient Ledger",
    title: "Tracing our Calabrian bergamot and crushed iris rhizomes",
    readTime: "3 min read",
    image: "assets/images/bella-viita-ingredients.png",
    body: [
      "Colorless oils rarely tell the full story. Our botanical ledger tracks harvest windows, steam distillation pressures, and cold-press yields for every core note in BELLA VIITA°.",
      "By prioritizing fewer raw materials at higher natural concentration, the perfume evolves cleanly from crisp citrus zest to a meditative woody finish."
    ]
  }
};

function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

function readBag() {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveBag(items) {
  try {
    localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    return;
  }
}

function showToast(message) {
  let toast = document.getElementById("bv-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "bv-toast";
    toast.className = "fixed bottom-6 left-1/2 -translate-x-1/2 z-[140] px-5 py-3 rounded-full bg-[#171319] text-[#faf9f6] text-xs font-medium tracking-wide shadow-2xl pointer-events-none opacity-0 transition-all duration-300";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = "1";
  toast.style.transform = "translate(-50%, 0)";
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translate(-50%, 10px)";
  }, 2400);
}

function renderBag() {
  const items = readBag();
  const countEls = document.querySelectorAll("[data-bag-count]");
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  countEls.forEach((el) => {
    el.textContent = totalQty;
  });

  const listEl = document.getElementById("bag-items");
  const subtotalEl = document.getElementById("bag-subtotal");
  if (!listEl || !subtotalEl) return;

  if (items.length === 0) {
    listEl.innerHTML = `<div class="py-16 text-center"><p class="font-serif-editorial text-2xl mb-2">Your bag is quiet.</p><p class="text-sm text-[#655d68] mb-6">Explore the signature collection to add your first flacon.</p><a href="collection.html" class="btn-obsidian text-xs">Explore Collection</a></div>`;
    subtotalEl.textContent = formatINR(0);
    return;
  }

  let subtotal = 0;
  listEl.innerHTML = items
    .map((item) => {
      const product = PRODUCTS[item.id];
      if (!product) return "";
      const lineTotal = product.price * item.qty;
      subtotal += lineTotal;
      return `
        <div class="flex gap-4 py-4 border-b border-[rgba(23,19,25,0.08)]">
          <img src="${product.image}" alt="${product.name}" class="w-16 h-20 object-cover rounded-xl bg-[#f2efe9] shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <p class="text-sm font-medium text-[#171319] truncate">${product.name}</p>
              <button type="button" data-remove-id="${product.id}" class="text-xs text-[#8d8490] hover:text-[#171319] transition" aria-label="Remove ${product.name}">Remove</button>
            </div>
            <p class="text-xs text-[#655d68] mt-0.5">${product.size}</p>
            <div class="flex items-center justify-between mt-3">
              <div class="inline-flex items-center border border-[rgba(23,19,25,0.14)] rounded-full">
                <button type="button" data-qty-id="${product.id}" data-qty-delta="-1" class="px-2.5 py-0.5 text-sm hover:text-[#3f2242]" aria-label="Decrease quantity">−</button>
                <span class="px-2 text-xs font-medium">${item.qty}</span>
                <button type="button" data-qty-id="${product.id}" data-qty-delta="1" class="px-2.5 py-0.5 text-sm hover:text-[#3f2242]" aria-label="Increase quantity">+</button>
              </div>
              <p class="text-sm font-medium">${formatINR(lineTotal)}</p>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  subtotalEl.textContent = formatINR(subtotal);
}

function addToBag(productId) {
  if (!PRODUCTS[productId]) return;
  const items = readBag();
  const existing = items.find((i) => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    items.push({ id: productId, qty: 1 });
  }
  saveBag(items);
  renderBag();
  openBag();
  showToast(`Added ${PRODUCTS[productId].name} to your bag`);
}

function openBag() {
  const drawer = document.getElementById("bag-drawer");
  const backdrop = document.getElementById("bag-backdrop");
  if (!drawer || !backdrop) return;
  drawer.classList.add("is-open");
  backdrop.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeBag() {
  const drawer = document.getElementById("bag-drawer");
  const backdrop = document.getElementById("bag-backdrop");
  if (!drawer || !backdrop) return;
  drawer.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  document.body.style.overflow = "";
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop.is-open").forEach((m) => {
    m.classList.remove("is-open");
  });
  document.body.style.overflow = "";
}

function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initMobileMenu() {
  const openBtn = document.querySelector("[data-menu-open]");
  const closeBtn = document.querySelector("[data-menu-close]");
  const menu = document.getElementById("mobile-menu");
  if (!openBtn || !menu) return;

  const close = () => {
    menu.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", () => {
    menu.classList.add("is-open");
    document.body.style.overflow = "hidden";
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
}

function initAccordions() {
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      if (!item) return;
      const isOpen = item.classList.contains("is-open");
      const group = item.parentElement;
      if (group) {
        group.querySelectorAll(".accordion-item.is-open").forEach((openItem) => {
          if (openItem !== item) openItem.classList.remove("is-open");
        });
      }
      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });
}

function initFilters() {
  const filterBtns = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");
  if (filterBtns.length === 0 || cards.length === 0) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      cards.forEach((card) => {
        const match = target === "all" || card.getAttribute("data-category") === target;
        card.style.display = match ? "" : "none";
      });
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });
}

function initConcentrationExplorer() {
  const tabs = document.querySelectorAll("[data-layer-tab]");
  const titleEl = document.getElementById("layer-title");
  const descEl = document.getElementById("layer-desc");
  const timeEl = document.getElementById("layer-time");
  const barEl = document.getElementById("layer-bar");
  const notesEl = document.getElementById("layer-notes");
  if (tabs.length === 0 || !titleEl) return;

  const data = {
    top: {
      title: "First Impression · Crisp Bergamot & Plum Skin",
      desc: "Volatile citrus oils and dark orchard peel spark immediately upon contact, establishing brightness without sharp acidity.",
      time: "0 — 20 minutes",
      width: "34%",
      notes: ["Calabrian Bergamot", "Crushed Plum Skin", "Pink Peppercorn"]
    },
    heart: {
      title: "The Signature · Velvet Iris & Smoked Tea",
      desc: "As the top lifts, powdery orris root and soft black tea leaves form the serene, unmistakable core of the fragrance.",
      time: "20 min — 4 hours",
      width: "68%",
      notes: ["Florentine Iris", "Black Oolong Leaf", "Soft Violet"]
    },
    base: {
      title: "Lasting Trail · Aged Driftwood & Warm Amber",
      desc: "Anchored by slow-macerated agarwood, translucent amber resin, and pale skin musk that lingers past midnight.",
      time: "4 — 12+ hours",
      width: "96%",
      notes: ["Smoked Oud", "Golden Amber Resin", "Driftwood Cedar"]
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-layer-tab");
      const entry = data[key];
      if (!entry) return;
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      titleEl.textContent = entry.title;
      descEl.textContent = entry.desc;
      timeEl.textContent = entry.time;
      barEl.style.width = entry.width;
      notesEl.innerHTML = entry.notes
        .map((n) => `<span class="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#ece4ef] text-[#3f2242]">${n}</span>`)
        .join("");
    });
  });
}

function initArticleModal() {
  const modal = document.getElementById("article-modal");
  if (!modal) return;
  document.querySelectorAll("[data-article-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const art = ARTICLES[btn.getAttribute("data-article-id")];
      if (!art) return;
      document.getElementById("article-modal-category").textContent = `${art.category} · ${art.readTime}`;
      document.getElementById("article-modal-title").textContent = art.title;
      document.getElementById("article-modal-img").src = art.image;
      document.getElementById("article-modal-body").innerHTML = art.body
        .map((p) => `<p class="text-[15px] leading-relaxed text-[#4f4752]">${p}</p>`)
        .join("");
      openModal("article-modal");
    });
  });
}

function initForms() {
  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) {
        status.classList.remove("hidden");
        status.textContent = form.getAttribute("data-success-msg") || "Thank you — your message has been noted for our studio concierge.";
      }
      form.reset();
      showToast("Request received");
    });
  });
}

function initGlobalClicks() {
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      addToBag(addBtn.getAttribute("data-add-id"));
      return;
    }

    if (e.target.closest("[data-bag-open]")) {
      openBag();
      return;
    }

    if (e.target.closest("[data-bag-close]") || e.target.id === "bag-backdrop") {
      closeBag();
      return;
    }

    const removeBtn = e.target.closest("[data-remove-id]");
    if (removeBtn) {
      const id = removeBtn.getAttribute("data-remove-id");
      saveBag(readBag().filter((i) => i.id !== id));
      renderBag();
      return;
    }

    const qtyBtn = e.target.closest("[data-qty-id]");
    if (qtyBtn) {
      const id = qtyBtn.getAttribute("data-qty-id");
      const delta = Number(qtyBtn.getAttribute("data-qty-delta"));
      const items = readBag()
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0);
      saveBag(items);
      renderBag();
      return;
    }

    const modalOpenBtn = e.target.closest("[data-modal-open]");
    if (modalOpenBtn) {
      openModal(modalOpenBtn.getAttribute("data-modal-open"));
      return;
    }

    if (e.target.closest("[data-modal-close]") || (e.target.classList && e.target.classList.contains("modal-backdrop"))) {
      closeAllModals();
      return;
    }

    const checkoutBtn = e.target.closest("[data-checkout-btn]");
    if (checkoutBtn) {
      if (readBag().length === 0) {
        showToast("Your bag is empty");
        return;
      }
      saveBag([]);
      renderBag();
      closeBag();
      showToast("Demo order note saved — thank you for exploring BELLA VIITA°");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeBag();
      closeAllModals();
    }
  });
}

function initSmoothScroll() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || typeof window.Lenis === "undefined") return;

  const lenis = new window.Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });

  if (window.gsap && window.ScrollTrigger) {
    lenis.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initMobileMenu();
  initAccordions();
  initFilters();
  initConcentrationExplorer();
  initArticleModal();
  initForms();
  initGlobalClicks();
  renderBag();
  initSmoothScroll();
});
