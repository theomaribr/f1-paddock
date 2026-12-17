// Drivers page (advanced feature: search and filter).
// The search text, team filter, and sort choice are sent to the server
// route GET /api/drivers, which validates the input and returns matches.

const grid = document.getElementById("driver-grid");
const message = document.getElementById("drivers-message");
const searchInput = document.getElementById("search-input");
const teamSelect = document.getElementById("team-select");
const sortSelect = document.getElementById("sort-select");
const orderSelect = document.getElementById("order-select");

function driverCard(driver) {
  return `
    <article class="card">
      <p class="driver-number">#${driver.number}</p>
      <h3>${escapeHtml(driver.name)}</h3>
      <span class="team-chip">${escapeHtml(driver.teamName)}</span>
      <div class="stat-row"><span class="stat-label">Country</span><span class="stat-value">${escapeHtml(driver.country)}</span></div>
      <div class="stat-row"><span class="stat-label">Points</span><span class="stat-value">${driver.points}</span></div>
      <div class="stat-row"><span class="stat-label">Wins</span><span class="stat-value">${driver.wins}</span></div>
      <div class="stat-row"><span class="stat-label">Podiums</span><span class="stat-value">${driver.podiums}</span></div>
      <div class="stat-row"><span class="stat-label">Poles</span><span class="stat-value">${driver.poles}</span></div>
      <div class="stat-row"><span class="stat-label">Championships</span><span class="stat-value">${driver.championships}</span></div>
    </article>
  `;
}

async function loadDrivers(params) {
  const query = new URLSearchParams(params).toString();
  grid.innerHTML = '<p class="loading">Loading drivers from the server...</p>';

  try {
    const data = await fetchJson(`/api/drivers${query ? `?${query}` : ""}`);
    showMessage(message, "", "info");

    if (data.count === 0) {
      grid.innerHTML = "";
      showMessage(message, "No drivers match that search. Try a different name, country, or team.", "info");
      return;
    }

    grid.innerHTML = data.drivers.map(driverCard).join("");
  } catch (error) {
    grid.innerHTML = "";
    showMessage(message, error.message, "error");
  }
}

async function loadTeamOptions() {
  try {
    const data = await fetchJson("/api/teams");
    for (const team of data.teams) {
      const option = document.createElement("option");
      option.value = team.id;
      option.textContent = team.name;
      teamSelect.appendChild(option);
    }
  } catch (error) {
    showMessage(message, `Could not load the team list: ${error.message}`, "error");
  }
}

document.getElementById("driver-controls").addEventListener("submit", (event) => {
  event.preventDefault();

  const params = { sort: sortSelect.value, order: orderSelect.value };
  if (teamSelect.value) params.team = teamSelect.value;

  // Send the search text exactly as typed so the server can reject an
  // empty search with a clear message. A search box that was never
  // touched is simply left out.
  if (searchInput.value !== "" || searchInput.dataset.touched === "true") {
    params.search = searchInput.value;
  }

  loadDrivers(params);
});

searchInput.addEventListener("input", () => {
  searchInput.dataset.touched = "true";
});

document.getElementById("reset-button").addEventListener("click", () => {
  searchInput.value = "";
  delete searchInput.dataset.touched;
  teamSelect.value = "";
  sortSelect.value = "points";
  orderSelect.value = "desc";
  loadDrivers({ sort: "points", order: "desc" });
});

loadTeamOptions();
loadDrivers({ sort: "points", order: "desc" });
