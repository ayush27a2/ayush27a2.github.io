/*
 * ================================================================
 *  AYUSH KUMAR — PERSONAL PORTFOLIO
 *  script.js
 * ================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  /* ============================================================
   * 1. THEME TOGGLE
   * ============================================================ */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  const DEFAULT_THEME = "dark";

  const applyTheme = (theme) => {
    htmlEl.setAttribute("data-theme", theme);
    themeIcon.className = theme === "light" ? "ph ph-sun" : "ph ph-moon";
    try { localStorage.setItem("portfolio-theme", theme); } catch (e) {}
  };

  let savedTheme = DEFAULT_THEME;
  try { savedTheme = localStorage.getItem("portfolio-theme") || DEFAULT_THEME; } catch (e) {}
  applyTheme(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  /* ============================================================
   * 2. TYPING ANIMATION
   * ============================================================ */
  const typedTextEl = document.getElementById("typed-text");

  const phrases = [
    "an MCA Student",
    "a Python & Flask Developer",
    "a Web Developer",
    "a Problem Solver",
    "a Tech Enthusiast",
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const TYPE_SPEED = 100;
  const DELETE_SPEED = 55;
  const PAUSE_AFTER_TYPE = 1800;
  const PAUSE_AFTER_DELETE = 380;

  const typeLoop = () => {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      typedTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, PAUSE_AFTER_TYPE);
        return;
      }
      setTimeout(typeLoop, TYPE_SPEED);
    } else {
      typedTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeLoop, PAUSE_AFTER_DELETE);
        return;
      }
      setTimeout(typeLoop, DELETE_SPEED);
    }
  };

  typeLoop();

  /* ============================================================
   * 3. SCROLL REVEAL (IntersectionObserver)
   * ============================================================ */
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ============================================================
   * 4. CARD MODAL (Achievements & Projects)
   * ============================================================ */
  const modalOverlay = document.getElementById("modal-overlay");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalTag = document.getElementById("modal-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalLink = document.getElementById("modal-link");
  const modalLive = document.getElementById("modal-live");
  const allCards = document.querySelectorAll(".card-expandable");

  const openModal = (card) => {
    const title = card.getAttribute("data-title") || "";
    const desc = card.getAttribute("data-desc") || "";
    const img = card.getAttribute("data-img") || "";
    const tag = card.getAttribute("data-tag") || "";
    const link = card.getAttribute("data-link") || "";
    const live = card.getAttribute("data-live") || "";

    modalImg.src = img;
    modalImg.parentElement.classList.toggle("is-logo", card.classList.contains("card-logo"));
    modalImg.alt = title;
    modalTag.textContent = tag;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;

    if (link && link !== "#") {
      modalLink.href = link;
      modalLink.style.display = "inline-flex";
    } else {
      modalLink.style.display = "none";
    }

    if (live && live !== "#") {
      modalLive.href = live;
      modalLive.style.display = "inline-flex";
    } else {
      modalLive.style.display = "none";
    }

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";

    setTimeout(() => {
      if (!modalOverlay.classList.contains("active")) {
        modalImg.src = "";
      }
    }, 320);
  };

  allCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card));
  });

  modalClose.addEventListener("click", closeModal);

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });

  /* ============================================================
   * 5. CONTACT FORM SUBMISSION
   * ============================================================ */
  const contactForm = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");

  if (contactForm) {
    const WEB3FORMS_KEY = "5b333017-1f32-4e1f-b3b6-d0854bb12ccb";
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const submitBtnHTML = submitBtn.innerHTML;
    const formSuccessText = formSuccess.querySelector("span");
    const formSuccessIcon = formSuccess.querySelector("i");

    const showStatus = (ok, text) => {
      formSuccessText.textContent = text;
      formSuccessIcon.className = ok ? "ph ph-check-circle" : "ph ph-warning-circle";
      formSuccess.classList.toggle("is-error", !ok);
      formSuccess.style.display = "flex";
    };

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();
      let valid = true;

      [nameInput, emailInput, messageInput].forEach((field) => {
        field.style.borderColor = "";
      });

      if (!name) {
        nameInput.style.borderColor = "#ef4444";
        valid = false;
      }
      if (!email || !email.includes("@")) {
        emailInput.style.borderColor = "#ef4444";
        valid = false;
      }
      if (!message) {
        messageInput.style.borderColor = "#ef4444";
        valid = false;
      }

      if (!valid) return;

      // Honeypot: bots fill hidden fields, people don't
      if (contactForm.querySelector('input[name="botcheck"]')?.checked) return;

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="ph ph-spinner"></i> Sending...';
      formSuccess.style.display = "none";

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `New portfolio message from ${name}`,
            from_name: "Ayush Kumar Portfolio",
            name,
            email,
            message,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message || "Failed");

        showStatus(true, "Thanks! Your message has been sent. I'll reply soon.");
        contactForm.reset();
        setTimeout(() => { formSuccess.style.display = "none"; }, 6000);
      } catch (err) {
        // Fallback so no message is lost: open the visitor's email app
        showStatus(false, "Couldn't send right now, so I've opened your email app instead.");
        const subject = encodeURIComponent(`Portfolio message from ${name}`);
        const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
        window.location.href = `mailto:ayush27a2@gmail.com?subject=${subject}&body=${body}`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = submitBtnHTML;
      }
    });

    contactForm.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        field.style.borderColor = "";
      });
    });
  }

  /* ============================================================
   * 6. MOBILE MENU TOGGLE
   * ============================================================ */
  const hamburgerBtn = document.getElementById("nav-hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  const hamburgerIcon = document.getElementById("hamburger-icon");

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburgerIcon.className = isOpen ? "ph ph-x" : "ph ph-list";
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      hamburgerIcon.className = "ph ph-list";
    });
  });

  /* ============================================================
   * 7. ACTIVE NAV LINK HIGHLIGHT ON SCROLL
   * ============================================================ */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${id}`) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    {
      rootMargin: "-40% 0px -40% 0px",
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  /* ============================================================
   * 8. NAVBAR SHADOW ON SCROLL
   * ============================================================ */
  const navbar = document.getElementById("navbar");

  window.addEventListener(
    "scroll",
    () => {
      navbar.style.boxShadow =
        window.scrollY > 25 ? "0 4px 24px rgba(0, 0, 0, 0.25)" : "none";
    },
    { passive: true }
  );
});
