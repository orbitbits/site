---
---

{%- include assign.liquid -%}

document.addEventListener("DOMContentLoaded", () => {
  const enabled = {{ announcement_data.product.enabled | jsonify }};
  if (!enabled) {
    return;
  }

  const announcement_product = {
    key: "{{ announcement_data.product.key }}",
    version: "{{ announcement_data.product.version }}"
  };

  const storageKey = "announcement-product";

  const stored = localStorage.getItem(storageKey);

  if (stored) {
    try {
      const parsed = JSON.parse(stored);

      const sameAnnouncement =
        parsed.key === announcement_product.key &&
        parsed.version === announcement_product.version;

      if (sameAnnouncement) {
        return;
      }
    } catch (_) {
      localStorage.removeItem(storageKey);
    }
  }

  const modalElement = document.getElementById("orbitAnnouncementModal");

  if (!modalElement) {
    return;
  }

  const modal = new bootstrap.Modal(modalElement);

  modal.show();

  modalElement.addEventListener("hidden.bs.modal", () => {
    localStorage.setItem(
      storageKey,
      JSON.stringify(announcement_product)
    );
  });
});
