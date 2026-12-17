// Team Principal — original Formula 1 management simulator.
// Plain JavaScript simulation engine: team creation, hiring, facilities,
// car development, finances/sponsors, practice, qualifying, lap-by-lap
// races with strategy, championships, multi-season career, achievements.
// Career state is saved to localStorage.

const $ = (id) => document.getElementById(id);
const money = (n) => "$" + Math.round(n).toLocaleString() + "m";
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const rand = (lo, hi) => lo + Math.random() * (hi - lo);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const CALENDAR = [
  ["Australian GP", "Albert Park", 90.4, 0.5], ["Chinese GP", "Shanghai", 94.2, 0.6],
  ["Japanese GP", "Suzuka", 91.8, 0.8], ["Bahrain GP", "Sakhir", 93.5, 0.7],
  ["Saudi Arabian GP", "Jeddah", 89.9, 0.9], ["Miami GP", "Miami", 90.7, 0.5],
  ["Emilia Romagna GP", "Imola", 76.4, 0.8], ["Monaco GP", "Monaco", 74.8, 1.0],
  ["Spanish GP", "Barcelona", 78.9, 0.6], ["Canadian GP", "Montreal", 73.2, 0.7],
  ["Austrian GP", "Spielberg", 65.8, 0.5], ["British GP", "Silverstone", 88.6, 0.6],
  ["Belgian GP", "Spa", 105.4, 0.9], ["Hungarian GP", "Hungaroring", 76.1, 0.8],
  ["Dutch GP", "Zandvoort", 71.9, 0.9], ["Italian GP", "Monza", 81.5, 0.4],
  ["Azerbaijan GP", "Baku", 103.2, 0.9], ["Singapore GP", "Marina Bay", 98.7, 1.0],
  ["United States GP", "Austin", 95.1, 0.6], ["Mexican GP", "Mexico City", 78.4, 0.7],
  ["Brazilian GP", "Interlagos", 70.5, 0.8], ["Las Vegas GP", "Las Vegas", 96.3, 0.7],
  ["Qatar GP", "Lusail", 82.6, 0.6], ["Abu Dhabi GP", "Yas Marina", 86.9, 0.5]
];
const COMPONENTS = ["Aerodynamics", "Downforce", "Drag Reduction", "Engine", "Chassis",
  "Suspension", "Braking", "Tire Management", "Cooling", "Reliability"];
const FACILITIES = [
  ["Wind Tunnel", "Faster, stronger aero development"],
  ["Manufacturing", "Cheaper upgrades, fewer failed parts"],
  ["Simulator", "Better practice setup gains"],
  ["R&D Department", "More research points every race"],
  ["Headquarters", "Reputation and sponsor appeal"]
];
const STAFF_ROLES = ["Technical Director", "Chief Aerodynamicist", "Race Engineer",
  "Sporting Director", "Pit Crew Chief", "Head of Strategy"];
const PHILOSOPHIES = {
  balanced: ["Balanced", "No weakness, no specialty", {}],
  aero: ["Aero First", "+6 Aerodynamics, +4 Downforce, -3 Engine", { Aerodynamics: 6, Downforce: 4, Engine: -3 }],
  power: ["Power Unit", "+7 Engine, +3 Cooling, -4 Tire Management", { Engine: 7, Cooling: 3, "Tire Management": -4 }],
  youth: ["Youth Academy", "Young drivers develop twice as fast", {}],
  commercial: ["Commercial Giant", "+35% sponsor income, -4 Chassis", { Chassis: -4 }]
};
const DIFFICULTY = {
  rookie: ["Rookie", 220, 69], pro: ["Pro", 165, 65],
  principal: ["Team Principal", 130, 61], legend: ["Legend", 100, 57]
};
const RIVAL_TEAMS = [
  ["McLaren", 92, "#ff8000", [["Lando Norris", 94], ["Oscar Piastri", 93]]],
  ["Red Bull Racing", 90, "#3671c6", [["Max Verstappen", 98], ["Yuki Tsunoda", 84]]],
  ["Ferrari", 89, "#e80020", [["Charles Leclerc", 93], ["Lewis Hamilton", 92]]],
  ["Mercedes", 88, "#27f4d2", [["George Russell", 91], ["Kimi Antonelli", 86]]],
  ["Aston Martin", 82, "#229971", [["Fernando Alonso", 90], ["Lance Stroll", 80]]],
  ["Williams", 80, "#64c4ff", [["Alex Albon", 87], ["Carlos Sainz", 89]]],
  ["Racing Bulls", 78, "#6692ff", [["Isack Hadjar", 83], ["Liam Lawson", 82]]],
  ["Sauber", 76, "#52e252", [["Nico Hulkenberg", 85], ["Gabriel Bortoleto", 82]]],
  ["Haas", 75, "#b6babd", [["Esteban Ocon", 84], ["Oliver Bearman", 83]]],
  ["Alpine", 74, "#0093cc", [["Pierre Gasly", 86], ["Franco Colapinto", 80]]]
];
const FREE_DRIVERS = [
  ["Theo Pourchaire", 81, 22], ["Felipe Drugovich", 82, 26], ["Jack Doohan", 80, 23],
  ["Zhou Guanyu", 81, 27], ["Valtteri Bottas", 84, 36], ["Daniel Ricciardo", 83, 36],
  ["Sergio Perez", 85, 36], ["Kevin Magnussen", 82, 33], ["Logan Sargeant", 76, 25],
  ["Mick Schumacher", 80, 27], ["Dennis Hauger", 79, 23], ["Victor Martins", 80, 24]
];
const STAFF_POOL = [
  ["Elena Rossi", "Technical Director", 88], ["James Carter", "Technical Director", 82],
  ["Yuki Tanaka", "Chief Aerodynamicist", 90], ["Sofia Lindberg", "Chief Aerodynamicist", 84],
  ["Marco Bianchi", "Race Engineer", 86], ["Priya Nair", "Race Engineer", 89],
  ["Tom Becker", "Sporting Director", 83], ["Ana Duarte", "Sporting Director", 87],
  ["Chris Novak", "Pit Crew Chief", 88], ["Liam O'Connor", "Pit Crew Chief", 81],
  ["Hannah Weiss", "Head of Strategy", 91], ["Omar Haddad", "Head of Strategy", 85]
];
const SPONSORS = [
  ["Velocity Energy", 18, "Score points in 8 races"], ["Apex Bank", 26, "Finish top 6 in Constructors"],
  ["NovaTech", 14, "Finish 15 races"], ["Turbo Cola", 11, "Score a podium"],
  ["Orbit Airlines", 32, "Win a race"], ["Pulse Watches", 9, "Qualify top 10 five times"],
  ["HyperFuel", 21, "Score 60 points"], ["Zenith Insurance", 16, "Both cars finish 10 races"]
];
const ACHIEVEMENTS = [
  ["first-points", "First Points", "Score your team's first championship point"],
  ["first-podium", "Podium Finish", "Finish a race in the top 3"],
  ["first-win", "Grand Prix Winner", "Win a race"],
  ["pole", "Pole Position", "Qualify on pole"],
  ["double-points", "Double Points", "Both cars score in one race"],
  ["champion", "World Champions", "Win the Constructors' Championship"],
  ["rich", "Commercial Powerhouse", "Hold a budget over $200m"],
  ["factory", "State of the Art", "Reach facility level 5 anywhere"],
  ["veteran", "Five Seasons", "Complete five seasons"]
];
const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

let S = null;          // career state
let race = null;       // live race state
let raceTimer = null;

