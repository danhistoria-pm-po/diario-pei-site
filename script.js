/* ==========================================================================
   CONFIGURAÇÃO CENTRALIZADA — DIÁRIO PEI
   Altere as constantes abaixo em um único lugar para atualizar toda a página.
   ========================================================================== */
const APP_URL = "https://diario-pei.vercel.app";
const WHATSAPP_NUMBER = "5512981411069";
const DEFAULT_WHATSAPP_MESSAGE =
  "Olá! Gostaria de solicitar o piloto gratuito de 30 dias do Diário PEI para a nossa escola.";

/**
 * Monta o link oficial do WhatsApp com mensagem codificada.
 */
function buildWhatsAppUrl(customMessage) {
  const message = customMessage || DEFAULT_WHATSAPP_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Aplica automaticamente a URL do sistema e os links de WhatsApp em todos os CTAs.
 */
function hydrateLinks() {
  const appLinks = document.querySelectorAll("[data-app-link]");
  appLinks.forEach((el) => {
    el.setAttribute("href", APP_URL);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const waLinks = document.querySelectorAll("[data-whatsapp-cta]");
  waLinks.forEach((el) => {
    const customMsg = el.getAttribute("data-whatsapp-message");
    el.setAttribute("href", buildWhatsAppUrl(customMsg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
}

/**
 * Controle da navbar fixa ao rolar a página.
 */
function initNavbarScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 12) {
      header.classList.add("navbar-scrolled");
    } else {
      header.classList.remove("navbar-scrolled");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/**
 * Menu mobile acessível.
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");

  if (!toggleBtn || !mobileMenu) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.classList.toggle("hidden", !isOpen);
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle("hidden", isOpen);
      iconClose.classList.toggle("hidden", !isOpen);
    }
  };

  toggleBtn.addEventListener("click", () => {
    const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen);
  });

  // Fecha o menu ao clicar em qualquer link âncora
  mobileMenu.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

/**
 * Interatividade do Mockup do Diário PEI na Hero Section:
 * - Alternância entre visão Coordenação/AEE e Professor
 * - Simulação de novo registro rápido no Diário de Bordo
 */
function initHeroMockup() {
  const roleButtons = document.querySelectorAll("[data-mockup-role]");
  const roleBadge = document.getElementById("mockup-role-badge");
  const rolePermissionNote = document.getElementById("mockup-permission-note");
  const laudoBlock = document.getElementById("mockup-laudo-block");
  const addEntryBtn = document.getElementById("mockup-add-entry");
  const feedList = document.getElementById("mockup-feed-list");

  if (roleButtons.length > 0 && roleBadge && rolePermissionNote) {
    roleButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const role = btn.getAttribute("data-mockup-role");

        roleButtons.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("bg-white", active);
          b.classList.toggle("text-emerald-800", active);
          b.classList.toggle("shadow-sm", active);
          b.classList.toggle("text-emerald-100", !active);
          b.classList.toggle("hover:text-white", !active);
        });

        if (role === "coordenacao") {
          roleBadge.textContent = "Perfil: Coordenação / AEE";
          rolePermissionNote.textContent =
            "Visualização completa: laudos, metas do PEI e diário da equipe.";
          if (laudoBlock) laudoBlock.classList.remove("hidden");
        } else {
          roleBadge.textContent = "Perfil: Professor Regente";
          rolePermissionNote.textContent =
            "Acesso restrito às metas pedagógicas e registros da turma.";
          if (laudoBlock) laudoBlock.classList.add("hidden");
        }
      });
    });
  }

  // Simulação de registro rápido no Diário de Bordo
  if (addEntryBtn && feedList) {
    let demoAdded = false;
    addEntryBtn.addEventListener("click", () => {
      if (demoAdded) return;
      demoAdded = true;

      const item = document.createElement("div");
      item.className =
        "rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs transition-all";
      item.innerHTML = `
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="font-semibold text-emerald-900">Novo registro • Agora mesmo</span>
          <span class="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-800">Salvo</span>
        </div>
        <p class="text-slate-700 leading-relaxed">
          Atividade de leitura guiada concluída com apoio visual. Aluno manteve foco por 20 minutos e interagiu com a dupla.
        </p>
      `;
      feedList.prepend(item);

      addEntryBtn.innerHTML = `
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
        Registro salvo no prontuário
      `;
      addEntryBtn.classList.remove("bg-emerald-600", "hover:bg-emerald-700");
      addEntryBtn.classList.add("bg-emerald-800", "cursor-default");
    });
  }
}

/**
 * Acordeão acessível para Dúvidas Frequentes (FAQ).
 */
function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.getAttribute("data-open") === "true";

      // Fecha outros itens abertos para manter leitura limpa
      items.forEach((other) => {
        if (other !== item) {
          other.setAttribute("data-open", "false");
          const otherBtn = other.querySelector(".faq-trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        }
      });

      item.setAttribute("data-open", String(!isOpen));
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });
}

/**
 * Animação discreta de entrada ao rolar.
 */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || els.length === 0) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  els.forEach((el) => observer.observe(el));
}

/**
 * Atualiza o ano no rodapé automaticamente.
 */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateLinks();
  initNavbarScroll();
  initMobileMenu();
  initHeroMockup();
  initFaqAccordion();
  initScrollReveal();
  initFooterYear();
});
