
import "./style.css";
import { renderNavbar, renderFooter } from "./components.js";
import { initThreeScene } from "./three-scene.js";

renderNavbar("home");

document.querySelector("#app").innerHTML = `
  <main class="home-page">

    <section class="hero container">

      <div class="hero-content">

        <div class="welcome-label">
          <span class="status-dot"></span>
          WELCOME TO MY PORTFOLIO
        </div>

        <p class="hero-greeting">Hello, I'm</p>

        <h1 class="hero-name">
          Mohamad Ridho
          <span>Sunami</span>
        </h1>

        <p class="hero-role">
  Computer Science Student | Aspiring Developer
</p>

        <p class="hero-description" id="profile-description">
          I have a strong passion for technology, particularly
          in programming and web development. I am continuously
          expanding my knowledge, refining my technical skills,
          and exploring new technologies to create innovative
          and meaningful digital solutions.
        </p>

        <div class="hero-buttons">
          <a href="./projects.html" class="primary-button">
            Explore My Work ↗
          </a>

          <a href="./about.html" class="secondary-button">
            More About Me
          </a>
        </div>

        <p class="hero-meta">
          <span id="profile-major">Computer Science Student</span>
          <span>•</span>
          <span id="profile-university">
            Djuanda University, Bogor
          </span>
        </p>

      </div>

    
<div class="hero-visual">

  <div class="hero-profile-image">
    <img
      src="/images/foto-ridho.jpg"
      alt="Mohamad Ridho Sunami"
    />
  </div>

  <p class="hero-profile-label">
    Mohamad Ridho Sunami
  </p>

  <h2>Future Developer</h2>

  <p class="hero-profile-description">
    Always exploring new possibilities
  </p>

</div>

  <p class="hero-profile-label">
    LEARNING & GROWING
  </p>


        <span class="floating-tech tech-chip">⌘</span>
        <span class="floating-tech tech-code">&lt;/&gt;</span>
        <span class="floating-tech tech-terminal">›_</span>

        <div class="profile-caption">
          <span class="caption-dot"></span>

          <div>
            <strong>Mohamad Ridho Sunami</strong>
            <small>Informatics Student & Future Developer</small>
          </div>
        </div>

      </div>

    </section>

    <div class="welcome-pill">
      Welcome To My Portfolio!
    </div>

    <div class="local-time-card">
      <span class="time-label">LOCAL TIME</span>
      <strong id="local-clock">--:--:--</strong>
      <small id="local-date">Loading...</small>
    </div>

  </main>
`;

renderFooter();

// Jalankan Three.js setelah elemen HTML tersedia
initThreeScene();

// Mengambil data profil dari Backend API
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

    document.querySelector("#profile-description").textContent =
      profile.description || "Mahasiswa Ilmu Komputer.";

    document.querySelector("#profile-major").textContent =
      profile.major || "Computer Science Student";

    document.querySelector("#profile-university").textContent =
      profile.university || "Universitas Djuanda Bogor";

    if (profile.name) {
      document.querySelector(".profile-caption strong").textContent =
        profile.name;
    }

  } catch (error) {
    console.warn("Profile API:", error.message);
  }
}

// Jam digital
function updateLocalTime() {
  const now = new Date();

  document.querySelector("#local-clock").textContent =
    now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });

  document.querySelector("#local-date").textContent =
    now.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
}

getProfile();
updateLocalTime();
setInterval(updateLocalTime, 1000);
