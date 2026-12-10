const solveBtn = document.querySelector("#solveBtn");

solveBtn.addEventListener("click", () => {
    const expression = document.querySelector("#expression").value;

    try {
        const result = math.evaluate(expression);
        document.querySelector("#solution").textContent = result;
    } catch {
        document.querySelector("#solution").textContent = "Invalid expression";
    }
});