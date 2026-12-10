const trigBtn = document.querySelector("#trigBtn");

trigBtn.addEventListener("click", () => {
    const degrees = Number(document.querySelector("#angle").value);
    const radians = math.unit(degrees, "deg").toNumber("rad");

    document.querySelector("#sinResult").textContent = math.sin(radians).toFixed(4);
    document.querySelector("#cosResult").textContent = math.cos(radians).toFixed(4);
    document.querySelector("#tanResult").textContent = math.tan(radians).toFixed(4);
});