function newDriver(name, rating, age) {
  return { name, rating, age: age || Math.round(rand(21, 36)),
    consistency: clamp(rating + rand(-6, 4), 50, 99),
    confidence: 70, experience: clamp((age || 27) - 18, 1, 20),
    salary: Math.max(1, Math.round((rating - 72) * 0.9)), points: 0, wins: 0, podiums: 0, poles: 0 };
}
function carFromBase(base) {
  const car = {};
  COMPONENTS.forEach((c) => { car[c] = clamp(base + rand(-4, 4), 20, 99); });
  return car;
}
function carPace(car) {
  const weights = { Aerodynamics: 1.4, Downforce: 1.2, "Drag Reduction": 0.8, Engine: 1.3,
    Chassis: 1, Suspension: 0.7, Braking: 0.6, "Tire Management": 0.7, Cooling: 0.4, Reliability: 0.3 };
  let sum = 0, w = 0;
  COMPONENTS.forEach((c) => { sum += car[c] * weights[c]; w += weights[c]; });
  return sum / w;
}
function createCareer(opts) {
  const [diffName, budget, base] = DIFFICULTY[opts.difficulty];
  const car = carFromBase(base);
  Object.entries(PHILOSOPHIES[opts.philosophy][2]).forEach(([k, v]) => { car[k] = clamp(car[k] + v, 20, 99); });
  const rivals = RIVAL_TEAMS.slice(0, 9).map(([name, strength, color, drivers]) => ({
    name, color, car: carFromBase(strength), points: 0,
    drivers: drivers.map(([n, r]) => newDriver(n, r)), personality: pick(["aggressive", "cautious", "developer", "spender"])
  }));
  return {
    version: 1, season: 2026, round: 0, mode: opts.mode,
    team: { name: opts.name, short: opts.short, primary: opts.primary, secondary: opts.secondary,
      accent: opts.accent, hq: opts.hq, philosophy: opts.philosophy, difficulty: opts.difficulty,
      logo: opts.logo, budget, reputation: 35, points: 0, car,
      drivers: [newDriver("Alex Morgan", 80, 24), newDriver("Jamie Chen", 78, 21)],
      staff: {}, facilities: Object.fromEntries(FACILITIES.map(([n]) => [n, 1])),
      sponsor: null, research: 30, projects: [] },
    rivals, freeDrivers: FREE_DRIVERS.map(([n, r, a]) => newDriver(n, r, a)),
    staffPool: STAFF_POOL.map(([n, role, r]) => ({ name: n, role, rating: r, salary: Math.round((r - 70) / 3) })),
    sponsors: SPONSORS.map(([n, pay, goal]) => ({ name: n, pay, goal })),
    history: [], achievements: [], stats: { races: 0, wins: 0, podiums: 0, poles: 0, points: 0 },
    weekend: null, log: [`${opts.name} founded in ${opts.hq}. ${diffName} difficulty, ${money(budget)} starting budget.`]
  };
}
function save() { if (S) localStorage.setItem("f1-team-principal-save", JSON.stringify(S)); }
function load() {
  try { const raw = localStorage.getItem("f1-team-principal-save"); if (raw) S = JSON.parse(raw); } catch (e) { S = null; }
}
function logEvent(text) { S.log.unshift(text); S.log = S.log.slice(0, 60); }
function unlock(id) {
  if (S.achievements.includes(id)) return;
  S.achievements.push(id);
  const a = ACHIEVEMENTS.find(([k]) => k === id);
  if (a) logEvent(`Achievement unlocked: ${a[1]} — ${a[2]}.`);
}
function staffBonus(role) { const s = S.team.staff[role]; return s ? (s.rating - 75) / 10 : 0; }
function allTeams() {
  return [{ name: S.team.name, color: S.team.primary, car: S.team.car, drivers: S.team.drivers, points: S.team.points, isPlayer: true },
    ...S.rivals.map((r) => ({ ...r, isPlayer: false }))];
}

