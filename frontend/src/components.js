
export function renderNavbar(activePage) {
  const header = document.querySelector("#site-header");

  if (!header) return;

  header.innerHTML = `
    <nav class="navbar">
      <a href="./index.html" class="logo">
       </span> PORTOFOLIO</span>
      </a>

      <div class="nav-links">
        <a href="./index.html"
          class="${activePage === "home" ? "active" : ""}">
          Home
        </a>

        <a href="./about.html"
          class="${activePage === "about" ? "active" : ""}">
          About
        </a>

        <a href="./skills.html"
          class="${activePage === "skills" ? "active" : ""}">
          Skills
        </a>

        <a href="./projects.html"
          class="${activePage === "projects" ? "active" : ""}">
          Projects
        </a>

        <a href="./education.html"
          class="${activePage === "education" ? "active" : ""}">
          Education
        </a>

        <a href="./contact.html"
          class="${activePage === "contact" ? "active" : ""}">
          Contact
        </a>
      </div>
    </nav>
  `;
}



export function renderFooter() {
  const footer = document.querySelector("#site-footer");

  if (!footer) {
    console.error("Elemen #site-footer tidak ditemukan");
    return;
  }

  footer.innerHTML = `
    <div class="footer-content">
      <h2>Mrs<span>.</span></h2>

      <p>Learning, Building, and Growing.</p>

      <p class="copyright">
        © 2026 Mohamad Ridho Sunami.
        All Rights Reserved.
      </p>
    </div>
  `;
}
