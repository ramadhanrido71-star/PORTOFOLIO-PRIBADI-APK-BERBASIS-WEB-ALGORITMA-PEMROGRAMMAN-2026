
import "./style.css";
import { renderNavbar, renderFooter } from "./components.js";

renderNavbar("projects");

document.querySelector("#app").innerHTML = `
  <main class="projects-page">

    <section class="projects-hero">
      <span class="section-tag">MY CREATIVE JOURNEY</span>

      <h1>
        My <span>Projects</span>
      </h1>

      <p>
        A collection of projects, experiments, and things
        I've been building while learning technology
      </p>

      <div class="github-profile-link">
        <a href="https://github.com/ramadhanrido71-star"
           target="_blank" rel="noopener noreferrer">
          <i class="fa-brands fa-github"></i>
          Visit My GitHub
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
    </section>

    <section class="projects-content">

      <div class="projects-heading">
        <div>
          <span class="section-tag">PORTFOLIO SHOWCASE</span>
          <h2>Featured Works</h2>
        </div>

        <span id="project-count">Loading projects...</span>
      </div>

      <div id="github-projects" class="projects-grid">
        <div class="project-loading">
          <div class="loading-spinner"></div>
          <p>Loading GitHub repositories...</p>
        </div>
      </div>

    </section>

  </main>
`;

renderFooter();

const projectContainer = document.querySelector("#github-projects");
const projectCount = document.querySelector("#project-count");

const username = "ramadhanrido71-star";

async function loadProjects() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`
    );

    if (!response.ok) {
      throw new Error("Unable to fetch GitHub repositories.");
    }

    const repositories = await response.json();

    // Hide forked repositories
    const projects = repositories.filter(repo => !repo.fork);

    projectCount.textContent = `${projects.length} Projects`;

    if (projects.length === 0) {
      projectContainer.innerHTML = `
        <p class="project-empty">
          No public projects found.
        </p>
      `;
      return;
    }

    projectContainer.innerHTML = projects.map(repo => `
      <article class="project-card">

        <div class="project-card-top">
          <div class="project-icon">
            <i class="fa-solid fa-code"></i>
          </div>

          <span class="project-status">
            <span></span> GitHub Repository
          </span>
        </div>

        <div class="project-card-content">

          <h3>${escapeHTML(repo.name)}</h3>

          <p>
            ${escapeHTML(
              repo.description || "A project developed as part of my learning journey."
            )}
          </p>

          <div class="project-tech">
            <span>
              ${escapeHTML(repo.language || "Various Technologies")}
            </span>
          </div>

        </div>

        <div class="project-card-bottom">

          <div class="project-stats">
            <span>
              <i class="fa-solid fa-star"></i>
              ${repo.stargazers_count}
            </span>

            <span>
              <i class="fa-solid fa-code-fork"></i>
              ${repo.forks_count}
            </span>
          </div>

          <a href="${repo.html_url}"
             target="_blank"
             rel="noopener noreferrer"
             class="project-link">
            View Project
            <i class="fa-solid fa-arrow-right"></i>
          </a>

        </div>

      </article>
    `).join("");

  } catch (error) {
    console.error(error);

    projectCount.textContent = "Unable to load";

    projectContainer.innerHTML = `
      <div class="project-error">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <h3>Unable to load projects</h3>
        <p>Please check your internet connection.</p>

        <button onclick="location.reload()">
          Try Again
        </button>
      </div>
    `;
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

loadProjects();
