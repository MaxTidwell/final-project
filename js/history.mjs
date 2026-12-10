export function saveCalculation(calculation) {
    const history = JSON.parse(localStorage.getItem("history")) || [];

    history.unshift(calculation);

    if (history.length > 10) {
        history.pop();
    }

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );
}

export function displayHistory() {
    const historyContainer = document.querySelector("#history");

    if (!historyContainer) return;

    const history = JSON.parse(localStorage.getItem("history")) || [];

    historyContainer.innerHTML = history
        .map(item => `
            <li>
                <strong>${item.type}</strong>
                ${item.display}
            </li>
        `)
        .join("");
}

export function clearHistory() {
    localStorage.removeItem("history");
    const historyContainer = document.querySelector("#history");
    if (historyContainer) {
        historyContainer.innerHTML = "";
    }
}