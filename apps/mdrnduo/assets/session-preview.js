const preview = document.querySelector("[data-session-preview]");

if (preview) {
  const controls = preview.querySelector(".preview-switch");
  const buttons = Array.from(controls.querySelectorAll("button"));
  const panels = buttons.map(button => document.getElementById(button.getAttribute("aria-controls")));

  function showPanel(selectedIndex) {
    buttons.forEach((button, index) => {
      const selected = index === selectedIndex;
      button.setAttribute("aria-pressed", String(selected));
      panels[index].hidden = !selected;
    });
  }

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => showPanel(index));
  });

  showPanel(0);
  controls.hidden = false;
}
