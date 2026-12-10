export async function loadHeaderFooter() {
  const header = document.querySelector("#main-header");
  const footer = document.querySelector("#main-footer");

  if (header) {
    const headerResponse =
      await fetch("../partials/header.html");

    header.innerHTML =
      await headerResponse.text();
  }

  if (footer) {
    const footerResponse =
      await fetch("../partials/footer.html");

    footer.innerHTML =
      await footerResponse.text();
  }
}