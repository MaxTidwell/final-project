import { loadHeaderFooter } from "./utils.mjs";
import { clearHistory, displayHistory } from "./history.mjs";

document.addEventListener("DOMContentLoaded", () => {
    loadHeaderFooter();
    displayHistory();
});

const calculateBtn = document.querySelector("#calculate-btn");

if (calculateBtn) {
    calculateBtn.addEventListener("click", () =>{
        const expression = document.querySelector("#expression").value;

        try {
            const result = math.evaluate(expression);
            document.querySelector("#result").textContent = result;
        } catch {
            document.querySelector("result").textContent = "Invalid Expression";
        }
    })
};

const clearBtn = document.querySelector("#clearHistory");

if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        clearHistory();
    })
}