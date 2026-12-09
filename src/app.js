const header = document.querySelector("[data-site-header]");
const isSpanish = document.body?.dataset.locale !== "en";
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lockedScrollY = 0;
let menuPreviouslyFocused = null;

function setMenu(open) {
  if (!menuToggle || !mobileMenu) return;
  if (open) {
    menuPreviouslyFocused = document.activeElement;
    lockedScrollY = window.scrollY;
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
  } else {
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, lockedScrollY);
  }
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? (isSpanish ? "Cerrar menú" : "Close menu") : (isSpanish ? "Abrir menú" : "Open menu"));
  mobileMenu.setAttribute("aria-hidden", String(!open));
  mobileMenu.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  if (open) mobileMenu.querySelector("a")?.focus();
  else menuPreviouslyFocused?.focus();
}

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

mobileMenu?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));

const languageSwitch = document.querySelector(".language-switch");
if (languageSwitch && window.location.search && document.querySelector("[data-trip-form]")) {
  languageSwitch.href += window.location.search;
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false);
  if (event.key !== "Tab" || !document.body.classList.contains("menu-open")) return;
  const focusable = [...mobileMenu.querySelectorAll("a, button")].filter(item => !item.hasAttribute("disabled"));
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

function syncHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 48);
}

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

const revealItems = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach(item => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8%", threshold: .08 });
  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
    revealObserver.observe(item);
  });
}

if (!reduceMotion) {
  const parallaxItems = document.querySelectorAll("[data-parallax-media]");
  let ticking = false;
  const updateParallax = () => {
    const y = Math.min(window.scrollY * .085, 72);
    parallaxItems.forEach(item => item.style.setProperty("--parallax-y", `${y}px`));
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateParallax);
  }, { passive: true });
}

const journey = document.querySelector("[data-journey-hero]");
const landscapes = [...document.querySelectorAll("[data-landscape]")];
const routePath = document.querySelector(".journey-route path");
const routeLabels = [...document.querySelectorAll(".journey-route span")];
const sceneLabel = document.querySelector("[data-scene-label]");
const sceneCount = document.querySelector("[data-scene-count]");
const worlds = document.querySelector(".worlds-section");
const worldTrack = document.querySelector(".worlds-track");
const worldProgress = document.querySelector(".worlds-progress span");
const worldProgressBar = document.querySelector(".worlds-progress");
const worldPrev = document.querySelector("[data-world-prev]");
const worldNext = document.querySelector("[data-world-next]");
const memory = document.querySelector(".memory-section");

if (journey && !reduceMotion) {
  const sceneNames = isSpanish ? ["Chimborazo · 6.263 m", "Amazonía · Napo", "Costa · Chocó Andino", "Galápagos · Pacífico"] : ["Chimborazo · 6,263 m", "Amazon · Napo", "Coast · Chocó Andino", "Galápagos · Pacific"];
  let scheduled = false;
  const loadLandscape = index => {
    const image = landscapes[index]?.querySelector("img[data-src]");
    if (!image) return;
    if (image.dataset.srcset) image.srcset = image.dataset.srcset;
    image.src = image.dataset.src;
    delete image.dataset.src;
    delete image.dataset.srcset;
  };
  const clamp01 = value => Math.max(0, Math.min(1, value));
  const paintJourney = () => {
    const bounds = journey.getBoundingClientRect();
    const stageHeight = journey.querySelector(".journey-stage")?.getBoundingClientRect().height || window.innerHeight;
    const progress = clamp01(-bounds.top / Math.max(1, bounds.height - stageHeight));
    const scene = Math.min(3, Math.floor(progress * 4));
    const blend = scene === landscapes.length - 1 ? 0 : progress * 4 - scene;
    if (progress > .02) loadLandscape(scene + 1);
    if (scene > 0) loadLandscape(scene);
    landscapes.forEach((layer, index) => {
      const opacity = index === scene ? 1 - blend * .78 : index === scene + 1 ? blend : index < scene ? 0 : 0;
      layer.style.opacity = String(Math.max(0, opacity));
      layer.style.transform = `scale(${1.08 - progress * .06}) translate3d(${(index - scene) * progress * -1.3}%,${-progress * (index + 1) * 1.2}%,0)`;
    });
    journey.style.setProperty("--fg-x", `${-progress * 30}px`);
    journey.querySelectorAll(".journey-copy h1 span, .journey-copy h1 em").forEach((word, index) => {
      const fade = Math.max(0, (progress - .12 - index * .025) / .28);
      word.style.transform = `translate3d(${index === 1 ? fade * 10 : 0}px,${fade * -28}px,0)`;
      word.style.filter = `blur(${Math.min(5, fade * 5)}px)`;
      word.style.opacity = String(Math.max(.45, 1 - fade * .5));
    });
    routePath?.style.setProperty("--route-draw", String(1200 * (1 - progress)));
    routeLabels.forEach((label, index) => label.style.setProperty("--route-opacity", progress > index * .23 + .08 ? "1" : "0"));
    if (sceneLabel) sceneLabel.textContent = sceneNames[scene];
    if (sceneCount) sceneCount.textContent = `0${scene + 1} / 04`;
    scheduled = false;
  };
  const scheduleJourney = () => { if (scheduled) return; scheduled = true; requestAnimationFrame(paintJourney); };
  window.addEventListener("scroll", scheduleJourney, { passive: true });
  window.addEventListener("resize", scheduleJourney, { passive: true });
  scheduleJourney();
}

