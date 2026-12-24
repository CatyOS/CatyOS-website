const CATYOS_DOWNLOAD_URL =
  "https://catyosisosourceforge.codewithpraful2006-d38.workers.dev/download";

const menuButton = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

if (menuButton && primaryNavigation) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    primaryNavigation.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isExpanded =
      menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    primaryNavigation.classList.toggle("is-open", !isExpanded);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuButton.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      menuButton.focus();
    }
  });
}

const downloadConfirmation = document.querySelector(
  "#download-confirmation"
);

if (downloadConfirmation instanceof HTMLDialogElement) {
  const acknowledgment = downloadConfirmation.querySelector(
    "#download-confirmation-acknowledgment"
  );

  const continueButton = downloadConfirmation.querySelector(
    "[data-download-continue]"
  );

  const cancelButton = downloadConfirmation.querySelector(
    "[data-download-cancel]"
  );

  let pendingDownload = null;
  let returnFocusTarget = null;

  if (
    acknowledgment instanceof HTMLInputElement &&
    continueButton instanceof HTMLButtonElement &&
    cancelButton instanceof HTMLButtonElement
  ) {
    const closeConfirmation = () => {
      if (downloadConfirmation.open) {
        downloadConfirmation.close();
      }
    };

    document.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const link = event.target.closest("a[href]");

      if (!(link instanceof HTMLAnchorElement)) {
        return;
      }

      const url = new URL(link.href);

      const isIsoDownload =
        url.pathname.toLowerCase().endsWith(".iso") ||
        link.href.startsWith(
          "https://downloads.sourceforge.net/project/catyos-iso/latest/download"
        ) ||
        link.href === CATYOS_DOWNLOAD_URL;

      if (!isIsoDownload) {
        return;
      }

      event.preventDefault();

      pendingDownload = link;
      returnFocusTarget = link;

      acknowledgment.checked = false;
      continueButton.disabled = true;

      downloadConfirmation.showModal();
      acknowledgment.focus();
    });

    acknowledgment.addEventListener("change", () => {
      continueButton.disabled = !acknowledgment.checked;
    });

    continueButton.addEventListener("click", () => {
      if (!acknowledgment.checked || !pendingDownload) {
        return;
      }

      pendingDownload = null;
      closeConfirmation();

      window.location.assign(CATYOS_DOWNLOAD_URL);
    });

    cancelButton.addEventListener("click", closeConfirmation);

    downloadConfirmation.addEventListener("click", (event) => {
      if (event.target === downloadConfirmation) {
        closeConfirmation();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && downloadConfirmation.open) {
        event.preventDefault();
        closeConfirmation();
      }
    });

    downloadConfirmation.addEventListener("close", () => {
      acknowledgment.checked = false;
      continueButton.disabled = true;
      pendingDownload = null;

      returnFocusTarget?.focus();
      returnFocusTarget = null;
    });
  }
}