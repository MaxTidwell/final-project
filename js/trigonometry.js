import { saveCalculation } from "./history.mjs";

const trigBtn = document.querySelector("#trigBtn");

trigBtn.addEventListener("click", () => {
    const degrees = Number(document.querySelector("#angle").value);
    const radians = math.unit(degrees, "deg").toNumber("rad");

    const sin = math.sin(radians).toFixed(4);
    const cos = math.cos(radians).toFixed(4);
    const tan = math.tan(radians).toFixed(4); 

    document.querySelector("#sinResult").textContent = sin;
    document.querySelector("#cosResult").textContent = cos;
    document.querySelector("#tanResult").textContent = tan;

    saveCalculation({
        type: "Trigonometry",
        display: `Degree ${degrees} = Sine: ${sin}, Cosine: ${cos}, Tangent ${tan}`
    })
});