if (worlds && worldTrack) {
  const panels = [...worldTrack.querySelectorAll(".world-panel")];
  let scheduled = false, targetIndex = null, settleWorld;
  const currentIndex = () => {
    const trackCenter = worldTrack.getBoundingClientRect().left + worldTrack.clientWidth / 2;
    return panels.reduce((best, panel, index) => {
      const center = panel.getBoundingClientRect().left + panel.offsetWidth / 2;
      const bestCenter = panels[best].getBoundingClientRect().left + panels[best].offsetWidth / 2;
      return Math.abs(center - trackCenter) < Math.abs(bestCenter - trackCenter) ? index : best;
    }, 0);
  };
  const goToWorld = index => {
    targetIndex = Math.max(0, Math.min(panels.length - 1, index));
    const panel = panels[targetIndex];
    if (!panel) return;
    worldTrack.scrollTo({ left: panel.offsetLeft - panels[0].offsetLeft, behavior: reduceMotion ? "instant" : "smooth" });
    schedule();
  };
  worldPrev?.addEventListener("click", () => goToWorld((targetIndex ?? currentIndex()) - 1));
  worldNext?.addEventListener("click", () => goToWorld((targetIndex ?? currentIndex()) + 1));
  const paintWorlds = () => {
    const index = currentIndex();
    worldProgress?.style.setProperty("--progress", `${(index / Math.max(1, panels.length - 1)) * 100}%`);
    worldProgressBar?.setAttribute("aria-valuenow", String(index + 1));
    if (worldPrev) worldPrev.disabled = (targetIndex ?? index) === 0;
    if (worldNext) worldNext.disabled = (targetIndex ?? index) === panels.length - 1;
    scheduled = false;
  };
  const schedule = () => { if (scheduled) return; scheduled = true; requestAnimationFrame(paintWorlds); };
  worldTrack.addEventListener("scroll", () => {
    schedule(); clearTimeout(settleWorld);
    settleWorld = setTimeout(() => {targetIndex = null; schedule();},160);
  }, { passive: true });
  worldTrack.addEventListener('scrollend', () => {targetIndex = null; schedule();});
  worldTrack.tabIndex = 0;
  worldTrack.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    goToWorld(event.key === 'Home' ? 0 : event.key === 'End' ? panels.length-1 : (targetIndex ?? currentIndex())+(event.key === 'ArrowRight'?1:-1));
  });
  window.addEventListener("resize", schedule, { passive: true });
  let dragStart = null;
  worldTrack.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("a,button")) return;
    dragStart = { x: event.clientX, left: worldTrack.scrollLeft, id: event.pointerId };
    worldTrack.setPointerCapture(event.pointerId);
  });
  worldTrack.addEventListener("pointermove", event => {
    if (!dragStart || dragStart.id !== event.pointerId) return;
    if (Math.abs(event.clientX - dragStart.x) > 5) worldTrack.classList.add("is-dragging");
    if (worldTrack.classList.contains("is-dragging")) worldTrack.scrollLeft = dragStart.left - (event.clientX - dragStart.x);
  });
  const endDrag = event => {
    if (!dragStart || dragStart.id !== event.pointerId) return;
    dragStart = null;
    worldTrack.classList.remove("is-dragging");
    schedule();
  };
  worldTrack.addEventListener("pointerup", endDrag);
  worldTrack.addEventListener("pointercancel", endDrag);
  schedule();
}

