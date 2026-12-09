document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const headerHTML = `
    <a href="#main" class="skip-link">Skip to content</a>
    <header>
      <div class="nav-container">
        <a href="index.html"><strong>Lynn Christa Nalwoga</strong></a>
        <nav aria-label="Primary Navigation">
          <ul>
            <li><a href="index.html">1. About Me</a></li>
            <li><a href="learn-more.html">2. Learn More</a></li>
            <li><a href="from-others.html">3. What I've Learned From Others</a></li>
            <li><a href="industry.html">4. Industry</a></li>
            <li><a href="beyond-class.html">5. Beyond The Classroom</a></li>
            <li><a href="development.html">6. My Development</a></li>
            <li><a href="next.html">7. What's Next</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer>
      <p></p>
    </footer>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);

  // Highlight active navigation link for accessibility and usability
  document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });
});
