// script.js
document.addEventListener("DOMContentLoaded", () => {
  const menuHTML = `
    <nav>
      <ul class="menu">
        <li><a href="index.html">À propos</a></li>
        <li><a href="contact.html">Contact</a></li>
        <li><a href="articles.html">Articles</a></li>
      </ul>
    </nav>
  `;

  // Trouve le conteneur du menu
  const menuContainer = document.getElementById("menu");

  // Injection du menu avec chemins adaptés
  if (menuContainer) {
    menuContainer.innerHTML = menuHTML;

    // Adapter les liens car on est dans /pages/
    const links = menuContainer.querySelectorAll("a");
    links.forEach(link => {
      link.href = link.getAttribute("href"); // liens restent dans /pages/
    });
  }
});
