
import "./style.css";
import { renderNavbar, renderFooter } from "./components.js";

renderNavbar("about");
renderFooter();

document.querySelector("#app").innerHTML = `
  <div class="container">

    <section class="page-header">
      <p class="section-label">GET TO KNOW ME</p>
      <h1>About Me.</h1>
      <p>
        A little introduction about who I am
        and what I'm learning.
      </p>
    </section>

    <section class="page-section">
      <div class="card">
        <p class="section-label">MY INTRODUCTION</p>

        <h2 class="section-title">
          Hello, I'm Mohamad Ridho Sunami.
        </h2>

        <p class="section-description">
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
      </div>

      <div style="height: 25px;"></div>

      <div class="card">
        <p class="section-label">EDUCATION</p>
        <h2>Universitas Djuanda Bogor</h2>
        <p class="section-description">
          Program Studi Ilmu Komputer · 2026
        </p>
      </div>
    </section>

  </div>
`;
