(() => {
  const select = document.getElementById("languageSelect");
  const gmail = document.getElementById("gmailLink");
  const base = gmail.href.split("&su=")[0];
  const n = new URLSearchParams(location.search).get("s");
  function setLanguage(lang) {
    const t = translations[lang] || translations.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = document.body.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => { if (t[el.dataset.i18n] !== undefined) el.innerHTML = t[el.dataset.i18n]; });
    const service = t["service" + n + "Title"] || "";
    document.getElementById("picked").textContent = service;
    gmail.href = base + "&su=" + encodeURIComponent("WEBSITES CRAFT" + (service ? ": " + service : ""));
    select.value = lang;
    try { localStorage.setItem("wc-language", lang); } catch (e) {}
  }
  let lang = "ar";
  try { lang = localStorage.getItem("wc-language") || "ar"; } catch (e) {}
  setLanguage(lang);
  select.addEventListener("change", () => setLanguage(select.value));
})();
