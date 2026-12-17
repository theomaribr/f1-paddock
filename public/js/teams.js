// Teams page: loads the constructors from GET /api/teams.

document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.getElementById("team-grid");
  const message = document.getElementById("teams-message");

  try {
    const data = await fetchJson("/api/teams");

    grid.innerHTML = data.teams.map((team, index) => `
      <article class="card" style="border-top-color: ${escapeHtml(team.color)}">
        <p class="driver-number" style="color: ${escapeHtml(team.color)}">P${index + 1}</p>
        <h3>${escapeHtml(team.name)}</h3>
        <p class="card-meta">${escapeHtml(team.base)}</p>
        <div class="stat-row"><span class="stat-label">Drivers</span><span class="stat-value">${team.drivers.map(escapeHtml).join(" &amp; ")}</span></div>
        <div class="stat-row"><span class="stat-label">Team Principal</span><span class="stat-value">${escapeHtml(team.principal)}</span></div>
        <div class="stat-row"><span class="stat-label">2026 Points</span><span class="stat-value">${team.points}</span></div>
        <div class="stat-row"><span class="stat-label">2026 Wins</span><span class="stat-value">${team.wins}</span></div>
        <div class="stat-row"><span class="stat-label">Constructors' Titles</span><span class="stat-value">${team.constructorsTitles}</span></div>
      </article>
    `).join("");
  } catch (error) {
    grid.innerHTML = "";
    showMessage(message, `Could not load the teams: ${error.message}`, "error");
  }
});
