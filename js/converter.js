import { saveCalculation } from "./history.mjs";

const convertBtn = document.querySelector("#convertBtn");

convertBtn.addEventListener("click", () => {
    const fahrenheit = Number(document.querySelector("#fahrenheit").value);
    const celsius = (fahrenheit - 32) * (5 / 9);

    document.querySelector("#celsiusResult").textContent = celsius.toFixed(2);

    saveCalculation({
        type: "Converter",
        display: `${fahrenheit} F = ${celsius.toFixed(2)} C`
    })
});