if (!reduceMotion && memory) {
  let scheduled = false;
  const paintMemory = () => {
    const bounds = memory.getBoundingClientRect();
    memory.style.setProperty("--memory-y", `${Math.max(-24, Math.min(24, (bounds.top - window.innerHeight) * -.035))}px`);
    scheduled = false;
  };
  const schedule = () => { if (scheduled) return; scheduled = true; requestAnimationFrame(paintMemory); };
  window.addEventListener("scroll", schedule, { passive: true });
  schedule();
}

const expeditionStops = document.querySelectorAll(".expedition-stop");
if (reduceMotion || !("IntersectionObserver" in window)) expeditionStops.forEach(stop => stop.classList.add("is-active"));
else {
  const stopObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("is-active");
  }), { threshold: .45 });
  expeditionStops.forEach(stop => stopObserver.observe(stop));
}

const fullInfoToggle = document.querySelector("[data-expand-full-info]");
const fullInfoSections = [...document.querySelectorAll(".full-copy__section")];
fullInfoToggle?.addEventListener("click", () => {
  const shouldOpen = fullInfoToggle.getAttribute("aria-expanded") !== "true";
  fullInfoSections.forEach(section => { section.open = shouldOpen; });
  fullInfoToggle.setAttribute("aria-expanded", String(shouldOpen));
  const label = fullInfoToggle.querySelector("span");
  if (label) label.textContent = shouldOpen
    ? (isSpanish ? "Ocultar información" : "Hide full information")
    : (isSpanish ? "Ver información completa" : "View full information");
});

document.querySelectorAll(".program-day__detail").forEach(detail => {
  const toggle = detail.querySelector(".program-day__toggle");
  if (!toggle) return;
  toggle.innerHTML = `<svg class="icon program-day__right" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg><svg class="icon program-day__down" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m8 10 4 4 4-4"/></svg><span class="sr-only">${isSpanish ? "Ver información completa" : "View full information"}</span>`;
  const updateLabel = () => {
    const label = detail.open
      ? (isSpanish ? "Cerrar detalle del día" : "Close day details")
      : (isSpanish ? "Abrir detalle del día" : "Open day details");
    toggle.title = label;
    toggle.setAttribute("aria-label", label);
  };
  updateLabel();
  detail.addEventListener("toggle", updateLabel);
});

document.querySelectorAll(".compass-cta").forEach(button => {
  if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
  button.addEventListener("pointermove", event => {
    const rect = button.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    button.style.transform = `translate(${dx * .08}px,${dy * .08}px)`;
    button.querySelector(".icon")?.style.setProperty("transform", `rotate(${Math.atan2(dy, dx) * 180 / Math.PI}deg)`);
  });
  button.addEventListener("pointerleave", () => { button.style.transform = ""; button.querySelector(".icon")?.style.removeProperty("transform"); });
});

const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxCount = document.querySelector("[data-lightbox-count]");
const galleryItems = [...document.querySelectorAll("[data-gallery-item]")];
let activeGalleryIndex = 0;
let activeGallery = [];
let galleryOpener = null;
let lightboxTouchStart = null;

function closeLightbox() {
  lightbox?.close();
}

function showGalleryImage(index) {
  if (!lightboxImage || !activeGallery.length) return;
  activeGalleryIndex = (index + activeGallery.length) % activeGallery.length;
  const item = activeGallery[activeGalleryIndex];
  lightboxImage.src = item.dataset.src;
  lightboxImage.alt = item.dataset.alt;
  if (lightboxCount) lightboxCount.textContent = `${String(activeGalleryIndex + 1).padStart(2, "0")} / ${String(activeGallery.length).padStart(2, "0")}`;
}

