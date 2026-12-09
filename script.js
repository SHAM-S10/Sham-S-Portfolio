const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const cursorGlow = document.querySelector(".cursor-glow");
const header = document.querySelector(".site-header");
const portfolioIntro = document.querySelector(".portfolio-intro");

if (portfolioIntro && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const infinityAnimation = portfolioIntro.querySelector(".portfolio-intro__infinity");
  if (infinityAnimation) {
    portfolioIntro.hidden = false;
    body.classList.add("intro-playing");

    const finishPortfolioIntro = event => {
      if (event.target !== portfolioIntro || event.animationName !== "portfolio-intro-dismiss") return;
      portfolioIntro.hidden = true;
      body.classList.remove("intro-playing");
      portfolioIntro.removeEventListener("animationend", finishPortfolioIntro);
    };

    portfolioIntro.addEventListener("animationend", finishPortfolioIntro);
    window.setTimeout(() => portfolioIntro.classList.add("show-title"), 2400);
  }
}

if (themeToggle) {
  const updateThemeLabel = () => {
    themeToggle.setAttribute("aria-label", body.classList.contains("light") ? "Switch to dark mode" : "Switch to light mode");
  };

  updateThemeLabel();
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light");
    updateThemeLabel();
  });
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open);
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(item => {
  const href = item.getAttribute("href");
  if (href === currentPage) {
    item.classList.add("active");
  }
});

if (header) {
  const sections = document.querySelectorAll("section, header");
  const navItems = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    if (sections.length > 1) {
      let current = "";
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 160) {
          const id = section.getAttribute("id");
          if (id) current = id;
        }
      });

      navItems.forEach(item => {
        const href = item.getAttribute("href");
        item.classList.remove("active");
        if (href && href.startsWith("#") && href === `#${current}`) {
          item.classList.add("active");
        }
      });
    }
  });

  window.dispatchEvent(new Event("scroll"));
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

if (cursorGlow) {
  window.addEventListener("pointermove", e => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
    cursorGlow.classList.add("visible");
  });
  window.addEventListener("pointerleave", () => cursorGlow.classList.remove("visible"));
}

const typewriterText = document.querySelector(".typewriter-text");
if (typewriterText && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const roles = ["INFORMATION TECHNOLOGIST", "DEVELOPER", "UI/UX DESIGNER"];
  let roleIndex = 0;
  let characterIndex = roles[roleIndex].length;
  let deleting = true;

  const updateTypewriter = () => {
    const role = roles[roleIndex];
    characterIndex += deleting ? -1 : 1;
    typewriterText.textContent = role.slice(0, characterIndex);

    let delay = deleting ? 45 : 85;
    if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 300;
    } else if (!deleting && characterIndex === role.length) {
      deleting = true;
      delay = 1500;
    }

    window.setTimeout(updateTypewriter, delay);
  };

  window.setTimeout(updateTypewriter, 1200);
}
