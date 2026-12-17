
import "./style.css";
import { renderNavbar, renderFooter } from "./components.js";

renderNavbar("education");

document.querySelector("#app").innerHTML = `
  <section class="page-section">
    <div class="section-heading">
      <p class="section-label">MY JOURNEY</p>
      <h1>My <span>Education</span></h1>
      <p>My educational background and learning journey.</p>
    </div>


<div class="education-list">

  <!-- SMA NEGERI 1 CIJERUK -->
  <div class="education-card">

    <div class="education-year">
      2019 - 2022
    </div>

    <div class="education-university">

      <img
        src="/images/logo smaruk.jpg"
        alt="Logo SMA Negeri 1 Cijeruk"
        class="university-logo"
      >

      <div class="university-info">
        <h3>SMA Negeri 1 Cijeruk</h3>
        <span>Senior High School</span>
      </div>

    </div>

    <div class="education-description">
      Completed my secondary education at SMA Negeri 1
      Cijeruk. Gained valuable knowledge, experiences,
      and personal development throughout my school years.
    </div>

  </div>


  <!-- UNIVERSITAS DJUANDA -->
  <div class="education-card">

    <div class="education-year">
      2026 - Sekarang
    </div>

    <div class="education-university">

      <img
        src="/images/logo unida.jpg"
        alt="Logo Universitas Djuanda"
        class="university-logo"
      >

      <div class="university-info">
        <h3>Universitas Djuanda</h3>
        <span>Ilmu Komputer</span>
      </div>

    </div>

    <div class="education-description">
      Currently studying at the Faculty of Computer
      Science, learning programming, databases,
      algorithms, and other fundamental computer
      science concepts.
    </div>

  </div>

</div>

`;

renderFooter();
