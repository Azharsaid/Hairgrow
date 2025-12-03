// ====== LANGUAGE TOGGLE ======
const body = document.body;
const html = document.documentElement;
const langButtons = document.querySelectorAll(".lang-btn");

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.dataset.lang;

    langButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    body.classList.remove("lang-en", "lang-ar");
    body.classList.add(`lang-${lang}`);

    html.setAttribute("lang", lang === "ar" ? "ar" : "en");
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  });
});

// ====== THEME TOGGLE (LIGHT / DARK) ======
const themeToggle = document.querySelector(".theme-toggle");
const THEME_KEY = "hairgrow-theme";

function setTheme(theme) {
  body.classList.remove("theme-light", "theme-dark");
  body.classList.add(`theme-${theme}`);
  localStorage.setItem(THEME_KEY, theme);
}

const storedTheme = localStorage.getItem(THEME_KEY);
if (storedTheme === "light" || storedTheme === "dark") {
  setTheme(storedTheme);
} else {
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(prefersDark ? "dark" : "light");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = body.classList.contains("theme-dark") ? "light" : "dark";
    setTheme(next);
  });
}

// ====== MOBILE NAV ======
const menuToggle = document.querySelector(".menu-toggle");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    body.classList.toggle("nav-open");
  });
}

// Close nav on link click (mobile)
document.querySelectorAll('.hg-nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    body.classList.remove("nav-open");
  });
});

// ====== SMOOTH SCROLLING ======
function smoothScrollTo(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;

  target.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    const id = href && href.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    smoothScrollTo(id);
  });
});

// Scroll pulse button
const scrollPulse = document.querySelector(".scroll-pulse");
if (scrollPulse) {
  scrollPulse.addEventListener("click", () => smoothScrollTo("hairloss"));
}

// ====== SCROLL REVEAL & BARS ANIMATION ======
const revealEls = document.querySelectorAll(".reveal-on-scroll");
const barParents = document.querySelectorAll("[data-animate-bar='true']");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");

      const parent = entry.target;
      const statBars = parent.querySelectorAll(".stat-bar, .chart-bar");
      statBars.forEach((bar) => {
        const value = parseInt(bar.dataset.value || "0", 10);
        const fill = bar.querySelector(".stat-fill, .chart-fill");
        if (fill) {
          fill.style.width = `${Math.min(value, 100)}%`;
        }
      });

      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18
  }
);

revealEls.forEach((el) => observer.observe(el));
barParents.forEach((row) => observer.observe(row));

// ====== FAQ ACCORDION ======
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const btn = item.querySelector(".faq-question");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    faqItems.forEach((i) => i.classList.remove("open"));
    if (!isOpen) {
      item.classList.add("open");
    }
  });
});

// ====== BACK TO TOP BUTTON & NAV HIGHLIGHT ======
const backToTopBtn = document.querySelector(".back-to-top");

function handleScroll() {
  const y = window.scrollY || window.pageYOffset;
  if (backToTopBtn) {
    if (y > 550) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  }

  highlightNavOnScroll();
}

window.addEventListener("scroll", handleScroll);

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ====== ACTIVE NAV HIGHLIGHT ======
const sectionIds = [
  "home",
  "hairloss",
  "minoxidil",
  "how-to-use",
  "science",
  "stories",
  "hcp",
  "faq"
];

function highlightNavOnScroll() {
  const scrollPos = window.scrollY || window.pageYOffset;
  const offset = 110;
  let currentId = "home";

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const top = el.offsetTop - offset;
    if (scrollPos >= top) {
      currentId = id;
    }
  });

  document.querySelectorAll(".hg-nav .nav-link").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href === `#${currentId}`) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Initial highlight
highlightNavOnScroll();

// ====== HERO PARALLAX (MOUSE + SCROLL) ======
const heroSection = document.querySelector(".hero-section");
const parallaxEls = document.querySelectorAll("[data-parallax]");

function applyParallax(xFactor, yFactor) {
  parallaxEls.forEach((el) => {
    const depth =
      parseFloat(el.getAttribute("depth")) ||
      parseFloat(el.getAttribute("data-depth")) ||
      20;
    const x = xFactor * depth;
    const y = yFactor * depth * 0.6;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate3d(0, 0, 1, ${x *
      0.06}deg)`;
  });
}

if (heroSection && parallaxEls.length) {
  heroSection.addEventListener("mousemove", (e) => {
    const rect = heroSection.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    applyParallax(relX * -1.1, relY * -1.1);
  });

  window.addEventListener("scroll", () => {
    const rect = heroSection.getBoundingClientRect();
    const ratio = Math.min(Math.max(-rect.top / rect.height, 0), 1);
    const yFactor = ratio * 0.5;
    applyParallax(0, yFactor);
  });
}
