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

// Grand Prix strategy game: manage pace, tires, pit stops, weather.
document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("strategy-box");
  if (!box) return;
  const board = document.getElementById("strat-board");
  const message = document.getElementById("strat-message");
  const lapEl = document.getElementById("strat-lap");
  const weatherEl = document.getElementById("strat-weather");
  const tireEl = document.getElementById("strat-tirelife");
  const tireFill = document.getElementById("tire-bar-fill");
  const TOTAL_LAPS = 20;
  const COMPOUNDS = {
    soft:   { pace: -0.9, wear: 9,  label: "Soft" },
    medium: { pace: -0.35, wear: 5.5, label: "Medium" },
    hard:   { pace: 0.25, wear: 3.2, label: "Hard" },
    wet:    { pace: 2.6, wear: 4, label: "Wet" }
  };
  const PACES = { push: { delta: -0.7, wear: 1.7 }, balanced: { delta: 0, wear: 1 }, save: { delta: 0.65, wear: 0.45 } };
  const RIVALS = ["Verstappen", "Norris", "Piastri", "Leclerc", "Hamilton", "Russell"];
  let cars = [], lap = 0, pace = "balanced", raining = false, timer = null, racing = false, pitQueued = false;

  const player = () => cars.find((car) => car.isPlayer);

  function render() {
    const sorted = [...cars].sort((a, b) => a.time - b.time);
    const leader = sorted[0].time;
    board.innerHTML = sorted.map((car, index) => `
      <li class="${car.isPlayer ? "player-row" : ""}">
        <span>P${index + 1}</span><strong>${car.name}</strong>
        <span>${COMPOUNDS[car.tire].label}</span>
        <span>${index === 0 ? "Leader" : "+" + (car.time - leader).toFixed(1) + "s"}</span>
      </li>`).join("");
    lapEl.textContent = `Lap ${Math.min(lap, TOTAL_LAPS)}/${TOTAL_LAPS}`;
    weatherEl.textContent = `Weather: ${raining ? "Rain" : "Dry"}`;
    if (cars.length) {
      const life = Math.max(0, Math.round(player().life));
      tireEl.textContent = `Tire life: ${life}% (${COMPOUNDS[player().tire].label})`;
      tireFill.style.width = life + "%";
      tireFill.style.background = life > 45 ? "#2ecc71" : life > 20 ? "#f1c40f" : "#e10600";
    }
  }

  function lapTime(car) {
    let time = 92 + car.skill + COMPOUNDS[car.tire].pace + (Math.random() * 0.9 - 0.45);
    const wearPenalty = car.life < 35 ? (35 - car.life) * 0.09 : 0;
    time += wearPenalty;
    if (raining && car.tire !== "wet") time += 4.5 + Math.random() * 2;
    if (!raining && car.tire === "wet") time += 3.2;
    if (car.isPlayer) time += PACES[pace].delta;
    return time;
  }

  function runLap() {
    lap += 1;
    // Weather and safety car events
    if (lap === 8 && Math.random() < 0.55) { raining = true; message.textContent = "Rain! Slick tires are losing seconds. Pit for wets or gamble it stops."; }
    if (raining && lap >= 14 && Math.random() < 0.6) { raining = false; message.textContent = "Track is drying. Wets are now slow, slicks are king again."; }
    const safetyCar = Math.random() < 0.07;
    if (safetyCar) {
      const sorted = [...cars].sort((a, b) => a.time - b.time);
      sorted.forEach((car, i) => { car.time = sorted[0].time + i * 1.1; });
      message.textContent = "Safety car! The field bunches up. A pit stop now costs half the time.";
    }
    cars.forEach((car) => {
      car.time += lapTime(car);
      const wearRate = COMPOUNDS[car.tire].wear * (car.isPlayer ? PACES[pace].wear : 1);
      car.life -= wearRate * (0.85 + Math.random() * 0.3);
      // Rivals pit when tires are gone or rain arrives
      if (!car.isPlayer && (car.life < 18 || (raining && car.tire !== "wet" && Math.random() < 0.7))) {
        car.time += safetyCar ? 11 : 22;
        car.tire = raining ? "wet" : (Math.random() < 0.5 ? "medium" : "hard");
        car.life = 100;
      }
      if (car.life <= 0) { car.time += 6; car.life = 4; if (car.isPlayer) message.textContent = "Your tires are destroyed. You are losing huge time. Pit now!"; }
    });
    if (pitQueued) {
      const me = player();
      me.time += safetyCar ? 11 : 22;
      me.tire = raining ? "wet" : document.getElementById("strat-tire").value;
      me.life = 100;
      pitQueued = false;
      message.textContent = `Pit stop done. Fresh ${COMPOUNDS[me.tire].label} tires fitted.`;
    }
    render();
    if (lap >= TOTAL_LAPS) finish();
  }

  function finish() {
    clearInterval(timer); racing = false;
    const sorted = [...cars].sort((a, b) => a.time - b.time);
    const position = sorted.findIndex((car) => car.isPlayer) + 1;
    const points = [25, 18, 15, 12, 10, 8][position - 1] || 0;
    message.textContent = position === 1
      ? `P1! You win the Grand Prix and take ${points} points. Masterclass strategy.`
      : position <= 3
        ? `P${position} — podium finish and ${points} points. The champagne is yours.`
        : `P${position} at the flag, ${points} points. Try a different tire strategy next race.`;
  }

  document.getElementById("strat-start").addEventListener("click", () => {
    clearInterval(timer);
    const chosen = document.getElementById("strat-driver").value;
    const startTire = document.getElementById("strat-tire").value;
    cars = RIVALS.map((name, i) => ({
      name, isPlayer: name === chosen, skill: i * 0.22,
      tire: name === chosen ? startTire : ["soft", "medium", "medium", "hard", "medium", "hard"][i],
      life: 100, time: i * 0.8
    }));
    lap = 0; raining = false; pace = "balanced"; pitQueued = false; racing = true;
    message.textContent = "Lights out and away we go! Set your pace and watch the tire life.";
    render();
    timer = setInterval(runLap, 900);
  });

  box.querySelectorAll("[data-pace]").forEach((button) => {
    button.addEventListener("click", () => {
      pace = button.dataset.pace;
      message.textContent = pace === "push" ? "Pushing hard. Faster laps, tires suffering."
        : pace === "save" ? "Saving tires. Slower now, stronger later."
        : "Balanced pace. Steady and smart.";
    });
  });

  document.getElementById("strat-pit").addEventListener("click", () => {
    if (!racing) { message.textContent = "Start the race first."; return; }
    pitQueued = true;
    message.textContent = raining
      ? "Box box! Pitting for wet tires at the end of this lap."
      : "Box box! Pitting at the end of this lap for the tire selected above.";
  });
});
