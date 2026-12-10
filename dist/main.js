"use strict";
// Spanish is the source HTML, so the complete portfolio is readable before JS runs.
const translatedAttributes = [
    ["data-en", "textContent"],
    ["data-en-alt", "alt"],
    ["data-en-aria", "aria-label"],
    ["data-en-content", "content"],
];
const translations = translatedAttributes.flatMap(([source, target]) => Array.from(document.querySelectorAll(`[${source}]`), node => ({
    node, target,
    es: (target === "textContent" ? node.textContent : node.getAttribute(target)) ?? "",
    en: node.getAttribute(source) ?? "",
})));
const languageButtons = document.querySelectorAll("[data-lang]");
const copyStatus = document.querySelector(".copy-status");
function applyLanguage(language) {
    document.documentElement.lang = language;
    for (const translation of translations) {
        const { node, target } = translation;
        if (target === "textContent")
            node.textContent = translation[language];
        else
            node.setAttribute(target, translation[language]);
    }
    for (const button of Array.from(languageButtons)) {
        button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    }
    if (copyStatus)
        copyStatus.textContent = "";
}
try {
    if (localStorage.getItem("lang") === "en")
        applyLanguage("en");
}
catch {
    // The default Spanish page is available when browser storage is disabled.
}
languageButtons.forEach(button => {
    button.addEventListener("click", () => {
        const language = button.dataset.lang === "en" ? "en" : "es";
        applyLanguage(language);
        try {
            localStorage.setItem("lang", language);
        }
        catch {
            // Language switching also works without persistence.
        }
    });
});
document.querySelectorAll("[data-open]").forEach(button => {
    const dialog = document.getElementById(button.dataset.open ?? "");
    if (!(dialog instanceof HTMLDialogElement))
        return;
    button.addEventListener("click", () => {
        dialog.showModal();
        dialog.scrollTop = 0;
    });
    dialog.querySelector("[data-close]")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
        if (event.target !== dialog)
            return;
        const box = dialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom)
            dialog.close();
    });
});
const copyButton = document.querySelector("[data-copy]");
if (copyButton && navigator.clipboard) {
    copyButton.hidden = false;
    copyButton.addEventListener("click", async () => {
        let copied = false;
        try {
            await navigator.clipboard.writeText(copyButton.dataset.copy ?? "");
            copied = true;
        }
        catch {
            // Browsers can expose the clipboard API and still deny access.
        }
        if (!copyStatus)
            return;
        if (document.documentElement.lang === "en") {
            copyStatus.textContent = copied ? "Email address copied." : "Select the address to copy it.";
        }
        else {
            copyStatus.textContent = copied ? "Correo copiado." : "Seleccioná la dirección para copiarla.";
        }
    });
}
const year = document.getElementById("year");
if (year)
    year.textContent = String(new Date().getFullYear());
//# sourceMappingURL=main.js.map