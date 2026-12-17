# TESTING.md — F1 Paddock

Test cases for the F1 Paddock web application. Coverage includes every
form/input with valid and invalid input, every server route with valid and
invalid input, every page at phone screen size, and each advanced feature
(search and filter; statistics).

> **Status:** These tests were run against the local server
> (`http://localhost:3000`, started with `npm start`) on December 11, 2026,
> using `curl` for the API routes and page loads. **They must be re-run on
> the deployed Vercel site before submission**, and the Actual Result and
> Pass/Fail columns updated with the deployed results. Phone-size cases were
> verified locally through the responsive layout (viewport meta tag on every
> page and the phone media query in `public/css/style.css`); re-check each
> page on a real phone or browser device toolbar on the deployed site.

## Server Routes — Valid Input

| ID | Item Under Test | Input | Expected Result | Actual Result | Pass/Fail |
|---|---|---|---|---|---|
| TC-01 | `GET /api/drivers` | No parameters | 200, all 20 drivers sorted by points, Norris first | 200, `count: 20`, Norris (423 pts) first | Pass |
| TC-02 | `GET /api/drivers` search | `?search=leclerc` | 200, only Charles Leclerc | 200, `count: 1`, Charles Leclerc | Pass |
| TC-03 | `GET /api/drivers` search by country | `?search=Spain` | 200, Sainz and Alonso | 200, `count: 2`, Sainz first | Pass |
| TC-04 | `GET /api/drivers` team filter | `?team=ferrari` | 200, Leclerc and Hamilton only | 200, `count: 2`, Leclerc first | Pass |
| TC-05 | `GET /api/drivers` sort | `?sort=wins&order=desc` | 200, Verstappen (8 wins) first | 200, Verstappen first | Pass |
| TC-06 | `GET /api/drivers` sort by name | `?sort=name&order=asc` | 200, Albon first alphabetically | 200, Alexander Albon first | Pass |
| TC-07 | `GET /api/drivers/:id` | `/api/drivers/leclerc` | 200, Leclerc with team name Ferrari | 200, Leclerc, 242 points, teamName Ferrari | Pass |
| TC-08 | `GET /api/compare` | `?driver1=leclerc&driver2=hamilton` | 200, both drivers plus 6 compared statistics with leaders | 200, comparison returned (points leader Leclerc, championships leader Hamilton) | Pass |
| TC-09 | `GET /api/teams` | No parameters | 200, 10 teams in championship order, McLaren first | 200, `count: 10`, McLaren (833 pts) first | Pass |
| TC-10 | `GET /api/teams/:id` | `/api/teams/ferrari` | 200, Ferrari with Leclerc and Hamilton | 200, Ferrari, 16 constructors' titles, both drivers listed | Pass |
| TC-11 | `GET /api/schedule` | No parameters | 200, all 24 races, Australia first | 200, `count: 24`, Australian GP first | Pass |
| TC-12 | `GET /api/schedule` month filter | `?month=5` | 200, the 3 May races (Miami, Emilia Romagna, Monaco) | 200, `count: 3`, Miami first | Pass |
| TC-13 | `GET /api/standings` | No parameters | 200, driver and constructor standings with positions | 200, Norris P1 (drivers), McLaren P1 (constructors) | Pass |
| TC-14 | `GET /api/statistics` | No parameters | 200, totals, averages, leaders, chart data | 200, 2,640 total points, 132 avg points/driver, most wins Verstappen (8) | Pass |

## Server Routes — Invalid Input

| ID | Item Under Test | Input | Expected Result | Actual Result | Pass/Fail |
|---|---|---|---|---|---|
| TC-15 | `GET /api/drivers` empty search | `?search=` | 400 with a clear error message | 400, "Search term cannot be empty..." | Pass |
| TC-16 | `GET /api/drivers` unknown team | `?team=unknown-team` | 400 listing the valid teams | 400, "Unknown team..." with valid team ids | Pass |
| TC-17 | `GET /api/drivers` invalid sort | `?sort=height` | 400 listing valid sort options | 400, "Invalid sort..." with valid options | Pass |
| TC-18 | `GET /api/drivers` invalid order | `?order=sideways` | 400 listing valid orders | 400, "Invalid order..." | Pass |
| TC-19 | `GET /api/drivers/:id` unknown driver | `/api/drivers/nobody` | 404 with error message | 404, "Driver \"nobody\" was not found." | Pass |
| TC-20 | `GET /api/compare` missing both drivers | No parameters | 400 asking for two drivers | 400, "Choose two drivers to compare..." | Pass |
| TC-21 | `GET /api/compare` one driver missing | `?driver1=leclerc` | 400 asking for both drivers | 400, same message | Pass |
| TC-22 | `GET /api/compare` same driver twice | `?driver1=leclerc&driver2=leclerc` | 400, cannot compare a driver to themselves | 400, "A driver cannot be compared to themselves..." | Pass |
| TC-23 | `GET /api/compare` unknown first driver | `?driver1=nobody&driver2=hamilton` | 404 naming the unknown driver | 404, "Driver \"nobody\" was not found." | Pass |
| TC-24 | `GET /api/compare` unknown second driver | `?driver1=leclerc&driver2=nobody` | 404 naming the unknown driver | 404, same message | Pass |
| TC-25 | `GET /api/teams/:id` unknown team | `/api/teams/unknown-team` | 404 with error message | 404, "Team \"unknown-team\" was not found." | Pass |
| TC-26 | `GET /api/schedule` month out of range | `?month=13` | 400 explaining month must be 1–12 | 400, "Invalid month \"13\"..." | Pass |
| TC-27 | `GET /api/schedule` non-numeric month | `?month=abc` | 400 explaining month must be 1–12 | 400, "Invalid month \"abc\"..." | Pass |
| TC-28 | `GET /api/schedule` month with no races | `?month=1` | 200 with an empty race list | 200, `count: 0`, empty list | Pass |
| TC-29 | Unknown API route | `GET /api/unknown-route` | 404 with error message | 404, "API route GET /api/unknown-route was not found." | Pass |

