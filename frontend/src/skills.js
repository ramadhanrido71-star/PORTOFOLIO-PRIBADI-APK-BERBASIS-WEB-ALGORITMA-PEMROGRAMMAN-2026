
import "./style.css";
import { renderNavbar, renderFooter } from "./components.js";

renderNavbar("skills");

document.querySelector("#app").innerHTML = `
  <section class="page-section">

    <div class="section-heading">
      <p class="section-label">WHAT I CAN DO</p>
     <h1>My <span>Skills</span></h1>
      <p>Technologies and skills I'm currently learning.</p>
    </div>

    <div class="skills-grid">

      <div class="skill-card">
        <div class="skill-info">
          <h3>HTML</h3>
          <p>Beginner</p>
          <span>Building web page structures.</span>
        </div>
        <div class="skill-orbit">
          <div class="orbit-path">
            <img src="https://cdn.simpleicons.org/html5/E34F26"
                 alt="HTML Logo">
          </div>
        </div>
      </div>

      <div class="skill-card">
        <div class="skill-info">
          <h3>CSS</h3>
          <p>Beginner</p>
          <span>Designing and styling websites.</span>
        </div>
        <div class="skill-orbit">
          <div class="orbit-path">
            <img src="https://cdn.simpleicons.org/css/1572B6"
                 alt="CSS Logo">
          </div>
        </div>
      </div>

      <div class="skill-card">
        <div class="skill-info">
          <h3>JavaScript</h3>
          <p>Beginner</p>
          <span>Learning interactive web development.</span>
        </div>
        <div class="skill-orbit">
          <div class="orbit-path">
           <img
  src="https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/javascript.svg"
  alt="JavaScript Logo"
  onerror="this.style.display='none'"
>
          </div>
        </div>
      </div>

      <div class="skill-card">
        <div class="skill-info">
          <h3>Python</h3>
          <p>Beginner</p>
          <span>Learning programming fundamentals.</span>
        </div>
        <div class="skill-orbit">
          <div class="orbit-path">
            <img src="https://cdn.simpleicons.org/python/3776AB"
                 alt="Python Logo">
          </div>
        </div>
      </div>

<div class="skill-card">
  <div class="skill-info">
    <h3>Java</h3>
    <p>Beginner</p>
    <span>Exploring object-oriented programming.</span>
  </div>

  <div class="skill-orbit">
    <div class="orbit-path">
      
<img
  src="/images/java.jpg"
  alt="Java Logo"
  style="width: 34px; height: 34px;"
>

    </div>
  </div>
</div>
      <div class="skill-card">
        <div class="skill-info">
          <h3>Three.js</h3>
          <p>Learning</p>
          <span>Creating interactive 3D experiences.</span>
        </div>
        <div class="skill-orbit">
          <div class="orbit-path">
            <img src="https://cdn.simpleicons.org/threedotjs/FFFFFF"
                 alt="Three.js Logo">
          </div>
        </div>
      </div>

    </div>
  </section>
`;

renderFooter();
