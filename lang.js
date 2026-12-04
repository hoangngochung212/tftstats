// Chuyển ngôn ngữ EN/VI; nhớ lựa chọn, mặc định theo trình duyệt.
(function () {
  const btn = document.getElementById("lang");
  let lang = localStorage.getItem("lang") || ((navigator.language || "").toLowerCase().startsWith("vi") ? "vi" : "en");
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach((el) => { el.textContent = el.dataset[lang]; });
    btn.textContent = lang === "vi" ? "English" : "Tiếng Việt";
  }
  btn.onclick = () => { lang = lang === "vi" ? "en" : "vi"; localStorage.setItem("lang", lang); apply(); };
  apply();
})();
