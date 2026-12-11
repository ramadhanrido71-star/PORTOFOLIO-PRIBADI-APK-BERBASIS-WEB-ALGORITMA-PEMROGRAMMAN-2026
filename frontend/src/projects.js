
import "./style.css";
import { renderNavbar, renderFooter } from "./components.js";

renderNavbar("projects");
renderFooter();

document.querySelector("#app").innerHTML = `
  <div class="container">

    <section class="page-header">
      <p class="section-label">MY WORK</p>
      <h1>My Projects.</h1>
      <p>
        A collection of things I've been learning
        and building.
      </p>
    </section>

    <section class="page-section">
      <div id="project-list">
        <article class="card">
          <p class="section-label">PROJECT 01</p>
          <h2>Personal Portfolio Website</h2>
          <p class="section-description">
            Website portfolio pribadi yang dibangun
            menggunakan HTML, CSS, JavaScript,
            Three.js, dan Node.js.
          </p>
          <p class="section-description">
            Technology: HTML, CSS, JavaScript, Three.js
          </p>
        </article>

        <div style="height: 20px;"></div>

        <article class="card">
          <p class="section-label">PROJECT 02</p>
          <h2>AI Drowsiness Detection System</h2>
          <p class="section-description">
            Project pembelajaran Python untuk
            mendeteksi kantuk melalui kamera.
          </p>
          <p class="section-description">
            Technology: Python, OpenCV
          </p>
        </article>
      </div>
    </section>

  </div>
`;
