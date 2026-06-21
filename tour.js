// ── TRANSLATION HELPER ──
function getT(key, fallback) {
  try {
    var lang = localStorage.getItem("nv_lang") || "en";
    if (
      window.__NV_TRANSLATIONS &&
      window.__NV_TRANSLATIONS[lang] &&
      window.__NV_TRANSLATIONS[lang][key]
    ) {
      return window.__NV_TRANSLATIONS[lang][key];
    }
  } catch (e) {}
  return fallback || key;
}
// NOTIFICATION SYSTEM
const ICONS = {
  info: `<svg class="notif__icon" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 4a1 1 0 110 2 1 1 0 010-2zm1 4a1 1 0 10-2 0v5a1 1 0 102 0v-5z"/></svg>`,
  success: `<svg class="notif__icon" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.707 7.293a1 1 0 00-1.414 0L11 13.586l-1.793-1.793a1 1 0 00-1.414 1.414l2.5 2.5a1 1 0 001.414 0l5-5a1 1 0 000-1.414z"/></svg>`,
  warning: `<svg class="notif__icon" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9a1 1 0 011 1v4a1 1 0 11-2 0v-4a1 1 0 011-1zm0 8a1 1 0 100 2 1 1 0 000-2z"/></svg>`,
  error: `<svg class="notif__icon" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 5a1 1 0 112 0v5a1 1 0 11-2 0V7zm1 9a1 1 0 100 2 1 1 0 000-2z"/></svg>`,
};
const CLOSE_ICON = `<svg viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.293 5.293a1 1 0 011.414 0L12 10.586l5.293-5.293a1 1 0 111.414 1.414L13.414 12l5.293 5.293a1 1 0 01-1.414 1.414L12 13.414l-5.293 5.293a1 1 0 01-1.414-1.414L10.586 12 5.293 6.707a1 1 0 010-1.414z"/></svg>`;

function showNotification(type, message, duration) {
  type = type || "info";
  message = message || "";
  duration = duration || 4500;
  const container = document.getElementById("notification-container");
  if (!container) return;
  const notif = document.createElement("div");
  notif.className = "notif notif--" + type;
  notif.setAttribute("role", "alert");
  notif.setAttribute("aria-live", "polite");
  notif.innerHTML =
    (ICONS[type] || ICONS.info) +
    '<span class="notif__title">' +
    message +
    "</span>" +
    '<button class="notif__close" aria-label="Close">' +
    CLOSE_ICON +
    "</button>";
  container.appendChild(notif);
  requestAnimationFrame(() =>
    requestAnimationFrame(() => notif.classList.add("show")),
  );
  notif
    .querySelector(".notif__close")
    .addEventListener("click", () => dismissNotif(notif));
  notif._timer = setTimeout(() => dismissNotif(notif), duration);
}

function dismissNotif(notif) {
  clearTimeout(notif._timer);
  notif.classList.remove("show");
  notif.classList.add("hide");
  notif.addEventListener("transitionend", () => notif.remove(), { once: true });
}

// FIELD STATE HELPERS
function setFieldState(field, state) {
  field.classList.remove(
    "field-default",
    "field-valid",
    "field-invalid",
    "input-error",
  );
  field.classList.add("field-" + state);
}
function getFieldState(field) {
  if (field.classList.contains("field-valid")) return "valid";
  if (field.classList.contains("field-invalid")) return "invalid";
  return "default";
}

// intl-tel-input instances
let itiPhone, itiWhatsapp;

function initPhoneFields() {
  const phoneEl = document.getElementById("phone");
  const whatsappEl = document.getElementById("whatsapp");
  if (!phoneEl || !whatsappEl) return;
  const sharedOptions = {
    initialCountry: "eg",
    separateDialCode: true,
    preferredCountries: ["eg", "sa", "ae", "us", "gb"],
    loadUtils: () =>
      import("https://cdn.jsdelivr.net/npm/intl-tel-input@23.8.1/build/js/utils.js"),
  };
  itiPhone = window.intlTelInput(phoneEl, sharedOptions);
  itiWhatsapp = window.intlTelInput(whatsappEl, sharedOptions);
  [phoneEl, whatsappEl].forEach((field) => {
    field.addEventListener("input", () => {
      if (field.value.trim()) setFieldState(field, "valid");
      else setFieldState(field, "default");
    });
    field.addEventListener("keydown", (e) => {
      const allowed = /[0-9+\-\s()]/;
      const nav = ["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight"];
      if (!allowed.test(e.key) && !nav.includes(e.key)) {
        e.preventDefault();
        showNotification(
          "warning",
          getT("notif_numbers_only", "Please enter numbers only, not text."),
        );
      }
    });
    field.addEventListener("paste", (e) => {
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData).getData("text");
      const cleaned = pasted.replace(/[^0-9+\-\s()]/g, "");
      if (pasted !== cleaned)
        showNotification(
          "warning",
          getT("notif_numbers_only", "Please enter numbers only, not text."),
        );
      const cur = field.selectionStart;
      field.value =
        field.value.slice(0, cur) +
        cleaned +
        field.value.slice(field.selectionEnd);
      if (field.value.trim()) setFieldState(field, "valid");
    });
  });
}

