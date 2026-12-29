(() => {
  const languageSelect = document.getElementById("languageSelect");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const year = document.getElementById("year");
  year.textContent = new Date().getFullYear();

  function setLanguage(lang) {
    const dictionary = translations[lang] || translations.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("latin", lang !== "ar");
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (dictionary[key] !== undefined) element.innerHTML = dictionary[key];
    });
    languageSelect.value = lang;
    document.querySelector(".skip").textContent = {ar:"تجاوز إلى المحتوى",fr:"Aller au contenu",en:"Skip to content"}[lang] || "تجاوز إلى المحتوى";
    try { localStorage.setItem("wc-language", lang); } catch (error) {}
    document.title = lang === "ar" ? "تصميم مواقع إلكترونية في الجزائر | Websites Craft" :
      lang === "fr" ? "Création de sites web en Algérie | Websites Craft" :
      "Web Design in Algeria | Websites Craft";
  }

  let savedLanguage = "ar";
  try { savedLanguage = localStorage.getItem("wc-language") || "ar"; } catch (error) {}
  setLanguage(savedLanguage);
  languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav a");
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => activeObserver.observe(section));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && mainNav.classList.contains("open")) { menuToggle.click(); menuToggle.focus(); }
  });
  new IntersectionObserver(([e]) => document.querySelector(".mobile-cta").classList.toggle("hide", e.isIntersecting)).observe(document.getElementById("contact"));
})();
