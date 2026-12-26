const whatsappNumber = "";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const note = document.querySelector("#form-note");

  if (!whatsappNumber) {
    note.textContent = "O contato pelo WhatsApp será ativado assim que o número for configurado.";
    return;
  }

  const message = document.querySelector("#project-message").value.trim();
  const whatsappUrl = new URL(`https://wa.me/${whatsappNumber}`);
  whatsappUrl.searchParams.set("text", `Olá, Adriano! Gostaria de conversar sobre uma obra: ${message}`);
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