// ---------------- rendering ----------------
function bar(value, color) {
  return `<div class="g-bar"><div style="width:${clamp(value, 0, 100)}%;background:${color || "var(--f1-red)"}"></div></div>`;
}
function renderTopbar() {
  const el = $("game-topbar");
  if (!S) { el.innerHTML = "<span>No career yet. Create your team below, or load a saved career in Settings.</span>"; return; }
  const next = CALENDAR[S.round];
  el.innerHTML = `
    <span class="g-chip" style="border-color:${S.team.primary}">${S.team.logo} ${S.team.name}</span>
    <span class="g-chip">Season ${S.season}</span>
    <span class="g-chip">Round ${Math.min(S.round + 1, 24)}/24${next ? " — " + next[0] : " — Season complete"}</span>
    <span class="g-chip ${S.team.budget < 10 ? "danger" : ""}">Budget ${money(S.team.budget)}</span>
    <span class="g-chip">Research ${Math.floor(S.team.research)} pts</span>
    <span class="g-chip">Reputation ${Math.round(S.team.reputation)}</span>
    <span class="g-chip">Car pace ${carPace(S.team.car).toFixed(1)}</span>`;
}
function carSvg() {
  const p = S ? S.team.primary : "#e10600", s = S ? S.team.secondary : "#15151e", a = S ? S.team.accent : "#ffffff";
  return `<svg class="g-car" viewBox="0 0 640 190" role="img" aria-label="Your Formula 1 car livery">
    <defs><linearGradient id="gbody" x1="0" x2="1"><stop offset="0" stop-color="${s}"/><stop offset=".55" stop-color="${p}"/><stop offset="1" stop-color="${s}"/></linearGradient></defs>
    <ellipse cx="320" cy="168" rx="290" ry="12" fill="#000" opacity=".55"/>
    <path d="M40 138 L150 128 L235 92 L330 84 L430 96 L545 122 L605 132 L600 146 L470 150 A52 52 0 0 0 368 150 L215 150 A52 52 0 0 0 113 150 L45 150 Z" fill="url(#gbody)"/>
    <path d="M250 92 L320 58 L392 66 L430 96 L330 84 Z" fill="${s}"/>
    <path d="M300 66 L352 62 L386 84 L318 84 Z" fill="#9fd8ff" opacity=".85"/>
    <path d="M150 128 L545 122 L560 134 L170 140 Z" fill="${a}" opacity=".9"/>
    <rect x="52" y="66" width="16" height="74" rx="4" fill="${p}"/><rect x="30" y="58" width="70" height="14" rx="5" fill="${s}"/>
    <rect x="560" y="140" width="58" height="10" rx="4" fill="${s}"/>
    <circle cx="164" cy="150" r="40" fill="#0a0a0a"/><circle cx="164" cy="150" r="19" fill="#222"/><circle cx="164" cy="150" r="7" fill="${a}"/>
    <circle cx="419" cy="150" r="40" fill="#0a0a0a"/><circle cx="419" cy="150" r="19" fill="#222"/><circle cx="419" cy="150" r="7" fill="${a}"/>
    <text x="300" y="122" font-size="26" font-weight="900" font-style="italic" fill="${a}">${S ? S.team.short : "F1"}</text>
  </svg>`;
}
function renderCreate() {
  const el = $("screen-create");
  if (S) {
    el.innerHTML = `<h2>${S.team.logo} ${S.team.name}</h2>
      <p class="g-sub">Headquarters: ${S.team.hq} · Philosophy: ${PHILOSOPHIES[S.team.philosophy][0]} ·
      Difficulty: ${DIFFICULTY[S.team.difficulty][0]} · Mode: ${S.mode}</p>
      <div class="g-livery" style="--p:${S.team.primary};--s:${S.team.secondary};--a:${S.team.accent}">${carSvg()}</div>
      <p>Your career is running. Head to <strong>Race Weekend</strong> for the next Grand Prix,
      or manage drivers, staff, car and finances first. Starting a new career in Settings replaces this save.</p>`;
    return;
  }
  el.innerHTML = `<h2>Create Your Team</h2>
  <p class="g-sub">Name it, paint it, choose where it lives and how it races. Every choice changes the simulation.</p>
  <div class="g-grid2">
    <form id="create-form" class="g-form">
      <label>Team name <input name="name" value="Apex Racing" maxlength="28" required></label>
      <label>Short code <input name="short" value="APX" maxlength="4" required></label>
      <label>Logo badge
        <select name="logo"><option>🏎️</option><option>⚡</option><option>🔥</option><option>🦅</option><option>🐺</option><option>⭐</option><option>🏁</option></select></label>
      <label>Primary color <input type="color" name="primary" value="#e10600"></label>
      <label>Secondary color <input type="color" name="secondary" value="#15151e"></label>
      <label>Accent color <input type="color" name="accent" value="#ffffff"></label>
      <label>Headquarters
        <select name="hq"><option>Silverstone, UK</option><option>Milton Keynes, UK</option><option>Maranello, Italy</option>
        <option>Enstone, UK</option><option>Hinwil, Switzerland</option><option>Charlotte, USA</option><option>Tokyo, Japan</option></select></label>
      <label>Racing philosophy
        <select name="philosophy">${Object.entries(PHILOSOPHIES).map(([k, v]) => `<option value="${k}">${v[0]} — ${v[1]}</option>`).join("")}</select></label>
      <label>Difficulty / starting budget
        <select name="difficulty">${Object.entries(DIFFICULTY).map(([k, v]) => `<option value="${k}">${v[0]} — ${money(v[1])} budget, car base ${v[2]}</option>`).join("")}</select></label>
      <label>Game mode
        <select name="mode"><option>Career Mode</option><option>Challenge: Backmarker to Podium</option>
        <option>Quick Season</option><option>Scenario: Rain Chaos</option></select></label>
      <button class="btn" type="submit"><span>Found The Team</span></button>
    </form>
    <div><div class="g-livery" id="livery-preview">${carSvg()}</div>
    <p class="g-sub">Live livery preview. Colors, badge and short code update as you design.
    Your two starting drivers are promising rookies; the free-agent market opens immediately.</p></div>
  </div>`;
  const form = $("create-form");
  const preview = () => {
    const d = new FormData(form);
    const fake = { team: { primary: d.get("primary"), secondary: d.get("secondary"), accent: d.get("accent"), short: d.get("short") || "F1" } };
    const keep = S; S = fake; $("livery-preview").innerHTML = carSvg(); S = keep;
  };
  form.addEventListener("input", preview); preview();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const d = new FormData(form);
    S = createCareer({ name: d.get("name").trim() || "Apex Racing", short: (d.get("short") || "APX").toUpperCase(),
      logo: d.get("logo"), primary: d.get("primary"), secondary: d.get("secondary"), accent: d.get("accent"),
      hq: d.get("hq"), philosophy: d.get("philosophy"), difficulty: d.get("difficulty"), mode: d.get("mode") });
    save(); renderAll(); switchScreen("hq");
  });
}
function driverCard(d, extra) {
  return `<article class="g-card"><h3>${d.name}</h3>
    <p>Rating <strong>${d.rating.toFixed(0)}</strong> · Age ${d.age} · Salary ${money(d.salary)}/season</p>
    <p>Consistency ${d.consistency.toFixed(0)} · Confidence ${Math.round(d.confidence)} · Experience ${d.experience} yrs</p>
    ${bar(d.rating)}<p>${d.points} pts · ${d.wins} wins · ${d.podiums} podiums · ${d.poles} poles</p>${extra || ""}</article>`;
}
function renderHQ() {
  const el = $("screen-hq");
  if (!S) { el.innerHTML = needTeam(); return; }
  const next = CALENDAR[S.round];
  el.innerHTML = `<h2>Headquarters — ${S.team.hq}</h2>
  <div class="g-livery">${carSvg()}</div>
  <div class="g-grid3">
    <article class="g-card"><h3>Next Grand Prix</h3><p>${next ? `${next[0]} at ${next[1]}` : "Season complete — start the next season from Championships."}</p>
      <button class="btn" data-go="race"><span>Race Weekend</span></button></article>
    <article class="g-card"><h3>Team Status</h3>
      <p>Budget ${money(S.team.budget)} · Reputation ${Math.round(S.team.reputation)}/100</p>
      <p>Constructors points ${S.team.points} · Car pace ${carPace(S.team.car).toFixed(1)}</p>
      <p>Sponsor: ${S.team.sponsor ? S.team.sponsor.name + " (" + money(S.team.sponsor.pay) + "/season)" : "None — sign one in Finances"}</p></article>
    <article class="g-card"><h3>Active Projects</h3>
      ${S.team.projects.length ? S.team.projects.map((p) => `<p>${p.component} +${p.gain.toFixed(1)} — ready in ${p.racesLeft} race(s)</p>`).join("") : "<p>No development projects running. Start one in Car Development.</p>"}</article>
  </div>
  <h3>Facilities</h3><div class="g-grid3">
    ${FACILITIES.map(([name, desc]) => { const lvl = S.team.facilities[name]; const cost = lvl * 9;
      return `<article class="g-card"><h3>${name} <span class="red">Lv ${lvl}/5</span></h3><p>${desc}</p>${bar(lvl * 20)}
      <p>Upkeep ${money(lvl * 0.15)}/race</p>
      ${lvl < 5 ? `<button class="btn" data-facility="${name}" ${S.team.budget < cost ? "disabled" : ""}><span>Upgrade ${money(cost)}</span></button>` : "<p>Maximum level</p>"}</article>`; }).join("")}
  </div>
  <h3>Team Log</h3><div class="g-log">${S.log.map((l) => `<p>${l}</p>`).join("")}</div>`;
  el.querySelectorAll("[data-facility]").forEach((b) => b.addEventListener("click", () => {
    const name = b.dataset.facility, lvl = S.team.facilities[name], cost = lvl * 9;
    if (S.team.budget < cost) return;
    S.team.budget -= cost; S.team.facilities[name] += 1;
    if (S.team.facilities[name] >= 5) unlock("factory");
    logEvent(`${name} upgraded to level ${S.team.facilities[name]} for ${money(cost)}.`);
    save(); renderAll();
  }));
  wireGo(el);
}
function needTeam() { return `<h2>No Team Yet</h2><p class="g-sub">Create your team first — it takes thirty seconds and the whole simulation opens up.</p><button class="btn" data-go="create"><span>Create Team</span></button>`; }
function wireGo(el) { el.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => switchScreen(b.dataset.go))); }

