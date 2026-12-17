# AGENTS.md — F1 Paddock

## Project Proposal

Our group proposes to create a website for Formula 1 fans to explore drivers, teams, race schedules, and statistics. Users will be able to compare drivers, view team information, and follow Grand Prix events. Our goal is to create an interactive, easy-to-use website that brings Formula 1 information together in one place.

- **Application name:** F1 Paddock
- **Group name:** Formula 1
- **Group members:** Mohamed Ibrahim and Joey Nunez
- **Pages:** Home, Drivers, Compare Drivers, Teams, Race Schedule, Statistics
- **Advanced features (one per group member):**
  1. Search and filter — search drivers by name or country, filter by team,
     sort by points, wins, podiums, poles, or name (Drivers page).
  2. Statistics — season totals, averages, record holders, and a
     points-by-driver chart computed from the application data
     (Statistics page).

## Rules

- The server entry point is `server.js` in the repository root.
- Static files live in `public/`.
- The front end is plain HTML, CSS, and JavaScript with no frameworks.
- Keys and passwords are read from environment variables and are never
  written in code.
- `.env` is never committed; it is excluded by `.gitignore`.
- Each task ends with a commit and a push.
- Free plans only; never enter a credit card on any service.
- No file uploads in the app; images are referenced by URL.
- No sensitive personal data (home addresses, phone numbers, payment or
  health information).
- No paid APIs or services.
- Test on the deployed site and verify all behavior manually; every group
  member must be able to explain any part of the code.
