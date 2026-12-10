import { loadHeaderFooter } from "./utils.mjs";
import { displayHistory } from "./history.js";

document.addEventListener("DOMContentLoaded", () => {
    loadHeaderFooter();
    displayHistory();
});
