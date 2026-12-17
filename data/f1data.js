// 2026 Formula 1 season data, served by the Express routes in server.js.
// Final 2026 figures: Kimi Antonelli won the Drivers' title with 442 points
// and 10 wins; Mercedes won the Constructors' title with 736 points.

const teams = [
  { id: "mercedes", name: "Mercedes", base: "Brackley, United Kingdom", principal: "Toto Wolff", constructorsTitles: 9, points: 736, wins: 13, color: "#27F4D2" },
  { id: "ferrari", name: "Ferrari", base: "Maranello, Italy", principal: "Fred Vasseur", constructorsTitles: 16, points: 545, wins: 2, color: "#E80020" },
  { id: "red-bull", name: "Red Bull Racing", base: "Milton Keynes, United Kingdom", principal: "Laurent Mekies", constructorsTitles: 6, points: 485, wins: 5, color: "#3671C6" },
  { id: "mclaren", name: "McLaren", base: "Woking, United Kingdom", principal: "Andrea Stella", constructorsTitles: 10, points: 484, wins: 3, color: "#FF8000" },
  { id: "racing-bulls", name: "Racing Bulls", base: "Faenza, Italy", principal: "Alan Permane", constructorsTitles: 0, points: 116, wins: 0, color: "#6692FF" },
  { id: "alpine", name: "Alpine", base: "Enstone, United Kingdom", principal: "Flavio Briatore", constructorsTitles: 2, points: 89, wins: 0, color: "#FF87BC" },
  { id: "haas", name: "Haas F1 Team", base: "Kannapolis, United States", principal: "Ayao Komatsu", constructorsTitles: 0, points: 32, wins: 0, color: "#B6BABD" },
  { id: "audi", name: "Audi", base: "Hinwil, Switzerland", principal: "Jonathan Wheatley", constructorsTitles: 0, points: 29, wins: 0, color: "#F50537" },
  { id: "williams", name: "Williams", base: "Grove, United Kingdom", principal: "James Vowles", constructorsTitles: 9, points: 16, wins: 0, color: "#64C4FF" },
  { id: "aston-martin", name: "Aston Martin", base: "Silverstone, United Kingdom", principal: "Andy Cowell", constructorsTitles: 0, points: 7, wins: 0, color: "#229971" },
  { id: "cadillac", name: "Cadillac", base: "Silverstone, United Kingdom", principal: "Graeme Lowdon", constructorsTitles: 0, points: 0, wins: 0, color: "#C8A96A" }
];

const drivers = [
  { id: "antonelli", name: "Kimi Antonelli", number: 12, team: "mercedes", country: "Italy", points: 442, wins: 10, podiums: 18, poles: 7, championships: 1, careerWins: 10 },
  { id: "verstappen", name: "Max Verstappen", number: 1, team: "red-bull", country: "Netherlands", points: 341, wins: 5, podiums: 14, poles: 3, championships: 4, careerWins: 76 },
  { id: "russell", name: "George Russell", number: 63, team: "mercedes", country: "United Kingdom", points: 294, wins: 3, podiums: 9, poles: 6, championships: 0, careerWins: 8 },
  { id: "norris", name: "Lando Norris", number: 4, team: "mclaren", country: "United Kingdom", points: 284, wins: 3, podiums: 7, poles: 4, championships: 1, careerWins: 14 },
  { id: "hamilton", name: "Lewis Hamilton", number: 44, team: "ferrari", country: "United Kingdom", points: 283, wins: 1, podiums: 7, poles: 1, championships: 7, careerWins: 106 },
  { id: "leclerc", name: "Charles Leclerc", number: 16, team: "ferrari", country: "Monaco", points: 262, wins: 1, podiums: 6, poles: 0, championships: 0, careerWins: 9 },
  { id: "piastri", name: "Oscar Piastri", number: 81, team: "mclaren", country: "Australia", points: 200, wins: 0, podiums: 5, poles: 0, championships: 0, careerWins: 9 },
  { id: "hadjar", name: "Isack Hadjar", number: 6, team: "red-bull", country: "France", points: 130, wins: 0, podiums: 3, poles: 1, championships: 0, careerWins: 0 },
  { id: "lawson", name: "Liam Lawson", number: 30, team: "racing-bulls", country: "New Zealand", points: 91, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "gasly", name: "Pierre Gasly", number: 10, team: "alpine", country: "France", points: 54, wins: 0, podiums: 0, poles: 1, championships: 0, careerWins: 1 },
  { id: "lindblad", name: "Arvid Lindblad", number: 41, team: "racing-bulls", country: "United Kingdom", points: 38, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "colapinto", name: "Franco Colapinto", number: 43, team: "alpine", country: "Argentina", points: 35, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "bearman", name: "Oliver Bearman", number: 87, team: "haas", country: "United Kingdom", points: 24, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "bortoleto", name: "Gabriel Bortoleto", number: 5, team: "audi", country: "Brazil", points: 15, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "hulkenberg", name: "Nico Hulkenberg", number: 27, team: "audi", country: "Germany", points: 14, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "sainz", name: "Carlos Sainz", number: 55, team: "williams", country: "Spain", points: 11, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 4 },
  { id: "ocon", name: "Esteban Ocon", number: 31, team: "haas", country: "France", points: 7, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 1 },
  { id: "alonso", name: "Fernando Alonso", number: 14, team: "aston-martin", country: "Spain", points: 7, wins: 0, podiums: 0, poles: 0, championships: 2, careerWins: 32 },
  { id: "albon", name: "Alexander Albon", number: 23, team: "williams", country: "Thailand", points: 5, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "stroll", name: "Lance Stroll", number: 18, team: "aston-martin", country: "Canada", points: 0, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "bottas", name: "Valtteri Bottas", number: 77, team: "cadillac", country: "Finland", points: 0, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 10 },
  { id: "perez", name: "Sergio Perez", number: 11, team: "cadillac", country: "Mexico", points: 0, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 6 }
];