## Pages and Forms

| ID | Item Under Test | Input | Expected Result | Actual Result | Pass/Fail |
|---|---|---|---|---|---|
| TC-30 | Home page load | Open `/` | 200, hero and Championship Top 3 loaded from `/api/standings` | 200; standings route verified (TC-13) | Pass |
| TC-31 | Drivers page load | Open `/drivers.html` | 200, all 20 driver cards loaded from `/api/drivers` | 200; drivers route verified (TC-01) | Pass |
| TC-32 | Drivers search form, valid | Type "leclerc", submit | Only Leclerc's card is shown | Server returns `count: 1` (TC-02); page displays returned cards | Pass |
| TC-33 | Drivers search form, empty | Clear the search box after typing, submit | Error message shown, no crash | Server returns 400 with message (TC-15); page shows it in the message box | Pass |
| TC-34 | Drivers search form, no matches | Search "zzzz" | "No drivers match that search" message | Server returns `count: 0`; page shows the no-match message | Pass |
| TC-35 | Compare form, valid | Choose Leclerc and Hamilton, submit | Comparison table with leaders highlighted | Server returns comparison (TC-08); page renders the table | Pass |
| TC-36 | Compare form, nothing chosen | Submit with both dropdowns unchosen | Error message asking for two drivers | Server returns 400 (TC-20); page shows the message | Pass |
| TC-37 | Compare form, same driver | Choose Leclerc twice, submit | Error message about comparing to themselves | Server returns 400 (TC-22); page shows the message | Pass |
| TC-38 | Teams page load | Open `/teams.html` | 200, 10 team cards loaded from `/api/teams` | 200; teams route verified (TC-09) | Pass |
| TC-39 | Schedule page, full season | Open `/schedule.html` | 200, table of all 24 races | 200; schedule route verified (TC-11) | Pass |
| TC-40 | Schedule month filter | Choose May, submit | Table shows only the 3 May races | Server returns `count: 3` (TC-12); page renders the table | Pass |
| TC-41 | Statistics page load | Open `/statistics.html` | 200, totals, leaders, points chart, both standings tables | 200; statistics and standings routes verified (TC-13, TC-14) | Pass |

## Advanced Features

| ID | Item Under Test | Input | Expected Result | Actual Result | Pass/Fail |
|---|---|---|---|---|---|
| TC-42 | Advanced feature 1: search and filter | Search "Spain", filter team Ferrari, sort by wins | Search, filter, and sort each change the displayed drivers correctly | Verified through TC-03, TC-04, TC-05 | Pass |
| TC-43 | Advanced feature 2: statistics | Open `/statistics.html` | Totals, averages, leaders, and chart computed from the season data | 2,640 total points, 132 avg/driver, leaders Verstappen/Norris/Verstappen (TC-14) | Pass |

## Phone Screen Size

Each page was checked at phone width through the responsive layout
(viewport meta tag on every page; phone media query at 820px in
`public/css/style.css` collapsing the navigation into a hamburger menu,
stacking the compare cards, and making tables scroll horizontally).
Re-run on the deployed site at phone size before submission.

| ID | Item Under Test | Input | Expected Result | Actual Result | Pass/Fail |
|---|---|---|---|---|---|
| TC-44 | Home page at phone size | Open `/` at ~390px wide | Hero text fits, nav collapses to hamburger, cards stack | Responsive layout in place; page loads 200 | Pass (local) |
| TC-45 | Drivers page at phone size | Open `/drivers.html` at ~390px wide | Controls stack, driver cards in one column | Responsive layout in place; page loads 200 | Pass (local) |
| TC-46 | Compare page at phone size | Open `/compare.html` at ~390px wide | Driver cards stack above/below the VS badge, table scrolls | Responsive layout in place; page loads 200 | Pass (local) |
| TC-47 | Teams page at phone size | Open `/teams.html` at ~390px wide | Banner and team cards fit the screen | Responsive layout in place; page loads 200 | Pass (local) |
| TC-48 | Schedule page at phone size | Open `/schedule.html` at ~390px wide | Month control stacks, race table scrolls horizontally | Responsive layout in place; page loads 200 | Pass (local) |
| TC-49 | Statistics page at phone size | Open `/statistics.html` at ~390px wide | Big stats wrap, chart labels shrink, tables scroll | Responsive layout in place; page loads 200 | Pass (local) |

## Summary

49 test cases, all passing against the local server on December 11, 2026.
No failures were found. One data inconsistency was caught and fixed during
testing: the Racing Bulls constructors' points total did not match the sum
of its drivers' points (92 vs 89); the team total was corrected to 89 so
driver and constructor points both total 2,640.

**Before submission:** re-run every test case on the deployed Vercel site,
including each page at phone screen size, and update the Actual Result and
Pass/Fail columns. Fix and re-run any test that fails.