function renderDrivers() {
  const el = $("screen-drivers");
  if (!S) { el.innerHTML = needTeam(); wireGo(el); return; }
  el.innerHTML = `<h2>Drivers</h2><p class="g-sub">Your two race drivers. Confidence rises with results; young drivers gain rating after races${S.team.philosophy === "youth" ? " (twice as fast with your Youth Academy)" : ""}.</p>
  <div class="g-grid2">${S.team.drivers.map((d, i) => driverCard(d,
    `<label>Replace with free agent <select id="swap-${i}"><option value="">Keep ${d.name}</option>
     ${S.freeDrivers.map((f, j) => `<option value="${j}">${f.name} — ${f.rating.toFixed(0)} rating, ${money(f.salary)}/season</option>`).join("")}</select></label>
     <button class="btn" data-swap="${i}"><span>Sign Driver</span></button>`)).join("")}</div>
  <h3>Free Agent Market</h3><div class="g-grid3">${S.freeDrivers.map((d) => driverCard(d)).join("")}</div>`;
  el.querySelectorAll("[data-swap]").forEach((b) => b.addEventListener("click", () => {
    const seat = Number(b.dataset.swap), sel = $("swap-" + seat);
    if (sel.value === "") return;
    const signing = S.freeDrivers.splice(Number(sel.value), 1)[0];
    const fee = Math.round(signing.salary * 0.6);
    if (S.team.budget < fee) { alert("Not enough budget for the signing fee."); S.freeDrivers.push(signing); return; }
    S.team.budget -= fee;
    S.freeDrivers.push(S.team.drivers[seat]);
    S.team.drivers[seat] = signing;
    logEvent(`Signed ${signing.name} (${signing.rating.toFixed(0)} rating) for a ${money(fee)} fee.`);
    save(); renderAll();
  }));
}
function renderStaff() {
  const el = $("screen-staff");
  if (!S) { el.innerHTML = needTeam(); wireGo(el); return; }
  el.innerHTML = `<h2>Staff</h2><p class="g-sub">Every role bends the simulation: technical directors speed development,
  aerodynamicists strengthen aero projects, race engineers improve setups, pit chiefs shorten stops,
  strategists sharpen race calls, sporting directors lift reputation and sponsor value.</p>
  <div class="g-grid3">${STAFF_ROLES.map((role) => {
    const current = S.team.staff[role];
    const candidates = S.staffPool.filter((s) => s.role === role);
    return `<article class="g-card"><h3>${role}</h3>
      ${current ? `<p><strong>${current.name}</strong> — ${current.rating} rating, ${money(current.salary)}/season</p>${bar(current.rating)}` : "<p>Vacant. The role is running at skeleton-crew level.</p>"}
      ${candidates.map((c) => `<p>${c.name} — ${c.rating} rating, ${money(c.salary)}/season
        <button class="btn btn-small" data-hire="${c.name}"><span>Hire</span></button></p>`).join("")}
    </article>`; }).join("")}</div>`;
  el.querySelectorAll("[data-hire]").forEach((b) => b.addEventListener("click", () => {
    const idx = S.staffPool.findIndex((s) => s.name === b.dataset.hire);
    const person = S.staffPool.splice(idx, 1)[0];
    const fee = person.salary;
    if (S.team.budget < fee) { alert("Not enough budget."); S.staffPool.push(person); return; }
    S.team.budget -= fee;
    if (S.team.staff[person.role]) S.staffPool.push(S.team.staff[person.role]);
    S.team.staff[person.role] = person;
    logEvent(`Hired ${person.name} as ${person.role} (${person.rating} rating).`);
    save(); renderAll();
  }));
}
function renderCar() {
  const el = $("screen-car");
  if (!S) { el.innerHTML = needTeam(); wireGo(el); return; }
  const rivalsAvg = {};
  COMPONENTS.forEach((c) => { rivalsAvg[c] = S.rivals.reduce((a, r) => a + r.car[c], 0) / S.rivals.length; });
  const best = Math.max(...S.rivals.map((r) => carPace(r.car)));
  el.innerHTML = `<h2>Car Development</h2>
  <p class="g-sub">Ten systems, one car. Projects cost money and research, take races to finish, and can fail if
  manufacturing is weak. Your pace <strong>${carPace(S.team.car).toFixed(1)}</strong> vs best rival <strong>${best.toFixed(1)}</strong>.
  Research available: <strong>${Math.floor(S.team.research)} pts</strong> (+${(8 + S.team.facilities["R&D Department"] * 3).toFixed(0)} per race).</p>
  <div class="g-livery">${carSvg()}</div>
  <div class="g-grid2">${COMPONENTS.map((c) => {
    const value = S.team.car[c], cost = Math.round(4 + value / 7), research = 12;
    const running = S.team.projects.find((p) => p.component === c);
    return `<article class="g-card"><h3>${c} <span class="red">${value.toFixed(1)}</span></h3>
      <p>You ${bar(value, S.team.primary)} Rival average ${rivalsAvg[c].toFixed(1)} ${bar(rivalsAvg[c], "#666")}</p>
      ${running ? `<p>Project running: +${running.gain.toFixed(1)}, ready in ${running.racesLeft} race(s).</p>`
        : `<button class="btn" data-dev="${c}" ${S.team.budget < cost || S.team.research < research ? "disabled" : ""}>
           <span>Develop — ${money(cost)} + ${research} research</span></button>`}
    </article>`; }).join("")}</div>`;
  el.querySelectorAll("[data-dev]").forEach((b) => b.addEventListener("click", () => {
    const c = b.dataset.dev, cost = Math.round(4 + S.team.car[c] / 7);
    S.team.budget -= cost; S.team.research -= 12;
    let gain = rand(2.2, 4.6) * (1 + S.team.facilities["Wind Tunnel"] * 0.08) * (1 + staffBonus("Technical Director") * 0.12);
    if (c === "Aerodynamics" || c === "Downforce") gain *= 1 + staffBonus("Chief Aerodynamicist") * 0.15;
    const racesLeft = Math.max(1, Math.round(rand(1, 3) - staffBonus("Technical Director") * 0.4));
    S.team.projects.push({ component: c, gain, racesLeft });
    logEvent(`Development project started: ${c}, expected +${gain.toFixed(1)} in ${racesLeft} race(s).`);
    save(); renderAll();
  }));
}
function seasonCosts() {
  const drivers = S.team.drivers.reduce((a, d) => a + d.salary, 0);
  const staff = Object.values(S.team.staff).reduce((a, s) => a + s.salary, 0);
  return { drivers, staff };
}
function renderFinance() {
  const el = $("screen-finance");
  if (!S) { el.innerHTML = needTeam(); wireGo(el); return; }
  const costs = seasonCosts();
  const cap = 135;
  el.innerHTML = `<h2>Finances & Sponsors</h2>
  <div class="g-grid3">
    <article class="g-card"><h3>Budget</h3><p class="g-big">${money(S.team.budget)}</p>
      <p>Cost cap reference ${money(cap)}/season. Overspending is allowed, bankruptcy is not: below $0 your team folds.</p></article>
    <article class="g-card"><h3>Season Salaries</h3><p>Drivers ${money(costs.drivers)} · Staff ${money(costs.staff)}</p>
      <p>Paid in instalments after every race, plus travel and facility upkeep.</p></article>
    <article class="g-card"><h3>Current Sponsor</h3>
      ${S.team.sponsor ? `<p><strong>${S.team.sponsor.name}</strong> pays ${money(S.team.sponsor.pay)}/season.</p><p>Objective: ${S.team.sponsor.goal}. Bonus paid at season end if met.</p>`
        : "<p>No title sponsor. Sign one below — bigger names demand results.</p>"}</article>
  </div>
  <h3>Sponsor Offers</h3><div class="g-grid3">
    ${S.sponsors.map((s, i) => {
      const repNeeded = s.pay > 24 ? 55 : s.pay > 16 ? 42 : 0;
      const locked = S.team.reputation < repNeeded;
      return `<article class="g-card"><h3>${s.name}</h3><p class="g-big">${money(s.pay)}<span>/season</span></p>
      <p>Objective: ${s.goal}</p>${locked ? `<p>Requires reputation ${repNeeded} (you: ${Math.round(S.team.reputation)}).</p>`
        : `<button class="btn" data-sponsor="${i}"><span>${S.team.sponsor ? "Switch Sponsor" : "Sign Sponsor"}</span></button>`}</article>`; }).join("")}
  </div>
  <p class="g-sub">Prize money arrives at season end based on Constructors' position: roughly $90m for P1 down to $35m for P10.
  Sponsor income is paid per race${S.team.philosophy === "commercial" ? ", boosted 35% by your Commercial Giant philosophy" : ""}.</p>`;
  el.querySelectorAll("[data-sponsor]").forEach((b) => b.addEventListener("click", () => {
    S.team.sponsor = S.sponsors[Number(b.dataset.sponsor)];
    logEvent(`Signed title sponsor ${S.team.sponsor.name} for ${money(S.team.sponsor.pay)}/season. Objective: ${S.team.sponsor.goal}.`);
    save(); renderAll();
  }));
}

