// ================================
// LOADER
// ================================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(() => {
      loader.classList.add("fade-out");

      setTimeout(() => {
        loader.style.display = "none";
      }, 500);
    }, 1000);
  }
});

// ================================
// STICKY HEADER EFFECT
// ================================
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header?.classList.add("scrolled");
  } else {
    header?.classList.remove("scrolled");
  }
});

// ================================
// MOBILE MENU
// ================================
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

if (hamburger && mobileMenu) {
  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");

    const expanded =
      hamburger.getAttribute("aria-expanded") === "true";

    hamburger.setAttribute(
      "aria-expanded",
      !expanded
    );
  });
}

// Close menu after click
document
  .querySelectorAll(".mobile-menu__link")
  .forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu?.classList.remove("open");
      hamburger?.setAttribute(
        "aria-expanded",
        "false"
      );
    });
  });

// ================================
// REVEAL ANIMATION
// ================================
const reveals =
  document.querySelectorAll(".reveal");

const revealObserver =
  new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    {
      threshold: 0.15
    }
  );

reveals.forEach(item => {
  revealObserver.observe(item);
});

// ================================
// COUNTER ANIMATION
// ================================
const counters =
  document.querySelectorAll(".stats__number");

const counterObserver =
  new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {

          const counter = entry.target;
          const target =
            +counter.dataset.target;

          const suffix =
            counter.dataset.suffix || "";

          let count = 0;

          const speed = target / 100;

          const updateCounter = () => {
            count += speed;

            if (count < target) {
              counter.textContent =
                Math.floor(count) + suffix;

              requestAnimationFrame(
                updateCounter
              );
            } else {
              counter.textContent =
                target + suffix;
            }
          };

          updateCounter();

          counterObserver.unobserve(counter);
        }
      });
    },
    {
      threshold: 0.5
    }
  );

counters.forEach(counter => {
  counterObserver.observe(counter);
});

// ================================
// BACK TO TOP BUTTON
// ================================
const backToTop =
  document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop?.classList.add("visible");
  } else {
    backToTop?.classList.remove("visible");
  }
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ================================
// ACTIVE NAV LINKS
// ================================
const sections =
  document.querySelectorAll("section");

const navLinks =
  document.querySelectorAll(".nav__link");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {
    const sectionTop =
      section.offsetTop - 150;

    const sectionHeight =
      section.clientHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY <
        sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (
      link.getAttribute("href") ===
      `#${current}`
    ) {
      link.classList.add("active");
    }
  });
});