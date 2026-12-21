// Frozen, verified snapshot of the completed E.P.T. 2026 Poker League season.
// Preserved so /2026 archive pages remain permanently intact once the live Google Sheet transitions to 2027.

export interface Archive2026Player {
  rank: number;
  name: string;
  nickname: string;
  gamesPlayed: number;
  wins: number;
  points: number;
  rebuys: number;
  addOns: number;
  cashPaid: number;
  winnings: number;
  profit: number;
  bonusChips: number;
  knockOuts: number;
  winPercentage: number;
  avgFinish: number;
  rival: string;
  bullied: string;
}

export interface Archive2026GameResult {
  place: number;
  name: string;
  winnings: number;
  sheetPts: number;
}

export interface Archive2026Game {
  gameNum: number;
  date: string;
  title: string;
  prizePot: number;
  sidePot: number;
  high: string;
  low: string;
  results: Archive2026GameResult[];
}

export interface Archive2026Gazette {
  id: number;
  episode: string;
  title: string;
  date: string;
  winner: string;
  content: string;
}

export const ARCHIVE_2026_SUMMARY = {
  season: 2026,
  totalGames: 11,
  totalPots: 1970,
  totalSidePots: 160,
  totalKnockouts: 81,
  activePlayers: 10,
  grandFinalChampion: {
    name: 'Liam Duxbury',
    nickname: 'The Shark',
    finalWin: 180,
    profit: 160,
    wins: 3,
    knockOuts: 21,
  },
  pointsChampion: {
    name: 'Luke Daly',
    nickname: 'The Duke',
    points: 78,
    gamesPlayed: 11,
    wins: 2,
    profit: 40,
  },
  pdfUrl: '/EPT_2026_Season_Report_Mobile.pdf',
};

