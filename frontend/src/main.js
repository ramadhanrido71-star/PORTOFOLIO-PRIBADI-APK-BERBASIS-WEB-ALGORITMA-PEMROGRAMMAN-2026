
import "./style.css";
import { renderNavbar, renderFooter } from "./components.js";

renderNavbar("home");
renderFooter();

document.querySelector("#app").innerHTML = `
  <div class="container">
    <section class="hero">
      <div class="hero-content">

        <p class="section-label">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span id="profile-name">Ridho.</span>
          <br />
          A Future Developer.
        </h1>

        <p class="hero-description" id="profile-description">
          Mahasiswa Ilmu Komputer yang sedang belajar,
          mengeksplorasi teknologi, dan membangun
          berbagai project digital.
        </p>

        <div class="hero-buttons">
          <a href="./projects.html" class="primary-button">
            Explore My Projects ↗
          </a>

          <a href="./about.html" class="secondary-button">
            More About Me
          </a>
        </div>

        <p class="section-description" style="margin-top: 30px;">
          <span id="profile-major">Computer Science Student</span>
          <span> · </span>
          <span id="profile-university">Universitas Djuanda Bogor</span>
        </p>

      </div>

      <div class="hero-visual">
        <span>R.</span>
      </div>
    </section>
  </div>
`;

// Mengambil profil dari Backend API
async function getProfile() {
  try {
    const response = await fetch(
      "http://localhost:3000/api/profile"
    );

    if (!response.ok) {
      throw new Error("Gagal mengambil data profil");
    }

    const result = await response.json();
    const profile = result.profile ?? result;

    document.querySelector("#profile-name").textContent =
      profile.name || "Ridho.";

    document.querySelector("#profile-description").textContent =
      profile.description || "Mahasiswa Ilmu Komputer.";

    document.querySelector("#profile-major").textContent =
      profile.major || "Computer Science Student";

    document.querySelector("#profile-university").textContent =
      profile.university || "Universitas Djuanda Bogor";

  } catch (error) {
    console.error("Profile API:", error);
  }
}

getProfile();
