/* Vasuri Foundation - interactive behavior shared by all HTML pages. */
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".nav");
  const toggle = document.querySelector(".menu-button");

  if (menu && toggle) {
    toggle.addEventListener("click", () => {
      const opened = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Contact and Join forms are PREVIEWS: no personal data is sent or stored.
  document.querySelectorAll("[data-preview-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (form.reportValidity()) {
        const feedback = form.querySelector(".form-feedback");
        if (feedback) {
          feedback.textContent = "Preview only — this form does not send messages yet.";
        }
      }
    });
  });

  // Donation frequency and amount selection, for demonstration only.
  let frequency = "once";
  let amount = "500";
  const frequencyNames = { once: "Give once", monthly: "Monthly", annually: "Annually" };

  function updateDonationSelection() {
    const label = document.querySelector(".donate-selection");
    if (label) {
      label.textContent =
        "Your interest: ₹" + Number(amount).toLocaleString("en-IN") +
        " · " + frequencyNames[frequency];
    }
  }

  document.querySelectorAll("[data-frequency]").forEach((button) => {
    button.addEventListener("click", () => {
      frequency = button.dataset.frequency;
      document.querySelectorAll("[data-frequency]").forEach((item) => {
        item.classList.toggle("active", item === button);
      });
      updateDonationSelection();
    });
  });

  document.querySelectorAll("[data-amount]").forEach((button) => {
    button.addEventListener("click", () => {
      amount = button.dataset.amount;
      document.querySelectorAll("[data-amount]").forEach((item) => {
        item.classList.toggle("active", item === button);
      });
      updateDonationSelection();
    });
  });
});
