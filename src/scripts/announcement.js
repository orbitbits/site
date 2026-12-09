document.addEventListener("DOMContentLoaded", () => {
  const enabled = __ANNOUNCEMENT_ENABLED__;

  if (!enabled) {
    return;
  }

  const announcementProduct = {
    key: __ANNOUNCEMENT_KEY__,
    version: __ANNOUNCEMENT_VERSION__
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
