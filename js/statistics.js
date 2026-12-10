import { saveCalculation } from "./history.mjs";

const calculateBtn = document.querySelector("#calculateStats");

calculateBtn.addEventListener("click", () => {
    const values = document
        .querySelector("#numbers")
        .value
        .split(",")
        .map(num => Number(num.trim()));

    const mean = math.mean(values);
    const median = math.median(values);
    const std = math.std(values);
    const variance = math.variance(values);


    document.querySelector("#mean").textContent = mean;
    document.querySelector("#median").textContent = median;
    document.querySelector("#std").textContent = std;
    document.querySelector("#variance").textContent = variance;

    saveCalculation({
        type: "Statistics",
        display: `Mean: ${mean}, Median: ${median}, Std Dev: ${std}`
    });
});