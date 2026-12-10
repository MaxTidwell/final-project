const calculateBtn = document.querySelector("#calculateStats");

calculateBtn.addEventListener("click", () => {
    const values = document
        .querySelector("#numbers")
        .value
        .split(",")
        .map(num => Number(num.trim()));

    document.querySelector("#mean").textContent = math.mean(values);
    document.querySelector("#median").textContent = math.median(values);
    document.querySelector("#std").textContent = math.std(values);
    document.querySelector("#variance").textContent = math.variance(values);
});