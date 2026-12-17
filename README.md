# F1 Paddock

A website for Formula 1 fans to explore drivers, teams, race schedules, and
statistics. Users can compare drivers, view team information, and follow
Grand Prix events. Our goal is to create an interactive, easy-to-use website
that brings Formula 1 information together in one place.

Built for the SDET 101 Final Project: Web Application (FA26-SDET101003).

**Group name:** Formula 1

## Group Members

- Mohamed Ibrahim
- Joey Nunez

## Deployed Application

Deployed URL: https://f1-paddock-alpha.vercel.app

## What the Application Does

- **Home** — introduction to the site and the top 3 of the Drivers' Championship.
- **Drivers** — all 22 drivers of the 2026 season, with search by name or
  country, filtering by team, and sorting by points, wins, podiums, poles,
  or name. *(Advanced feature: search and filter.)*
- **Compare Drivers** — pick any two drivers and see their 2026 season and
  career numbers side by side, with the leader of each statistic highlighted.
- **Teams** — the 11 constructors in championship order, with their bases,
  team principals, drivers, and title history.
- **Race Schedule** — all 23 Grands Prix of the 2026 season, filterable by month.
- **Statistics** — season totals, averages, record holders, a points-by-driver
  chart, and the full Drivers' and Constructors' standings.
  *(Advanced feature: statistics.)*
- **Team Principal** - a Formula 1 management simulator game. Create your own team,
  sign drivers and staff, upgrade your car and facilities, manage sponsors and money,
  and run race weekends with practice, qualifying, pit strategy, weather, and
  safety cars across a full championship season.
  
## How It Works

- **Front end:** plain HTML, CSS, and JavaScript in the `public/` folder.
  No front-end frameworks.
- **Server:** Node.js with Express. The entry point is `server.js` in the
  repository root. The 2026 season data lives on the server in
  `data/f1data.js` and is served through JSON API routes. The front end
  sends requests to these routes and displays the responses. Invalid input
  (for example an empty search, an unknown team, or comparing a driver to
  themselves) is rejected by the server with a clear error message.
- **Deployment:** Vercel (free plan), connected to this GitHub repository so
  the site redeploys automatically on every push. `vercel.json` routes all
  requests to `server.js`.

### API Routes

| Route | Description |
|---|---|
| `GET /api/drivers` | All drivers. Optional `search`, `team`, `sort` (points, wins, podiums, poles, name), and `order` (asc, desc) query parameters. |
| `GET /api/drivers/:id` | One driver by id, e.g. `/api/drivers/leclerc`. |
| `GET /api/compare?driver1=<id>&driver2=<id>` | Head-to-head comparison of two drivers. |
| `GET /api/teams` | All teams in championship order, with their drivers. |
| `GET /api/teams/:id` | One team by id, with its drivers. |
| `GET /api/schedule` | All 23 races. Optional `month` (1–12) filter. |
| `GET /api/standings` | Drivers' and Constructors' championship standings. |
| `GET /api/statistics` | Season totals, averages, leaders, and chart data. |

## Running Locally

You need [Node.js](https://nodejs.org/) 18 or newer.

```sh
npm install
npm start
```

Then open <http://localhost:3000> in your browser. The server reads the port
from the `PORT` environment variable if one is set.

## Project Structure

```
server.js          Express server and API routes (repository root)
data/f1data.js     2026 season data (drivers, teams, schedule)
public/            Front end: HTML pages, css/style.css, js/*.js
vercel.json        Vercel deployment configuration
README.md          This file
AGENTS.md          Project proposal and development rules
TESTING.md         Test cases and results
```

## Notes

- Free plans only; no paid APIs or services are used.
- No secrets are stored in the code or repository. Configuration comes from
  environment variables, and `.env` is excluded by `.gitignore`.
- Images are referenced by URL; the app has no file uploads.
- This is a fan-made student project. It is not affiliated with Formula 1,
  the FIA, or any team. Season figures are the 2026 championship data.
