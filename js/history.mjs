const history = JSON.parse(localStorage.getItem("history")) || [];

history.push(result);

localStorage.setItem(
    "history",
    JSON.stringify(history)
);