function validatePhone(field, iti) {
  const val = field.value.trim();
  if (!val) {
    setFieldState(field, "invalid");
    return false;
  }
  if (!iti.isValidNumber()) {
    setFieldState(field, "invalid");
    return false;
  }
  setFieldState(field, "valid");
  return true;
}

function getFullNumber(iti) {
  return iti ? iti.getNumber() : "";
}

function validateFullName(field) {
  const val = field.value.trim();
  if (!val) {
    setFieldState(field, "invalid");
    return false;
  }
  const words = val.split(/\s+/).filter((w) => w.length > 0);
  if (words.length < 2) {
    setFieldState(field, "invalid");
    showNotification(
      "warning",
      getT("notif_full_name", "Please enter at least a first and last name."),
    );
    return false;
  }
  setFieldState(field, "valid");
  return true;
}

function validateEmail(field) {
  const val = field.value.trim();
  if (!val) {
    setFieldState(field, "invalid");
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    setFieldState(field, "invalid");
    return false;
  }
  setFieldState(field, "valid");
  return true;
}

function validateRequired(field) {
  if (!field.value.trim()) {
    setFieldState(field, "invalid");
    return false;
  }
  setFieldState(field, "valid");
  return true;
}

// HAMBURGER
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});
document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    mobileMenu.classList.remove("open");
  });
});

// CONTACT FORM
const CONTACT_STORAGE_KEY = "nilevoyage_contact";

function saveContactData() {
  if (!contactForm) return;
  const data = {
    name: document.getElementById("name")?.value || "",
    phone: document.getElementById("phone")?.value || "",
    whatsapp: document.getElementById("whatsapp")?.value || "",
    email: contactForm.querySelector('input[type="email"]')?.value || "",
    subject:
      contactForm.querySelector('input[placeholder*="Subject"]')?.value || "",
    message: contactForm.querySelector("textarea")?.value || "",
  };
  localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(data));
}

function loadContactData() {
  try {
    const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.name) {
      const f = document.getElementById("name");
      if (f) {
        f.value = data.name;
        setFieldState(f, "valid");
      }
    }
    if (data.phone) {
      const f = document.getElementById("phone");
      if (f) {
        f.value = data.phone;
        setFieldState(f, "valid");
      }
    }
    if (data.whatsapp) {
      const f = document.getElementById("whatsapp");
      if (f) {
        f.value = data.whatsapp;
        setFieldState(f, "valid");
      }
    }
    if (data.email) {
      const f = contactForm.querySelector('input[type="email"]');
      if (f) {
        f.value = data.email;
        setFieldState(f, "valid");
      }
    }
    if (data.subject) {
      const f = contactForm.querySelector('input[placeholder*="Subject"]');
      if (f) {
        f.value = data.subject;
        setFieldState(f, "valid");
      }
    }
    if (data.message) {
      const f = contactForm.querySelector("textarea");
      if (f) {
        f.value = data.message;
        setFieldState(f, "valid");
      }
    }
  } catch (e) {}
}

