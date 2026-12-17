// Home page: load the top 3 of the Drivers' Championship from the server.

document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("top-drivers");
  const message = document.getElementById("home-message");

  try {
    const data = await fetchJson("/api/standings");
    const top3 = data.drivers.slice(0, 3);

    container.innerHTML = top3.map((driver) => `
      <article class="card">
        <p class="driver-number">P${driver.position}</p>
        <h3>${escapeHtml(driver.name)}</h3>
        <span class="team-chip">${escapeHtml(driver.teamName)}</span>
        <div class="stat-row"><span class="stat-label">Points</span><span class="stat-value">${driver.points}</span></div>
        <div class="stat-row"><span class="stat-label">Wins</span><span class="stat-value">${driver.wins}</span></div>
        <div class="stat-row"><span class="stat-label">Podiums</span><span class="stat-value">${driver.podiums}</span></div>
        <div class="stat-row"><span class="stat-label">Country</span><span class="stat-value">${escapeHtml(driver.country)}</span></div>
      </article>
    `).join("");
  } catch (error) {
    container.innerHTML = "";
    showMessage(message, `Could not load the standings: ${error.message}`, "error");
  }
});

