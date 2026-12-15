document.addEventListener("DOMContentLoaded", () => {
  initSupport();
});

// Donation section: USD/BRL switch for PayPal and amount chips for Stripe.
function initSupport() {
  const toggle = document.querySelector("[data-currency-toggle]");
  const paypalButton = document.querySelector("[data-paypal-btn]");

  if (toggle && paypalButton) {
    const symbol = toggle.querySelector("[data-currency-symbol]");
    const apply = () => {
      const brl = toggle.getAttribute("aria-checked") === "true";
      paypalButton.href = brl ? toggle.dataset.brl : toggle.dataset.usd;
      symbol.textContent = brl ? "R$" : "$";
    };
    toggle.addEventListener("click", () => {
      const brl = toggle.getAttribute("aria-checked") === "true";
      toggle.setAttribute("aria-checked", String(!brl));
      apply();
    });
    apply();
  }

  const amounts = [...document.querySelectorAll("[data-amount]")];
  const supportButton = document.querySelector("[data-support-btn]");
  let selectedLink = "";

  amounts.forEach((chip) => {
    chip.addEventListener("click", () => {
      amounts.forEach((other) => {
        other.classList.remove("is-selected");
        other.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("is-selected");
      chip.setAttribute("aria-pressed", "true");
      selectedLink = chip.dataset.link;
      supportButton.disabled = false;
    });
  });

  supportButton?.addEventListener("click", () => {
    if (selectedLink && !selectedLink.startsWith("STRIPE_")) window.location.href = selectedLink;
  });
}
