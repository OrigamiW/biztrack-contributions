export function createTextCell(value, className = "") {
  const td = document.createElement("td");
  td.textContent = value == null ? "" : String(value);

  if (className) {
    td.className = className;
  }

  return td;
}

export function createIconButton(title, iconClass, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "icon-button";
  button.title = title;
  button.setAttribute("aria-label", title);

  const icon = document.createElement("i");
  icon.className = iconClass;
  icon.setAttribute("aria-hidden", "true");

  button.appendChild(icon);
  button.addEventListener("click", onClick);

  return button;
}

export function createSortButton(label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "sort-button";
  button.textContent = label;
  button.setAttribute("aria-label", `Sort by ${label}`);
  button.addEventListener("click", onClick);
  return button;
}

export function bindSidebar(sidebar, toggleButton, closeButton) {
  const owner = sidebar.ownerDocument;
  if (sidebar.id) {
    toggleButton.setAttribute("aria-controls", sidebar.id);
  }

  function setExpanded(open) {
    sidebar.hidden = !open;
    toggleButton.setAttribute("aria-expanded", String(open));
  }

  function close() {
    setExpanded(false);
    toggleButton.focus();
  }

  function toggle() {
    if (!sidebar.hidden) {
      close();
      return;
    }
    setExpanded(true);
    closeButton.focus();
  }

  function onKeyDown(event) {
    if (!sidebar.hidden && event.key === "Escape" && !event.defaultPrevented && !event.target?.closest?.("dialog[open]")) {
      event.preventDefault();
      close();
    }
  }

  setExpanded(false);
  toggleButton.addEventListener("click", toggle);
  closeButton.addEventListener("click", close);
  owner.addEventListener("keydown", onKeyDown);

  return () => {
    toggleButton.removeEventListener("click", toggle);
    closeButton.removeEventListener("click", close);
    owner.removeEventListener("keydown", onKeyDown);
  };
}
