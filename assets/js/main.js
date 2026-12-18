/* ==========================================================================
   PORTFÓLIO — MARIA EDUARDA
   Scripts de interação. Cada bloco é independente e comentado.
   As traduções ficam em assets/js/i18n.js (carregado antes deste arquivo).
   ========================================================================== */

/* --------------------------------------------------------------------------
   CONFIGURAÇÃO
   Coloque aqui o seu número de WhatsApp, só com números:
   código do país (55) + DDD + número. Exemplo: "5583999999999"
   -------------------------------------------------------------------------- */
const WHATSAPP_NUMBER = "(55) 83 9 91302525";
const WHATSAPP_MESSAGE = {
  pt: "Olá, Maria Eduarda! Vi seu portfólio e gostaria de conversar.",
  en: "Hi, Maria Eduarda! I saw your portfolio and would like to talk.",
};

/* -------------------------------------------------------------------------- */

document.documentElement.classList.remove("no-js");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

/* 1. Idioma (PT/EN) -------------------------------------------------------- */
const LANG_KEY = "portfolio-lang";
let currentLang = "pt";

// Texto de interface usado pelo JS no idioma atual
function t(key) {
  return I18N.ui[currentLang][key];
}

// Guarda o português original (que está no HTML) antes de qualquer troca
const i18nEls = document.querySelectorAll("[data-i18n]");
const i18nAttrEls = document.querySelectorAll("[data-i18n-attr]");

i18nEls.forEach((el) => {
  el.dataset.i18nPt = el.innerHTML;
});

function parseAttrMap(el) {
  return el.dataset.i18nAttr.split(",").map((pair) => {
    const [attr, key] = pair.split(":").map((s) => s.trim());
    return { attr, key };
  });
}

i18nAttrEls.forEach((el) => {
  el._i18nPt = {};
  parseAttrMap(el).forEach(({ attr }) => {
    el._i18nPt[attr] = el.getAttribute(attr);
  });
});

const langButtons = document.querySelectorAll(".lang-switch__btn");
const langListeners = [];

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "pt";
  const isEn = currentLang === "en";
  document.documentElement.lang = isEn ? "en" : "pt-BR";

  i18nEls.forEach((el) => {
    const en = I18N.en[el.dataset.i18n];
    el.innerHTML = isEn && en !== undefined ? en : el.dataset.i18nPt;
  });

  i18nAttrEls.forEach((el) => {
    parseAttrMap(el).forEach(({ attr, key }) => {
      const en = I18N.en[key];
      el.setAttribute(attr, isEn && en !== undefined ? en : el._i18nPt[attr]);
    });
  });

  langButtons.forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  // Outros blocos que dependem do idioma (menu, WhatsApp, detalhes...)
  langListeners.forEach((fn) => fn());
}

function setLanguage(lang) {
  applyLanguage(lang);
  try {
    localStorage.setItem(LANG_KEY, currentLang);
  } catch (e) {
    /* navegação privada: segue sem salvar */
  }
}

langButtons.forEach((btn) =>
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang)),
);

function savedLanguage() {
  try {
    return localStorage.getItem(LANG_KEY);
  } catch (e) {
    return null;
  }
}

/* 2. Cabeçalho: muda o fundo ao rolar a página ----------------------------- */
const header = document.getElementById("header");

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* 3. Menu mobile (abrir/fechar) -------------------------------------------- */
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  header.classList.toggle("menu-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
}

navToggle.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

// Fecha o menu ao clicar em um link, fora dele ou ao apertar Esc
nav
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("click", (e) => {
  if (!header.contains(e.target)) setMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

langListeners.push(() => setMenu(nav.classList.contains("is-open")));

/* 4. Destaca no menu a seção que está visível ------------------------------ */
const navLinks = document.querySelectorAll(".nav__link");
const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === `#${entry.target.id}`,
        );
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);

sections.forEach((section) => sectionObserver.observe(section));

/* 5. Animação de entrada dos elementos (.reveal) --------------------------- */
const revealEls = document.querySelectorAll(".reveal");

