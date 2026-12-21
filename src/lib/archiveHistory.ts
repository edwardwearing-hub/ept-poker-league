// Historical E.P.T. Poker League Archive (2013–2019)
// Parsed from archive/Poker Table 2.xlsx with requested exclusions strictly applied.

export interface HistoricalPlayerStanding {
  rank: number;
  name: string;
  gamesPlayed: number;
  wins: number;
  points: number;
  rebuys: number;
  addOns: number;
  cashPaid: number;
  winnings: number;
  profit: number;
  knockOuts: number;
  bonusChips: number;
}

export interface HistoricalGameResult {
  name: string;
  place: number;
  winnings: number;
}

export interface HistoricalGame {
  gameNum: number;
  date: string;
  pot: number;
  results: HistoricalGameResult[];
}

export interface HistoricalSeason {
  year: number;
  label: string;
  subtitle: string;
  standings: HistoricalPlayerStanding[];
  games: HistoricalGame[];
}

export interface HistoricalPlayerCareer {
  name: string;
  seasonsPlayed: number;
  gamesPlayed: number;
  wins: number;
  points: number;
  rebuys: number;
  addOns: number;
  cashPaid: number;
  winnings: number;
  profit: number;
  knockOuts: number;
  winPercentage: number;
  perSeason: {
    year: number;
    rank: number;
    gamesPlayed: number;
    wins: number;
    points: number;
    knockOuts: number;
    profit: number;
  }[];
}

