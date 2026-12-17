// F1 Paddock server: Node.js + Express.
// Serves the static front end from public/ and the JSON API routes the
// front end calls. No secrets are stored in code; configuration such as
// the port comes from environment variables.

const express = require("express");
const path = require("path");
const { teams, drivers, schedule } = require("./data/f1data");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ---------- helpers ----------

function teamById(id) {
  return teams.find((t) => t.id === id) || null;
}

function driverWithTeam(driver) {
  const team = teamById(driver.team);
  return { ...driver, teamName: team ? team.name : driver.team };
}

function badRequest(res, message) {
  return res.status(400).json({ error: message });
}

function notFound(res, message) {
  return res.status(404).json({ error: message });
}

// ---------- API routes ----------

// GET /api/drivers
// Optional query parameters (advanced feature: search and filter):
//   search - text matched against driver name and country
//   team   - team id, e.g. ferrari
//   sort   - points | wins | podiums | poles | name
//   order  - asc | desc
app.get("/api/drivers", (req, res) => {
  const { search, team, sort, order } = req.query;

  if (search !== undefined && search.trim() === "") {
    return badRequest(res, "Search term cannot be empty. Type a driver name or country, or clear the search to see all drivers.");
  }
  if (team !== undefined && !teamById(team)) {
    return badRequest(res, `Unknown team "${team}". Valid teams: ${teams.map((t) => t.id).join(", ")}.`);
  }
  const validSorts = ["points", "wins", "podiums", "poles", "name"];
  if (sort !== undefined && !validSorts.includes(sort)) {
    return badRequest(res, `Invalid sort "${sort}". Valid options: ${validSorts.join(", ")}.`);
  }
  if (order !== undefined && !["asc", "desc"].includes(order)) {
    return badRequest(res, `Invalid order "${order}". Valid options: asc, desc.`);
  }

  let result = drivers.map(driverWithTeam);

  if (search) {
    const term = search.trim().toLowerCase();
    result = result.filter(
      (d) => d.name.toLowerCase().includes(term) || d.country.toLowerCase().includes(term)
    );
  }
  if (team) {
    result = result.filter((d) => d.team === team);
  }

  const sortKey = sort || "points";
  const direction = (order || "desc") === "asc" ? 1 : -1;
  result.sort((a, b) => {
    if (sortKey === "name") return direction * a.name.localeCompare(b.name);
    return direction * (a[sortKey] - b[sortKey]);
  });

  res.json({ count: result.length, drivers: result });
});

// GET /api/drivers/:id
app.get("/api/drivers/:id", (req, res) => {
  const driver = drivers.find((d) => d.id === req.params.id);
  if (!driver) {
    return notFound(res, `Driver "${req.params.id}" was not found.`);
  }
  res.json(driverWithTeam(driver));
});

// GET /api/compare?driver1=<id>&driver2=<id>
app.get("/api/compare", (req, res) => {
  const { driver1, driver2 } = req.query;

  if (!driver1 || !driver2) {
    return badRequest(res, "Choose two drivers to compare. Both driver1 and driver2 are required.");
  }
  if (driver1 === driver2) {
    return badRequest(res, "A driver cannot be compared to themselves. Pick two different drivers.");
  }
  const first = drivers.find((d) => d.id === driver1);
  if (!first) {
    return notFound(res, `Driver "${driver1}" was not found.`);
  }
  const second = drivers.find((d) => d.id === driver2);
  if (!second) {
    return notFound(res, `Driver "${driver2}" was not found.`);
  }

  const stats = ["points", "wins", "podiums", "poles", "championships", "careerWins"];
  const comparison = stats.map((stat) => ({
    stat,
    driver1: first[stat],
    driver2: second[stat],
    leader: first[stat] === second[stat] ? "tie" : first[stat] > second[stat] ? first.id : second.id
  }));

  res.json({
    driver1: driverWithTeam(first),
    driver2: driverWithTeam(second),
    comparison
  });
});

// GET /api/teams
app.get("/api/teams", (req, res) => {
  const result = [...teams]
    .sort((a, b) => b.points - a.points)
    .map((team) => ({
      ...team,
      drivers: drivers.filter((d) => d.team === team.id).map((d) => d.name)
    }));
  res.json({ count: result.length, teams: result });
});

// GET /api/teams/:id
app.get("/api/teams/:id", (req, res) => {
  const team = teamById(req.params.id);
  if (!team) {
    return notFound(res, `Team "${req.params.id}" was not found.`);
  }
  res.json({
    ...team,
    drivers: drivers.filter((d) => d.team === team.id).map(driverWithTeam)
  });
});

// GET /api/schedule
// Optional query parameter: month (1-12)
app.get("/api/schedule", (req, res) => {
  const { month } = req.query;

  if (month !== undefined) {
    const monthNumber = Number(month);
    if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) {
      return badRequest(res, `Invalid month "${month}". Month must be a whole number from 1 to 12.`);
    }
    const result = schedule.filter((race) => Number(race.date.slice(5, 7)) === monthNumber);
    return res.json({ count: result.length, races: result });
  }

  res.json({ count: schedule.length, races: schedule });
});

// GET /api/standings
app.get("/api/standings", (req, res) => {
  const driverStandings = [...drivers]
    .sort((a, b) => b.points - a.points)
    .map((driver, index) => ({ position: index + 1, ...driverWithTeam(driver) }));
  const constructorStandings = [...teams]
    .sort((a, b) => b.points - a.points)
    .map((team, index) => ({ position: index + 1, ...team }));

  res.json({ drivers: driverStandings, constructors: constructorStandings });
});

// GET /api/statistics (advanced feature: statistics computed from app data)
app.get("/api/statistics", (req, res) => {
  const totalPoints = drivers.reduce((sum, d) => sum + d.points, 0);
  const totalWins = drivers.reduce((sum, d) => sum + d.wins, 0);
  const totalPodiums = drivers.reduce((sum, d) => sum + d.podiums, 0);
  const totalPoles = drivers.reduce((sum, d) => sum + d.poles, 0);

  const round2 = (n) => Math.round(n * 100) / 100;

  const pointsByDriver = [...drivers]
    .sort((a, b) => b.points - a.points)
    .map((d) => ({ name: d.name, points: d.points }));

  const winsByTeam = [...teams]
    .sort((a, b) => b.wins - a.wins)
    .map((t) => ({ name: t.name, wins: t.wins }));

  const mostWins = [...drivers].sort((a, b) => b.wins - a.wins)[0];
  const mostPodiums = [...drivers].sort((a, b) => b.podiums - a.podiums)[0];
  const mostPoles = [...drivers].sort((a, b) => b.poles - a.poles)[0];

  res.json({
    season: 2026,
    totals: {
      drivers: drivers.length,
      teams: teams.length,
      races: schedule.length,
      points: totalPoints,
      wins: totalWins,
      podiums: totalPodiums,
      poles: totalPoles
    },
    averages: {
      pointsPerDriver: round2(totalPoints / drivers.length),
      pointsPerTeam: round2(totalPoints / teams.length),
      podiumsPerDriver: round2(totalPodiums / drivers.length)
    },
    leaders: {
      mostWins: { name: mostWins.name, value: mostWins.wins },
      mostPodiums: { name: mostPodiums.name, value: mostPodiums.podiums },
      mostPoles: { name: mostPoles.name, value: mostPoles.poles }
    },
    pointsByDriver,
    winsByTeam
  });
});

// Unknown API route
app.use("/api", (req, res) => {
  notFound(res, `API route ${req.method} ${req.originalUrl} was not found.`);
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`F1 Paddock server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
