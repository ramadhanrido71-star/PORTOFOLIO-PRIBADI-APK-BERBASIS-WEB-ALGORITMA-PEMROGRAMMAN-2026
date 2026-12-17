
import "./style.css";
import { renderNavbar, renderFooter } from "./components.js";

renderNavbar("about");

document.querySelector("#app").innerHTML = `
  <main class="about-page">

    <!-- PAGE HEADER -->
    <section class="about-header container">
      <p class="section-label">
        <span class="about-dot"></span>
        GET TO KNOW ME
      </p>

      <h1>About <span>Me.</span></h1>

      <p class="about-subtitle">
        A little introduction about who I am
        and what I'm learning.
      </p>
    </section>

    <!-- INTRODUCTION -->
    <section class="about-introduction container">

      <div class="about-intro-card">

        <div class="about-intro-content">
          <p class="section-label">MY INTRODUCTION</p>

          <h2>
            Hello, I'm
            <span>Mohamad Ridho Sunami</span>
          </h2>

          <p class="about-description">
            Saya merupakan mahasiswa Ilmu Komputer
            di Universitas Djuanda Bogor.

            Saya adalah mahasiswa yang sedang mencari
            ilmu dan improve diri. Saya tertarik pada
            teknologi informasi, programming, dan
            web development.

            Saat ini saya terus belajar dan mencoba
            membangun berbagai project digital untuk
            mengembangkan kemampuan saya.
          </p>

          <div class="about-tags">
            <span>Computer Science</span>
            <span>Programming</span>
            <span>Web Development</span>
          </div>
        </div>

        <div class="about-profile-card">
          <div class="about-profile-icon">
  <img
    src="/images/foto-ridho.jpg"
    alt="Mohamad Ridho Sunami"
  />
</div>
          <p>LEARNING & GROWING</p>
          <h3>Future Developer</h3>
          <span>Always exploring new possibilities.</span>
        </div>

      </div>

    </section>

    <!-- EDUCATION -->
    <section class="about-education container">

      <div class="about-section-heading">
        <p class="section-label">MY JOURNEY</p>
        <h2>Education <span>.</span></h2>
        <p>My academic background and learning journey.</p>
      </div>

      <div class="education-card">

        <div class="education-icon">
  <img
    src="/images/logo unida.jpg"
    alt="Logo Universitas Djuanda Bogor"
  />
</div>

        <div class="education-content">
          <span class="education-year">2026 — PRESENT</span>

          <h3>Universitas Djuanda Bogor</h3>

          <h3>Faculty of Computer Science</h3>

          <p>Program Studi Ilmu Komputer</p>

          <span class="education-status">
            Currently Studying
          </span>
        </div>

    </section>

    <!-- INTERESTS -->
    <section class="about-interests container">

      <div class="about-section-heading">
        <p class="section-label">WHAT I LOVE</p>
        <h2>My Interests <span>.</span></h2>
        <p>Things that inspire me to keep learning</p>
      </div>

      <div class="interest-grid">

        <article class="interest-card">
          <div class="interest-icon">&lt;/&gt;</div>
          <h3>Programming</h3>
          <p>
            Learning programming fundamentals
            and developing logical thinking
          </p>
        </article>

        <article class="interest-card">
          <div class="interest-icon">⌘</div>
          <h3>Web Development</h3>
          <p>
            Exploring website development and
            building useful digital experiences
          </p>
        </article>

        <article class="interest-card">
          <div class="interest-icon">✧</div>
          <h3>Technology</h3>
          <p>
            Exploring new technologies and
            expanding my knowledge
          </p>
        </article>

      </div>

    </section>

    <!-- CLOSING -->
    <section class="about-closing container">
      <p>MY PERSONAL PRINCIPLE</p>
      <h2>
        Learning, Building,
        <span>and Growing</span>
      </h2>
      <p>
        Every step is an opportunity to improve
      </p>
    </section>

  </main>
`;

renderFooter();
