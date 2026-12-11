
import "./style.css";
import { renderNavbar, renderFooter } from "./components.js";

renderNavbar("contact");
renderFooter();

document.querySelector("#app").innerHTML = `
  <div class="container">

    <section class="page-header">
      <p class="section-label">GET IN TOUCH</p>
      <h1>Let's Connect.</h1>
      <p>
        Have a question, idea, or project?
        Feel free to get in touch.
      </p>
    </section>

    <section class="page-section">
      <div class="card">

        <h2 class="section-title">
          Let's work on something interesting.
        </h2>

        <p class="section-description">
          Saya terbuka untuk belajar, berdiskusi,
          dan berkolaborasi dalam project teknologi.
        </p>

        <div style="margin-top: 25px;">
          <p class="section-description">
            Name: Mohamad Ridho Sunami
          </p>

          <p class="section-description">
            University: Universitas Djuanda Bogor
          </p>

          <p class="section-description">
            Major: Ilmu Komputer
          </p>
        </div>

        <p class="section-description" style="margin-top: 25px;">
          Feel free to connect and collaborate with me.
        </p>

      </div>
    </section>

  </div>
`;