galleryItems.forEach(item => {
  item.addEventListener("click", event => {
    if (event.defaultPrevented || !lightbox || !lightboxImage) return;
    galleryOpener = item;
    const group = item.closest('[data-andes-carousel], .gallery-grid');
    activeGallery = group ? [...group.querySelectorAll('[data-gallery-item]')] : [item];
    showGalleryImage(activeGallery.indexOf(item));
    if (!lightbox.open) lightbox.showModal();
  });
});

document.querySelector("[data-lightbox-close]")?.addEventListener("click", closeLightbox);
document.querySelector("[data-lightbox-prev]")?.addEventListener("click", () => showGalleryImage(activeGalleryIndex - 1));
document.querySelector("[data-lightbox-next]")?.addEventListener("click", () => showGalleryImage(activeGalleryIndex + 1));
lightbox?.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
lightbox?.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") showGalleryImage(activeGalleryIndex - 1);
  if (event.key === "ArrowRight") showGalleryImage(activeGalleryIndex + 1);
});
lightbox?.addEventListener("close", () => {
  // Keep the underlying rail on the photo selected in the viewer.
  const selected = activeGallery[activeGalleryIndex];
  const track = selected?.closest('[data-andes-track], .gallery-grid--villa');
  if (track && track.scrollWidth > track.clientWidth) {
    const slide = selected.closest('.andes-carousel__slide') || selected;
    const first = track.firstElementChild;
    track.scrollTo({left: slide.offsetLeft - first.offsetLeft, behavior: 'instant'});
  }
  (selected || galleryOpener)?.focus({preventScroll:true});
});
lightbox?.addEventListener("touchstart", event => {
  lightboxTouchStart = event.touches.length === 1
    ? {x: event.touches[0].clientX, y: event.touches[0].clientY} : null;
}, { passive: true });
lightbox?.addEventListener("touchmove", event => {
  if (event.touches.length !== 1) lightboxTouchStart = null;
}, { passive: true });
lightbox?.addEventListener("touchcancel", () => {lightboxTouchStart = null;});
lightbox?.addEventListener("touchend", event => {
  const start = lightboxTouchStart, end = event.changedTouches[0];
  lightboxTouchStart = null;
  if (!start || !end) return;
  const dx = end.clientX - start.x, dy = end.clientY - start.y;
  if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
  showGalleryImage(activeGalleryIndex + (dx < 0 ? 1 : -1));
}, { passive: true });

// All photo rails retain native touch scrolling and allow mouse dragging.
// Suppress the click after a drag so that swiping does not open the viewer.
document.querySelectorAll('[data-andes-track], .gallery-grid--villa').forEach(track => {
  let drag = null, suppressClick = false;
  track.addEventListener('dragstart', event => event.preventDefault());
  track.addEventListener('pointerdown', event => {
    suppressClick = false;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = {x:event.clientX, left:track.scrollLeft, id:event.pointerId};
  });
  track.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    if (Math.abs(event.clientX - drag.x) > 6 && !suppressClick) {
      suppressClick = true;
      track.classList.add('is-dragging');
      track.setPointerCapture(event.pointerId);
    }
    if (suppressClick) track.scrollLeft = drag.left - (event.clientX - drag.x);
  });
  const end = () => {drag = null;track.classList.remove('is-dragging');};
  track.addEventListener('pointerup', end);
  track.addEventListener('pointercancel', end);
  track.addEventListener('lostpointercapture', end);
  window.addEventListener('pointerup', end);
  track.addEventListener('click', event => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, true);
  if (!track.matches('.gallery-grid--villa')) return;
  track.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key) || track.scrollWidth <= track.clientWidth) return;
    const items = [...track.querySelectorAll('[data-gallery-item]')];
    const start = items[0].offsetLeft;
    const current = items.reduce((best,item,index) => Math.abs(item.offsetLeft-start-track.scrollLeft) < Math.abs(items[best].offsetLeft-start-track.scrollLeft) ? index : best,0);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length-1 : Math.max(0, Math.min(items.length-1,current+(event.key === 'ArrowRight'?1:-1)));
    event.preventDefault();
    track.scrollTo({left:items[next].offsetLeft-start,behavior:reduceMotion?'instant':'smooth'});
    items[next].focus({preventScroll:true});
  });
});

