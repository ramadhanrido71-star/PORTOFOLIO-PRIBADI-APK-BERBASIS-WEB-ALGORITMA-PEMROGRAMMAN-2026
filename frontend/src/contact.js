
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
      
<div class="social-grid">

  <!-- WHATSAPP -->
  <a href="https://wa.me/6285778471498"
     target="_blank"
     rel="noopener noreferrer"
     class="social-card whatsapp">
    <div class="social-icon whatsapp-icon">
  <img src="https://cdn.simpleicons.org/whatsapp/25D366"
       alt="WhatsApp Logo">
</div>

    <div class="social-info">
      <h3>WhatsApp</h3>
      <p>Let's have a conversation.</p>
    </div>

    <i class="fa-solid fa-arrow-up-right-from-square social-arrow"></i>
  </a>


  <!-- INSTAGRAM -->
  <a href="https://www.instagram.com/mohamedridh0s/"
     target="_blank"
     rel="noopener noreferrer"
     class="social-card instagram">
    <div class="social-icon instagram-icon">
  <img src="https://cdn.simpleicons.org/instagram/E4405F"
       alt="Instagram Logo">
</div>

    <div class="social-info">
      <h3>Instagram</h3>
      <p>Follow my journey.</p>
    </div>

    <i class="fa-solid fa-arrow-up-right-from-square social-arrow"></i>
  </a>


  <!-- GITHUB -->
  <a href="https://github.com/ramadhanrido71-star"
     target="_blank"
     rel="noopener noreferrer"
     class="social-card github">

    <div class="social-icon github-icon">
  <img src="https://cdn.simpleicons.org/github/FFFFFF"
       alt="GitHub Logo">
</div>

    <div class="social-info">
      <h3>GitHub</h3>
      <p>Explore my projects and code.</p>
    </div>

    <i class="fa-solid fa-arrow-up-right-from-square social-arrow"></i>
  </a>


  <!-- TIKTOK -->
  <a href="https://www.tiktok.com/@prince_71s"
     target="_blank"
     rel="noopener noreferrer"
     class="social-card tiktok">

    <div class="social-icon tiktok-icon">
  <img src="https://cdn.simpleicons.org/tiktok/FFFFFF"
       alt="TikTok Logo">
</div>

    <div class="social-info">
      <h3>TikTok</h3>
      <p>Discover more about me.</p>
    </div>

    <i class="fa-solid fa-arrow-up-right-from-square social-arrow"></i>
  </a>

</div>


  </div>
`;
