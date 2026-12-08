const leagueData = {
  league: {
    name: "The Dispersed Charlotte League",
    tagline: "League history, standings, stats, and records",
    roles: [
      { title: "Commissioner", name: "Lou Zampetti" },
      { title: "Director of Tomfoolery", name: "Pat Conway" },
      { title: "Director of the Director of Tomfoolery", name: "Nick Swan" },
      { title: "Media Director", name: "Eli Clevenger" },
      { title: "Former Comissioner", name: "Min Hartmann"}
    ]
  },

  currentSeason: {
    year: 2026,
    summary: "Thirteen weeks, 65 wins, 65 losses, and exactly four teams left standing. Here is where the DCL landed heading into the playoffs.\n\nThe Juggernaut: All You Need is Love. Carolyn wins the No. 1 seed with a league-high 1,845.91 points, an 88–29 all-play record, and the biggest blowout of the year (61.57 points in Week 9). She also carries the best title odds at 28 percent, which is what happens when you outscore the whole league and then still have to listen to everyone say it was luck.\n\nThe Heater: Ruble Incognitus. Max enters the bracket as the No. 2 seed on a four-game winning streak, with the season's top score (186.25 in Week 10) and 1,782.73 points overall. Jahmyr Gibbs has piled up 347.90 points by himself. If you're one of the other three teams, start checking the matchup history and hoping.\n\nThe Fraud Watch: Howie Dewitt and Jimmy Hanes. Eli grabbed the No. 3 seed with the stingiest defense in the league (1,522.40 points against) and the lowest scoring total of the four playoff teams, which is either elite efficiency or a very well-timed accident. Reid's Jimmy Hanes was 6–1 in October, went 2–4 the rest of the way, and slid from first to fourth. He has still made the field, so he gets to pretend that was part of the plan.\n\nThe Crime Scene: Min Livergirll. Min finished 7–6 with the third-most points in the league and is still sitting at home, which is a tough way to learn that fantasy football doesn't care about moral victories. The only comfort is a power ranking that says Min was the third-best team in the league. That's about as helpful as a participation ribbon.\n\nThe Rest of Us: Mrs Hartmann closed with three straight wins and climbed from 10th to 6th, just in time for it to mean nothing. Q-Tip lost four in a row to finish 6–7. The Better Swan and Kung Fu Lou both finished 5–8, with the commissioner's team dropping its last three, and The SwanFather finished 4–9 with the most points allowed in the league. Congratulations to the four teams still alive. Everyone else is now officially in the heckling business.",
      standings: [
      { place: 1, team: "All You Need is Love", manager: "Carolyn", wins: 8, losses: 5, pointsFor: 1845.91, pointsAgainst: 1728.43 },
      { place: 2, team: "Ruble Incognitus", manager: "Max", wins: 8, losses: 5, pointsFor: 1782.73, pointsAgainst: 1632.44 },
      { place: 3, team: "Howie Dewitt", manager: "Eli", wins: 8, losses: 5, pointsFor: 1605.74, pointsAgainst: 1522.40 },
      { place: 4, team: "Jimmy Hanes", manager: "Reid", wins: 8, losses: 5, pointsFor: 1708.13, pointsAgainst: 1674.22 },
      { place: 5, team: "Min Livergirll", manager: "Min", wins: 7, losses: 6, pointsFor: 1765.98, pointsAgainst: 1705.3 },
      { place: 6, team: "Mrs Hartmann", manager: "Pat", wins: 6, losses: 7, pointsFor: 1506.98, pointsAgainst: 1581.00 },
      { place: 7, team: "Q-Tip", manager: "Kvonte", wins: 6, losses: 7, pointsFor: 1564.35, pointsAgainst: 1653.81 },
      { place: 8, team: "The Better Swan", manager: "Kacie", wins: 5, losses: 8, pointsFor: 1573.15, pointsAgainst: 1667.68 },
      { place: 9, team: "Kung Fu Lou", manager: "Lou", wins: 5, losses: 8, pointsFor: 1601.64, pointsAgainst: 1615.69 },
      { place: 10, team: "The SwanFather", manager: "Nick", wins: 4, losses: 9, pointsFor: 1565.29, pointsAgainst: 1738.93 }
    ],
    teamStats: [
      { team: "Kung Fu Lou", manager: "Lou", averageScore: 123.20, last3Average: 102.46, averageOpponent: 124.28, differential: -14.05, weeklyEarnings: "$60", streak: "L3" },
      { team: "Q-Tip", manager: "Kvonte", averageScore: 120.33, last3Average: 115.54, averageOpponent: 127.22, differential: -89.46, weeklyEarnings: "$30", streak: "L4" },
      { team: "Mrs Hartmann", manager: "Pat", averageScore: 115.92, last3Average: 136.94, averageOpponent: 121.62, differential: -74.02, weeklyEarnings: "$0", streak: "W3" },
      { team: "Howie Dewitt", manager: "Eli", averageScore: 123.52, last3Average: 111.98, averageOpponent: 117.11, differential: 83.34, weeklyEarnings: "$30", streak: "L1" },
      { team: "Min Livergirll", manager: "Min", averageScore: 135.84, last3Average: 147.61, averageOpponent: 131.18, differential: 60.68, weeklyEarnings: "$60", streak: "W2" },
      { team: "The Better Swan", manager: "Kacie", averageScore: 121.01, last3Average: 142.12, averageOpponent: 128.28, differential: -94.53, weeklyEarnings: "$0", streak: "L1" },
      { team: "Ruble Incognitus", manager: "Max", averageScore: 137.13, last3Average: 145.23, averageOpponent: 125.57, differential: 150.29, weeklyEarnings: "$120", streak: "W4" },
      { team: "All You Need is Love", manager: "Carolyn", averageScore: 141.99, last3Average: 133.21, averageOpponent: 132.96, differential: 117.48, weeklyEarnings: "$90", streak: "W1" },
      { team: "The SwanFather", manager: "Nick", averageScore: 120.41, last3Average: 117.04, averageOpponent: 133.76, differential: -173.64, weeklyEarnings: "$0", streak: "W1" },
      { team: "Jimmy Hanes", manager: "Reid", averageScore: 131.39, last3Average: 117.99, averageOpponent: 128.79, differential: 33.91, weeklyEarnings: "$0", streak: "L2" }
    ],
    powerRankings: [
      { rank: 1, team: "All You Need is Love", tier: 1, score: 6105.70, record: "8-5", streak: "W1", change: 0 },
      { rank: 2, team: "Ruble Incognitus", tier: 2, score: 5622.46, record: "8-5", streak: "W4", change: 3 },
      { rank: 3, team: "Min Livergirll", tier: 2, score: 5569.63, record: "7-6", streak: "W2", change: -1 },
      { rank: 4, team: "Jimmy Hanes", tier: 2, score: 5255.78, record: "8-5", streak: "L2", change: -1 },
      { rank: 5, team: "Howie Dewitt", tier: 3, score: 4817.22, record: "8-5", streak: "L1", change: 1 },
      { rank: 6, team: "Kung Fu Lou", tier: 4, score: 4681.72, record: "5-8", streak: "L3", change: -2 },
      { rank: 7, team: "Q-Tip", tier: 4, score: 4572.72, record: "6-7", streak: "L4", change: 0 },
      { rank: 8, team: "Mrs Hartmann", tier: 4, score: 4289.10, record: "6-7", streak: "W3", change: 1 },
      { rank: 9, team: "The Better Swan", tier: 4, score: 4235.40, record: "5-8", streak: "L1", change: 1 },
      { rank: 10, team: "The SwanFather", tier: 4, score: 4214.24, record: "4-9", streak: "W1", change: -2 }
    ],
    playoffPicture: [
      { seed: 1, team: "All You Need is Love", manager: "Carolyn", status: "Clinched Seed" },
      { seed: 2, team: "Ruble Incognitus", manager: "Max", status: "Clinched Seed" },
      { seed: 3, team: "Howie Dewitt", manager: "Eli", status: "Clinched Seed" },
      { seed: 4, team: "Jimmy Hanes", manager: "Reid", status: "Clinched Seed" }
    ],
    playoffOdds: [
      { team: "Kung Fu Lou", makePlayoffs: 0, winTitle: 0, missPlayoffs: 100 },
      { team: "Q-Tip", makePlayoffs: 0, winTitle: 0, missPlayoffs: 100 },
      { team: "Mrs Hartmann", makePlayoffs: 0, winTitle: 0, missPlayoffs: 100 },
      { team: "Howie Dewitt", makePlayoffs: 100, winTitle: 25, missPlayoffs: 0 },
      { team: "Min Livergirll", makePlayoffs: 0, winTitle: 0, missPlayoffs: 100 },
      { team: "The Better Swan", makePlayoffs: 0, winTitle: 0, missPlayoffs: 100 },
      { team: "Ruble Incognitus", makePlayoffs: 100, winTitle: 22, missPlayoffs: 0 },
      { team: "All You Need is Love", makePlayoffs: 100, winTitle: 28, missPlayoffs: 0 },
      { team: "The SwanFather", makePlayoffs: 0, winTitle: 0, missPlayoffs: 100 },
      { team: "Jimmy Hanes", makePlayoffs: 100, winTitle: 25, missPlayoffs: 0 }
    ],
    weeklyStandingsHistory: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8", "Week 9", "Week 10", "Week 11", "Week 12", "Week 13"],
      teams: [
        { team: "Kung Fu Lou", places: [10, 8, 8, 9, 9, 7, 7, 6, 7, 6, 6, 7, 9] },
        { team: "Q-Tip", places: [5, 2, 2, 3, 3, 3, 3, 3, 2, 3, 4, 6, 7] },
        { team: "Mrs Hartmann", places: [3, 6, 9, 8, 8, 9, 9, 9, 10, 10, 9, 9, 6] },
        { team: "Howie Dewitt", places: [4, 7, 4, 6, 5, 4, 4, 5, 4, 4, 3, 1, 3] },
        { team: "Min Livergirll", places: [6, 3, 5, 4, 6, 6, 5, 7, 5, 7, 7, 5, 5] },
        { team: "The Better Swan", places: [9, 10, 10, 10, 10, 10, 10, 10, 9, 9, 8, 8, 8] },
        { team: "Ruble Incognitus", places: [1, 5, 6, 5, 4, 5, 6, 4, 6, 5, 5, 4, 2] },
        { team: "All You Need is Love", places: [8, 4, 3, 1, 1, 2, 2, 2, 1, 2, 2, 3, 1] },
        { team: "The SwanFather", places: [7, 9, 7, 7, 7, 8, 8, 8, 8, 8, 10, 10, 10] },
        { team: "Jimmy Hanes", places: [2, 1, 1, 2, 2, 1, 1, 1, 3, 1, 1, 2, 4] }
      ]
    },
    allPlay: [
      { team: "Kung Fu Lou", wins: 60, losses: 57 },
      { team: "Q-Tip", wins: 50, losses: 67 },
      { team: "Mrs Hartmann", wins: 36, losses: 81 },
      { team: "Howie Dewitt", wins: 56, losses: 61 },
      { team: "Min Livergirll", wins: 69, losses: 48 },
      { team: "The Better Swan", wins: 48, losses: 69 },
      { team: "Ruble Incognitus", wins: 75, losses: 42 },
      { team: "All You Need is Love", wins: 88, losses: 29 },
      { team: "The SwanFather", wins: 46, losses: 71 },
      { team: "Jimmy Hanes", wins: 57, losses: 60 }
    ],
    recordBook: [
      { label: "Most Points (Week)", holder: "Ruble Incognitus", value: "186.25", note: "Week 10" },
      { label: "Biggest Win (Week)", holder: "All You Need is Love", value: "61.57", note: "Week 9" },
      { label: "Highest Scoring Player (Week)", holder: "Ruble Incognitus", value: "49.70", note: "Jahmyr Gibbs" },
      { label: "Best Record", holder: "Carolyn, Max, Eli, Reid", value: "8-5", note: ""},
      { label: "Most Points", holder: "All You Need is Love", value: "1845.91", note: ""},
      { label: "Highest Scoring Player (Season)", holder: "Ruble Incognitus", value: "347.90", note: "Jahmyr Gibbs" }
    ]
  },

  seasons: [
    {
      year: 2025,
      champion: "Ruble Incognitus",
      runnerUp: "All You Need is Love",
      summary: "Fill in season summary.",
      finalStandings: [
        { place: 1, team: "Ruble Incognitus", manager: "Max", winnings: "$960" },
        { place: 2, team: "All You Need is Love", manager: "Carolyn", winnings: "$375" },
        { place: 3, team: "Howie Dewitt", manager: "Eli", winnings: "$240" },
        { place: 4, team: "The Better Swan", manager: "Kacie", winnings: "$135" },
        { place: 5, team: "The SwanFather", manager: "Nick", winnings: "$90" },
        { place: 6, team: "Q-Tip", manager: "Kvonte", winnings: "$0" },
        { place: 7, team: "Kung Fu Lou", manager: "Lou", winnings: "$60" },
        { place: 8, team: "Min Livergirll", manager: "Min", winnings: "$90" },   
        { place: 9, team: "I'm a Reidtard", manager: "Reid", winnings: "$30" },
        { place: 10, team: "Florida Man", manager: "Pat", winnings: "$30" }
      ],
      teamStats: [
        { manager: "Lou", team: "Kung Fu Lou", wins: 5, losses: 8, allPlayWins: "TBD", allPlayLosses: "TBD", averageScore: 123.12, averageOpponent: 125.47, differential: -2.35, weeklyEarnings: "$60" },
        { manager: "Kvonte", team: "Q-Tip", wins: 6, losses: 7, allPlayWins: "TBD", allPlayLosses: "TBD", averageScore: 120.32, averageOpponent: 124.76, differential: -4.44, weeklyEarnings: "$0" },
        { manager: "Pat", team: "Florida Man", wins: 4, losses: 9, allPlayWins: "TBD", allPlayLosses: "TBD", averageScore: 114.54, averageOpponent: 133.80, differential: -19.26, weeklyEarnings: "$30" },
        { manager: "Eli", team: "Howie Dewitt", wins: 8, losses: 5, allPlayWins: "TBD", allPlayLosses: "TBD", averageScore: 130.94, averageOpponent: 117.02, differential: 13.91, weeklyEarnings: "$90" },
        { manager: "Min", team: "Min Livergirll", wins: 7, losses: 6, allPlayWins: "TBD", allPlayLosses: "TBD", averageScore: 129.43, averageOpponent: 138.03, differential: -8.60, weeklyEarnings: "$90" },
        { manager: "Kacie", team: "The Better Swan", wins: 7, losses: 6, allPlayWins: "TBD", allPlayLosses: "TBD", averageScore: 125.48, averageOpponent: 126.30, differential: -0.82, weeklyEarnings: "$60" },
        { manager: "Max", team: "Ruble Incognitus", wins: 9, losses: 4, allPlayWins: "TBD", allPlayLosses: "TBD", averageScore: 137.63, averageOpponent: 121.28, differential: 16.36, weeklyEarnings: "$60" },
        { manager: "Carolyn", team: "All You Need is Love", wins: 9, losses: 4, allPlayWins: "TBD", allPlayLosses: "TBD", averageScore: 126.96, averageOpponent: 115.61, differential: 11.35, weeklyEarnings: "$0" },
        { manager: "Nick", team: "The SwanFather", wins: 5, losses: 8, allPlayWins: "TBD", allPlayLosses: "TBD", averageScore: 130.37, averageOpponent: 118.16, differential: 12.21, weeklyEarnings: "$90" },
        { manager: "Reid", team: "I'm a Reidtard", wins: 5, losses: 8, allPlayWins: "TBD", allPlayLosses: "TBD", averageScore: 120.83, averageOpponent: 133.23, differential: -12.40, weeklyEarnings: "$30" }
      ],
      averageScoreChart: {
  teams: [
    { team: "Kung Fu Lou", averageScore: 123.12 },
    { team: "Q-Tip", averageScore: 120.32 },
    { team: "Florida Man", averageScore: 114.54 },
    { team: "Howie Dewitt", averageScore: 130.94 },
    { team: "Min Livergirll", averageScore: 129.43 },
    { team: "The Better Swan", averageScore: 125.48 },
    { team: "Ruble Incognitus", averageScore: 137.63 },
    { team: "All You Need is Love", averageScore: 126.96 },
    { team: "The SwanFather", averageScore: 130.37 },
    { team: "I'm a Reidtard", averageScore: 120.83 }
  ]
},
      allPlay: [
        { team: "Kung Fu Lou", wins: "TBD", losses: "TBD" },
        { team: "Q-Tip", wins: "TBD", losses: "TBD" },
        { team: "Florida Man", wins: "TBD", losses: "TBD" },
        { team: "Howie Dewitt", wins: "TBD", losses: "TBD" },
        { team: "Min Livergirll", wins: "TBD", losses: "TBD" },
        { team: "The Better Swan", wins: "TBD", losses: "TBD" },
        { team: "Ruble Incognitus", wins: "TBD", losses: "TBD" },
        { team: "All You Need is Love", wins: "TBD", losses: "TBD" },
        { team: "The SwanFather", wins: "TBD", losses: "TBD" },
        { team: "I'm a Reidtard", wins: "TBD", losses: "TBD" }
      ],
      recordBook: [
        { label: "Most Points (Week)", holder: "Ruble Incognitus", value: "199.70", note: "Week 10" },
        { label: "Biggest Win (Week)", holder: "The Better Swan", value: "95.95", note: "Week 8 vs Florida Man" },
        { label: "Highest Scoring Player (Week)", holder: "Ruble Incognitus", value: "54.65", note: "Jahmry Gibbs" },
        { label: "Best Record (Regular Season)", holder: "Ruble Incognitus and All You Need is Love", value: "9 Wins" },
        { label: "Most Points (Regular Season)", holder: "Ruble Incognitus", value: "1781.42" },
        { label: "Highest Scoring Player (Season)", holder: "Florida Man", value: "396.62", note: "Josh Allen" }
      ]
    },

    {
      year: 2024,
      champion: "TBD",
      runnerUp: "TBD",
      summary: "Fill in season summary.",
      finalStandings: [],
      teamStats: [],
      weeklyPoints: { labels: [], teams: [] },
      allPlay: [],
      recordBook: []
    },

    {
      year: 2023,
      champion: "TBD",
      runnerUp: "TBD",
      summary: "Fill in season summary.",
      finalStandings: [],
      teamStats: [],
      weeklyPoints: { labels: [], teams: [] },
      allPlay: [],
      recordBook: []
    },

    {
      year: 2022,
      champion: "TBD",
      runnerUp: "TBD",
      summary: "Fill in season summary.",
      finalStandings: [],
      teamStats: [],
      weeklyPoints: { labels: [], teams: [] },
      allPlay: [],
      recordBook: []
    },

    {
      year: 2021,
      champion: "TBD",
      runnerUp: "TBD",
      summary: "Fill in season summary.",
      finalStandings: [],
      teamStats: [],
      weeklyPoints: { labels: [], teams: [] },
      allPlay: [],
      recordBook: []
    },

    {
      year: 2020,
      champion: "TBD",
      runnerUp: "TBD",
      summary: "Fill in season summary.",
      finalStandings: [],
      teamStats: [],
      weeklyPoints: { labels: [], teams: [] },
      allPlay: [],
      recordBook: []
    }
  ],

  allTime: {
    franchiseRecords: [
      { manager: "Nick", wins: 71, losses: 57, titles: 3, playoffAppearances: 5 },
      { manager: "Kvonte", wins: 70, losses: 58, titles: 2, playoffAppearances: 5 },
      { manager: "Max", wins: 64, losses: 64, titles: 2, playoffAppearances: 5 },
      { manager: "Min", wins: 75, losses: 52, titles: 1, playoffAppearances: 5 },
      { manager: "Lou", wins: 67, losses: 61, titles: 1, playoffAppearances: 6 },
      { manager: "Eli", wins: 61, losses: 67, titles: 1, playoffAppearances: 6 },
      { manager: "Reid", wins: 49, losses: 66, titles: 0, playoffAppearances: 3 },
      { manager: "Pat", wins: 45, losses: 70, titles: 0, playoffAppearances: 2 },
      { manager: "Kacie", wins: 26, losses: 27, titles: 0, playoffAppearances: 2 },
      { manager: "Carolyn", wins: 26, losses: 25, titles: 0, playoffAppearances: 1 },
      { manager: "Logan", wins: 11, losses: 15, titles: 0, playoffAppearances: 0 }
    ],
    headToHead: [
      { managerA: "Lou", managerB: "Nick", winsA: 0, winsB: 0 }
    ]
  },

  franchises: [
    { slug: "carolyn", manager: "Carolyn", currentTeamName: "All You Need is Love", bio: "Previously known as Cobb Salad." },
    { slug: "eli", manager: "Eli", currentTeamName: "Howie Dewitt", bio: "Previously known as Bonnie and Clyde; Mahomes Alone II, lost in KC; No place like Mahomes; Pepperoni Butterfly; Dollary Clump." },
    { slug: "kacie", manager: "Kacie", currentTeamName: "The Better Swan", bio: "Previously co-manager of We're good Once..AGAIN; We were good Once; TemporaREID." },
    { slug: "kvonte", manager: "Kvonte", currentTeamName: "Q-Tip", bio: "Previously known as A Nightmare on Bonnie Lane 2; We were good Once; #METOO STOP RAPE; No Stat Corrections; The Nightman Cometh. Previously co-manager of We're good Once..AGAIN; We were good Once." },
    { slug: "lou", manager: "Lou", currentTeamName: "Kung Fu Lou", bio: "Previously known as Todd GURRRLLEEEEEYYY; Va Jay Jay's Smelly Cuntler; The Dayman." },
    { slug: "max", manager: "Max", currentTeamName: "Ruble Incognitus", bio: "Previously known as Paulie Walnuts; The Pheonix." },
    { slug: "min", manager: "Min", currentTeamName: "Min Livergirll", bio: "Previously known as Kendrick Llama." },
    { slug: "nick", manager: "Nick", currentTeamName: "The SwanFather", bio: "Previously known as Tearible Stones; Prison Mike; ( o Y o ); Macklemore and Ryan Lewis." },
    { slug: "pat", manager: "Pat", currentTeamName: "Mrs Hartmann", bio: "Previously known as Florida Man; Leather Helmet; Lou and Eli's Scraps; Team Conway." },
    { slug: "reid", manager: "Reid", currentTeamName: "Jimmy Hanes", bio: "Previously known as I'm a Reidtard; Zanzi DOG; Blue Eyes White Dragon. Previously co-manager of TemporaREID aka Kried." }
  ]
};