const form = document.querySelector("[data-trip-form]");

if (form) {
  const params = new URLSearchParams(window.location.search);
  const requestedDestination = params.get("destination");
  const lodge = params.get("lodge");
  const program = params.get("program");
  const experience = params.get("experience")?.replaceAll("Grand Océano Spray", "Grand Ocean Spray");
  const lodgeNames = { huasquila: "Huasquila Amazon Lodge", "la-selva": "La Selva Eco-Lodge", sani: "Sani Lodge" };
  const contextParts = [lodgeNames[lodge] || lodge, program, experience].filter(Boolean);
  const context = contextParts.join(" · ");
  const destinationInput = requestedDestination && form.querySelector(`input[name="destinations"][data-destination="${CSS.escape(requestedDestination)}"]`);
  if (destinationInput) destinationInput.checked = true;
  if (form.elements.trip_context && context) form.elements.trip_context.value = context;
  const contextBanner = form.querySelector("[data-form-context]");
  if (contextBanner && (requestedDestination || context)) {
    const destinationLabel = destinationInput?.closest("label")?.querySelector("strong")?.textContent;
    contextBanner.hidden = false;
    contextBanner.textContent = [destinationLabel, ...contextParts].filter(Boolean).join(" · ");
  }
  const preferredExperience = form.elements.experience;
  if (preferredExperience && experience) {
    const option = [...preferredExperience.options].find(item => item.value.toLowerCase() === experience.toLowerCase());
    if (option) preferredExperience.value = option.value;
  }
  const whatsappLink = form.querySelector("[data-form-whatsapp]");
  const refreshWhatsApp = () => {
    if (!whatsappLink) return;
    const data = new FormData(form);
    const destinationNames = data.getAll("destinations").join(", ");
    const message = [
      isSpanish ? "Hola, Inca Holidays. Quisiera consultar sobre mi viaje." : "Hello Inca Holidays. I would like to ask about my trip.",
      context ? `${isSpanish ? "Experiencia" : "Experience"}: ${context}` : "",
      destinationNames ? `${isSpanish ? "Destino" : "Destination"}: ${destinationNames}` : "",
      data.get("name") ? `${isSpanish ? "Nombre" : "Name"}: ${data.get("name")}` : "",
      data.get("travelers") ? `${isSpanish ? "Viajeros" : "Travelers"}: ${data.get("travelers")}` : "",
      data.get("start") ? `${isSpanish ? "Inicio aproximado" : "Approximate start"}: ${data.get("start")}` : "",
      data.get("comments") ? `${isSpanish ? "Comentarios" : "Notes"}: ${data.get("comments")}` : ""
    ].filter(Boolean).join("\n");
    whatsappLink.href = `https://wa.me/593996189559?text=${encodeURIComponent(message)}`;
  };
  refreshWhatsApp();

  const clearError = field => {
    field.removeAttribute("aria-invalid");
    const error = field.closest("label")?.querySelector(".field-error");
    if (error) error.textContent = "";
  };

  const showError = (field, message) => {
    field.setAttribute("aria-invalid", "true");
    const error = field.closest("label")?.querySelector(".field-error");
    if (error) error.textContent = message;
  };

  form.querySelectorAll("input, select, textarea").forEach(field => {
    field.addEventListener("input", () => { clearError(field); refreshWhatsApp(); });
    field.addEventListener("change", () => { clearError(field); refreshWhatsApp(); });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const status = form.querySelector("[data-form-status]");
    const submit = form.querySelector('button[type="submit"]');
    const submitLabel = submit.querySelector("span");
    const fields = [...form.querySelectorAll("input[required], select[required], textarea[required]")];
    let valid = true;
    let firstInvalid = null;

    fields.forEach(field => {
      clearError(field);
      if (field.type === "checkbox") return;
      if (!field.value.trim()) {
        showError(field, isSpanish ? "Este campo es obligatorio." : "This field is required.");
        valid = false;
        firstInvalid ||= field;
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        showError(field, isSpanish ? "Introduce un correo válido." : "Enter a valid email address.");
        valid = false;
        firstInvalid ||= field;
      }
    });

    const destinations = [...form.querySelectorAll('input[name="destinations"]:checked')];
    const destinationError = form.querySelector("[data-destination-error]");
    destinationError.textContent = "";
    if (!destinations.length) {
      destinationError.textContent = isSpanish ? "Selecciona al menos un destino." : "Select at least one destination.";
      valid = false;
      firstInvalid ||= form.querySelector('input[name="destinations"]');
    }

    const consent = form.querySelector('input[name="consent"]');
    const consentError = form.querySelector(".consent-error");
    consentError.textContent = "";
    if (!consent.checked) {
      consent.setAttribute("aria-invalid", "true");
      consentError.textContent = isSpanish ? "Confirma antes de preparar el correo." : "Please confirm before preparing the email.";
      valid = false;
      firstInvalid ||= consent;
    }

    const start = form.elements.start.value;
    const end = form.elements.end.value;
    if (start && end && end < start) {
      showError(form.elements.end, isSpanish ? "El mes de finalización debe ser posterior al de inicio." : "The end month must be after the start month.");
      valid = false;
      firstInvalid ||= form.elements.end;
    }

    if (!valid) {
      status.className = "form-status";
      status.textContent = isSpanish ? "Revisa los campos destacados." : "Please review the highlighted fields.";
      firstInvalid?.focus();
      return;
    }

    if (form.elements.company_website?.value) {
      form.reset();
      status.textContent = "";
      return;
    }

    submit.disabled = true;
    submitLabel.textContent = isSpanish ? "Preparando tu solicitud" : "Preparing your request";
    status.className = "form-status";
    status.textContent = isSpanish ? "Creando un correo preparado para que lo revises." : "Creating a pre-filled email for your review.";

    const data = new FormData(form);
    const selectedDestinations = data.getAll("destinations").join(", ");
    const body = [
      isSpanish ? "Hola, Inca Holidays:" : "Hello Inca Holidays,",
      "",
      isSpanish ? "Me gustaría comenzar a planificar un viaje a medida." : "I would like to begin planning a tailor-made journey.",
      "",
      `${isSpanish ? "Nombre" : "Name"}: ${data.get("name")}`,
      `${isSpanish ? "Correo" : "Email"}: ${data.get("email")}`,
      `WhatsApp: ${data.get("whatsapp")}`,
      `${isSpanish ? "Viajeros" : "Travelers"}: ${data.get("travelers")}`,
      `${isSpanish ? "Destinos" : "Destinations"}: ${selectedDestinations}`,
      `${isSpanish ? "Experiencia seleccionada" : "Selected experience"}: ${data.get("trip_context") || data.get("experience") || (isSpanish ? "Por definir" : "To be decided")}`,
      `${isSpanish ? "Inicio aproximado" : "Approximate start"}: ${data.get("start")}`,
      `${isSpanish ? "Fin aproximado" : "Approximate end"}: ${data.get("end") || (isSpanish ? "Flexible" : "Flexible")}`,
      `${isSpanish ? "Experiencia preferida" : "Preferred experience"}: ${data.get("experience")}`,
      "",
      isSpanish ? "Comentarios o preferencias:" : "Comments or preferences:",
      data.get("comments") || (isSpanish ? "Todavía no hay comentarios adicionales." : "No additional comments yet."),
      "",
      isSpanish ? "Gracias." : "Thank you."
    ].join("\n");
    const mailto = `mailto:incaholidays@yahoo.com?subject=${encodeURIComponent(`Custom Ecuador itinerary request — ${data.get("name")}`)}&body=${encodeURIComponent(body)}`;

    window.setTimeout(() => {
      submit.disabled = false;
      submitLabel.textContent = isSpanish ? "Preparar mi solicitud de viaje" : "Prepare my trip request";
      status.className = "form-status is-prepared";
      status.innerHTML = isSpanish ? `<strong>Tu solicitud está lista.</strong><br>Revísala y envíala desde tu aplicación de correo.<br><a href="${mailto}">Abrir el borrador de correo</a>` : `<strong>Your request is ready.</strong><br>Review and send it from your email application.<br><a href="${mailto}">Open the email draft</a>`;
      status.querySelector("a")?.focus();
    }, 450);
  });
}