// ---------------- race weekend ----------------
function ensureWeekend() {
  if (S.weekend && S.weekend.round === S.round && S.weekend.season === S.season) return S.weekend;
  const [name, circuit, baseLap, wear] = CALENDAR[S.round];
  S.weekend = { round: S.round, season: S.season, name, circuit, baseLap, wearFactor: wear,
    stage: "practice", setup: 0, practiceRuns: 0, grid: null, weather: Math.random() < (S.mode.includes("Rain") ? 0.75 : 0.25) ? "Wet" : "Dry",
    log: [`${name} at ${circuit}. Forecast: ${Math.random() < 0.5 ? "changeable" : "stable"}.`] };
  return S.weekend;
}
function entrants() {
  const list = [];
  allTeams().forEach((team) => team.drivers.forEach((driver) =>
    list.push({ driver, team, pace: carPace(team.car) })));
  return list;
}
function renderRace() {
  const el = $("screen-race");
  if (!S) { el.innerHTML = needTeam(); wireGo(el); return; }
  if (S.round >= 24) {
    el.innerHTML = `<h2>Season Complete</h2><p class="g-sub">All 24 rounds done. Collect prize money and start ${S.season + 1} from Championships.</p>
    <button class="btn" data-go="standings"><span>Championships</span></button>`;
    wireGo(el); return;
  }
  const w = ensureWeekend();
  let body = "";
  if (w.stage === "practice") {
    body = `<p class="g-sub">FP1–FP3: each run tests a setup direction. Simulator level and your race engineer decide how much you learn.
      Setup quality so far: <strong>${w.setup.toFixed(1)}</strong> (adds directly to qualifying and race pace).</p>
      <div class="g-actions">
        <button class="btn" data-practice="aero"><span>FP: Aero Balance</span></button>
        <button class="btn" data-practice="tires"><span>FP: Tire Long Run</span></button>
        <button class="btn" data-practice="quali"><span>FP: Qualifying Sim</span></button>
      </div><p>Runs completed: ${w.practiceRuns}/3</p>
      ${w.practiceRuns >= 3 ? `<button class="btn" id="to-quali"><span>Go To Qualifying</span></button>` : ""}`;
  } else if (w.stage === "qualifying") {
    body = `<p class="g-sub">Q1, Q2, Q3 compressed into one flying lap each. Track evolution and traffic add randomness;
      your setup (${w.setup.toFixed(1)}) and driver rating decide the rest. Weather: <strong>${w.weather}</strong>.</p>
      <button class="btn" id="run-quali"><span>Run Qualifying</span></button>`;
  } else if (w.stage === "grid") {
    body = `<h3>Starting Grid — ${w.name}</h3><ol class="g-board">
      ${w.grid.map((g, i) => `<li class="${g.isPlayer ? "player-row" : ""}"><span>P${i + 1}</span><strong>${g.driver}</strong><span>${g.team}</span><span>${g.time.toFixed(3)}s</span></li>`).join("")}</ol>
      <p class="g-sub">Choose starting tires for your drivers, then lights out. Soft is fastest and fragile, hard is slow and durable, wet only works in rain.</p>
      ${S.team.drivers.map((d, i) => `<label>${d.name} starting tire
        <select id="start-tire-${i}"><option value="soft">Soft</option><option value="medium" selected>Medium</option>
        <option value="hard">Hard</option><option value="wet">Wet</option></select></label>`).join("")}
      <div class="g-actions"><button class="btn" id="start-race"><span>Lights Out — Start Race</span></button></div>`;
  } else if (w.stage === "racing" || w.stage === "finished") {
    body = `<div id="race-live"></div>`;
  }
  el.innerHTML = `<h2>${w.name} — ${w.circuit}</h2>
    <p class="g-sub">Round ${S.round + 1}/24 · Season ${S.season} · Weather ${w.weather} · Tire wear factor ${w.wearFactor.toFixed(1)}</p>
    ${body}
    <h3>Weekend Log</h3><div class="g-log">${w.log.map((l) => `<p>${l}</p>`).join("")}</div>`;
  el.querySelectorAll("[data-practice]").forEach((b) => b.addEventListener("click", () => {
    if (w.practiceRuns >= 3) return;
    const gain = rand(0.6, 1.8) * (1 + S.team.facilities.Simulator * 0.12) * (1 + staffBonus("Race Engineer") * 0.15);
    w.setup += gain; w.practiceRuns += 1;
    w.log.unshift(`FP${w.practiceRuns} (${b.dataset.practice}): setup +${gain.toFixed(1)}, now ${w.setup.toFixed(1)}.`);
    save(); renderRace(); renderTopbar();
  }));
  const toQuali = $("to-quali");
  if (toQuali) toQuali.addEventListener("click", () => { w.stage = "qualifying"; save(); renderRace(); });
  const runQuali = $("run-quali");
  if (runQuali) runQuali.addEventListener("click", () => {
    const results = entrants().map(({ driver, team, pace }) => {
      const setupBonus = team.isPlayer ? w.setup : rand(1, 4);
      const wetPenalty = w.weather === "Wet" ? rand(2.5, 5) : 0;
      const time = w.baseLap + (100 - pace) * 0.14 + (100 - driver.rating) * 0.09 - setupBonus * 0.12 + wetPenalty + rand(-0.35, 0.55);
      return { driver: driver.name, team: team.name, isPlayer: !!team.isPlayer, time };
    }).sort((a, b) => a.time - b.time);
    w.grid = results; w.stage = "grid";
    if (results[0].isPlayer) {
      const d = S.team.drivers.find((x) => x.name === results[0].driver);
      if (d) d.poles += 1;
      S.stats.poles += 1; unlock("pole");
      w.log.unshift(`${results[0].driver} takes POLE POSITION for ${S.team.name}!`);
    } else w.log.unshift(`${results[0].driver} (${results[0].team}) takes pole.`);
    save(); renderRace();
  });
  const startRace = $("start-race");
  if (startRace) startRace.addEventListener("click", () => {
    const tires = [0, 1].map((i) => $("start-tire-" + i).value);
    beginRace(tires);
  });
  if (race) renderLiveRace();
}
const TIRE = {
  soft: { pace: -0.85, wear: 4.6, label: "Soft" }, medium: { pace: -0.3, wear: 3.0, label: "Medium" },
  hard: { pace: 0.3, wear: 1.9, label: "Hard" }, wet: { pace: 2.4, wear: 2.4, label: "Wet" }
};
function beginRace(playerTires) {
  const w = S.weekend;
  const byName = {};
  entrants().forEach(({ driver, team, pace }) => { byName[driver.name] = { driver, team, pace }; });
  race = { lap: 0, totalLaps: 30, raining: w.weather === "Wet", safetyCar: 0, speed: 900, paused: false,
    cars: w.grid.map((g, i) => {
      const info = byName[g.driver];
      const playerIndex = S.team.drivers.findIndex((d) => d.name === g.driver);
      return { name: g.driver, team: g.team, isPlayer: g.isPlayer, rating: info.driver.rating,
        consistency: info.driver.consistency, carPace: info.pace, reliability: info.team.car.Reliability,
        tireMgmt: info.team.car["Tire Management"], time: i * 0.7, life: 100, stops: 0, dnf: false,
        tire: g.isPlayer ? playerTires[playerIndex] : pick(["soft", "medium", "medium", "hard"]),
        paceMode: "balanced", pitQueued: null, lastLap: null };
    }), log: ["Formation lap complete. Lights out and away we go!"] };
  w.stage = "racing";
  save(); renderRace();
  clearInterval(raceTimer);
  raceTimer = setInterval(raceTick, race.speed);
}
function raceTick() {
  if (!race || race.paused) return;
  const w = S.weekend;
  race.lap += 1;
  if (race.lap === 11 && Math.random() < 0.4 && !race.raining) { race.raining = true; race.log.unshift(`Lap ${race.lap}: Rain arrives! Slick tires are in trouble.`); }
  if (race.raining && race.lap >= 20 && Math.random() < 0.5) { race.raining = false; race.log.unshift(`Lap ${race.lap}: Track drying. Slicks are faster again.`); }
  if (race.safetyCar > 0) race.safetyCar -= 1;
  const sortedBefore = [...race.cars].filter((c) => !c.dnf).sort((a, b) => a.time - b.time);
  race.cars.forEach((car) => {
    if (car.dnf) return;
    // reliability and mistakes
    if (Math.random() < (100 - car.reliability) * 0.00045) {
      car.dnf = true; race.log.unshift(`Lap ${race.lap}: ${car.name} retires with a mechanical failure.`);
      if (race.safetyCar === 0 && Math.random() < 0.5) { race.safetyCar = 3; race.log.unshift("Safety car deployed."); }
      return;
    }
    if (Math.random() < (100 - car.consistency) * 0.0012) {
      car.time += rand(2, 6); race.log.unshift(`Lap ${race.lap}: ${car.name} makes a mistake and loses time.`);
    }
    let lap = w.baseLap + (100 - car.carPace) * 0.13 + (100 - car.rating) * 0.07 + TIRE[car.tire].pace;
    lap += car.life < 35 ? (35 - car.life) * 0.075 : 0;
    if (race.raining && car.tire !== "wet") lap += 4.2;
    if (!race.raining && car.tire === "wet") lap += 3.0;
    if (car.isPlayer) {
      if (car.paceMode === "push") lap -= 0.55;
      if (car.paceMode === "save") lap += 0.5;
      lap -= w.setup * 0.03;
    }
    lap += rand(-0.4, 0.4);
    if (race.safetyCar > 0) lap += 14;
    car.lastLap = lap;
    car.time += lap;
    const wear = TIRE[car.tire].wear * w.wearFactor * (1.25 - car.tireMgmt / 160) *
      (car.isPlayer && car.paceMode === "push" ? 1.6 : car.isPlayer && car.paceMode === "save" ? 0.55 : 1);
    car.life -= wear * rand(0.85, 1.15);
    // AI pit decisions
    if (!car.isPlayer && !car.pitQueued) {
      if (car.life < 22 || (race.raining && car.tire !== "wet" && Math.random() < 0.75) ||
          (!race.raining && car.tire === "wet")) {
        car.pitQueued = race.raining ? "wet" : pick(["medium", "hard", "soft"]);
      }
    }
    if (car.pitQueued) {
      const pitLoss = (race.safetyCar > 0 ? 11 : 22) - (car.isPlayer ? staffBonus("Pit Crew Chief") * 1.6 : rand(0, 2));
      car.time += Math.max(8, pitLoss);
      car.tire = car.pitQueued; car.life = 100; car.stops += 1; car.pitQueued = null;
      race.log.unshift(`Lap ${race.lap}: ${car.name} pits for ${TIRE[car.tire].label} tires (stop ${car.stops}).`);
    }
    if (car.life <= 0) { car.time += 5; car.life = 5; race.log.unshift(`Lap ${race.lap}: ${car.name} is crawling on destroyed tires.`); }
  });
  if (race.safetyCar === 3) {
    const alive = race.cars.filter((c) => !c.dnf).sort((a, b) => a.time - b.time);
    alive.forEach((car, i) => { car.time = alive[0].time + i * 1.0; });
  }
  renderLiveRace();
  if (race.lap >= race.totalLaps) finishRace();
}
function renderLiveRace() {
  const el = $("race-live");
  if (!el || !race) return;
  const sorted = [...race.cars].sort((a, b) => (a.dnf - b.dnf) || (a.time - b.time));
  const leader = sorted.find((c) => !c.dnf);
  el.innerHTML = `
  <div class="g-racebar">
    <span class="g-chip">Lap ${Math.min(race.lap, race.totalLaps)}/${race.totalLaps}</span>
    <span class="g-chip">${race.raining ? "🌧 Rain" : "☀ Dry"}</span>
    <span class="g-chip">${race.safetyCar > 0 ? "🟡 Safety Car" : "🟢 Green Flag"}</span>
    <button class="btn btn-small" id="race-pause"><span>${race.paused ? "Resume" : "Pause"}</span></button>
    <button class="btn btn-small" id="race-speed"><span>Speed ${race.speed === 900 ? "1x" : race.speed === 380 ? "2.5x" : "6x"}</span></button>
    <button class="btn btn-small" id="race-skip"><span>Sim To Finish</span></button>
  </div>
  <ol class="g-board">${sorted.map((car, i) => `<li class="${car.isPlayer ? "player-row" : ""} ${car.dnf ? "dnf" : ""}">
    <span>P${i + 1}</span><strong>${car.name}</strong><span>${car.team}</span>
    <span>${car.dnf ? "DNF" : i === 0 ? "Leader" : "+" + (car.time - leader.time).toFixed(1) + "s"}</span>
    <span>${TIRE[car.tire].label} ${Math.max(0, Math.round(car.life))}%</span>
    <span>${car.stops} stop${car.stops === 1 ? "" : "s"}</span></li>`).join("")}</ol>
  <h3>Pit Wall — Your Drivers</h3>
  <div class="g-grid2">${race.cars.filter((c) => c.isPlayer).map((car) => `
    <article class="g-card"><h3>${car.name}</h3>
      <p>${TIRE[car.tire].label} tires, life ${Math.max(0, Math.round(car.life))}% ${bar(car.life)}</p>
      <p>Mode: <strong>${car.paceMode}</strong>${car.pitQueued ? " · Pit queued: " + TIRE[car.pitQueued].label : ""}</p>
      <div class="g-actions">
        <button class="btn btn-small" data-mode="push" data-driver="${car.name}"><span>Push</span></button>
        <button class="btn btn-small" data-mode="balanced" data-driver="${car.name}"><span>Balanced</span></button>
        <button class="btn btn-small" data-mode="save" data-driver="${car.name}"><span>Save Tires</span></button>
        <button class="btn btn-small" data-pit="soft" data-driver="${car.name}"><span>Pit Soft</span></button>
        <button class="btn btn-small" data-pit="medium" data-driver="${car.name}"><span>Pit Medium</span></button>
        <button class="btn btn-small" data-pit="hard" data-driver="${car.name}"><span>Pit Hard</span></button>
        <button class="btn btn-small" data-pit="wet" data-driver="${car.name}"><span>Pit Wet</span></button>
      </div></article>`).join("")}</div>
  <div class="g-actions"><button class="btn" id="team-orders"><span>Team Orders: Swap Positions</span></button></div>
  <h3>Race Control</h3><div class="g-log">${race.log.slice(0, 25).map((l) => `<p>${l}</p>`).join("")}</div>`;
  $("race-pause").addEventListener("click", () => { race.paused = !race.paused; renderLiveRace(); });
  $("race-speed").addEventListener("click", () => {
    race.speed = race.speed === 900 ? 380 : race.speed === 380 ? 150 : 900;
    clearInterval(raceTimer); raceTimer = setInterval(raceTick, race.speed); renderLiveRace();
  });
  $("race-skip").addEventListener("click", () => { while (race && race.lap < race.totalLaps) raceTick(); });
  el.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
    const car = race.cars.find((c) => c.name === b.dataset.driver);
    car.paceMode = b.dataset.mode; renderLiveRace();
  }));
  el.querySelectorAll("[data-pit]").forEach((b) => b.addEventListener("click", () => {
    const car = race.cars.find((c) => c.name === b.dataset.driver);
    car.pitQueued = b.dataset.pit;
    race.log.unshift(`Pit wall: ${car.name} called in for ${TIRE[b.dataset.pit].label} tires.`);
    renderLiveRace();
  }));
  $("team-orders").addEventListener("click", () => {
    const mine = race.cars.filter((c) => c.isPlayer && !c.dnf).sort((a, b) => a.time - b.time);
    if (mine.length < 2) return;
    const gap = mine[1].time - mine[0].time;
    if (gap > 3) { race.log.unshift("Team orders refused: your cars are too far apart to swap."); }
    else {
      mine[0].time += gap + 0.4;
      mine.forEach((car) => { const d = S.team.drivers.find((x) => x.name === car.name); if (d) d.confidence -= 4; });
      race.log.unshift(`Team orders: ${mine[0].name} lets ${mine[1].name} through. Confidence takes a hit.`);
    }
    renderLiveRace();
  });
}

