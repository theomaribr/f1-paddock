// Shared helpers used by every page.

// Mobile navigation toggle
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }
});

// Fetch JSON from the Express server. Throws an Error with the server's
// message when the server rejects the request (invalid input etc.).
async function fetchJson(url) {
  const response = await fetch(url);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}.`);
  }
  return data;
}

// Show a message box (type: "error" or "info"). Pass an empty text to hide.
function showMessage(element, text, type) {
  if (!element) return;
  element.textContent = text || "";
  element.className = text ? `message ${type || "info"}` : "message";
}

// Escape text before putting it into innerHTML.
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

// ---------- interactivity: scroll reveal, tilt, counters, parallax ----------
document.addEventListener("DOMContentLoaded", () => {
  const revealTargets = document.querySelectorAll(
    ".feature-tile, .card, .section-title, .video-frame, .game-box, .banner");
  revealTargets.forEach((el) => el.classList.add("reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => observer.observe(el));

  // 3D tilt on cards following the mouse
  document.querySelectorAll(".feature-tile, .card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });

  // Animated hero counters
  document.querySelectorAll(".hero-stats strong").forEach((el) => {
    const target = Number(el.textContent);
    if (!target) return;
    let current = 0;
    const step = () => {
      current += Math.max(1, Math.round(target / 24));
      if (current >= target) { el.textContent = target; return; }
      el.textContent = current;
      requestAnimationFrame(step);
    };
    step();
  });

  // Hero parallax: giant word and car drift with the mouse
  const hero = document.querySelector(".hero");
  const giant = document.querySelector(".hero-giant");
  if (hero && giant) {
    hero.addEventListener("mousemove", (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      giant.style.transform = `translateX(calc(-50% + ${x * -26}px))`;
    });
  }

  // Back to top button
  const topButton = document.createElement("button");
  topButton.className = "to-top";
  topButton.textContent = "↑ Top";
  topButton.setAttribute("aria-label", "Back to top");
  document.body.appendChild(topButton);
  window.addEventListener("scroll", () => {
    topButton.classList.toggle("show", window.scrollY > 600);
  });
  topButton.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }));
});
