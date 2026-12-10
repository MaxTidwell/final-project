import { saveCalculation } from "./history.mjs";

const solveBtn = document.querySelector("#solveBtn");

solveBtn.addEventListener("click", () => {
    const expression = document.querySelector("#expression").value;

    try {
        const result = math.evaluate(expression);
        document.querySelector("#solution").textContent = result;
        saveCalculation({
            type: "Algebra",
            display: `${expression} = ${result}`
        })
    } catch {
        document.querySelector("#solution").textContent = "Invalid expression";
    }
});