const quoteElement = document.querySelector("#quote");

const api_url ="https://api.adviceslip.com/advice?t=${Date.now()";

async function loadQuote(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();

        quoteElement.classList.remove("show");

        setTimeout(() =>{
            quoteElement.textContent = data.slip.advice;
            quoteElement.classList.add("show");
        }, 300);
    } catch (error) {
        console.error("Quote Error:", error);

        quoteElement.textContent = "Unable to load quote.";
    }
}

loadQuote(api_url);
setInterval(loadQuote, 300000);