function clearContactData() {
  localStorage.removeItem(CONTACT_STORAGE_KEY);
  if (!contactForm) return;
  contactForm.reset();
  contactForm
    .querySelectorAll("input, textarea")
    .forEach((f) => setFieldState(f, "default"));
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  initPhoneFields();
  contactForm
    .querySelectorAll("input, textarea")
    .forEach((f) => setFieldState(f, "default"));
  loadContactData();
  contactForm.querySelectorAll("input, textarea").forEach((f) => {
    f.addEventListener("input", saveContactData);
  });

  const nameField = document.getElementById("name");
  if (nameField) {
    nameField.title =
      "Please enter your full name (at least first and last name)";
    nameField.addEventListener("blur", () => validateFullName(nameField));
    nameField.addEventListener("input", () => {
      if (getFieldState(nameField) === "invalid") {
        const words = nameField.value
          .trim()
          .split(/\s+/)
          .filter((w) => w.length > 0);
        if (words.length >= 2) setFieldState(nameField, "valid");
      }
    });
  }

  const cfEmailField = contactForm.querySelector('input[type="email"]');
  if (cfEmailField) {
    cfEmailField.title = "Enter a valid email address, e.g. name@example.com";
    cfEmailField.addEventListener("blur", () => validateEmail(cfEmailField));
    cfEmailField.addEventListener("input", () => {
      if (getFieldState(cfEmailField) !== "default")
        validateEmail(cfEmailField);
    });
  }

  contactForm
    .querySelectorAll(
      "input:not(#name):not(#phone):not(#whatsapp):not([type='email'])[required], textarea[required]",
    )
    .forEach((f) => {
      f.addEventListener("blur", () => validateRequired(f));
      f.addEventListener("input", () => {
        if (getFieldState(f) !== "default") validateRequired(f);
      });
    });

  const clearContactBtn = document.getElementById("clearContactBtn");
  if (clearContactBtn) {
    clearContactBtn.addEventListener("click", () => {
      clearContactData();
      showNotification(
        "info",
        getT("notif_form_cleared", "Form cleared successfully."),
      );
    });
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let hasError = false;
    let emailError = false;
    const phoneField = document.getElementById("phone");
    const whatsappField = document.getElementById("whatsapp");
    if (nameField && !validateFullName(nameField)) hasError = true;
    if (phoneField && !phoneField.value.trim()) hasError = true;
    if (whatsappField && !whatsappField.value.trim()) hasError = true;
    if (cfEmailField && !validateEmail(cfEmailField)) {
      hasError = true;
      emailError = true;
    }
    contactForm
      .querySelectorAll(
        "input:not(#name):not(#phone):not(#whatsapp):not([type='email'])[required], textarea[required]",
      )
      .forEach((f) => {
        if (!validateRequired(f)) hasError = true;
      });
    if (emailError) {
      showNotification(
        "warning",
        getT("notif_valid_email", "Please enter a valid email address."),
      );
      return;
    }
    if (hasError) {
      showNotification(
        "warning",
        getT(
          "notif_fill_fields",
          "Please fill in all required fields correctly.",
        ),
      );
      return;
    }

    const fullName = nameField?.value.trim() || "";
    const email = cfEmailField?.value.trim() || "";
    const phone =
      getFullNumber(itiPhone) ||
      document.getElementById("phone")?.value.trim() ||
      "";
    const whatsapp =
      getFullNumber(itiWhatsapp) ||
      document.getElementById("whatsapp")?.value.trim() ||
      "";
    const subjEl = contactForm.querySelector(
      'input[placeholder*="Subject"], input[placeholder*="subject"]',
    );
    const subj = subjEl?.value.trim() || "";
    const message = contactForm.querySelector("textarea")?.value.trim() || "";

    const mailSubject = encodeURIComponent(
      "New Inquiry from NileVoyage Website",
    );
    const mailBody = encodeURIComponent(
      "You have a new message from the NileVoyage contact form:\n\n" +
        "Name:      " +
        fullName +
        "\n" +
        "Email:     " +
        email +
        "\n" +
        "Phone:     " +
        (phone || "Not provided") +
        "\n" +
        "WhatsApp:  " +
        (whatsapp || "Not provided") +
        "\n" +
        "Subject:   " +
        (subj || "Not specified") +
        "\n\n" +
        "Message:\n" +
        message +
        "\n\n---\nSent via NileVoyage Contact Form",
    );
    window.location.href =
      "mailto:fadyshokry2003@gmail.com?subject=" +
      mailSubject +
      "&body=" +
      mailBody;
    clearContactData();
    showNotification(
      "success",
      getT(
        "notif_msg_sent",
        "Message sent! We'll get back to you within 24 hours.",
      ),
    );
  });
}

