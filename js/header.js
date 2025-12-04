document.addEventListener("DOMContentLoaded", function () {
  const header = document.getElementById("header-bar") || document.querySelector("header");
  const navLinks = document.querySelectorAll("#navbar-cta .main-nav-link");

  const SCROLL_THRESHOLD = 80;

  window.addEventListener("scroll", function () {
    if (!header) return;

    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add("bg-white", "shadow-md");
      header.classList.remove("bg-black");

      navLinks.forEach((link) => {
        if (link.tagName.toLowerCase() === "a") {
          link.classList.remove("text-white", "hover:text-white");
          link.classList.add("text-black", "hover:text-black");
        }
      });
    } else {
      header.classList.add("bg-black");
      header.classList.remove("bg-white", "shadow-md");

      navLinks.forEach((link) => {
        if (link.tagName.toLowerCase() === "a") {
          link.classList.remove("text-black", "hover:text-black");
          link.classList.add("text-white", "hover:text-white");
        }
      });
    }
  });

  /* -------------------------------------------
     ACTIVE LOGIC (unchanged — your style kept)
  -------------------------------------------- */
  const rawPath = window.location.pathname || "";
  let currentPage = rawPath.split("/").pop() || "";
  currentPage = currentPage.split("?")[0] || "";
  if (!currentPage) currentPage = "index.html";

  const servicePages = ["services.html"];
  const coursePages = [
    "01-web-development.html",
    "02-app-development.html",
    "03-Python-&-Machine-Learning.html",
    "04-Graphic-Designer.html",
    "05-Digital-Marketing.html",
    "06-Business-Development.html",
  ];

  const navItems = document.querySelectorAll("#navbar-cta > ul > li");

  navItems.forEach((item) => {
    const u = item.querySelector(".active-underline");
    if (u) {
      u.style.width = "";
      u.classList.add("group-hover:w-full");
    }

    const a = item.querySelector("a[aria-current]");
    if (a) a.removeAttribute("aria-current");
  });

  navItems.forEach((item) => {
    const underline = item.querySelector(".active-underline");
    if (!underline) return;

    const link = item.querySelector("a");
    let isActive = false;

    if (link && link.getAttribute("href")) {
      const hrefPage = link.getAttribute("href").split("/").pop().split("?")[0];
      if (hrefPage === currentPage) {
        isActive = true;
      }
    }

    if (item.id === "services-menu-trigger" && servicePages.includes(currentPage)) {
      isActive = true;
    }

    if (item.id === "courses-menu-trigger" && coursePages.includes(currentPage)) {
      isActive = true;
    }

    if (isActive) {
      underline.style.width = "100%";
      underline.classList.remove("group-hover:w-full");
      if (link) link.setAttribute("aria-current", "page");
    } else {
      underline.style.width = "";
      underline.classList.add("group-hover:w-full");
    }
  });


  /* ------------------------------------------------
     MOBILE MENU — your existing code (kept same)
  ------------------------------------------------ */
  const menuBtn = document.querySelector('[data-collapse-toggle="navbar-cta"]');
  const navbar = document.getElementById("navbar-cta");

  if (menuBtn && navbar) {
    menuBtn.setAttribute("aria-expanded", String(!navbar.classList.contains("hidden")));
    menuBtn.addEventListener("click", () => {
      const isHidden = navbar.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", String(!isHidden));
    });
  }

  document.querySelectorAll("#navbar-cta a").forEach((a) => {
    a.addEventListener("click", () => {
      if (window.innerWidth < 1024 && navbar && !navbar.classList.contains("hidden")) {
        navbar.classList.add("hidden");
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  });



  /* ------------------------------------------------
     ⭐⭐⭐ MOBILE COURSES DROPDOWN FIX ⭐⭐⭐
     Yeh tumhare style ke mutabiq full toggle karega.
  ------------------------------------------------ */

  const coursesTrigger = document.getElementById("courses-menu-trigger");
  const coursesDropdown = document.querySelector("#courses-menu-trigger .dropdown-menu");

  if (coursesTrigger && coursesDropdown) {
    coursesTrigger.addEventListener("click", (e) => {
      if (window.innerWidth < 1024) {
        e.preventDefault();
        e.stopPropagation();
        coursesDropdown.classList.toggle("hidden");
      }
    });
  }

});
