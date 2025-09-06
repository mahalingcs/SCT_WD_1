document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;
  const navbar = document.getElementById("navbar");
  const backToTopButton = document.getElementById("back-to-top");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  // --- Theme Toggle ---
  // Check for saved theme preference in localStorage
  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    if (body.classList.contains("dark")) {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      localStorage.setItem("theme", "dark");
    } else {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      localStorage.setItem("theme", "light");
    }
  });

  // --- Mobile Menu Toggle ---
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });

  // --- Navbar Scroll Effect & Back to Top Button Logic ---
  window.addEventListener("scroll", () => {
    // Navbar effect
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Back to top button visibility
    if (window.scrollY > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  });

  // --- Back to Top Click Action ---
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // --- Scroll-in Animations using Intersection Observer ---
  const fadeInElements = document.querySelectorAll(".fade-in");

  const observerOptions = {
    root: null, // observes intersections relative to the viewport
    rootMargin: "0px",
    threshold: 0.1, // trigger when 10% of the element is visible
  };

  const observerCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  };

  const intersectionObserver = new IntersectionObserver(
    observerCallback,
    observerOptions
  );

  fadeInElements.forEach((el) => intersectionObserver.observe(el));
});
