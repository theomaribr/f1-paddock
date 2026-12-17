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