export const HISTORICAL_SEASONS: HistoricalSeason[] = [
  {
    "year": 2013,
    "label": "E.P.T. 2013",
    "subtitle": "The Inaugural Season (Aug – Dec 2013)",
    "standings": [
      {
        "rank": 1,
        "name": "Luke Daly",
        "gamesPlayed": 8,
        "wins": 1,
        "points": 40,
        "rebuys": 4,
        "addOns": 0,
        "cashPaid": 100,
        "winnings": 85,
        "profit": -15,
        "knockOuts": 0,
        "bonusChips": 0
      },
      {
        "rank": 2,
        "name": "Edward Wearing",
        "gamesPlayed": 8,
        "wins": 0,
        "points": 35,
        "rebuys": 5,
        "addOns": 0,
        "cashPaid": 100,
        "winnings": 65,
        "profit": -35,
        "knockOuts": 0,
        "bonusChips": 0
      },
      {
        "rank": 3,
        "name": "Daniel Horne",
        "gamesPlayed": 6,
        "wins": 2,
        "points": 32,
        "rebuys": 2,
        "addOns": 0,
        "cashPaid": 80,
        "winnings": 120,
        "profit": 40,
        "knockOuts": 0,
        "bonusChips": 0
      },
      {
        "rank": 4,
        "name": "Darren Daly",
        "gamesPlayed": 8,
        "wins": 1,
        "points": 32,
        "rebuys": 4,
        "addOns": 0,
        "cashPaid": 65,
        "winnings": 90,
        "profit": 25,
        "knockOuts": 0,
        "bonusChips": 0
      },
      {
        "rank": 5,
        "name": "Georgina Wearing",
        "gamesPlayed": 8,
        "wins": 0,
        "points": 22,
        "rebuys": 4,
        "addOns": 0,
        "cashPaid": 85,
        "winnings": 30,
        "profit": -55,
        "knockOuts": 0,
        "bonusChips": 0
      },
      {
        "rank": 6,
        "name": "Stephen Flood",
        "gamesPlayed": 4,
        "wins": 0,
        "points": 14,
        "rebuys": 2,
        "addOns": 0,
        "cashPaid": 70,
        "winnings": 40,
        "profit": -30,
        "knockOuts": 0,
        "bonusChips": 0
      },
      {
        "rank": 7,
        "name": "Chris Daly",
        "gamesPlayed": 1,
        "wins": 1,
        "points": 10,
        "rebuys": 0,
        "addOns": 0,
        "cashPaid": 10,
        "winnings": 40,
        "profit": 30,
        "knockOuts": 0,
        "bonusChips": 0
      },
      {
        "rank": 8,
        "name": "Curtis G",
        "gamesPlayed": 3,
        "wins": 0,
        "points": 2,
        "rebuys": 1,
        "addOns": 0,
        "cashPaid": 25,
        "winnings": 0,
        "profit": -25,
        "knockOuts": 0,
        "bonusChips": 0
      },
      {
        "rank": 9,
        "name": "Liam Duxbury",
        "gamesPlayed": 1,
        "wins": 0,
        "points": 0,
        "rebuys": 1,
        "addOns": 0,
        "cashPaid": 10,
        "winnings": 0,
        "profit": -10,
        "knockOuts": 0,
        "bonusChips": 0
      },
      {
        "rank": 10,
        "name": "Phil Landsberger",
        "gamesPlayed": 2,
        "wins": 0,
        "points": 0,
        "rebuys": 1,
        "addOns": 0,
        "cashPaid": 20,
        "winnings": 0,
        "profit": -20,
        "knockOuts": 0,
        "bonusChips": 0
      }
    ],
    "games": [
      {
        "gameNum": 1,
        "date": "29.08.2013",
        "pot": 0,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Curtis G",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Phil Landsberger",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 2,
        "date": "12.09.2013",
        "pot": 0,
        "results": [
          {
            "name": "Luke Daly",
            "place": 2,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Curtis G",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 3,
        "date": "03.10.2013",
        "pot": 0,
        "results": [
          {
            "name": "Daniel Horne",
            "place": 1,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 2,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Curtis G",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 4,
        "date": "24.10.2013",
        "pot": 0,
        "results": [
          {
            "name": "Luke Daly",
            "place": 2,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Liam Duxbury",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Phil Landsberger",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 5,
        "date": "7.11.2013",
        "pot": 0,
        "results": [
          {
            "name": "Darren Daly",
            "place": 1,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 2,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 6,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 6,
        "date": "21.11.2013",
        "pot": 0,
        "results": [
          {
            "name": "Chris Daly",
            "place": 1,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 2,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 7,
        "date": "5.12.2013",
        "pot": 0,
        "results": [
          {
            "name": "Daniel Horne",
            "place": 1,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 2,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 8,
        "date": "19.12.2013",
        "pot": 0,
        "results": [
          {
            "name": "Luke Daly",
            "place": 1,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 2,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 5,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 9,
        "date": "30.12.2013",
        "pot": 0,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 7,
            "winnings": 0
          }
        ]
      }
    ]
  },
  {
    "year": 2014,
    "label": "E.P.T. 2014",
    "subtitle": "The 20-Game Marathon Season",
    "standings": [
      {
        "rank": 1,
        "name": "Edward Wearing",
        "gamesPlayed": 20,
        "wins": 2,
        "points": 91,
        "rebuys": 1,
        "addOns": 19,
        "cashPaid": 210,
        "winnings": 295,
        "profit": 85,
        "bonusChips": 45500,
        "knockOuts": 25
      },
      {
        "rank": 2,
        "name": "Luke Daly",
        "gamesPlayed": 19,
        "wins": 4,
        "points": 90,
        "rebuys": 3,
        "addOns": 16,
        "cashPaid": 200,
        "winnings": 215,
        "profit": 15,
        "bonusChips": 45000,
        "knockOuts": 26
      },
      {
        "rank": 3,
        "name": "Darren Daly",
        "gamesPlayed": 19,
        "wins": 4,
        "points": 82,
        "rebuys": 16,
        "addOns": 17,
        "cashPaid": 280,
        "winnings": 230,
        "profit": -50,
        "bonusChips": 41000,
        "knockOuts": 21
      },
      {
        "rank": 4,
        "name": "Dave Taylor",
        "gamesPlayed": 11,
        "wins": 4,
        "points": 80,
        "rebuys": 3,
        "addOns": 11,
        "cashPaid": 140,
        "winnings": 340,
        "profit": 200,
        "bonusChips": 40000,
        "knockOuts": 36
      },
      {
        "rank": 5,
        "name": "Georgina Wearing",
        "gamesPlayed": 20,
        "wins": 0,
        "points": 65,
        "rebuys": 2,
        "addOns": 19,
        "cashPaid": 215,
        "winnings": 25,
        "profit": -190,
        "bonusChips": 32500,
        "knockOuts": 2
      },
      {
        "rank": 6,
        "name": "Chris Daly",
        "gamesPlayed": 17,
        "wins": 1,
        "points": 64,
        "rebuys": 2,
        "addOns": 14,
        "cashPaid": 175,
        "winnings": 85,
        "profit": -90,
        "bonusChips": 32000,
        "knockOuts": 21
      },
      {
        "rank": 7,
        "name": "Stephen Flood",
        "gamesPlayed": 15,
        "wins": 0,
        "points": 35,
        "rebuys": 6,
        "addOns": 15,
        "cashPaid": 180,
        "winnings": 65,
        "profit": -115,
        "bonusChips": 17500,
        "knockOuts": 5
      },
      {
        "rank": 8,
        "name": "Daniel Horne",
        "gamesPlayed": 9,
        "wins": 0,
        "points": 12,
        "rebuys": 2,
        "addOns": 4,
        "cashPaid": 85,
        "winnings": 0,
        "profit": -85,
        "bonusChips": 6000,
        "knockOuts": 2
      },
      {
        "rank": 9,
        "name": "Phil Landsberger",
        "gamesPlayed": 1,
        "wins": 0,
        "points": 4,
        "rebuys": 0,
        "addOns": 1,
        "cashPaid": 10,
        "winnings": 0,
        "profit": -10,
        "bonusChips": 2000,
        "knockOuts": 0
      },
      {
        "rank": 10,
        "name": "Sham",
        "gamesPlayed": 2,
        "wins": 0,
        "points": 2,
        "rebuys": 0,
        "addOns": 0,
        "cashPaid": 10,
        "winnings": 0,
        "profit": 0,
        "bonusChips": 0,
        "knockOuts": 1
      },
      {
        "rank": 11,
        "name": "Curtis G",
        "gamesPlayed": 2,
        "wins": 0,
        "points": 2,
        "rebuys": 1,
        "addOns": 1,
        "cashPaid": 25,
        "winnings": 0,
        "profit": -25,
        "bonusChips": 1000,
        "knockOuts": 1
      },
      {
        "rank": 12,
        "name": "Travis",
        "gamesPlayed": 1,
        "wins": 0,
        "points": 1,
        "rebuys": 0,
        "addOns": 0,
        "cashPaid": 5,
        "winnings": 0,
        "profit": -5,
        "bonusChips": 500,
        "knockOuts": 0
      }
    ],
    "games": [
      {
        "gameNum": 1,
        "date": "16.01.2014",
        "pot": 80,
        "results": [
          {
            "name": "Luke Daly",
            "place": 1,
            "winnings": 40
          },
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 40
          },
          {
            "name": "Georgina Wearing",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 2,
        "date": "30.01.2014",
        "pot": 70,
        "results": [
          {
            "name": "Luke Daly",
            "place": 1,
            "winnings": 35
          },
          {
            "name": "Darren Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 3,
        "date": "13.02.2014",
        "pot": 60,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 15
          },
          {
            "name": "Luke Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 6,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 4,
        "date": "27.02.2014",
        "pot": 65,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 30
          },
          {
            "name": "Darren Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 5,
        "date": "13.03.2014",
        "pot": 65,
        "results": [
          {
            "name": "Chris Daly",
            "place": 1,
            "winnings": 30
          },
          {
            "name": "Stephen Flood",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 6,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 6,
        "date": "27.03.2014",
        "pot": 85,
        "results": [
          {
            "name": "Darren Daly",
            "place": 1,
            "winnings": 45
          },
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 35
          },
          {
            "name": "Chris Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 7,
        "date": "10.04.2014",
        "pot": 70,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 1,
            "winnings": 40
          },
          {
            "name": "Stephen Flood",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 8,
        "date": "24.04.2014",
        "pot": 80,
        "results": [
          {
            "name": "Darren Daly",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Luke Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 9,
        "date": "08.05.2014",
        "pot": 85,
        "results": [
          {
            "name": "Dave Taylor",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Georgina Wearing",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 10,
        "date": "22.05.2014",
        "pot": 85,
        "results": [
          {
            "name": "Dave Taylor",
            "place": 1,
            "winnings": 50
          },
          {
            "name": "Stephen Flood",
            "place": 2,
            "winnings": 30
          },
          {
            "name": "Luke Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 11,
        "date": "05.06.2014",
        "pot": 85,
        "results": [
          {
            "name": "Dave Taylor",
            "place": 1,
            "winnings": 55
          },
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Georgina Wearing",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 6,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 12,
        "date": "26.06.2014",
        "pot": 80,
        "results": [
          {
            "name": "Darren Daly",
            "place": 1,
            "winnings": 55
          },
          {
            "name": "Luke Daly",
            "place": 2,
            "winnings": 20
          },
          {
            "name": "Chris Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Travis",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 13,
        "date": "03.07.2014",
        "pot": 95,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 1,
            "winnings": 65
          },
          {
            "name": "Stephen Flood",
            "place": 2,
            "winnings": 30
          },
          {
            "name": "Dave Taylor",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 14,
        "date": "17.07.2014",
        "pot": 80,
        "results": [
          {
            "name": "Darren Daly",
            "place": 1,
            "winnings": 45
          },
          {
            "name": "Chris Daly",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Luke Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 15,
        "date": "07.08.2014",
        "pot": 120,
        "results": [
          {
            "name": "Dave Taylor",
            "place": 1,
            "winnings": 65
          },
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 35
          },
          {
            "name": "Luke Daly",
            "place": 3,
            "winnings": 15
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Curtis G",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 9,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 16,
        "date": "14.08.2014",
        "pot": 70,
        "results": [
          {
            "name": "Luke Daly",
            "place": 1,
            "winnings": 45
          },
          {
            "name": "Dave Taylor",
            "place": 2,
            "winnings": 20
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 17,
        "date": "28.08.2014",
        "pot": 95,
        "results": [
          {
            "name": "Luke Daly",
            "place": 1,
            "winnings": 60
          },
          {
            "name": "Dave Taylor",
            "place": 2,
            "winnings": 30
          },
          {
            "name": "Darren Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Phil Landsberger",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 9,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 18,
        "date": "11.09.2014",
        "pot": 90,
        "results": [
          {
            "name": "Darren Daly",
            "place": 1,
            "winnings": 60
          },
          {
            "name": "Dave Taylor",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Chris Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 9,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 19,
        "date": "25.9.2014",
        "pot": 110,
        "results": [
          {
            "name": "Dave Taylor",
            "place": 1,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Edward Wearing",
            "place": 3,
            "winnings": 10
          },
          {
            "name": "Chris Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Sham",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 10,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 20,
        "date": "09.10.2014",
        "pot": 105,
        "results": [
          {
            "name": "Chris Daly",
            "place": 2,
            "winnings": 30
          },
          {
            "name": "Luke Daly",
            "place": 3,
            "winnings": 10
          },
          {
            "name": "Darren Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Curtis G",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Sham",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 10,
            "winnings": 0
          }
        ]
      }
    ]
  },
  {
    "year": 2015,
    "label": "E.P.T. 2015",
    "subtitle": "The Golden Era Battle (Daniel H vs. Eddy)",
    "standings": [
      {
        "rank": 1,
        "name": "Daniel Horne",
        "gamesPlayed": 18,
        "wins": 4,
        "points": 97,
        "rebuys": 8,
        "addOns": 15,
        "cashPaid": 205,
        "winnings": 295,
        "profit": 90,
        "bonusChips": 48500,
        "knockOuts": 35
      },
      {
        "rank": 2,
        "name": "Edward Wearing",
        "gamesPlayed": 19,
        "wins": 4,
        "points": 94,
        "rebuys": 2,
        "addOns": 19,
        "cashPaid": 200,
        "winnings": 315,
        "profit": 115,
        "bonusChips": 47000,
        "knockOuts": 20
      },
      {
        "rank": 3,
        "name": "Darren Daly",
        "gamesPlayed": 18,
        "wins": 3,
        "points": 67,
        "rebuys": 12,
        "addOns": 17,
        "cashPaid": 235,
        "winnings": 170,
        "profit": -65,
        "bonusChips": 33500,
        "knockOuts": 26
      },
      {
        "rank": 4,
        "name": "Luke Daly",
        "gamesPlayed": 18,
        "wins": 1,
        "points": 66,
        "rebuys": 3,
        "addOns": 16,
        "cashPaid": 185,
        "winnings": 125,
        "profit": -60,
        "bonusChips": 33000,
        "knockOuts": 12
      },
      {
        "rank": 5,
        "name": "Georgina Wearing",
        "gamesPlayed": 19,
        "wins": 1,
        "points": 58,
        "rebuys": 1,
        "addOns": 19,
        "cashPaid": 195,
        "winnings": 115,
        "profit": -80,
        "bonusChips": 29000,
        "knockOuts": 4
      },
      {
        "rank": 6,
        "name": "Chris Daly",
        "gamesPlayed": 18,
        "wins": 2,
        "points": 55,
        "rebuys": 2,
        "addOns": 14,
        "cashPaid": 170,
        "winnings": 130,
        "profit": -40,
        "bonusChips": 27500,
        "knockOuts": 12
      },
      {
        "rank": 7,
        "name": "Dave Taylor",
        "gamesPlayed": 13,
        "wins": 1,
        "points": 47,
        "rebuys": 5,
        "addOns": 13,
        "cashPaid": 155,
        "winnings": 145,
        "profit": -10,
        "bonusChips": 23500,
        "knockOuts": 16
      },
      {
        "rank": 8,
        "name": "Stephen Flood",
        "gamesPlayed": 10,
        "wins": 1,
        "points": 43,
        "rebuys": 5,
        "addOns": 10,
        "cashPaid": 125,
        "winnings": 145,
        "profit": 20,
        "bonusChips": 21500,
        "knockOuts": 11
      },
      {
        "rank": 9,
        "name": "Joe Daly",
        "gamesPlayed": 13,
        "wins": 0,
        "points": 17,
        "rebuys": 1,
        "addOns": 11,
        "cashPaid": 125,
        "winnings": 0,
        "profit": -125,
        "bonusChips": 8500,
        "knockOuts": 3
      },
      {
        "rank": 10,
        "name": "Karl P",
        "gamesPlayed": 1,
        "wins": 0,
        "points": 4,
        "rebuys": 0,
        "addOns": 1,
        "cashPaid": 10,
        "winnings": 0,
        "profit": -10,
        "bonusChips": 2000,
        "knockOuts": 3
      },
      {
        "rank": 11,
        "name": "Phil Landsberger",
        "gamesPlayed": 1,
        "wins": 0,
        "points": 1,
        "rebuys": 0,
        "addOns": 1,
        "cashPaid": 10,
        "winnings": 0,
        "profit": -10,
        "bonusChips": 500,
        "knockOuts": 1
      }
    ],
    "games": [
      {
        "gameNum": 1,
        "date": "29/01/2015",
        "pot": 80,
        "results": [
          {
            "name": "Georgina Wearing",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Stephen Flood",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 2,
        "date": "12/02/2015",
        "pot": 75,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 1,
            "winnings": 50
          },
          {
            "name": "Daniel Horne",
            "place": 2,
            "winnings": 20
          },
          {
            "name": "Luke Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 3,
        "date": "26/02/2015",
        "pot": 100,
        "results": [
          {
            "name": "Darren Daly",
            "place": 1,
            "winnings": 60
          },
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 30
          },
          {
            "name": "Daniel Horne",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Phil Landsberger",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 10,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 4,
        "date": "12/03/2015",
        "pot": 85,
        "results": [
          {
            "name": "Daniel Horne",
            "place": 1,
            "winnings": 60
          },
          {
            "name": "Stephen Flood",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 5,
        "date": "26/03/2015",
        "pot": 90,
        "results": [
          {
            "name": "Georgina Wearing",
            "place": 1,
            "winnings": 55
          },
          {
            "name": "Luke Daly",
            "place": 2,
            "winnings": 30
          },
          {
            "name": "Chris Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 6,
        "date": "09/04/2015",
        "pot": 85,
        "results": [
          {
            "name": "Daniel Horne",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Luke Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 7,
        "date": "24/04/2015",
        "pot": 90,
        "results": [
          {
            "name": "Darren Daly",
            "place": 1,
            "winnings": 50
          },
          {
            "name": "Dave Taylor",
            "place": 2,
            "winnings": 35
          },
          {
            "name": "Daniel Horne",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 9,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 8,
        "date": "Game 8",
        "pot": 110,
        "results": [
          {
            "name": "Daniel Horne",
            "place": 1,
            "winnings": 60
          },
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 30
          },
          {
            "name": "Luke Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 9,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 9,
        "date": "Game 9",
        "pot": 95,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 1,
            "winnings": 55
          },
          {
            "name": "Daniel Horne",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 10,
        "date": "04/06/2014",
        "pot": 110,
        "results": [
          {
            "name": "Chris Daly",
            "place": 1,
            "winnings": 65
          },
          {
            "name": "Dave Taylor",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Edward Wearing",
            "place": 3,
            "winnings": 10
          },
          {
            "name": "Karl P",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 10,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 10,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 11,
        "date": "18/06/2014",
        "pot": 130,
        "results": [
          {
            "name": "Stephen Flood",
            "place": 1,
            "winnings": 65
          },
          {
            "name": "Georgina Wearing",
            "place": 3,
            "winnings": 10
          },
          {
            "name": "Daniel Horne",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 10,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 10,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 12,
        "date": "02/07/2015",
        "pot": 120,
        "results": [
          {
            "name": "Daniel Horne",
            "place": 1,
            "winnings": 70
          },
          {
            "name": "Luke Daly",
            "place": 2,
            "winnings": 30
          },
          {
            "name": "Darren Daly",
            "place": 3,
            "winnings": 10
          },
          {
            "name": "Edward Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 10,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 10,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 13,
        "date": "Game 13",
        "pot": 85,
        "results": [
          {
            "name": "Dave Taylor",
            "place": 1,
            "winnings": 60
          },
          {
            "name": "Georgina Wearing",
            "place": 2,
            "winnings": 20
          },
          {
            "name": "Darren Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 14,
        "date": "30/07/2015",
        "pot": 100,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 1,
            "winnings": 60
          },
          {
            "name": "Daniel Horne",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 9,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 15,
        "date": "Game 15",
        "pot": 115,
        "results": [
          {
            "name": "Daniel Horne",
            "place": 1,
            "winnings": 60
          },
          {
            "name": "Stephen Flood",
            "place": 2,
            "winnings": 30
          },
          {
            "name": "Edward Wearing",
            "place": 3,
            "winnings": 15
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 9,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 16,
        "date": "Game 16",
        "pot": 110,
        "results": [
          {
            "name": "Darren Daly",
            "place": 1,
            "winnings": 50
          },
          {
            "name": "Stephen Flood",
            "place": 2,
            "winnings": 50
          },
          {
            "name": "Daniel Horne",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 10,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 10,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 17,
        "date": "Game 17",
        "pot": 70,
        "results": [
          {
            "name": "Chris Daly",
            "place": 1,
            "winnings": 40
          },
          {
            "name": "Edward Wearing",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 18,
        "date": "24/09/2015",
        "pot": 100,
        "results": [
          {
            "name": "Luke Daly",
            "place": 1,
            "winnings": 65
          },
          {
            "name": "Dave Taylor",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Darren Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 9,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 19,
        "date": "Game 19",
        "pot": 95,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 1,
            "winnings": 65
          },
          {
            "name": "Chris Daly",
            "place": 2,
            "winnings": 25
          },
          {
            "name": "Dave Taylor",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Daniel Horne",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Joe Daly",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 10,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 10,
            "winnings": 0
          }
        ]
      }
    ]
  },
  {
    "year": 2019,
    "label": "E.P.T. 2019",
    "subtitle": "The Return — Eddy's +£240 Dominance",
    "standings": [
      {
        "rank": 1,
        "name": "Edward Wearing",
        "gamesPlayed": 9,
        "wins": 2,
        "points": 75,
        "rebuys": 0,
        "addOns": 9,
        "cashPaid": 180,
        "winnings": 420,
        "profit": 240,
        "bonusChips": 75000,
        "knockOuts": 14
      },
      {
        "rank": 2,
        "name": "Dave Taylor",
        "gamesPlayed": 8,
        "wins": 2,
        "points": 52,
        "rebuys": 1,
        "addOns": 8,
        "cashPaid": 170,
        "winnings": 180,
        "profit": 10,
        "bonusChips": 52000,
        "knockOuts": 10
      },
      {
        "rank": 3,
        "name": "Darren Daly",
        "gamesPlayed": 9,
        "wins": 1,
        "points": 45,
        "rebuys": 8,
        "addOns": 7,
        "cashPaid": 240,
        "winnings": 150,
        "profit": -90,
        "bonusChips": 45000,
        "knockOuts": 9
      },
      {
        "rank": 4,
        "name": "Stephen Flood",
        "gamesPlayed": 8,
        "wins": 1,
        "points": 43,
        "rebuys": 2,
        "addOns": 8,
        "cashPaid": 180,
        "winnings": 130,
        "profit": -50,
        "bonusChips": 43000,
        "knockOuts": 11
      },
      {
        "rank": 5,
        "name": "Georgina Wearing",
        "gamesPlayed": 9,
        "wins": 0,
        "points": 35,
        "rebuys": 0,
        "addOns": 9,
        "cashPaid": 180,
        "winnings": 50,
        "profit": -130,
        "bonusChips": 35000,
        "knockOuts": 4
      },
      {
        "rank": 6,
        "name": "Chris Daly",
        "gamesPlayed": 7,
        "wins": 1,
        "points": 32,
        "rebuys": 0,
        "addOns": 4,
        "cashPaid": 110,
        "winnings": 70,
        "profit": -40,
        "bonusChips": 32000,
        "knockOuts": 8
      },
      {
        "rank": 7,
        "name": "Luke Daly",
        "gamesPlayed": 5,
        "wins": 0,
        "points": 25,
        "rebuys": 2,
        "addOns": 5,
        "cashPaid": 120,
        "winnings": 50,
        "profit": -70,
        "bonusChips": 25000,
        "knockOuts": 6
      },
      {
        "rank": 8,
        "name": "Daniel Horne",
        "gamesPlayed": 1,
        "wins": 0,
        "points": 5,
        "rebuys": 0,
        "addOns": 0,
        "cashPaid": 10,
        "winnings": 20,
        "profit": 10,
        "bonusChips": 5000,
        "knockOuts": 0
      },
      {
        "rank": 9,
        "name": "Stu",
        "gamesPlayed": 1,
        "wins": 0,
        "points": 1,
        "rebuys": 0,
        "addOns": 0,
        "cashPaid": 10,
        "winnings": 0,
        "profit": -10,
        "bonusChips": 1000,
        "knockOuts": 0
      },
      {
        "rank": 10,
        "name": "Mel",
        "gamesPlayed": 1,
        "wins": 0,
        "points": 1,
        "rebuys": 0,
        "addOns": 0,
        "cashPaid": 10,
        "winnings": 0,
        "profit": -10,
        "bonusChips": 1000,
        "knockOuts": 0
      },
      {
        "rank": 11,
        "name": "Phil Landsberger",
        "gamesPlayed": 1,
        "wins": 0,
        "points": 1,
        "rebuys": 1,
        "addOns": 1,
        "cashPaid": 30,
        "winnings": 0,
        "profit": -30,
        "bonusChips": 1000,
        "knockOuts": 0
      }
    ],
    "games": [
      {
        "gameNum": 1,
        "date": "29/03/2019",
        "pot": 180,
        "results": [
          {
            "name": "Darren Daly",
            "place": 1,
            "winnings": 80
          },
          {
            "name": "Edward Wearing",
            "place": 3,
            "winnings": 20
          },
          {
            "name": "Chris Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Stu",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 9,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 2,
        "date": "26/04/2019",
        "pot": 170,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 50
          },
          {
            "name": "Dave Taylor",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 3,
        "date": "31/05/2019",
        "pot": 130,
        "results": [
          {
            "name": "Stephen Flood",
            "place": 1,
            "winnings": 80
          },
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 40
          },
          {
            "name": "Georgina Wearing",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 6,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 4,
        "date": "28/06/2019",
        "pot": 180,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 1,
            "winnings": 100
          },
          {
            "name": "Darren Daly",
            "place": 2,
            "winnings": 50
          },
          {
            "name": "Georgina Wearing",
            "place": 3,
            "winnings": 10
          },
          {
            "name": "Stephen Flood",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 5,
        "date": "26/07/2019",
        "pot": 160,
        "results": [
          {
            "name": "Luke Daly",
            "place": 2,
            "winnings": 50
          },
          {
            "name": "Edward Wearing",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Dave Taylor",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 7,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 6,
        "date": "06/09/2019",
        "pot": 120,
        "results": [
          {
            "name": "Chris Daly",
            "place": 1,
            "winnings": 70
          },
          {
            "name": "Georgina Wearing",
            "place": 2,
            "winnings": 40
          },
          {
            "name": "Dave Taylor",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Edward Wearing",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 6,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 7,
        "date": "27/09/2019",
        "pot": 170,
        "results": [
          {
            "name": "Dave Taylor",
            "place": 1,
            "winnings": 100
          },
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 50
          },
          {
            "name": "Luke Daly",
            "place": 3,
            "winnings": 0
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 8,
        "date": "25/10/2019",
        "pot": 210,
        "results": [
          {
            "name": "Edward Wearing",
            "place": 1,
            "winnings": 120
          },
          {
            "name": "Stephen Flood",
            "place": 2,
            "winnings": 50
          },
          {
            "name": "Darren Daly",
            "place": 3,
            "winnings": 20
          },
          {
            "name": "Georgina Wearing",
            "place": 4,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Luke Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Phil Landsberger",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 8,
            "winnings": 0
          }
        ]
      },
      {
        "gameNum": 9,
        "date": "29/11/2019",
        "pot": 160,
        "results": [
          {
            "name": "Dave Taylor",
            "place": 1,
            "winnings": 80
          },
          {
            "name": "Edward Wearing",
            "place": 2,
            "winnings": 40
          },
          {
            "name": "Daniel Horne",
            "place": 3,
            "winnings": 20
          },
          {
            "name": "Georgina Wearing",
            "place": 5,
            "winnings": 0
          },
          {
            "name": "Chris Daly",
            "place": 6,
            "winnings": 0
          },
          {
            "name": "Mel",
            "place": 7,
            "winnings": 0
          },
          {
            "name": "Darren Daly",
            "place": 8,
            "winnings": 0
          },
          {
            "name": "Stephen Flood",
            "place": 9,
            "winnings": 0
          },
          {
            "name": "No. Players",
            "place": 9,
            "winnings": 0
          }
        ]
      }
    ]
  }
];

export function getHistoricalSeasonByYear(year: number): HistoricalSeason | undefined {
  return HISTORICAL_SEASONS.find(s => s.year === year);
}

export function getHistoricalCombinedStandings(): HistoricalPlayerCareer[] {
  const map = new Map<string, HistoricalPlayerCareer>();

  for (const season of HISTORICAL_SEASONS) {
    for (const p of season.standings) {
      const existing = map.get(p.name) || {
        name: p.name,
        seasonsPlayed: 0,
        gamesPlayed: 0,
        wins: 0,
        points: 0,
        rebuys: 0,
        addOns: 0,
        cashPaid: 0,
        winnings: 0,
        profit: 0,
        knockOuts: 0,
        winPercentage: 0,
        perSeason: [],
      };
      existing.seasonsPlayed += 1;
      existing.gamesPlayed += p.gamesPlayed;
      existing.wins += p.wins;
      existing.points += p.points;
      existing.rebuys += p.rebuys;
      existing.addOns += p.addOns;
      existing.cashPaid += p.cashPaid;
      existing.winnings += p.winnings;
      existing.profit += p.profit;
      existing.knockOuts += p.knockOuts;
      existing.perSeason.push({
        year: season.year,
        rank: p.rank,
        gamesPlayed: p.gamesPlayed,
        wins: p.wins,
        points: p.points,
        knockOuts: p.knockOuts,
        profit: p.profit,
      });
      map.set(p.name, existing);
    }
  }

  return Array.from(map.values())
    .map(c => ({
      ...c,
      winPercentage: c.gamesPlayed > 0 ? Number(((c.wins / c.gamesPlayed) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.points - a.points || b.wins - a.wins || b.profit - a.profit);
}

export function getPlayerHistoricalCareer(playerName: string): HistoricalPlayerCareer | null {
  const target = playerName.trim().toLowerCase();
  const all = getHistoricalCombinedStandings();
  return all.find(p => p.name.toLowerCase() === target) || null;
}
