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

// Lights Out reaction game
document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("game-box");
  if (!box) return;
  const lights = box.querySelectorAll(".game-light");
  const status = document.getElementById("game-status");
  const bestEl = document.getElementById("game-best");
  const startButton = document.getElementById("game-start");
  let state = "idle"; // idle | lights | waiting | go
  let goTime = 0;
  let timers = [];

  const showBest = () => {
    const best = localStorage.getItem("f1-best-reaction");
    bestEl.textContent = best ? `Your best: ${best} ms` : "";
  };
  showBest();

  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  startButton.addEventListener("click", (event) => {
    event.stopPropagation();
    clearTimers();
    lights.forEach((light) => light.classList.remove("on"));
    state = "lights";
    status.textContent = "Lights coming on... get ready.";
    lights.forEach((light, index) => {
      timers.push(setTimeout(() => light.classList.add("on"), 600 * (index + 1)));
    });
    const hold = 600 * 5 + 400 + Math.random() * 2200;
    timers.push(setTimeout(() => {
      lights.forEach((light) => light.classList.remove("on"));
      state = "go";
      goTime = performance.now();
      status.textContent = "GO! Click!";
    }, hold));
  });

  box.addEventListener("click", () => {
    if (state === "lights") {
      clearTimers();
      state = "idle";
      lights.forEach((light) => light.classList.remove("on"));
      status.textContent = "Jump start! You clicked before the lights went out. Press start to try again.";
    } else if (state === "go") {
      const reaction = Math.round(performance.now() - goTime);
      state = "idle";
      const best = Number(localStorage.getItem("f1-best-reaction")) || Infinity;
      if (reaction < best) localStorage.setItem("f1-best-reaction", reaction);
      status.textContent = reaction < 200
        ? `${reaction} ms — faster than most F1 drivers!`
        : reaction < 300
          ? `${reaction} ms — F1 driver territory.`
          : `${reaction} ms — keep practicing, the grid is waiting.`;
      showBest();
    }
  });
});
