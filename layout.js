document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  // Ordered list of all 7 pages for top nav & bottom Previous/Next arrows
  const pages = [
    { href: "index.html", label: "1. About Me" },
    { href: "learn-more.html", label: "2. Learn More" },
    { href: "from-others.html", label: "3. What I've Learned From Others" },
    { href: "industry.html", label: "4. Industry" },
    { href: "beyond-class.html", label: "5. Beyond The Classroom" },
    { href: "development.html", label: "6. My Development" },
    { href: "next.html", label: "7. What's Next" }
  ];

  const navLinksHTML = pages
    .map(page => `<li><a href="${page.href}">${page.label}</a></li>`)
    .join("");

  const headerHTML = `
    <a href="#main" class="skip-link">Skip to content</a>
    <header>
      <div class="nav-container">
        <a href="index.html" style="display:inline-flex; align-items:center; gap:10px; text-decoration:none;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#38bdf8" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <span class="brand-name">Lynn Christa Nalwoga</span>
        </a>
        <nav aria-label="Primary Navigation">
          <ul>${navLinksHTML}</ul>
        </nav>
      </div>
    </header>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);

  // Inject Previous / Next Arrow Buttons at the bottom of <main>
  const currentIndex = pages.findIndex(page => page.href === currentPage);
  const mainElement = document.getElementById("main");

  if (mainElement && currentIndex !== -1) {
    const prevPage = currentIndex > 0 ? pages[currentIndex - 1] : null;
    const nextPage = currentIndex < pages.length - 1 ? pages[currentIndex + 1] : null;

    const prevHTML = prevPage
      ? `<a href="${prevPage.href}" class="pagination-btn prev-btn" aria-label="Previous page: ${prevPage.label}">
           <span aria-hidden="true">←</span>
           <span><span class="pagination-label">Previous</span>${prevPage.label}</span>
         </a>`
      : `<span></span>`;

    const nextHTML = nextPage
      ? `<a href="${nextPage.href}" class="pagination-btn next-btn" aria-label="Next page: ${nextPage.label}">
           <span><span class="pagination-label">Next</span>${nextPage.label}</span>
           <span aria-hidden="true">→</span>
         </a>`
      : `<a href="index.html" class="pagination-btn next-btn" aria-label="Back to start: 1. About Me">
           <span><span class="pagination-label">Back to Start</span>1. About Me</span>
           <span aria-hidden="true">↑</span>
         </a>`;

    const paginationHTML = `
      <nav class="page-pagination" aria-label="Page Pagination">
        ${prevHTML}
        ${nextHTML}
      </nav>
    `;

    mainElement.insertAdjacentHTML("beforeend", paginationHTML);
  }

  // Map each page filename to its matching illustrated avatar pose
  const pageAvatars = {
    "index.html": { src: "media/index.mp4", alt: "Illustrated avatar of Lynn waving hello" },
    "learn-more.html": { src: "media/learn more.png", alt: "Illustrated avatar of Lynn coding on a laptop" },
    "from-others.html": { src: "media/others.png", alt: "Illustrated avatar of Lynn taking event notes" },
    "industry.html": { src: "media/industry.png", alt: "Illustrated avatar of Lynn networking" },
    "beyond-class.html": { src: "media/beyond.png", alt: "Illustrated avatar of Lynn volunteering" },
    "development.html": { src: "media/development (1).png", alt: "Illustrated avatar of Lynn celebrating growth" },
    "next.html": { src: "media/next.png", alt: "Illustrated avatar of Lynn looking toward future goals" }
  };

  const activeAvatar = pageAvatars[currentPage] || pageAvatars["index.html"];
  const isVideo = activeAvatar.src.endsWith(".mp4") || activeAvatar.src.endsWith(".webm");

  const mediaElement = isVideo
    ? `<video src="${activeAvatar.src}" autoplay loop muted playsinline aria-label="${activeAvatar.alt}"></video>`
    : `<img src="${activeAvatar.src}" alt="${activeAvatar.alt}">`;

  const avatarWidgetHTML = `
    <div class="page-avatar-widget" title="Lynn's Page Companion">
      ${mediaElement}
    </div>
  `;

  const footerHTML = `
    <footer>
      <p> <span style="color:#38bdf8;" aria-label="love">♥</span> Lynn Christa Nalwoga • ISE at UL</p>
    </footer>
  `;

  document.body.insertAdjacentHTML("beforeend", avatarWidgetHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);

  // Highlight active navigation link for accessibility and usability
  document.querySelectorAll("header nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });
});
