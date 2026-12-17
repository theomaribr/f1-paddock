// 2025 Formula 1 season data, served by the Express routes in server.js.
// Points, wins, podiums, and poles are the 2025 season figures.

const teams = [
  { id: "mclaren", name: "McLaren", base: "Woking, United Kingdom", principal: "Andrea Stella", constructorsTitles: 10, points: 833, wins: 14, color: "#FF8000" },
  { id: "mercedes", name: "Mercedes", base: "Brackley, United Kingdom", principal: "Toto Wolff", constructorsTitles: 8, points: 469, wins: 2, color: "#27F4D2" },
  { id: "red-bull", name: "Red Bull Racing", base: "Milton Keynes, United Kingdom", principal: "Laurent Mekies", constructorsTitles: 6, points: 454, wins: 8, color: "#3671C6" },
  { id: "ferrari", name: "Ferrari", base: "Maranello, Italy", principal: "Fred Vasseur", constructorsTitles: 16, points: 398, wins: 0, color: "#E80020" },
  { id: "williams", name: "Williams", base: "Grove, United Kingdom", principal: "James Vowles", constructorsTitles: 9, points: 137, wins: 0, color: "#64C4FF" },
  { id: "racing-bulls", name: "Racing Bulls", base: "Faenza, Italy", principal: "Alan Permane", constructorsTitles: 0, points: 89, wins: 0, color: "#6692FF" },
  { id: "aston-martin", name: "Aston Martin", base: "Silverstone, United Kingdom", principal: "Andy Cowell", constructorsTitles: 0, points: 89, wins: 0, color: "#229971" },
  { id: "haas", name: "Haas F1 Team", base: "Kannapolis, United States", principal: "Ayao Komatsu", constructorsTitles: 0, points: 79, wins: 0, color: "#B6BABD" },
  { id: "sauber", name: "Kick Sauber", base: "Hinwil, Switzerland", principal: "Jonathan Wheatley", constructorsTitles: 0, points: 70, wins: 0, color: "#52E252" },
  { id: "alpine", name: "Alpine", base: "Enstone, United Kingdom", principal: "Flavio Briatore", constructorsTitles: 2, points: 22, wins: 0, color: "#FF87BC" }
];

const drivers = [
  { id: "norris", name: "Lando Norris", number: 4, team: "mclaren", country: "United Kingdom", points: 423, wins: 7, podiums: 18, poles: 7, championships: 1, careerWins: 11 },
  { id: "verstappen", name: "Max Verstappen", number: 1, team: "red-bull", country: "Netherlands", points: 421, wins: 8, podiums: 15, poles: 8, championships: 4, careerWins: 71 },
  { id: "piastri", name: "Oscar Piastri", number: 81, team: "mclaren", country: "Australia", points: 410, wins: 7, podiums: 16, poles: 6, championships: 0, careerWins: 9 },
  { id: "russell", name: "George Russell", number: 63, team: "mercedes", country: "United Kingdom", points: 319, wins: 2, podiums: 9, poles: 2, championships: 0, careerWins: 5 },
  { id: "leclerc", name: "Charles Leclerc", number: 16, team: "ferrari", country: "Monaco", points: 242, wins: 0, podiums: 7, poles: 1, championships: 0, careerWins: 8 },
  { id: "hamilton", name: "Lewis Hamilton", number: 44, team: "ferrari", country: "United Kingdom", points: 156, wins: 0, podiums: 0, poles: 0, championships: 7, careerWins: 105 },
  { id: "antonelli", name: "Kimi Antonelli", number: 12, team: "mercedes", country: "Italy", points: 150, wins: 0, podiums: 3, poles: 0, championships: 0, careerWins: 0 },
  { id: "albon", name: "Alexander Albon", number: 23, team: "williams", country: "Thailand", points: 73, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "sainz", name: "Carlos Sainz", number: 55, team: "williams", country: "Spain", points: 64, wins: 0, podiums: 2, poles: 0, championships: 0, careerWins: 4 },
  { id: "alonso", name: "Fernando Alonso", number: 14, team: "aston-martin", country: "Spain", points: 56, wins: 0, podiums: 0, poles: 0, championships: 2, careerWins: 32 },
  { id: "hulkenberg", name: "Nico Hulkenberg", number: 27, team: "sauber", country: "Germany", points: 51, wins: 0, podiums: 1, poles: 0, championships: 0, careerWins: 0 },
  { id: "hadjar", name: "Isack Hadjar", number: 6, team: "racing-bulls", country: "France", points: 51, wins: 0, podiums: 1, poles: 0, championships: 0, careerWins: 0 },
  { id: "bearman", name: "Oliver Bearman", number: 87, team: "haas", country: "United Kingdom", points: 41, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "lawson", name: "Liam Lawson", number: 30, team: "racing-bulls", country: "New Zealand", points: 38, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "ocon", name: "Esteban Ocon", number: 31, team: "haas", country: "France", points: 38, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 1 },
  { id: "stroll", name: "Lance Stroll", number: 18, team: "aston-martin", country: "Canada", points: 33, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "tsunoda", name: "Yuki Tsunoda", number: 22, team: "red-bull", country: "Japan", points: 33, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "gasly", name: "Pierre Gasly", number: 10, team: "alpine", country: "France", points: 22, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 1 },
  { id: "bortoleto", name: "Gabriel Bortoleto", number: 5, team: "sauber", country: "Brazil", points: 19, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 },
  { id: "colapinto", name: "Franco Colapinto", number: 43, team: "alpine", country: "Argentina", points: 0, wins: 0, podiums: 0, poles: 0, championships: 0, careerWins: 0 }
];

