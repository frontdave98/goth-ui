/**
 * Progressive behavior for navbar, dialog, and ARIA tabs.
 * Components render without this file. Import it once:
 *   import { initGoth } from "goth-ui/behaviors.js";
 *   initGoth();
 */

export function initGoth(root = document) {
  initNavbars(root);
  initModals(root);
  initTabs(root);
}

export function initNavbars(root) {
  root.querySelectorAll(".navbar").forEach((navbar) => {
    const button = navbar.querySelector(".navbar-burger");
    const menu = navbar.querySelector(".navbar-menu");
    if (!button || !menu || button.dataset.gothReady === "true") return;
    button.dataset.gothReady = "true";
    button.addEventListener("click", () => {
      const open = navbar.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
}

export function initModals(root) {
  root.querySelectorAll("[data-open]").forEach((trigger) => {
    if (trigger.dataset.gothReady === "true") return;
    trigger.dataset.gothReady = "true";
    trigger.addEventListener("click", () => {
      const dialog = document.getElementById(trigger.getAttribute("data-open") || "");
      if (dialog && typeof dialog.showModal === "function" && !dialog.open) {
        dialog.showModal();
      }
    });
  });

  root.querySelectorAll("dialog.modal").forEach((dialog) => {
    if (dialog.dataset.gothReady === "true") return;
    dialog.dataset.gothReady = "true";
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
}

export function initTabs(root) {
  root.querySelectorAll("[data-tabs]").forEach((widget) => {
    if (widget.dataset.gothReady === "true") return;
    widget.dataset.gothReady = "true";
    const tabs = [...widget.querySelectorAll('[role="tab"]')];
    const panels = [...widget.querySelectorAll('[role="tabpanel"]')];
    if (tabs.length === 0) return;

    const select = (next) => {
      tabs.forEach((tab) => {
        const on = tab === next;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute("aria-controls") || "");
        if (panel) {
          if (on) panel.removeAttribute("hidden");
          else panel.setAttribute("hidden", "");
        }
      });
      next.focus();
    };

    tabs.forEach((tab, index) => {
      if (tab.getAttribute("aria-selected") !== "true") tab.tabIndex = -1;
      tab.addEventListener("click", () => {
        tabs.forEach((item) => {
          const on = item === tab;
          item.setAttribute("aria-selected", on ? "true" : "false");
          item.tabIndex = on ? 0 : -1;
          const panel = document.getElementById(item.getAttribute("aria-controls") || "");
          if (panel) {
            if (on) panel.removeAttribute("hidden");
            else panel.setAttribute("hidden", "");
          }
        });
      });
      tab.addEventListener("keydown", (event) => {
        const key = event.key;
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(key)) return;
        event.preventDefault();
        if (key === "Home") select(tabs[0]);
        else if (key === "End") select(tabs[tabs.length - 1]);
        else if (key === "ArrowRight") select(tabs[(index + 1) % tabs.length]);
        else select(tabs[(index - 1 + tabs.length) % tabs.length]);
      });
    });

    panels.forEach((panel) => {
      const labelled = panel.getAttribute("aria-labelledby");
      const owner = labelled ? document.getElementById(labelled) : null;
      if (owner && owner.getAttribute("aria-selected") !== "true") panel.setAttribute("hidden", "");
    });
  });
}