export const ARCHIVE_2026_STANDINGS: Archive2026Player[] = [
  {
    "rank": 1,
    "name": "Luke Daly",
    "nickname": "The Duke",
    "gamesPlayed": 11,
    "wins": 2,
    "points": 78,
    "rebuys": 3,
    "addOns": 11,
    "cashPaid": 250,
    "winnings": 290,
    "profit": 40,
    "bonusChips": 39000,
    "knockOuts": 12,
    "winPercentage": 18.2,
    "avgFinish": 4,
    "rival": "Liam Duxbury",
    "bullied": "Georgina Wearing"
  },
  {
    "rank": 2,
    "name": "Liam Duxbury",
    "nickname": "The Shark",
    "gamesPlayed": 11,
    "wins": 3,
    "points": 71,
    "rebuys": 1,
    "addOns": 11,
    "cashPaid": 230,
    "winnings": 390,
    "profit": 160,
    "bonusChips": 35500,
    "knockOuts": 21,
    "winPercentage": 27.3,
    "avgFinish": 4,
    "rival": "Edward Wearing",
    "bullied": "Edward Wearing"
  },
  {
    "rank": 3,
    "name": "Edward Wearing",
    "nickname": "The Bounty",
    "gamesPlayed": 11,
    "wins": 1,
    "points": 66,
    "rebuys": 0,
    "addOns": 11,
    "cashPaid": 220,
    "winnings": 290,
    "profit": 70,
    "bonusChips": 33000,
    "knockOuts": 10,
    "winPercentage": 9.1,
    "avgFinish": 4,
    "rival": "Diddy Dave",
    "bullied": "Georgina Wearing"
  },
  {
    "rank": 4,
    "name": "Dave Blackburn",
    "nickname": "The Professor",
    "gamesPlayed": 7,
    "wins": 3,
    "points": 54,
    "rebuys": 5,
    "addOns": 7,
    "cashPaid": 190,
    "winnings": 190,
    "profit": 0,
    "bonusChips": 27000,
    "knockOuts": 14,
    "winPercentage": 42.9,
    "avgFinish": 5,
    "rival": "Liam Duxbury",
    "bullied": "Liam Duxbury"
  },
  {
    "rank": 5,
    "name": "Georgina Wearing",
    "nickname": "The Queen",
    "gamesPlayed": 11,
    "wins": 0,
    "points": 48,
    "rebuys": 0,
    "addOns": 11,
    "cashPaid": 220,
    "winnings": 110,
    "profit": -110,
    "bonusChips": 24000,
    "knockOuts": 3,
    "winPercentage": 0,
    "avgFinish": 4,
    "rival": "Edward Wearing",
    "bullied": "Chris Daly"
  },
  {
    "rank": 6,
    "name": "Chris Daly",
    "nickname": "The Wildcard",
    "gamesPlayed": 7,
    "wins": 1,
    "points": 40,
    "rebuys": 3,
    "addOns": 7,
    "cashPaid": 170,
    "winnings": 170,
    "profit": 0,
    "bonusChips": 20000,
    "knockOuts": 7,
    "winPercentage": 14.3,
    "avgFinish": 3,
    "rival": "Liam Duxbury",
    "bullied": "Liam Duxbury"
  },
  {
    "rank": 7,
    "name": "Nathen Benson",
    "nickname": "Big Stack",
    "gamesPlayed": 8,
    "wins": 0,
    "points": 36,
    "rebuys": 1,
    "addOns": 8,
    "cashPaid": 170,
    "winnings": 80,
    "profit": -90,
    "bonusChips": 18000,
    "knockOuts": 5,
    "winPercentage": 0,
    "avgFinish": 5,
    "rival": "Dave Blackburn",
    "bullied": "Dave Taylor"
  },
  {
    "rank": 8,
    "name": "Dave Taylor",
    "nickname": "The Ace",
    "gamesPlayed": 9,
    "wins": 0,
    "points": 24,
    "rebuys": 1,
    "addOns": 9,
    "cashPaid": 190,
    "winnings": 60,
    "profit": -130,
    "bonusChips": 12000,
    "knockOuts": 4,
    "winPercentage": 0,
    "avgFinish": 6,
    "rival": "Dave Blackburn",
    "bullied": "Liam Duxbury"
  },
  {
    "rank": 9,
    "name": "Daniel Horne",
    "nickname": "The Joker",
    "gamesPlayed": 3,
    "wins": 1,
    "points": 22,
    "rebuys": 0,
    "addOns": 2,
    "cashPaid": 50,
    "winnings": 90,
    "profit": 40,
    "bonusChips": 11000,
    "knockOuts": 5,
    "winPercentage": 33.3,
    "avgFinish": 4,
    "rival": "Edward Wearing",
    "bullied": "Edward Wearing"
  },
  {
    "rank": 10,
    "name": "Darren Daly",
    "nickname": "Double D",
    "gamesPlayed": 1,
    "wins": 0,
    "points": 4,
    "rebuys": 0,
    "addOns": 1,
    "cashPaid": 20,
    "winnings": 0,
    "profit": -20,
    "bonusChips": 2000,
    "knockOuts": 0,
    "winPercentage": 0,
    "avgFinish": 3,
    "rival": "Liam Duxbury",
    "bullied": "Edward Wearing"
  },
  {
    "rank": 11,
    "name": "Stephen Flood",
    "nickname": "The Flash",
    "gamesPlayed": 0,
    "wins": 0,
    "points": 0,
    "rebuys": 0,
    "addOns": 0,
    "cashPaid": 0,
    "winnings": 0,
    "profit": 0,
    "bonusChips": 0,
    "knockOuts": 0,
    "winPercentage": 0,
    "avgFinish": 0,
    "rival": "Edward Wearing",
    "bullied": "Edward Wearing"
  }
];

