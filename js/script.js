/* ============================================================
   MI EXPERIENCIA EN MODA ECCI — script.js
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Año dinámico ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navegación móvil ---------- */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Toggle de idioma ES / EN ---------- */
  const langButtons = document.querySelectorAll("[data-lang-btn]");
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang-btn");
      document.body.classList.toggle("lang-en", lang === "en");
      document.querySelectorAll("[data-lang-btn]").forEach((b) => {
        const active = b.getAttribute("data-lang-btn") === lang;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
    });
  });

  /* ---------- Círculo cromático interactivo ---------- */
  const wheel = document.getElementById("color-wheel");
  const readoutSwatch = document.querySelector(".readout-swatch");
  const readoutName = document.querySelector(".readout-name");
  const readoutTags = document.querySelector(".readout-tags");

  // Asociaciones de color (catálogo personal, según ejercicio de la charla)
  const colorCatalog = [
    { max: 45,  hex: "#C23B22", name: "Rojo cinabrio",    tags: "cálido · pasión · alerta" },
    { max: 95,  hex: "#D97B3B", name: "Naranja damasco",  tags: "cálido · energía · apetito" },
    { max: 150, hex: "#D9A23B", name: "Ocre orpimente",   tags: "cálido · tierra · memoria" },
    { max: 205, hex: "#9CAE4F", name: "Verde pasto",      tags: "natural · equilibrio · calma" },
    { max: 260, hex: "#5C7A4A", name: "Verde Scheele",    tags: "frío-neutro · historia · advertencia" },
    { max: 312, hex: "#2C7A7A", name: "Turquesa Holo",    tags: "frío · misterio · ilusión óptica" },
    { max: 335, hex: "#2C4A6E", name: "Azul ultramar",    tags: "frío · devoción · distancia" },
    { max: 360, hex: "#5B3A6E", name: "Púrpura de Tiro",  tags: "frío · realeza · escasez" },
  ];

  function pickFromAngle(angleDeg) {
    const normalized = ((angleDeg % 360) + 360) % 360;
    return colorCatalog.find((c) => normalized <= c.max) || colorCatalog[0];
  }

  function updateReadout(entry) {
    if (!readoutSwatch || !readoutName || !readoutTags) return;
    readoutSwatch.style.background = entry.hex;
    readoutName.textContent = entry.name;
    readoutTags.textContent = entry.tags;
  }

  if (wheel) {
    function handleWheelEvent(clientX, clientY) {
      const rect = wheel.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      if (angle < 0) angle += 360;
      updateReadout(pickFromAngle(angle));
    }

    wheel.addEventListener("mousemove", (e) => handleWheelEvent(e.clientX, e.clientY));
    wheel.addEventListener("click", (e) => handleWheelEvent(e.clientX, e.clientY));
    wheel.addEventListener("touchstart", (e) => {
      const t = e.touches[0];
      handleWheelEvent(t.clientX, t.clientY);
    }, { passive: true });
    wheel.addEventListener("touchmove", (e) => {
      const t = e.touches[0];
      handleWheelEvent(t.clientX, t.clientY);
    }, { passive: true });

    // Estado inicial
    updateReadout(colorCatalog[0]);
  }

  /* ---------- Carrusel de momentos (Bootstrap-style, sin dependencia) ---------- */
  const carousel = document.querySelector(".carousel");
  if (carousel) {
    const track = carousel.querySelector(".carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const dotsWrap = carousel.querySelector(".carousel-dots");
    const prevBtn = carousel.querySelector(".carousel-prev");
    const nextBtn = carousel.querySelector(".carousel-next");
    let current = 0;
    let autoTimer;

    function renderDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = "";
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.className = "carousel-dot" + (i === current ? " active" : "");
        dot.setAttribute("aria-label", `Ir a la diapositiva ${i + 1}`);
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
      });
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      renderDots();
    }

    function startAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goTo(current + 1), 7000);
    }

    if (prevBtn) prevBtn.addEventListener("click", () => { goTo(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { goTo(current + 1); startAuto(); });

    renderDots();
    startAuto();
  }

  /* ---------- Buscador del glosario ---------- */
  const glossarySearch = document.getElementById("glossary-search");
  const glossaryItems = document.querySelectorAll(".accordion-item");
  if (glossarySearch) {
    glossarySearch.addEventListener("input", () => {
      const q = glossarySearch.value.trim().toLowerCase();
      glossaryItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        item.classList.toggle("glossary-hidden", q.length > 0 && !text.includes(q));
      });
    });
  }

  /* ---------- Modal de créditos ---------- */
  const modalBackdrop = document.getElementById("credits-modal");
  const openModalBtns = document.querySelectorAll("[data-open-credits]");
  const closeModalBtns = document.querySelectorAll("[data-close-credits]");

  function openModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.add("open");
    const closeBtn = modalBackdrop.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
  }

  openModalBtns.forEach((btn) => btn.addEventListener("click", openModal));
  closeModalBtns.forEach((btn) => btn.addEventListener("click", closeModal));
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

});
