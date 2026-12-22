// Wires the light/dark switch. Reuses the production site's theme module, so
// the choice is stored under the same "mk-theme" key.
import { initThemeToggle } from "./theme.js";

const button = document.getElementById("theme-toggle");
if (button) {
  button.hidden = false;
  initThemeToggle(button);
}
