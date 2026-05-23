---
---

{%- include assign.liquid -%}

document.addEventListener("DOMContentLoaded", () => {
  const enabled = {{ announcement_data.product.enabled | jsonify }};

  if (!enabled) {
    return;
  }

  const announcementProduct = {
    key: "{{ announcement_data.product.key }}",
    version: "{{ announcement_data.product.version }}"
  };

  const storageKey = "announcement-product";

  const storeAnnouncement = () => {
    localStorage.setItem(
      storageKey,
      JSON.stringify(announcementProduct)
    );
  };

  const stored = localStorage.getItem(storageKey);

  if (stored) {
    try {
      const parsed = JSON.parse(stored);

      const sameAnnouncement =
        parsed.key === announcementProduct.key &&
        parsed.version === announcementProduct.version;

      if (sameAnnouncement) {
        return;
      }
    } catch (_) {
      localStorage.removeItem(storageKey);
    }
  }

  const modalElement = document.getElementById(
    "orbitAnnouncementModal"
  );

  if (!modalElement) {
    return;
  }

  const modal = new bootstrap.Modal(modalElement);

  /*
   * Store state when modal closes.
   */
  modalElement.addEventListener("hidden.bs.modal", () => {
    storeAnnouncement();
  });

  /*
   * Store state when user interacts
   * with any CTA inside modal.
   */
  const actionButtons = modalElement.querySelectorAll(
    ".home__announcement-modal__actions a"
  );

  actionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      storeAnnouncement();
    });
  });

  modal.show();
});
