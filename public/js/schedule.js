// Schedule page: loads races from GET /api/schedule, with an optional
// month filter that the server validates.

const result = document.getElementById("schedule-result");
const message = document.getElementById("schedule-message");
const monthSelect = document.getElementById("month-select");

function formatDate(isoDate) {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

async function loadSchedule(month) {
  result.innerHTML = '<p class="loading">Loading the calendar from the server...</p>';
  const url = month ? `/api/schedule?month=${encodeURIComponent(month)}` : "/api/schedule";

  try {
    const data = await fetchJson(url);
    showMessage(message, "", "info");

    if (data.count === 0) {
      result.innerHTML = "";
      showMessage(message, "No Grands Prix take place in that month.", "info");
      return;
    }

    const rows = data.races.map((race) => `
      <tr>
        <td class="pos">R${race.round}</td>
        <td><strong>${escapeHtml(race.grandPrix)}</strong></td>
        <td>${escapeHtml(race.circuit)}</td>
        <td>${escapeHtml(race.country)}</td>
        <td>${formatDate(race.date)}</td>
      </tr>
    `).join("");

    result.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Round</th><th>Grand Prix</th><th>Circuit</th><th>Country</th><th>Date</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  } catch (error) {
    result.innerHTML = "";
    showMessage(message, error.message, "error");
  }
}

document.getElementById("schedule-form").addEventListener("submit", (event) => {
  event.preventDefault();
  loadSchedule(monthSelect.value);
});

loadSchedule("");
