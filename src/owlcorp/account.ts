import "./account.css";
import { initialiseOwlCorpStyle } from "./style";

initialiseOwlCorpStyle();

// PatternFly follows the colour scheme of the operating system.
// Each Owl Corp style has one scheme, so set the PatternFly class from the style.
const root = document.documentElement;

function synchroniseColourScheme() {
    const isDark = root.dataset.owlStyle === "console";
    if (root.classList.contains("pf-v5-theme-dark") !== isDark) {
        root.classList.toggle("pf-v5-theme-dark", isDark);
    }
}

new MutationObserver(synchroniseColourScheme).observe(root, {
    attributeFilter: ["class", "data-owl-style"]
});
synchroniseColourScheme();