const schedule = [
  { round: 1, grandPrix: "Australian Grand Prix", circuit: "Albert Park Circuit", country: "Australia", date: "2025-03-16" },
  { round: 2, grandPrix: "Chinese Grand Prix", circuit: "Shanghai International Circuit", country: "China", date: "2025-03-23" },
  { round: 3, grandPrix: "Japanese Grand Prix", circuit: "Suzuka Circuit", country: "Japan", date: "2025-04-06" },
  { round: 4, grandPrix: "Bahrain Grand Prix", circuit: "Bahrain International Circuit", country: "Bahrain", date: "2025-04-13" },
  { round: 5, grandPrix: "Saudi Arabian Grand Prix", circuit: "Jeddah Corniche Circuit", country: "Saudi Arabia", date: "2025-04-20" },
  { round: 6, grandPrix: "Miami Grand Prix", circuit: "Miami International Autodrome", country: "United States", date: "2025-05-04" },
  { round: 7, grandPrix: "Emilia Romagna Grand Prix", circuit: "Autodromo Enzo e Dino Ferrari", country: "Italy", date: "2025-05-18" },
  { round: 8, grandPrix: "Monaco Grand Prix", circuit: "Circuit de Monaco", country: "Monaco", date: "2025-05-25" },
  { round: 9, grandPrix: "Spanish Grand Prix", circuit: "Circuit de Barcelona-Catalunya", country: "Spain", date: "2025-06-01" },
  { round: 10, grandPrix: "Canadian Grand Prix", circuit: "Circuit Gilles Villeneuve", country: "Canada", date: "2025-06-15" },
  { round: 11, grandPrix: "Austrian Grand Prix", circuit: "Red Bull Ring", country: "Austria", date: "2025-06-29" },
  { round: 12, grandPrix: "British Grand Prix", circuit: "Silverstone Circuit", country: "United Kingdom", date: "2025-07-06" },
  { round: 13, grandPrix: "Belgian Grand Prix", circuit: "Circuit de Spa-Francorchamps", country: "Belgium", date: "2025-07-27" },
  { round: 14, grandPrix: "Hungarian Grand Prix", circuit: "Hungaroring", country: "Hungary", date: "2025-08-03" },
  { round: 15, grandPrix: "Dutch Grand Prix", circuit: "Circuit Zandvoort", country: "Netherlands", date: "2025-08-31" },
  { round: 16, grandPrix: "Italian Grand Prix", circuit: "Autodromo Nazionale Monza", country: "Italy", date: "2025-09-07" },
  { round: 17, grandPrix: "Azerbaijan Grand Prix", circuit: "Baku City Circuit", country: "Azerbaijan", date: "2025-09-21" },
  { round: 18, grandPrix: "Singapore Grand Prix", circuit: "Marina Bay Street Circuit", country: "Singapore", date: "2025-10-05" },
  { round: 19, grandPrix: "United States Grand Prix", circuit: "Circuit of the Americas", country: "United States", date: "2025-10-19" },
  { round: 20, grandPrix: "Mexico City Grand Prix", circuit: "Autodromo Hermanos Rodriguez", country: "Mexico", date: "2025-10-26" },
  { round: 21, grandPrix: "Sao Paulo Grand Prix", circuit: "Interlagos Circuit", country: "Brazil", date: "2025-11-09" },
  { round: 22, grandPrix: "Las Vegas Grand Prix", circuit: "Las Vegas Strip Circuit", country: "United States", date: "2025-11-22" },
  { round: 23, grandPrix: "Qatar Grand Prix", circuit: "Lusail International Circuit", country: "Qatar", date: "2025-11-30" },
  { round: 24, grandPrix: "Abu Dhabi Grand Prix", circuit: "Yas Marina Circuit", country: "United Arab Emirates", date: "2025-12-07" }
];

module.exports = { teams, drivers, schedule };
