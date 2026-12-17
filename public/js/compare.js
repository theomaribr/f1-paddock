// Compare page: sends the two chosen driver ids to GET /api/compare.
// The server rejects missing choices and comparing a driver to
// themselves; those messages are shown to the user.

const message = document.getElementById("compare-message");
const result = document.getElementById("compare-result");
const driver1Select = document.getElementById("driver1-select");
const driver2Select = document.getElementById("driver2-select");

const STAT_LABELS = {
  points: "2025 Points",
  wins: "2025 Wins",
  podiums: "2025 Podiums",
  poles: "2025 Pole Positions",
  championships: "World Championships",
  careerWins: "Career Wins"
};

async function loadDriverOptions() {
  try {
    const data = await fetchJson("/api/drivers?sort=name&order=asc");
    for (const driver of data.drivers) {
      for (const select of [driver1Select, driver2Select]) {
        const option = document.createElement("option");
        option.value = driver.id;
        option.textContent = `${driver.name} (${driver.teamName})`;
        select.appendChild(option);
      }
    }
  } catch (error) {
    showMessage(message, `Could not load the driver list: ${error.message}`, "error");
  }
}

function driverHead(driver) {
  return `
    <article class="card">
      <p class="driver-number">#${driver.number}</p>
      <h3>${escapeHtml(driver.name)}</h3>
      <span class="team-chip">${escapeHtml(driver.teamName)}</span>
      <p class="card-meta">${escapeHtml(driver.country)}</p>
    </article>
  `;
}

document.getElementById("compare-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  result.innerHTML = '<p class="loading">Asking the server to compare...</p>';

  const params = new URLSearchParams();
  if (driver1Select.value) params.set("driver1", driver1Select.value);
  if (driver2Select.value) params.set("driver2", driver2Select.value);

  try {
    const data = await fetchJson(`/api/compare?${params.toString()}`);
    showMessage(message, "", "info");

    const rows = data.comparison.map((row) => `
      <tr>
        <td>${STAT_LABELS[row.stat] || row.stat}</td>
        <td class="${row.leader === data.driver1.id ? "leader" : ""}">${row.driver1}</td>
        <td class="${row.leader === data.driver2.id ? "leader" : ""}">${row.driver2}</td>
      </tr>
    `).join("");

    result.innerHTML = `
      <div class="compare-heads">
        ${driverHead(data.driver1)}
        <div class="vs-badge">VS</div>
        ${driverHead(data.driver2)}
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Statistic</th>
              <th>${escapeHtml(data.driver1.name)}</th>
              <th>${escapeHtml(data.driver2.name)}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="section-subtitle" style="margin-top:1rem">The higher number in each row is highlighted in green.</p>
    `;
  } catch (error) {
    result.innerHTML = "";
    showMessage(message, error.message, "error");
  }
});

loadDriverOptions();