// NEWSLETTER
const NL_STORAGE_KEY = "nilevoyage_newsletter";
const newsletterForm = document.querySelector(".newsletter-form");
if (newsletterForm) {
  const nlEmail = newsletterForm.querySelector("input");
  if (nlEmail) {
    setFieldState(nlEmail, "default");
    nlEmail.title = "Enter a valid email address to subscribe";
    try {
      const saved = localStorage.getItem(NL_STORAGE_KEY);
      if (saved) {
        nlEmail.value = saved;
        setFieldState(nlEmail, "valid");
      }
    } catch (e) {}
    nlEmail.addEventListener("input", function () {
      const val = this.value.trim();
      if (!val) {
        setFieldState(this, "default");
        localStorage.removeItem(NL_STORAGE_KEY);
      } else {
        validateEmail(this);
        try {
          localStorage.setItem(NL_STORAGE_KEY, val);
        } catch (e) {}
      }
    });
    nlEmail.addEventListener("blur", function () {
      const val = this.value.trim();
      if (!val) {
        setFieldState(this, "default");
        return;
      }
      const ok = validateEmail(this);
      if (!ok)
        showNotification(
          "warning",
          getT(
            "notif_valid_email_sub",
            "Please enter a valid email address to subscribe.",
          ),
        );
    });
  }
  const clearNlBtn = document.getElementById("clearNlBtn");
  if (clearNlBtn) {
    clearNlBtn.addEventListener("click", () => {
      if (nlEmail) {
        nlEmail.value = "";
        setFieldState(nlEmail, "default");
      }
      try {
        localStorage.removeItem(NL_STORAGE_KEY);
      } catch (e) {}
      showNotification(
        "info",
        getT("notif_nl_cleared", "Newsletter field cleared."),
      );
    });
  }
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!nlEmail) return;
    const val = nlEmail.value.trim();
    if (!val) {
      setFieldState(nlEmail, "invalid");
      showNotification(
        "warning",
        getT(
          "notif_email_required",
          "Please enter your email address to subscribe.",
        ),
      );
      return;
    }
    const ok = validateEmail(nlEmail);
    if (!ok) {
      showNotification(
        "warning",
        getT(
          "notif_valid_email_sub",
          "Please enter a valid email address to subscribe.",
        ),
      );
      return;
    }
    const subject = encodeURIComponent("NileVoyage Newsletter Subscription");
    const body = encodeURIComponent(
      "New newsletter subscription from: " +
        val +
        "\n\nPlease add this email to the NileVoyage newsletter list.",
    );
    window.location.href =
      "mailto:fadyshokry2003@gmail.com?subject=" + subject + "&body=" + body;
    nlEmail.value = "";
    setFieldState(nlEmail, "default");
    try {
      localStorage.removeItem(NL_STORAGE_KEY);
    } catch (e) {}
    showNotification(
      "success",
      getT(
        "notif_nl_ready",
        "Subscription ready! Your mail app will open shortly.",
      ),
    );
  });
}

// NOTE: "View Details" buttons are handled by tour-modal.js — NOT here
// Package / Choose Package buttons
document
  .querySelectorAll(".pkg-card .btn-gold, .pkg-card .btn-primary")
  .forEach((btn) => {
    btn.addEventListener("click", () =>
      showNotification(
        "success",
        getT(
          "notif_pkg_selected",
          "Package selected! Fill in the contact form below.",
        ),
      ),
    );
  });

// SEE MORE TOURS
const seeMoreBtn = document.getElementById("seeMoreTours");
const seeMoreWrap = document.getElementById("seeMoreWrap");
const extraToursGrid = document.getElementById("extraToursGrid");
if (seeMoreBtn && extraToursGrid) {
  seeMoreBtn.addEventListener("click", () => {
    extraToursGrid.style.display = "grid";
    seeMoreWrap.style.display = "none";
    extraToursGrid.querySelectorAll(".tour-card").forEach((card, i) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";
      card.style.transition =
        "opacity 0.6s ease " +
        i * 0.08 +
        "s, transform 0.6s ease " +
        i * 0.08 +
        "s, box-shadow 0.4s ease, background 0.4s ease";
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        }),
      );
    });
  });
}

// BACK TO TOP
const backToTop = document.getElementById("backToTop");
const heroSection = document.getElementById("home");
window.addEventListener(
  "scroll",
  () => {
    const heroHeight = heroSection ? heroSection.offsetHeight : 400;
    if (window.scrollY > heroHeight * 0.6) backToTop.classList.add("visible");
    else backToTop.classList.remove("visible");
  },
  { passive: true },
);

