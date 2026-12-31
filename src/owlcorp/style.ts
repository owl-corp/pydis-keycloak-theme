import "./base.css";

const styles = [
    { id: "mission", label: "Mission Control" },
    { id: "console", label: "Console" },
    { id: "homepage", label: "Homepage" }
] as const;

type StyleId = (typeof styles)[number]["id"];

// The sign-in pages and the account console share one origin, so both read this key.
const storageKey = "owlcorp-style";

function isStyleId(value: string | null): value is StyleId {
    return styles.some(style => style.id === value);
}

function readStyle(): StyleId {
    try {
        const value = localStorage.getItem(storageKey);
        if (isStyleId(value)) {
            return value;
        }
    } catch {
        // The browser can block storage. Use the default style then.
    }
    return "mission";
}

function applyStyle(style: StyleId) {
    document.documentElement.dataset.owlStyle = style;
}

/** Applies the stored style and adds the style selector to the page. */
export function initialiseOwlCorpStyle() {
    applyStyle(readStyle());

    if (document.getElementById("owl-style-picker") !== null) {
        return;
    }

    const picker = document.createElement("label");
    picker.id = "owl-style-picker";
    picker.append("Style");

    const select = document.createElement("select");
    for (const { id, label } of styles) {
        select.add(new Option(label, id, false, id === readStyle()));
    }
    select.addEventListener("change", () => {
        if (!isStyleId(select.value)) {
            return;
        }
        applyStyle(select.value);
        try {
            localStorage.setItem(storageKey, select.value);
        } catch {
            // The selection then applies to this page only.
        }
    });

    picker.append(select);
    document.body.append(picker);
}
