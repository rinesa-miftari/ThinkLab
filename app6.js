$$("[data-toggle-password]").forEach((button) =>
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.togglePassword);
    const reveal = input.type === "password";
    input.type = reveal ? "text" : "password";
    button.textContent = reveal ? "Hide" : "Show";
  }),
);
$("#login-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  $("#login-message").textContent =
    "Demo form submitted. Connect a backend to verify student accounts.";
});
$("#register-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  $("#register-message").textContent =
    "Demo registration complete. A backend is needed to securely create and save accounts.";
});