export const ARCHIVE_2026_GAMES: Archive2026Game[] = [
  {
    "gameNum": 1,
    "date": "Saturday, January 24, 2026",
    "title": "The Shark Strikes First",
    "prizePot": 180,
    "sidePot": 20,
    "high": "Liam opened 2026 with a £110 statement win over a 9-player table, while Georgina grabbed an opening-night podium.",
    "low": "Eddy bubbled in 4th with £0, while Daniel Horne (9th), Nathen (8th), and Dave Taylor (7th) exited early.",
    "results": [
      {
        "place": 1,
        "name": "Liam Duxbury",
        "winnings": 110,
        "sheetPts": 11
      },
      {
        "place": 2,
        "name": "Luke Daly",
        "winnings": 50,
        "sheetPts": 7
      },
      {
        "place": 3,
        "name": "Georgina Wearing",
        "winnings": 20,
        "sheetPts": 5
      },
      {
        "place": 4,
        "name": "Edward Wearing",
        "winnings": 0,
        "sheetPts": 4
      },
      {
        "place": 5,
        "name": "Darren Daly",
        "winnings": 0,
        "sheetPts": 3
      },
      {
        "place": 6,
        "name": "Chris Daly",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 7,
        "name": "Dave Taylor",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 8,
        "name": "Nathen Benson",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 9,
        "name": "Daniel Horne",
        "winnings": 0,
        "sheetPts": 0
      }
    ]
  },
  {
    "gameNum": 2,
    "date": "Saturday, February 21, 2026",
    "title": "Daly Dynasty & Pocket Fives",
    "prizePot": 150,
    "sidePot": 10,
    "high": "Chris \"The Wildcard\" swept the £100 pot with a humble pair of fives; Georgina logged back-to-back podiums.",
    "low": "Leader Liam suffered two brutal river bad beats (including a cracked full house) to finish dead last in 7th.",
    "results": [
      {
        "place": 1,
        "name": "Chris Daly",
        "winnings": 100,
        "sheetPts": 11
      },
      {
        "place": 2,
        "name": "Georgina Wearing",
        "winnings": 40,
        "sheetPts": 7
      },
      {
        "place": 3,
        "name": "Edward Wearing",
        "winnings": 0,
        "sheetPts": 5
      },
      {
        "place": 4,
        "name": "Luke Daly",
        "winnings": 0,
        "sheetPts": 4
      },
      {
        "place": 5,
        "name": "Daniel Horne",
        "winnings": 0,
        "sheetPts": 3
      },
      {
        "place": 6,
        "name": "Dave Taylor",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 7,
        "name": "Liam Duxbury",
        "winnings": 0,
        "sheetPts": 0
      }
    ]
  },
  {
    "gameNum": 3,
    "date": "Saturday, March 21, 2026",
    "title": "Horne's Pre-Flop Blitz",
    "prizePot": 130,
    "sidePot": 10,
    "high": "Daniel Horne unleashed a pre-flop all-in double-KO on Eddy & Chris; Nathen rallied from 5k; Georgina hit 3 straight podiums.",
    "low": "Luke woke up to pocket Aces yet still finished stone-cold last in 7th.",
    "results": [
      {
        "place": 1,
        "name": "Daniel Horne",
        "winnings": 90,
        "sheetPts": 11
      },
      {
        "place": 2,
        "name": "Georgina Wearing",
        "winnings": 30,
        "sheetPts": 7
      },
      {
        "place": 3,
        "name": "Liam Duxbury",
        "winnings": 0,
        "sheetPts": 5
      },
      {
        "place": 4,
        "name": "Nathen Benson",
        "winnings": 0,
        "sheetPts": 4
      },
      {
        "place": 5,
        "name": "Edward Wearing",
        "winnings": 0,
        "sheetPts": 3
      },
      {
        "place": 6,
        "name": "Chris Daly",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 7,
        "name": "Luke Daly",
        "winnings": 0,
        "sheetPts": 0
      }
    ]
  },
  {
    "gameNum": 4,
    "date": "Saturday, May 02, 2026",
    "title": "Eddy Breaks His Duck",
    "prizePot": 120,
    "sidePot": 10,
    "high": "Edward Wearing finally clinched his maiden 2026 title in a 5-player shootout, with Georgina bringing trademark table chaos.",
    "low": "Last-minute bailouts (Dave Taylor & Nathen moving house) shrank the table to 5 players.",
    "results": [
      {
        "place": 1,
        "name": "Edward Wearing",
        "winnings": 80,
        "sheetPts": 11
      },
      {
        "place": 2,
        "name": "Liam Duxbury",
        "winnings": 30,
        "sheetPts": 7
      },
      {
        "place": 3,
        "name": "Chris Daly",
        "winnings": 0,
        "sheetPts": 5
      },
      {
        "place": 4,
        "name": "Luke Daly",
        "winnings": 0,
        "sheetPts": 4
      },
      {
        "place": 5,
        "name": "Georgina Wearing",
        "winnings": 0,
        "sheetPts": 3
      }
    ]
  },
  {
    "gameNum": 5,
    "date": "Saturday, May 30, 2026",
    "title": "Blind Luck & Straight Flushes",
    "prizePot": 170,
    "sidePot": 20,
    "high": "Dave Taylor scooped a 300k pot with a Straight Flush; Nathen shoved all-in completely blind and won; Liam took win #2.",
    "low": "Debutant Dave Blackburn & Luke Daly were both busted before Blind Level 2 even ended.",
    "results": [
      {
        "place": 1,
        "name": "Liam Duxbury",
        "winnings": 70,
        "sheetPts": 11
      },
      {
        "place": 2,
        "name": "Dave Taylor",
        "winnings": 60,
        "sheetPts": 7
      },
      {
        "place": 3,
        "name": "Edward Wearing",
        "winnings": 20,
        "sheetPts": 5
      },
      {
        "place": 4,
        "name": "Nathen Benson",
        "winnings": 0,
        "sheetPts": 4
      },
      {
        "place": 5,
        "name": "Luke Daly",
        "winnings": 0,
        "sheetPts": 3
      },
      {
        "place": 6,
        "name": "Georgina Wearing",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 7,
        "name": "Dave Blackburn",
        "winnings": 0,
        "sheetPts": 0
      }
    ]
  },
  {
    "gameNum": 6,
    "date": "Saturday, June 27, 2026",
    "title": "Blackburn's Lazarus Act",
    "prizePot": 170,
    "sidePot": 20,
    "high": "Eddy cracked Luke's pocket Aces on Hand 1 with Jacks; Dave Blackburn rebought and rose from the grave to win £90 in his 2nd game.",
    "low": "Runaway leader Liam crashed out dead last in 7th place.",
    "results": [
      {
        "place": 1,
        "name": "Dave Blackburn",
        "winnings": 90,
        "sheetPts": 11
      },
      {
        "place": 2,
        "name": "Edward Wearing",
        "winnings": 40,
        "sheetPts": 7
      },
      {
        "place": 3,
        "name": "Georgina Wearing",
        "winnings": 20,
        "sheetPts": 5
      },
      {
        "place": 4,
        "name": "Nathen Benson",
        "winnings": 0,
        "sheetPts": 4
      },
      {
        "place": 5,
        "name": "Luke Daly",
        "winnings": 0,
        "sheetPts": 3
      },
      {
        "place": 6,
        "name": "Dave Taylor",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 7,
        "name": "Liam Duxbury",
        "winnings": 0,
        "sheetPts": 0
      }
    ]
  },
  {
    "gameNum": 7,
    "date": "Saturday, August 22, 2026",
    "title": "7-2 Heroics & Back-to-Back",
    "prizePot": 150,
    "sidePot": 10,
    "high": "Down to a single 5k chip, Dave Blackburn rivered a 10♥ straight to go back-to-back; Luke flopped trips with 7-2; Liam hit a double-KO.",
    "low": "Georgina spent 20 minutes counting her chip mountain only to meekly fold; Eddy finished 7th.",
    "results": [
      {
        "place": 1,
        "name": "Dave Blackburn",
        "winnings": 100,
        "sheetPts": 11
      },
      {
        "place": 2,
        "name": "Luke Daly",
        "winnings": 40,
        "sheetPts": 7
      },
      {
        "place": 3,
        "name": "Liam Duxbury",
        "winnings": 0,
        "sheetPts": 5
      },
      {
        "place": 4,
        "name": "Dave Taylor",
        "winnings": 0,
        "sheetPts": 4
      },
      {
        "place": 5,
        "name": "Chris Daly",
        "winnings": 0,
        "sheetPts": 3
      },
      {
        "place": 6,
        "name": "Georgina Wearing",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 7,
        "name": "Edward Wearing",
        "winnings": 0,
        "sheetPts": 0
      }
    ]
  },
  {
    "gameNum": 8,
    "date": "Saturday, October 03, 2026",
    "title": "River Royalty & Board Blunders",
    "prizePot": 180,
    "sidePot": 20,
    "high": "Luke finally grabbed his first 2026 win! Earlier, Eddy hit a river J♦ Straight Flush with K3 to crack Chris's flush.",
    "low": "Dave Taylor finished 8th after arguing \"top 5 cards win\" while missing two pair beating one pair.",
    "results": [
      {
        "place": 1,
        "name": "Luke Daly",
        "winnings": 100,
        "sheetPts": 11
      },
      {
        "place": 2,
        "name": "Chris Daly",
        "winnings": 40,
        "sheetPts": 7
      },
      {
        "place": 3,
        "name": "Edward Wearing",
        "winnings": 20,
        "sheetPts": 5
      },
      {
        "place": 4,
        "name": "Nathen Benson",
        "winnings": 0,
        "sheetPts": 4
      },
      {
        "place": 5,
        "name": "Georgina Wearing",
        "winnings": 0,
        "sheetPts": 3
      },
      {
        "place": 6,
        "name": "Liam Duxbury",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 7,
        "name": "Dave Blackburn",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 8,
        "name": "Dave Taylor",
        "winnings": 0,
        "sheetPts": 0
      }
    ]
  },
  {
    "gameNum": 9,
    "date": "Saturday, October 24, 2026",
    "title": "The Duke's Double & 4 Jacks",
    "prizePot": 220,
    "sidePot": 20,
    "high": "Biggest regular-season pot (£220)! Luke went back-to-back by rivering a flush vs Eddy's Aces; Nathen hit Four Jacks to finish 2nd (£80).",
    "low": "Eddy left reeling from the Aces suckout; Liam (8th) & Dave Blackburn (9th) exited early.",
    "results": [
      {
        "place": 1,
        "name": "Luke Daly",
        "winnings": 100,
        "sheetPts": 11
      },
      {
        "place": 2,
        "name": "Nathen Benson",
        "winnings": 80,
        "sheetPts": 7
      },
      {
        "place": 3,
        "name": "Edward Wearing",
        "winnings": 20,
        "sheetPts": 5
      },
      {
        "place": 6,
        "name": "Georgina Wearing",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 7,
        "name": "Dave Taylor",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 8,
        "name": "Liam Duxbury",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 9,
        "name": "Dave Blackburn",
        "winnings": 0,
        "sheetPts": 0
      }
    ]
  },
  {
    "gameNum": 10,
    "date": "Saturday, November 28, 2026",
    "title": "Quad Kings & Early Coolers",
    "prizePot": 180,
    "sidePot": 20,
    "high": "Dave Blackburn hit Quad Kings to claim his 3rd title of 2026, while Luke locked in the #1 Regular Season seed.",
    "low": "Eddy's pocket Queens ran straight into pocket Aces for a brutal 9th-place exit.",
    "results": [
      {
        "place": 1,
        "name": "Dave Blackburn",
        "winnings": 0,
        "sheetPts": 11
      },
      {
        "place": 3,
        "name": "Luke Daly",
        "winnings": 0,
        "sheetPts": 5
      },
      {
        "place": 4,
        "name": "Georgina Wearing",
        "winnings": 0,
        "sheetPts": 4
      },
      {
        "place": 6,
        "name": "Dave Taylor",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 7,
        "name": "Liam Duxbury",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 8,
        "name": "Nathen Benson",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 9,
        "name": "Edward Wearing",
        "winnings": 0,
        "sheetPts": 0
      }
    ]
  },
  {
    "gameNum": 11,
    "date": "Saturday, December 19, 2026",
    "title": "The £320 Christmas Grand Final",
    "prizePot": 320,
    "sidePot": 0,
    "high": "Liam Duxbury chopped the £320 final pot with Eddy for £180 to win the Grand Final; Nathen's blind shove vs Eddy produced the 5-10 Vegas Mirror-Match!",
    "low": "Luke (5th) got scolded by Chris for being glued to his phone; Dave Taylor left with a single 1k chip (7th); Dave Blackburn busted 8th.",
    "results": [
      {
        "place": 1,
        "name": "Liam Duxbury",
        "winnings": 180,
        "sheetPts": 0
      },
      {
        "place": 2,
        "name": "Edward Wearing",
        "winnings": 110,
        "sheetPts": 0
      },
      {
        "place": 3,
        "name": "Chris Daly",
        "winnings": 30,
        "sheetPts": 0
      },
      {
        "place": 4,
        "name": "Nathen Benson",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 5,
        "name": "Luke Daly",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 6,
        "name": "Georgina Wearing",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 7,
        "name": "Dave Taylor",
        "winnings": 0,
        "sheetPts": 0
      },
      {
        "place": 8,
        "name": "Dave Blackburn",
        "winnings": 0,
        "sheetPts": 0
      }
    ]
  }
];