const schedule = [
  { round: 1, grandPrix: "Australian Grand Prix", circuit: "Albert Park Circuit", country: "Australia", date: "2026-03-08" },
  { round: 2, grandPrix: "Chinese Grand Prix", circuit: "Shanghai International Circuit", country: "China", date: "2026-03-15" },
  { round: 3, grandPrix: "Japanese Grand Prix", circuit: "Suzuka Circuit", country: "Japan", date: "2026-03-29" },
  { round: 4, grandPrix: "Miami Grand Prix", circuit: "Miami International Autodrome", country: "United States", date: "2026-05-03" },
  { round: 5, grandPrix: "Canadian Grand Prix", circuit: "Circuit Gilles Villeneuve", country: "Canada", date: "2026-05-24" },
  { round: 6, grandPrix: "Monaco Grand Prix", circuit: "Circuit de Monaco", country: "Monaco", date: "2026-06-07" },
  { round: 7, grandPrix: "Barcelona-Catalunya Grand Prix", circuit: "Circuit de Barcelona-Catalunya", country: "Spain", date: "2026-06-14" },
  { round: 8, grandPrix: "Austrian Grand Prix", circuit: "Red Bull Ring", country: "Austria", date: "2026-06-28" },
  { round: 9, grandPrix: "British Grand Prix", circuit: "Silverstone Circuit", country: "United Kingdom", date: "2026-07-05" },
  { round: 10, grandPrix: "Belgian Grand Prix", circuit: "Circuit de Spa-Francorchamps", country: "Belgium", date: "2026-07-19" },
  { round: 11, grandPrix: "Hungarian Grand Prix", circuit: "Hungaroring", country: "Hungary", date: "2026-07-26" },
  { round: 12, grandPrix: "Dutch Grand Prix", circuit: "Circuit Zandvoort", country: "Netherlands", date: "2026-08-23" },
  { round: 13, grandPrix: "Italian Grand Prix", circuit: "Autodromo Nazionale Monza", country: "Italy", date: "2026-09-06" },
  { round: 14, grandPrix: "Spanish Grand Prix", circuit: "Madring Circuit", country: "Spain", date: "2026-09-13" },
  { round: 15, grandPrix: "Azerbaijan Grand Prix", circuit: "Baku City Circuit", country: "Azerbaijan", date: "2026-09-26" },
  { round: 16, grandPrix: "Bahrain Grand Prix", circuit: "Sepang International Circuit", country: "Malaysia", date: "2026-10-04" },
  { round: 17, grandPrix: "Singapore Grand Prix", circuit: "Marina Bay Street Circuit", country: "Singapore", date: "2026-10-11" },
  { round: 18, grandPrix: "United States Grand Prix", circuit: "Circuit of the Americas", country: "United States", date: "2026-10-25" },
  { round: 19, grandPrix: "Mexico City Grand Prix", circuit: "Autodromo Hermanos Rodriguez", country: "Mexico", date: "2026-11-01" },
  { round: 20, grandPrix: "Sao Paulo Grand Prix", circuit: "Interlagos Circuit", country: "Brazil", date: "2026-11-08" },
  { round: 21, grandPrix: "Las Vegas Grand Prix", circuit: "Las Vegas Strip Circuit", country: "United States", date: "2026-11-22" },
  { round: 22, grandPrix: "Qatar Grand Prix", circuit: "Lusail International Circuit", country: "Qatar", date: "2026-11-29" },
  { round: 23, grandPrix: "Abu Dhabi Grand Prix", circuit: "Yas Marina Circuit", country: "United Arab Emirates", date: "2026-12-06" }
];

module.exports = { teams, drivers, schedule };
