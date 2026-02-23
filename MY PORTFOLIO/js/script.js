/* ===============================
   HERO ROTATING ROLE
================================= */

const roles = [
  "Content Writing",
  "Graphic Design",
  "Web Development"
];

let roleIndex = 0;
const roleText = document.getElementById("role-text");

function rotateRole() {
  roleText.style.opacity = 0;

  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleText.textContent = roles[roleIndex];
    roleText.style.opacity = 1;
  }, 400);
}

setInterval(rotateRole, 3000);


/* ===============================/* ===============================
   REFINED ASSEMBLY ANIMATION
   (Subtle Luxury Version)
================================= */

window.addEventListener("DOMContentLoaded", () => {

  const elements = [
    { el: document.querySelector(".logo"), x: 0, y: -12 },
    { el: document.querySelector("nav"), x: 0, y: -10 },

    { el: document.querySelector(".title"), x: 0, y: 18 },
    { el: document.querySelector(".role"), x: -18, y: 0 },
    { el: document.querySelector(".intro"), x: 0, y: 14 },
    { el: document.querySelector(".btn"), x: 0, y: 12 },

    { el: document.querySelector(".hero-image"), x: 20, y: 0 },

    { el: document.querySelector(".value"), x: 0, y: 16 },
    { el: document.querySelector("#about"), x: -16, y: 0 },
    { el: document.querySelector("#projects"), x: 16, y: 0 },
    { el: document.querySelector("#contact"), x: 0, y: 16 },

    { el: document.querySelector("footer"), x: 0, y: 10 }
  ];

  elements.forEach((item, index) => {
    if (!item.el) return;

    item.el.style.opacity = 0;
    item.el.style.transform = `translate(${item.x}px, ${item.y}px)`;
    item.el.style.transition = "all 0.7s cubic-bezier(0.25, 0.8, 0.25, 1)";

    setTimeout(() => {
      item.el.style.opacity = 1;
      item.el.style.transform = "translate(0,0)";
    }, 60 * index); // much tighter stagger
  });

});


/* ===============================
   SCROLL REVEAL (kept subtle)
================================= */

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(section => {
    const windowHeight = window.innerHeight;
    const revealTop = section.getBoundingClientRect().top;

    if (revealTop < windowHeight - 80) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


/* ===============================
   MAGNETIC BUTTONS (unchanged)
================================= */

const magnets = document.querySelectorAll(".magnetic");

magnets.forEach(btn => {
  btn.addEventListener("mousemove", function(e) {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });

  btn.addEventListener("mouseleave", function() {
    btn.style.transform = "translate(0,0)";
  });
});


/* ===============================
   NAV INDICATOR
================================= */

const navLinks = document.querySelectorAll("nav a");
const indicator = document.querySelector(".nav-indicator");

navLinks.forEach(link => {
  link.addEventListener("mouseenter", e => {
    const rect = e.target.getBoundingClientRect();
    indicator.style.width = rect.width + "px";
    indicator.style.left = rect.left + "px";
  });
});
/* =========================
   SMART STAGGER REVEAL
   ========================= */

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

/* observe all reveal elements */
document.querySelectorAll(".reveal").forEach((el) => {
  observer.observe(el);
});

/* stagger skill chips */
document.querySelectorAll(".skill-group").forEach(group => {
  const chips = group.querySelectorAll(".skill-chip");
  chips.forEach((chip, index) => {
    chip.classList.add("reveal");
    chip.style.transitionDelay = `${index * 0.05}s`;
    observer.observe(chip);
  });
});

/* stagger experience cards */
document.querySelectorAll(".experience-card").forEach((card, index) => {
  card.classList.add("reveal");
  card.style.transitionDelay = `${index * 0.12}s`;
  observer.observe(card);
});


// soft stagger reveal
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".article-card");

  cards.forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";

    setTimeout(() => {
      card.style.transition = "all 0.6s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 120 * i);
  });
});

/* =========================================
   CARD SPOTLIGHT TRACKING
========================================= */

const cards = document.querySelectorAll(".article-card");

cards.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    card.style.setProperty("--mx", x + "%");
    card.style.setProperty("--my", y + "%");
  });
});

/* ========================================
   PAGE TRANSITION CONTROLLER
======================================== */

const transitionEl = document.querySelector(".page-transition");

// page load reveal
window.addEventListener("load", () => {
  if (transitionEl) {
    transitionEl.classList.remove("active");
  }
});

// intercept internal links
document.querySelectorAll("a[href]").forEach(link => {
  const url = link.getAttribute("href");

  if (
    url &&
    !url.startsWith("#") &&
    !url.startsWith("mailto") &&
    !url.startsWith("http")
  ) {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      if (!transitionEl) {
        window.location.href = url;
        return;
      }

      transitionEl.classList.add("active");

      setTimeout(() => {
        window.location.href = url;
      }, 450);
    });
  }
});