export const ARCHIVE_2026_GAZETTE: Archive2026Gazette[] = [
  {
    "id": 1,
    "episode": "Episode 2",
    "title": "\"The Flop\"",
    "date": "2026-02-24",
    "winner": "Chris Daly",
    "content": "**Daly Dynasty Rises as Duxbury's Dominance Dented!**\n\nThe felt was hot at last night's E.P.T. showdown, with nines flashing more frequently than a high roller's credit card. But despite the ubiquitous presence of the number nine, it was the humble five that decided destinies!\n\nIn a brutal twist, league leader Liam Duxbury (1st, 19pts) found himself on the receiving end of *two* gut-wrenching bad beats, his full house cruelly outdrawn on the river. Even his consistent snacking couldn't digest such a devastating exit! Shortly after, Luke Daly (2nd, 18pts) and Jim both saw their chips vanish, falling prey to treacherous pocket fives.\n\nYet, from the ashes of ambition, rose Chris D (3rd, 16pts)! With a poetic twist of fate, he coolly swept the pot, securing victory with just a pair of fives. The leaderboard is tighter than a royal flush, and with Chris Daly surging, Duxbury’s top spot looks decidedly less comfortable."
  },
  {
    "id": 2,
    "episode": "Episode 3",
    "title": "\"The Flop\"",
    "date": "2026-03-22",
    "winner": "Daniel Horne",
    "content": "**E.P.T. GAZEТТЕ EXCLUSIVE: TABLE SHAKERS & DREAM WAKERS!**\n\nThe felt was practically sizzling, and the stakes were rocketing higher than a satellite orbit at last night's E.P.T. Gazette showdown! Nathen Benson, precariously clinging to 7th place with a frosty (£-40) profit, miraculously clawed his way back from a perilous 5k chip deficit, proving there's still a flicker of life in this cutthroat league. Across the table, the poker gods, ever capricious, clearly smiled upon Luke Daly. Currently holding 4th position despite being (£-20) down, Daly awoke to the dream hand – a glorious pair of pocket Aces, surely destined for a monstrous pot.\n\nBut the night's most brutal, table-rattling action erupted from the ever-aggressive Daniel Horne. \"The Finisher\" Horne, eyeing Liam Duxbury's top spot from his formidable 3rd-place perch and healthy (£40) profit, unleashed a pre-flop all-in barrage. In a single, audacious move, he sent both Edward Wearing (5th, (£-60) poorer) and Chris Daly (6th, albeit (£30) up) crashing out. The leaderboard just got bloodier!"
  },
  {
    "id": 3,
    "episode": "Episode 4",
    "title": "\"The Flop\"",
    "date": "2026-05-03",
    "winner": "Edward Wearing",
    "content": "The E.P.T. Gazette reports from a night of unexpected twists! What was billed as a high-stakes showdown began with pre-game drama as Dave Taylor (9th) bailed last-minute and Nathen Benson (7th) prioritised moving house over poker glory, leaving a compact field of just five determined players.\n\nDespite the sparse attendance, the felt was electric. Georgina Wearing (3rd, £10 profit), ever the enigma, was reportedly \"lubricated\" throughout, her festive spirit adding an unpredictable wildcard to every hand. However, the headlines belong to her brother, Edward Wearing (2nd)! After a season of grinding and a lean £0 profit, Eddy *finally* secured his inaugural win of the season! This pivotal victory sees him close the gap on formidable league leader Liam Duxbury (1st, 36pts), injecting vital momentum into his campaign. Can Eddy maintain this winning streak, or was it a one-off? The E.P.T. Gazette will be watching!"
  },
  {
    "id": 4,
    "episode": "Episode 5",
    "title": "\"The Flop\"",
    "date": "2026-05-31",
    "winner": "Liam Duxbury",
    "content": "**THE E.P.T. GAZETTE: BLIND LUCK & STRAIGHT FLUSHES**\n\nChaos reigned supreme at the tables this week as the league delivered another masterclass in high-stakes absurdity. Newcomer David 'Diddy' made his highly anticipated debut, finishing in a modest seventh place. In a breathless, brutal start, both Diddy and third placed Luke Daly were ruthlessly knocked out before the second blind level had even finished. Talk about a rapid departure!\n\nHowever, the real magic belonged to seventh placed Dave Taylor. Taylor channelled his inner poker legend to scoop a monstrous 300,000 chip pot with an elusive straight flush, leaving his opponents in absolute ruin. \n\nNot to be outdone in the drama department, eighth placed Nathen Benson, desperately clinging to survival, shoved his stack all in completely blind. Incredibly, the gods smiled upon his sheer madness, and he won the hand to stay alive and fight another day. It’s not logic; it’s just another wild, unpredictable night in this poker league."
  },
  {
    "id": 5,
    "episode": "Episode 6",
    "title": "\"The Flop\"",
    "date": "2026-06-22",
    "winner": "Dave Blackburn",
    "content": "**THE E.P.T. GAZETTE**\n\nChaos reigned at the E.P.T. tables this week, proving that in this league, death is merely a temporary inconvenience. \n\nThe drama ignited instantly on Hand 1. Title-chaser Edward Wearing committed absolute highway robbery, cracking Luke Daly’s pristine pocket Aces with Jacks to send Daly packing. But thanks to the magic of the rebuy, the dead walked; Luke resurrected, later busting Dave Blackburn with Ace-King. \n\nThe night’s biggest shockwave, however, belonged to league titan Liam Duxbury. The runaway leader suffered a severe bout of mortality, finishing dead last for the first time this season. \n\nWith the king dethroned, the door swung wide open. Despite his earlier trip to the rail, guest star Dave Blackburn pulled off the ultimate Lazarus act. In just his second league appearance, Blackburn rose from the grave to conquer the field and claim a stunning, chaotic victory. Guard your chips, veterans; the newcomers are hungry."
  },
  {
    "id": 6,
    "episode": "Episode 7",
    "title": "\"The Flop\"",
    "date": "2026-08-25",
    "winner": "Dave Blackburn",
    "content": "**THE E.P.T. GAZETTE: CHAOS, MIRACLES, AND SEVEN-DEUCE HEROICS**\n\nAnother night of unadulterated madness saw fourth-placed Georgina Wearing burn twenty excruciating minutes meticulously counting her chip mountain, only to meekly fold. Pure theater.\n\nThe drama escalated when Chris Daly reduced Dave Blackburn to a solitary 5k chip with an Ace-Three straight. But Dave refused to die, surviving an all-in pre-flop shove by conjuring a miracle straight on the river courtesy of the ten of hearts. \n\nInevitably, the reaper came calling. Runaway league leader Liam Duxbury padded his ruthless knockout tally, executing a brutal double-KO to send both Chris and Georgina crashing to the rail. \n\nNot to be outdone, third-placed Luke Daly defied poker theory itself. Clinging on for survival, Luke risked it all with the infamous 7-2, flopped trips, and scooped a monster pot to stay alive. \n\nLiam tightens his iron grip at the top, but the lunacy behind him rages on."
  },
  {
    "id": 7,
    "episode": "Episode 8",
    "title": "\"The Flop\"",
    "date": "2026-10-04",
    "winner": "Luke Daly",
    "content": "**E.P.T. Gazette: River Card Royalty & Board Blunders!**\n\nAnother electrifying night at the tables saw leaderboard regular Edward Wearing (3rd, 54pts) pull off a miracle! Going all-in with a humble K3, Edward hit a straight on the turn. Not to be outdone, Chris Daly (5th, 37pts) called, hitting a flush that looked destined to snatch the pot. But the poker gods intervened: Edward *then* got a straight flush, hitting the J of diamonds on the river for a truly jaw-dropping reversal!\n\nMeanwhile, the drama wasn't always high-stakes strategy. Poor Dave Taylor (9th, 21pts) struggled to read the board, proclaiming that the top 5 cards win – hilariously missing that two pair was clearly beating one pair. Ouch!\n\nAmidst the chaos and confusion, Luke Daly (2nd, 58pts) finally secured his *first* win of the season, a much-deserved triumph that keeps the pressure firmly on current leader Liam Duxbury. The race for the E.P.T. crown intensifies!"
  },
  {
    "id": 8,
    "episode": "Episode 9",
    "title": "\"The Flop\"",
    "date": "2026-10-25",
    "winner": "Luke Daly",
    "content": "**EPT GAZEtte: Felt Burns as Daly Dominates, Wearing Reels From Brutal Beat!**\n\nThe felt was hot at last night's E.P.T. showdown, welcoming fresh faces Linda Benson (wife of our own Nathen) and Elliott Stirzaker to the cutthroat tables. But newcomer nerves soon turned to high drama!\n\n**Edward \"Eddy\" Wearing (3rd place)** drew first blood, sending **Nathen Benson (7th place)** packing in the *very first hand* with a ruthless full house. However, Nathen's rollercoaster night wasn't over; he swiftly rebought, turning the tables to eliminate poor Elliott with a monster four Jacks!\n\nYet the true spectacle came when **Luke Daly (1st place)**, our reigning points leader, went all-in pre-flop against Eddy. Eddy confidently tabled pocket Aces, a seeming lock! But in a classic, heart-stopping suckout, Luke snatched victory by hitting a crucial flush on the river! This colossal pot ensures Luke tightens his grip at the top, leaving Eddy reeling from the brutal beat. The E.P.T. just got spicier!"
  },
  {
    "id": 9,
    "episode": "Episode 10",
    "title": "\"The Flop\"",
    "date": "2026-11-29",
    "winner": "Dave Blackburn",
    "content": "**E.P.T. SHOCKER: TOP CONTENDER CRUSHED EARLY!**\n\nThe felt burned bright last night at The E.P.T. Gazette tables, delivering a brutal blow to one of our top contenders right out of the gate! In a stunning turn of events, **Edward 'Eddy' Wearing**, currently holding down the #3 spot with a respectable 64 points, saw his night end before it truly began. The whispers went around the table as Eddy pushed all-in, confident with his pocket Queens – only to be utterly crushed by Lind, who coolly revealed pocket Aces. A classic cooler, sending the 9-KO titan to an early exit in 9th place.\n\nBut the drama didn't stop there! Not to be outdone, **Dave Blackburn**, ranked #4 with 53 points and a killer 14 knockouts already this season, proved why he's one to watch. Blackburn dealt a devastating blow, hitting an improbable quad Kings to send Amy packing. This isn't just poker, folks; it's a gladiatorial arena where fortunes are made and shattered in a single hand!"
  },
  {
    "id": 10,
    "episode": "Grand Final",
    "title": "Christmas Special",
    "date": "2026-12-21",
    "winner": "Liam Duxbury",
    "content": "Welcome back to the felt, poker degenerates, for another chaotic night at *The E.P.T. Gazette* league tables! \n\nThe dealer’s thumb was clearly stuck on Jacks and Kings all evening, delivering flop heartbreak while league leader Luke Daly (77pts) spent more time glued to his phone than his stack—prompting a very public scolding from Chris Daly. Meanwhile, Dave Taylor’s desperate all-in against Luke went so terribly, he was left clinging to life with a pathetic single 1k chip. Ouch. \n\nLater, Nathen Benson decided poker is a game of pure psychic warfare, shoving all-in *blind*—only to watch Eddy Wearing make the call and flip the exact same cards. Talk about a Vegas mirror-match! \n\nWhen the dust finally settled, serial executioner Liam Duxbury (second in the standings with 18 KOs) chopped the final pot with Edward Wearing, securing the lion's share of the spoils. Another masterclass in felt-top robbery!"
  }
];

