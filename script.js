const toggle = document.getElementById("langToggle");
let language = "en";
toggle.addEventListener("click", () => {
  language = language === "en" ? "bn" : "en";
  document.documentElement.lang = language;
  document.body.classList.toggle("bn", language === "bn");
  document.querySelectorAll("[data-en][data-bn]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  toggle.textContent = language === "en" ? "বাংলা" : "English";
});
document.getElementById("year").textContent = new Date().getFullYear();