// Pequeno atraso em cascata para itens irmãos (cards de um mesmo grid)
revealEls.forEach((el) => {
  const siblings = Array.from(el.parentElement.children).filter((c) =>
    c.classList.contains("reveal"),
  );
  const index = siblings.indexOf(el);
  if (index > 0)
    el.style.setProperty("--delay", `${Math.min(index * 0.07, 0.5)}s`);
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

revealEls.forEach((el) => revealObserver.observe(el));

/* 6. Efeito de digitação no "Hello World!" --------------------------------- */
const typedEl = document.getElementById("typed");

if (typedEl && !prefersReducedMotion) {
  const text = typedEl.dataset.text;
  typedEl.textContent = "";
  let i = 0;

  setTimeout(function type() {
    typedEl.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(type, 90);
  }, 500);
}

/* 7. Luz que segue o mouse nos cards de projeto ---------------------------- */
const projectCards = document.querySelectorAll(".project");

projectCards.forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

/* 8. Detalhes do projeto (botão "Start") ----------------------------------- */
const modal = document.getElementById("projectModal");
const modalMedia = document.getElementById("modalMedia");
const modalType = document.getElementById("modalType");
const modalTitle = document.getElementById("modalTitle");
const modalGoal = document.getElementById("modalGoal");
const modalTags = document.getElementById("modalTags");
const modalGithub = document.getElementById("modalGithub");
const modalSite = document.getElementById("modalSite");
let currentProject = null;

function projectName(card) {
  // Só o nome principal do título (sem o complemento em <span>)
  return card.querySelector(".project__title").firstChild.textContent.trim();
}

function fillModal(card) {
  // Herda as cores do card
  ["--accent", "--accent-2"].forEach((prop) =>
    modal.style.setProperty(prop, card.style.getPropertyValue(prop)),
  );

  // Imagem: reaproveita a "janela" do card e troca o ícone pela captura
  const preview = card.querySelector(".project__preview").cloneNode(true);
  preview.querySelector(".project__start").remove();
  const image = card.dataset.image;

  if (image) {
    preview.querySelector(".project__visual").remove();
    preview.querySelector(".project__number").remove();
    const img = document.createElement("img");
    img.className = "modal__shot";
    img.src = image;
    img.alt = `${t("imageAlt")} ${projectName(card)}`;
    img.decoding = "async";
    preview.appendChild(img);
  }

  modalMedia.replaceChildren(preview);

  modalType.textContent = card.querySelector(".project__type").textContent;
  modalTitle.innerHTML = card.querySelector(".project__title").innerHTML;
  modalGoal.innerHTML = card.querySelector('[data-field="goal"]').innerHTML;
  modalTags.innerHTML = card.querySelector(".project__tags").innerHTML;
  modalGithub.href = card.dataset.github || "https://github.com/meduarr";

  // Link do site: só aparece quando o projeto tem um site publicado
  const site = card.dataset.site;
  modalSite.hidden = !site;
  if (site) modalSite.href = site;
}

function openProject(card) {
  currentProject = card;
  fillModal(card);
  modal.showModal();
  modal.scrollTop = 0;
  document.body.classList.add("modal-open");
}

modal.addEventListener("close", () => {
  currentProject = null;
  document.body.classList.remove("modal-open");
});

document
  .getElementById("modalClose")
  .addEventListener("click", () => modal.close());

// Clicar fora do painel (no fundo escurecido) também fecha
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

projectCards.forEach((card) => {
  card
    .querySelector(".project__start")
    .addEventListener("click", () => openProject(card));
});

function updateStartLabels() {
  projectCards.forEach((card) => {
    card
      .querySelector(".project__start")
      .setAttribute("aria-label", `${t("start")}: ${projectName(card)}`);
  });
  if (currentProject) fillModal(currentProject);
}

langListeners.push(updateStartLabels);

/* 9. Toast (aviso rápido na parte de baixo da tela) ------------------------ */
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

/* 10. Link do WhatsApp ----------------------------------------------------- */
const whatsappLink = document.getElementById("whatsappLink");
const phone = WHATSAPP_NUMBER.replace(/\D/g, "");

function updateWhatsappLink() {
  whatsappLink.href = `https://wa.me/${phone}?text=${encodeURIComponent(WHATSAPP_MESSAGE[currentLang])}`;
}

if (phone) {
  langListeners.push(updateWhatsappLink);
} else {
  // Enquanto o número não for configurado, evita um link quebrado
  whatsappLink.removeAttribute("target");
  whatsappLink.addEventListener("click", (e) => {
    e.preventDefault();
    showToast(t("whatsappSoon"));
  });
}

/* 11. Ano automático no rodapé --------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* 12. Aplica o idioma salvo (ou português) --------------------------------- */
applyLanguage(savedLanguage() || "pt");
