const quoteElement = document.querySelector("#quote");
const authorElement = document.querySelector("#author");
const quoteButton = document.querySelector("#newQuoteBtn");


const api_url ="https://api.adviceslip.com/advice?t=${Date.now()}";

async function loadQuote(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();

        quoteElement.textContent = `"${data.slip.advice}"`;
    } catch (error) {
        console.error("Quote Error:", error);

        quoteElement.textContent = "Unable to load quote.";
    }
}

loadQuote(api_url);

if (quoteButton) {
    quoteButton.addEventListener("click", loadQuote);
}