export const ARCHIVE_2026_PHOTOS = [
  { src: '/images/2026/liamTrophy.jpg', title: 'Grand Final Champion', caption: 'Liam "The Shark" Duxbury lifting the £320 E.P.T. 2026 Grand Final trophy & cash box.' },
  { src: '/images/2026/trophyBox.jpg', title: 'The £320 Prize Box', caption: 'The E.P.T. 2026 Grand Final trophy and cash pot waiting under the Christmas tree.' },
  { src: '/images/2026/groupTable.jpg', title: 'Grand Final Night Crew', caption: 'Christmas jumpers, Peroni, Scrumpy Jack, and one final showdown for the 2026 crown.' },
  { src: '/images/2026/mirrorMatch.jpg', title: 'Vegas Mirror-Match', caption: 'Game 11: Nathen shoved blind with 5♣ 10♦ only for Eddy to call with 5♥ 10♠!' },
  { src: '/images/2026/oct3Board.jpg', title: 'Oct 3 Straight Flush Board', caption: 'Game 8: The Q♠ 10♦ 9♦ J♠ K♦ board caught on camera with the 3/10 clipboard.' },
  { src: '/images/2026/quadKings.jpg', title: 'November Kings Carnage', caption: 'Game 10: Kings raining down on the felt during Dave Blackburn\'s 3rd title run.' },
  { src: '/images/2026/badBeat.jpg', title: 'Peak E.P.T. Bad Beat', caption: 'When the river turns your monster hand to dust and your mate cannot stop grinning.' },
  { src: '/images/2026/thumbsUp.jpg', title: 'Festive Table Vibes', caption: 'Double thumbs-up and big stacks during the winter stretch.' },
];

