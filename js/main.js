import { loadHeaderFooter } from "./utils.mjs";
import { displayHistory } from "./history.mjs";

document.addEventListener("DOMContentLoaded", () => {
    loadHeaderFooter();
    displayHistory();
});