// SCROLL REVEAL
const revealEls = document.querySelectorAll(
  ".tour-card, .dest-card, .pkg-card, .why-card, .info-item",
);
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = entry.target.style.transform.replace(
          "translateY(30px)",
          "translateY(0)",
        );
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);
revealEls.forEach((el, i) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition =
    "opacity 0.6s ease " +
    (i % 4) * 0.1 +
    "s, transform 0.6s ease " +
    (i % 4) * 0.1 +
    "s, box-shadow 0.4s ease, background 0.4s ease, border-color 0.4s ease";
  observer.observe(el);
});

// IMAGE SLIDER
(function () {
  const slides = document.querySelectorAll(".slide");
  const dotsContainer = document.getElementById("sliderDots");
  let current = 0,
    timer;
  const INTERVAL = 7000;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "slider-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function goTo(n) {
    slides[current].classList.remove("active");
    dotsContainer.children[current].classList.remove("active");
    current = (n + slides.length) % slides.length;
    slides[current].classList.add("active");
    dotsContainer.children[current].classList.add("active");
  }
  function next() {
    goTo(current + 1);
  }
  function prev() {
    goTo(current - 1);
  }
  function startAuto() {
    timer = setInterval(next, INTERVAL);
  }
  function stopAuto() {
    clearInterval(timer);
  }

  document.getElementById("sliderNext").addEventListener("click", () => {
    stopAuto();
    next();
    startAuto();
  });
  document.getElementById("sliderPrev").addEventListener("click", () => {
    stopAuto();
    prev();
    startAuto();
  });

  const sliderLightbox = document.getElementById("sliderLightbox");
  const sliderLightboxImg = document.getElementById("sliderLightboxImg");
  const sliderLightboxClose = document.getElementById("sliderLightboxClose");
  const sliderImages = [
    { src: "images/gallery-1.jpg", alt: "White Desert under starry sky" },
    { src: "images/gallery-2.jpg", alt: "Hot air balloons over Luxor" },
    { src: "images/gallery-6.jpg", alt: "The Great Sphinx — Giza" },
    { src: "images/gallery-3.jpg", alt: "Camel Caravan — Sunset" },
    { src: "images/gallery-4.jpg", alt: "Ancient Hieroglyphs" },
    { src: "images/gallery-5.jpg", alt: "Luxury Nile Cruise" },
  ];

  slides.forEach((slide) => {
    slide.style.cursor = "zoom-in";
    slide.addEventListener("click", () => {
      const idx = parseInt(slide.dataset.index);
      if (isNaN(idx)) return;
      sliderLightboxImg.src = sliderImages[idx].src;
      sliderLightboxImg.alt = sliderImages[idx].alt;
      sliderLightbox.classList.add("open");
      document.body.style.overflow = "hidden";
      stopAuto();
    });
  });

  sliderLightboxClose.addEventListener("click", closeSliderLightbox);
  sliderLightbox.addEventListener("click", (e) => {
    if (e.target === sliderLightbox) closeSliderLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sliderLightbox.classList.contains("open"))
      closeSliderLightbox();
  });

  function closeSliderLightbox() {
    sliderLightbox.classList.remove("open");
    document.body.style.overflow = "";
    startAuto();
  }

  const wrapper = document.querySelector(".slider-wrapper");
  wrapper.addEventListener("mouseenter", stopAuto);
  wrapper.addEventListener("mouseleave", startAuto);

  let touchStartX = 0;
  wrapper.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
    },
    { passive: true },
  );
  wrapper.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      stopAuto();
      diff > 0 ? next() : prev();
      startAuto();
    }
  });

  startAuto();
})();

// Multi-day See More
const seeMoreMultiBtn = document.getElementById("seeMoreMulti");
const extraMultiGrid = document.getElementById("extraMultiGrid");
const seeMoreWrapMulti = document.getElementById("seeMoreWrapMulti");
if (seeMoreMultiBtn && extraMultiGrid) {
  seeMoreMultiBtn.addEventListener("click", function () {
    extraMultiGrid.style.display = "grid";
    seeMoreWrapMulti.style.display = "none";
  });
}

// Sticky navbar
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 80);
});

