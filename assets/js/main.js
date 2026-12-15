// ============================================
// SHARED UTILITIES
// Sets active nav, closes mobile menu, renders footer,
// adds scroll-reveal and the hero photo strip.
// Navigation HTML is hardcoded in each page for reliable deploy.
// ============================================

function setActiveNav() {
  const pathParts = window.location.pathname.replace(/\\/g, "/").replace(/^\//, "").split("/").filter(Boolean);
  const currentFile = pathParts.pop() || "index.html";
  const currentDir = pathParts[pathParts.length - 1] || "";

  document.querySelectorAll(".nav-links a").forEach(link => {
    // Bookshelf books carry their static .active class in the markup — don't touch them
    if (link.classList.contains("nbook")) return;
    const href = link.getAttribute("href") || "";
    if (!href || href.startsWith("http") || href.startsWith("mailto:")) return;

    // Strip any query (sharecode) and ./ or ../ so we can compare logical paths
    const cleanHref = href.split("?")[0].replace(/(\.\.\/|\.\/)/g, "");
    const linkParts = cleanHref.split("/").filter(Boolean);
    const linkFile = linkParts[linkParts.length - 1] || "index.html";
    const linkDir = linkParts.length > 1 ? linkParts[linkParts.length - 2] : "";

    // Anchor links (e.g. academics/index.html#coursework) — match on file only
    const isCurrent = linkFile === currentFile && linkDir === currentDir;
    let isParent = false;
    const parentLi = link.closest(".has-submenu");
    if (parentLi) {
      isParent = Array.from(parentLi.querySelectorAll(".submenu a")).some(sub => {
        const subHref = sub.getAttribute("href").split("?")[0].replace(/\.\.\//g, "");
        const subParts = subHref.split("/").filter(Boolean);
        const subFile = subParts[subParts.length - 1] || "index.html";
        const subDir = subParts.length > 1 ? subParts[subParts.length - 2] : "";
        return subFile === currentFile && subDir === currentDir;
      });
    }

    if (isCurrent || isParent) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

function closeMobileMenuOnClick() {
  const checkbox = document.getElementById("nav-toggle");
  if (!checkbox) return;
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => { checkbox.checked = false; });
  });
}

function renderFooter() {
  const footer = document.getElementById("footer");
  if (!footer) return;

  const socials = siteData.footer.socials.map(s =>
    `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`
  ).join("");

  const textLine = siteData.footer.text ? `<p>${siteData.footer.text}</p>` : "";

  footer.innerHTML = `
    <div class="container">
      <div class="socials">${socials}</div>
      ${textLine}
    </div>
  `;
}

function buildBreadcrumb(items) {
  const container = document.getElementById("breadcrumb");
  if (!container) return;

  const rootPrefix = (typeof window !== "undefined" && window.siteRootPrefix) ? window.siteRootPrefix : "./";

  const list = [
    { name: "Home", url: `${rootPrefix}index.html` },
    ...items
  ];

  container.innerHTML = `
    <div class="container">
      <ol>
        ${list.map((item, index) => {
          if (index === list.length - 1) {
            return `<li>${item.name}</li>`;
          }
          return `<li><a href="${item.url}">${item.name}</a> /</li>`;
        }).join("")}
      </ol>
    </div>
  `;
}

/* ---------- nav self-heal: Academic links must resolve from any directory ----------
   Older cached HTML may carry stale Academic hrefs; recompute them at runtime so
   the Academic book can never fall back to Home. Runs before preserveShareCode. */
function fixAcademicNav() {
  const parts = window.location.pathname.replace(/\\/g, "/").split("/").filter(Boolean);
  parts.pop();
  const dir = parts[parts.length - 1] || "";
  const onAcademics = dir === "academics";
  const prefix = onAcademics ? "" : (dir ? "../" : "./");
  document.querySelectorAll("a[href]").forEach(a => {
    const raw = a.getAttribute("href") || "";
    if (!raw || /^[a-z]+:/i.test(raw) || raw.startsWith("#")) return;
    const norm = raw.split("?")[0].split("#")[0].replace(/^(\.\.\/|\.\/)+/, "");
    if (norm !== "academics/index.html") return;
    const anchor = raw.includes("#") ? "#" + raw.split("#").slice(1).join("#") : "";
    a.setAttribute("href", (onAcademics ? "index.html" : prefix + "academics/index.html") + anchor);
  });
}

function preserveShareCode() {
  const params = new URLSearchParams(window.location.search);
  const sharecode = params.get("sharecode");
  if (!sharecode) return;
  document.querySelectorAll("a[href]").forEach(a => {
    const href = a.getAttribute("href");
    if (!href || /^[a-z]+:/i.test(href) || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    const clean = href.split("#")[0];
    const sep = clean.includes("?") ? "&" : "?";
    a.setAttribute("href", clean + sep + "sharecode=" + encodeURIComponent(sharecode) + (href.includes("#") ? "#" + href.split("#")[1] : ""));
  });
}

/* ---------- scroll reveal (progressive enhancement) ---------- */
function initReveal() {
  let targets = Array.from(document.querySelectorAll(
    ".card, .section-header, .page-header, .feature-list, .timeline-item, .resume-entry, .resume-card, .contact-card, .stat-card, .course-row, .quote-card, .academic-block"
  ));
  // Cards inside the horizontal carousel must not be hidden by reveal
  targets = targets.filter(el => !el.closest(".carousel-track"));
  // Flip-card faces (.proj-face) must never be revealed/transformed — it breaks the flip
  targets = targets.filter(el => !el.closest(".proj-flip"));
  if (!("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("in"));
    return;
  }
  targets.forEach(el => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  targets.forEach(el => io.observe(el));
}

/* ---------- hero photo strip ---------- */
function buildHeroPhotos() {
  const host = document.getElementById("hero-photos");
  if (!host || !siteData.heroPhotos || !siteData.heroPhotos.length) return;
  host.innerHTML = siteData.heroPhotos.map(p =>
    `<div class="hero-photo"><img src="${p.src}" alt="${p.cap || "Photo"}" loading="lazy" onerror="this.parentElement.style.display='none'"></div>`
  ).join("");
}

function init() {
  fixAcademicNav();
  preserveShareCode();
  setActiveNav();
  closeMobileMenuOnClick();
  renderFooter();
  buildHeroPhotos();
  initReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