export const ARCHIVE_2026_AWARDS = [
  {
    category: 'The Grim Reaper',
    winner: 'Liam Duxbury',
    stat: '21 Knockouts (1.91/game)',
    description: '7 scalps clear of the rest of the field across 11 brutal nights.',
    image: '/images/final/award_grim_reaper.jpg',
  },
  {
    category: 'The High Roller',
    winner: 'Liam Duxbury',
    stat: '+£160 Net Profit (£390 Won)',
    description: 'Capped off the year with a £180 Grand Final payday.',
    image: '/images/final/award_high_roller.jpg',
  },
  {
    category: 'The Brick Wall',
    winner: 'Edward & Georgina Wearing',
    stat: '11/11 Games · 0 Rebuys',
    description: 'Iron discipline all season long — Eddy banked +£70 for 3rd overall.',
    image: '/images/final/award_brick_wall.jpg',
  },
  {
    category: 'The ATM Sponsor',
    winner: 'Dave Blackburn',
    stat: '5 Rebuys in 7 Games',
    description: 'Still won 3 titles (42.9% win rate) to finish dead even at £0!',
    image: '/images/final/award_atm_sponsor.jpg',
  },
  {
    category: 'The Blood Feud',
    winner: 'Liam Duxbury vs. Luke Daly',
    stat: '4 Eliminations',
    description: 'The Shark knocked out the #1 seed 4 times across 2026.',
    image: '/images/final/award_blood_feud.jpg',
  },
  {
    category: 'Wildest Hands of 2026',
    winner: 'The E.P.T. Deck',
    stat: '2 Straight Flushes & 2 Quads',
    description: "Eddy & Dave T's Straight Flushes, Nathen's 4 Jacks, and Blackburn's Quad Kings.",
    image: '/images/final/award_river_rat.jpg',
  },
];