function injectWhatsApp() {
  const waLink = document.createElement("a");
  waLink.className = "nv-whatsapp-float";
  waLink.href = "https://wa.me/201276905838";
  waLink.target = "_blank";
  waLink.rel = "noopener noreferrer";
  waLink.setAttribute("aria-label", "Chat on WhatsApp");
  waLink.innerHTML = `
      <span class="nv-wa-label">Chat with us</span>
      <span class="nv-wa-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#ffffff">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </span>
    `;
  document.body.appendChild(waLink);
  updateWaLabel();
}

const WA_LABELS = {
  en: "Chat with us",
  ar: "تحدث معنا",
  fr: "Chattez avec nous",
  de: "Schreib uns",
  es: "Chatea con nosotros",
};

function updateWaLabel() {
  const waLabel = document.querySelector(".nv-wa-label");
  if (!waLabel) return;
  try {
    const lang = localStorage.getItem("nv_lang") || "en";
    waLabel.textContent = WA_LABELS[lang] || WA_LABELS.en;
  } catch (e) {
    waLabel.textContent = WA_LABELS.en;
  }
}

function patchLanguageSwitcher() {
  const observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (m) {
      if (m.attributeName === "lang" || m.attributeName === "dir") {
        fixPhoneNumbers();
        fixNewsletterRTL();
        updateWaLabel();
      }
    });
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang", "dir"],
  });
}

function fixPhoneNumbers() {
  const selectors = [
    ".info-val",
    ".info-val-link",
    ".info-mail-link",
    'a[href^="tel:"]',
    'a[href^="mailto:"]',
    'a[href^="https://wa.me"]',
  ];
  selectors.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      el.style.direction = "ltr";
      el.style.unicodeBidi = "embed";
      el.style.display = "inline-block";
    });
  });
}

function fixNewsletterRTL() {
  const isRTL = document.documentElement.dir === "rtl";
  const form = document.querySelector(".newsletter-form");
  if (!form) return;

  const input = form.querySelector("input");
  const submitBtn = form.querySelector('button[type="submit"]');
  const clearBtn = form.querySelector(".nl-clear-btn, #clearNlBtn");

  if (isRTL) {
    if (input) {
      input.style.borderRadius = "0 9999px 9999px 0";
      input.style.textAlign = "right";
    }
    if (submitBtn) submitBtn.style.borderRadius = "9999px 0 0 9999px";
    if (clearBtn) {
      clearBtn.style.right = "auto";
      clearBtn.style.left = "130px";
    }
  } else {
    if (input) {
      input.style.borderRadius = "9999px 0 0 9999px";
      input.style.textAlign = "left";
    }
    if (submitBtn) submitBtn.style.borderRadius = "0 9999px 9999px 0";
    if (clearBtn) {
      clearBtn.style.left = "auto";
      clearBtn.style.right = "130px";
    }
  }
}

function lockNavbarDimensions() {
  const navInner = document.querySelector(".nav-inner");
  if (!navInner) return;
  navInner.style.height = "80px";
  navInner.style.minHeight = "80px";
  navInner.style.overflow = "visible";
  navInner.style.flexWrap = "nowrap";
  navInner.style.alignItems = "center";

  const logo = navInner.querySelector(".logo");
  if (logo) {
    logo.style.flexShrink = "0";
    logo.style.whiteSpace = "nowrap";
  }

  const navLinks = navInner.querySelector(".nav-links");
  if (navLinks) {
    navLinks.style.height = "80px";
    navLinks.style.overflow = "visible";
    navLinks.style.flexWrap = "nowrap";
  }

  const navCta = navInner.querySelector(".nav-cta");
  if (navCta) {
    navCta.style.flexShrink = "0";
    navCta.style.whiteSpace = "nowrap";
    navCta.style.height = "38px";
    navCta.style.lineHeight = "1";
    navCta.style.display = "inline-flex";
    navCta.style.alignItems = "center";
  }
}

function init() {
  lockNavbarDimensions();
  injectNavWhatsApp();
  patchLanguageSwitcher();
  fixPhoneNumbers();
  fixNewsletterRTL();

  document.addEventListener("click", function (e) {
    if (
      e.target.closest(".nv-lang-item") ||
      e.target.closest(".nv-mobile-lang-btn")
    ) {
      setTimeout(function () {
        lockNavbarDimensions();
        fixPhoneNumbers();
        fixNewsletterRTL();
        updateWaLabel();
      }, 50);
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
