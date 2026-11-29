const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const cursorGlow = document.querySelector(".cursor-glow");
const header = document.querySelector(".site-header");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light");
    themeToggle.textContent = body.classList.contains("light") ? "●" : "☼";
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
  window.addEventListener("mousemove", e => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });
}
