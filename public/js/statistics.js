// Statistics page (advanced feature: statistics).
// Loads computed totals, averages, leaders, and chart data from
// GET /api/statistics, plus the full standings from GET /api/standings.

document.addEventListener("DOMContentLoaded", async () => {
  const result = document.getElementById("stats-result");
  const message = document.getElementById("stats-message");

  try {
    const [stats, standings] = await Promise.all([
      fetchJson("/api/statistics"),
      fetchJson("/api/standings")
    ]);

    const maxPoints = Math.max(...stats.pointsByDriver.map((d) => d.points));
    const chartRows = stats.pointsByDriver.map((driver) => `
      <div class="chart-row">
        <span class="chart-name">${escapeHtml(driver.name)}</span>
        <div class="chart-bar-track">
          <div class="chart-bar" style="width: ${(driver.points / maxPoints) * 100}%"></div>
        </div>
        <span class="chart-value">${driver.points}</span>
      </div>
    `).join("");

    const driverRows = standings.drivers.map((driver) => `
      <tr>
        <td class="pos">${driver.position}</td>
        <td><strong>${escapeHtml(driver.name)}</strong></td>
        <td>${escapeHtml(driver.teamName)}</td>
        <td>${driver.wins}</td>
        <td>${driver.podiums}</td>
        <td><strong>${driver.points}</strong></td>
      </tr>
    `).join("");

    const constructorRows = standings.constructors.map((team) => `
      <tr>
        <td class="pos">${team.position}</td>
        <td><strong>${escapeHtml(team.name)}</strong></td>
        <td>${team.wins}</td>
        <td><strong>${team.points}</strong></td>
      </tr>
    `).join("");

    result.innerHTML = `
      <div class="big-stats">
        <div class="big-stat">
          <p class="big-number">${stats.totals.races}</p>
          <p class="big-label">Grands Prix</p>
        </div>
        <div class="big-stat">
          <p class="big-number">${stats.totals.points}</p>
          <p class="big-label">Total Points Scored</p>
        </div>
        <div class="big-stat">
          <p class="big-number">${stats.averages.pointsPerDriver}</p>
          <p class="big-label">Avg Points per Driver</p>
        </div>
        <div class="big-stat">
          <p class="big-number">${stats.totals.podiums}</p>
          <p class="big-label">Total Podiums</p>
        </div>
      </div>

      <h2 class="section-title">Season <span class="red">Leaders</span></h2>
      <div class="card-grid" style="margin-bottom:2rem">
        <article class="card">
          <h3>Most Wins</h3>
          <p class="card-meta">${escapeHtml(stats.leaders.mostWins.name)}</p>
          <p class="driver-number">${stats.leaders.mostWins.value}</p>
        </article>
        <article class="card">
          <h3>Most Podiums</h3>
          <p class="card-meta">${escapeHtml(stats.leaders.mostPodiums.name)}</p>
          <p class="driver-number">${stats.leaders.mostPodiums.value}</p>
        </article>
        <article class="card">
          <h3>Most Pole Positions</h3>
          <p class="card-meta">${escapeHtml(stats.leaders.mostPoles.name)}</p>
          <p class="driver-number">${stats.leaders.mostPoles.value}</p>
        </article>
      </div>

      <h2 class="section-title">Points by <span class="red">Driver</span></h2>
      <p class="section-subtitle">2026 championship points, charted from the server data.</p>
      <div class="chart" style="margin-bottom:2.4rem">${chartRows}</div>

      <h2 class="section-title">Drivers' <span class="red">Championship</span></h2>
      <div class="table-wrap" style="margin-bottom:2.4rem">
        <table>
          <thead>
            <tr><th>Pos</th><th>Driver</th><th>Team</th><th>Wins</th><th>Podiums</th><th>Points</th></tr>
          </thead>
          <tbody>${driverRows}</tbody>
        </table>
      </div>

      <h2 class="section-title">Constructors' <span class="red">Championship</span></h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Pos</th><th>Team</th><th>Wins</th><th>Points</th></tr>
          </thead>
          <tbody>${constructorRows}</tbody>
        </table>
      </div>
    `;
  } catch (error) {
    result.innerHTML = "";
    showMessage(message, `Could not load the statistics: ${error.message}`, "error");
  }
});