function finishRace() {
  clearInterval(raceTimer);
  const w = S.weekend;
  const sorted = [...race.cars].sort((a, b) => (a.dnf - b.dnf) || (a.time - b.time));
  let playerPoints = 0, playerScorers = 0;
  sorted.forEach((car, i) => {
    const pts = car.dnf ? 0 : (POINTS[i] || 0);
    const team = car.isPlayer ? S.team : S.rivals.find((r) => r.name === car.team);
    const driver = team.drivers.find((d) => d.name === car.name);
    if (driver) {
      driver.points += pts;
      if (!car.dnf && i === 0) driver.wins += 1;
      if (!car.dnf && i < 3) driver.podiums += 1;
      driver.confidence = clamp(driver.confidence + (car.dnf ? -8 : i < 3 ? 10 : i < 10 ? 4 : -3), 20, 100);
      if (car.isPlayer && driver.age <= 25) {
        driver.rating = clamp(driver.rating + rand(0.05, 0.3) * (S.team.philosophy === "youth" ? 2 : 1), 50, 99);
      }
    }
    team.points += pts;
    if (car.isPlayer) {
      playerPoints += pts;
      if (pts > 0) playerScorers += 1;
      if (!car.dnf && i === 0) { S.stats.wins += 1; unlock("first-win"); }
      if (!car.dnf && i < 3) { S.stats.podiums += 1; unlock("first-podium"); }
    }
  });
  if (playerPoints > 0) unlock("first-points");
  if (playerScorers === 2) unlock("double-points");
  S.stats.races += 1; S.stats.points += playerPoints;
  // finances per race
  const costs = seasonCosts();
  const sponsorPay = S.team.sponsor ? (S.team.sponsor.pay / 24) * (S.team.philosophy === "commercial" ? 1.35 : 1) : 0;
  const upkeep = Object.values(S.team.facilities).reduce((a, l) => a + l * 0.15, 0);
  const expenses = (costs.drivers + costs.staff) / 24 + upkeep + 0.5;
  S.team.budget += sponsorPay + playerPoints * 0.08 - expenses;
  S.team.research += 8 + S.team.facilities["R&D Department"] * 3;
  S.team.reputation = clamp(S.team.reputation + playerPoints * 0.25 + (playerScorers ? 1 : -1) + staffBonus("Sporting Director") * 0.3, 5, 100);
  if (S.team.budget > 200) unlock("rich");
  // development projects complete
  S.team.projects = S.team.projects.filter((p) => {
    p.racesLeft -= 1;
    if (p.racesLeft > 0) return true;
    const failChance = clamp(0.22 - S.team.facilities.Manufacturing * 0.035, 0.03, 0.22);
    if (Math.random() < failChance) logEvent(`${p.component} upgrade failed testing and was scrapped.`);
    else {
      S.team.car[p.component] = clamp(S.team.car[p.component] + p.gain, 20, 99);
      logEvent(`${p.component} upgrade fitted: +${p.gain.toFixed(1)}, now ${S.team.car[p.component].toFixed(1)}.`);
    }
    return false;
  });
  // rival AI development and mistakes
  S.rivals.forEach((rival) => {
    const rate = rival.personality === "developer" ? 0.55 : rival.personality === "spender" ? 0.45 : 0.3;
    if (Math.random() < rate) {
      const c = pick(COMPONENTS);
      rival.car[c] = clamp(rival.car[c] + rand(0.4, 1.6), 20, 99);
    }
    if (Math.random() < 0.08) logEvent(`${rival.name} brought an upgrade that did not work and reverted it.`);
  });
  const winner = sorted[0];
  const bestPlayer = sorted.findIndex((c) => c.isPlayer) + 1;
  S.history.unshift({ season: S.season, race: w.name, winner: winner.name, winnerTeam: winner.team,
    bestPlayer, playerPoints });
  logEvent(`${w.name}: ${winner.name} (${winner.team}) wins. ${S.team.name} best finish P${bestPlayer}, +${playerPoints} pts. ` +
    `Sponsor +${money(sponsorPay)}, expenses -${money(expenses)}.`);
  if (S.team.budget < 0) logEvent("WARNING: budget is negative. Sign a sponsor or stop spending before the team folds.");
  w.stage = "finished";
  w.log.unshift(`Race finished. Winner: ${winner.name}. Your best car: P${bestPlayer}.`);
  race = null;
  S.round += 1;
  S.weekend = null;
  save(); renderAll(); switchScreen("standings");
}
function standingsData() {
  const drivers = [];
  allTeams().forEach((team) => team.drivers.forEach((d) =>
    drivers.push({ name: d.name, team: team.name, points: d.points, wins: d.wins, isPlayer: team.isPlayer })));
  drivers.sort((a, b) => b.points - a.points || b.wins - a.wins);
  const constructors = allTeams().map((t) => ({ name: t.name, points: t.points, isPlayer: t.isPlayer, pace: carPace(t.car) }))
    .sort((a, b) => b.points - a.points);
  return { drivers, constructors };
}
function renderStandings() {
  const el = $("screen-standings");
  if (!S) { el.innerHTML = needTeam(); wireGo(el); return; }
  const { drivers, constructors } = standingsData();
  el.innerHTML = `<h2>Championships — ${S.season}</h2>
  <div class="g-grid2">
    <div><h3>Drivers' Championship</h3><ol class="g-board">
      ${drivers.map((d, i) => `<li class="${d.isPlayer ? "player-row" : ""}"><span>P${i + 1}</span><strong>${d.name}</strong><span>${d.team}</span><span>${d.points} pts</span></li>`).join("")}</ol></div>
    <div><h3>Constructors' Championship</h3><ol class="g-board">
      ${constructors.map((t, i) => `<li class="${t.isPlayer ? "player-row" : ""}"><span>P${i + 1}</span><strong>${t.name}</strong><span>pace ${t.pace.toFixed(1)}</span><span>${t.points} pts</span></li>`).join("")}</ol>
      ${S.round >= 24 ? `<button class="btn" id="next-season"><span>Collect Prize Money & Start ${S.season + 1}</span></button>` : ""}
    </div>
  </div>`;
  const next = $("next-season");
  if (next) next.addEventListener("click", () => {
    const position = constructors.findIndex((t) => t.isPlayer) + 1;
    const prize = Math.round(95 - position * 5.5);
    let sponsorBonus = 0;
    if (S.team.sponsor) {
      sponsorBonus = Math.round(S.team.sponsor.pay * 0.35);
      logEvent(`Sponsor ${S.team.sponsor.name} paid a ${money(sponsorBonus)} season bonus.`);
    }
    S.team.budget += prize + sponsorBonus;
    if (position === 1) unlock("champion");
    logEvent(`${S.season} complete: ${S.team.name} finished P${position} in Constructors, prize money ${money(prize)}.`);
    // new season: points reset, regulation shuffle, driver market, aging
    S.season += 1; S.round = 0; S.weekend = null;
    if (S.season >= 2031) unlock("veteran");
    const regulation = Math.random() < 0.5;
    allTeams().forEach((team) => {
      team.points = 0;
      team.drivers.forEach((d) => { d.points = 0; d.age += 1; if (d.age > 38) d.rating -= 1.5; });
      if (regulation) COMPONENTS.forEach((c) => { team.car[c] = clamp(team.car[c] + rand(-7, 3), 25, 99); });
    });
    S.team.points = 0;
    // rival driver shuffle
    S.rivals.forEach((rival) => {
      if (Math.random() < 0.35 && S.freeDrivers.length) {
        const weakest = rival.drivers.reduce((a, b) => (a.rating < b.rating ? a : b));
        const idx = rival.drivers.indexOf(weakest);
        const bestFree = S.freeDrivers.reduce((a, b) => (a.rating > b.rating ? a : b));
        if (bestFree.rating > weakest.rating) {
          S.freeDrivers.splice(S.freeDrivers.indexOf(bestFree), 1);
          rival.drivers[idx] = bestFree;
          S.freeDrivers.push(weakest);
          logEvent(`${rival.name} signed ${bestFree.name}, replacing ${weakest.name}.`);
        }
      }
    });
    logEvent(regulation ? `${S.season}: new regulations shuffle the order. Aero performance reset across the grid.`
      : `${S.season}: stable regulations. Development race continues.`);
    save(); renderAll(); switchScreen("hq");
  });
}
function renderHistory() {
  const el = $("screen-history");
  if (!S) { el.innerHTML = needTeam(); wireGo(el); return; }
  el.innerHTML = `<h2>Career History</h2>
  <div class="g-grid3">
    <article class="g-card"><h3>Career Totals</h3><p>${S.stats.races} races · ${S.stats.wins} wins</p>
      <p>${S.stats.podiums} podiums · ${S.stats.poles} poles · ${S.stats.points} points</p></article>
    <article class="g-card"><h3>Achievements ${S.achievements.length}/${ACHIEVEMENTS.length}</h3>
      ${ACHIEVEMENTS.map(([id, name, desc]) => `<p>${S.achievements.includes(id) ? "🏆" : "🔒"} <strong>${name}</strong> — ${desc}</p>`).join("")}</article>
    <article class="g-card"><h3>Team</h3><p>${S.team.logo} ${S.team.name}, founded at ${S.team.hq}</p>
      <p>Reputation ${Math.round(S.team.reputation)} · Budget ${money(S.team.budget)}</p></article>
  </div>
  <h3>Race Results</h3>
  ${S.history.length ? `<ol class="g-board">${S.history.map((h) => `<li><span>${h.season}</span><strong>${h.race}</strong>
    <span>Winner ${h.winner} (${h.winnerTeam})</span><span>Your best P${h.bestPlayer}, +${h.playerPoints} pts</span></li>`).join("")}</ol>`
    : "<p>No races completed yet. Your history starts at the first Grand Prix.</p>"}`;
}
function renderSettings() {
  const el = $("screen-settings");
  el.innerHTML = `<h2>Settings & Save Data</h2>
  <p class="g-sub">Your career auto-saves to this browser after every decision and race.</p>
  <div class="g-actions">
    <button class="btn" id="save-now"><span>Save Now</span></button>
    <button class="btn" id="export-save"><span>Export Save (copy)</span></button>
    <button class="btn btn-outline" id="delete-save"><span>Delete Career & Start Over</span></button>
  </div>
  <label>Import save <textarea id="import-box" rows="4" placeholder="Paste an exported save here"></textarea></label>
  <button class="btn" id="import-save"><span>Import</span></button>
  <p class="g-sub">Modes: Career is the full multi-season game. Challenge starts you as a backmarker with a podium target.
  Quick Season uses the same engine with no waiting between decisions. Scenario: Rain Chaos makes wet races far more likely.
  All data in this game is simulated.</p>`;
  $("save-now").addEventListener("click", () => { save(); alert(S ? "Career saved." : "No career to save yet."); });
  $("export-save").addEventListener("click", async () => {
    if (!S) { alert("No career yet."); return; }
    const text = JSON.stringify(S);
    try { await navigator.clipboard.writeText(text); alert("Save copied to clipboard."); }
    catch (e) { $("import-box").value = text; }
  });
  $("import-save").addEventListener("click", () => {
    try {
      const parsed = JSON.parse($("import-box").value);
      if (!parsed.team || !parsed.rivals) throw new Error("bad save");
      S = parsed; save(); renderAll(); switchScreen("hq"); alert("Save imported.");
    } catch (e) { alert("That save data could not be read."); }
  });
  $("delete-save").addEventListener("click", () => {
    if (!confirm("Delete this career forever and start over?")) return;
    localStorage.removeItem("f1-team-principal-save");
    S = null; race = null; clearInterval(raceTimer);
    renderAll(); switchScreen("create");
  });
}
function switchScreen(name) {
  document.querySelectorAll(".game-tabs button").forEach((b) =>
    b.classList.toggle("active", b.dataset.screen === name));
  document.querySelectorAll(".game-screen").forEach((s) =>
    s.classList.toggle("active", s.id === "screen-" + name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function renderAll() {
  renderTopbar(); renderCreate(); renderHQ(); renderDrivers(); renderStaff();
  renderCar(); renderFinance(); renderRace(); renderStandings(); renderHistory(); renderSettings();
}
document.addEventListener("DOMContentLoaded", () => {
  load();
  document.querySelectorAll(".game-tabs button").forEach((b) =>
    b.addEventListener("click", () => switchScreen(b.dataset.screen)));
  renderAll();
  if (S) switchScreen("hq");
});
