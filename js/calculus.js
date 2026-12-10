import { saveCalculation } from "./history.mjs";

const deriveBtn = document.querySelector("#deriveBtn");

deriveBtn.addEventListener("click", () => {
    const equation = document.querySelector("#equation").value;
    const derivative = math.derivative(equation, "x");

    document.querySelector("#derivativeResult").textContent = derivative.toString();

    saveCalculation({
        type: "Calculus",
        display: `d/dx(${equation}) = ${derivative.toString()}`
    });
});