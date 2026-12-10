import { saveCalculation } from "./history.mjs";

const areaBtn = document.querySelector("#areaBtn");

areaBtn.addEventListener("click", () => {
    const radius = Number(document.querySelector("#radius").value);
    const area = Math.PI * radius * radius;

    document.querySelector("#areaResult").textContent = area.toFixed(2);

    saveCalculation({
        type: "Geometry",
        display: `Radius ${radius} = Area ${area}`
    })
});