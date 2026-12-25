// All site copy lives here. Placeholder content — edit freely.

export const site = {
  club: "Traders at Michigan",
  short: "TAM",
  name: "TAM Trading Competition",
  season: "Spring 2027",
  date: "March 20–21, 2027",
  location: "Ann Arbor, Michigan",
  tagline: "Markets, games, and a little bit of nerve.",
  applyDeadline: "February 27, 2027",

  email: "tradersatmichigan@umich.edu",
  edition: "4th annual",

  nav: [
    { label: "About", id: "about" },
    { label: "Games", id: "games" },
    { label: "Timeline", id: "timeline" },
    { label: "Sponsors", id: "sponsors" },
    { label: "FAQ", id: "faq" },
  ],

  about: {
    body: [
      "Quant trading keeps its secrets, so plenty of students never find out whether it's for them. Traders at Michigan started in an East Quad basement in 2023 to change that.",
      "The competition is the biggest thing we do. Students from around the country come to Ann Arbor for two days of trading games we design and build ourselves. You don't need a finance background. If you like puzzles, probability or thinking quickly, you'll fit in.",
    ],
    // Prize money is the 2026 figure. Update once 2027 is confirmed.
    facts: [
      { value: "2 days", label: "of games in Ann Arbor" },
      { value: "$5,000", label: "in prizes last year" },
      { value: "100%", label: "of games built in-house" },
    ],
  },

  format: [
    {
      title: "Trade",
      body: "Play our proprietary games across both days, all for points.",
    },
    {
      title: "Meet",
      body: "Talk to people from the firms that sponsor us, at events and mini-games through the weekend.",
    },
    {
      title: "Win",
      body: "Prizes go to the top traders, with a few awards for the best single trades of the weekend.",
    },
  ],

  // Listed on tradersatmichigan.com, one array per row. Confirm before launch.
  // Logos are die-cut sticker images; width and height are their size on the page.
  sponsors: [
    [
      { name: "Citadel", url: "https://www.citadel.com", logo: "/sponsors/citadel.webp", width: 270, height: 53 },
      { name: "Jane Street", url: "https://www.janestreet.com", logo: "/sponsors/jane-street.webp", width: 257, height: 85 },
      { name: "Optiver", url: "https://www.optiver.com", logo: "/sponsors/optiver.webp", width: 247, height: 73 },
    ],
    [
      { name: "Five Rings", url: "https://fiverings.com", logo: "/sponsors/five-rings.webp", width: 172, height: 109 },
      { name: "Susquehanna", url: "https://sig.com", logo: "/sponsors/susquehanna.webp", width: 237, height: 41 },
      { name: "Old Mission", url: "https://www.oldmissioncapital.com", logo: "/sponsors/old-mission.webp", width: 173, height: 70 },
      { name: "All Options", url: "https://www.alloptions-international.com", logo: "/sponsors/all-options.webp", width: 192, height: 58 },
      { name: "DRW", url: "https://www.drw.com", logo: "/sponsors/drw.webp", width: 127, height: 58 },
    ],
    [
      { name: "Hudson River Trading", url: "https://www.hudsonrivertrading.com", logo: "/sponsors/hrt.webp", width: 133, height: 87 },
      { name: "D. E. Shaw", url: "https://www.deshaw.com", logo: "/sponsors/de-shaw.webp", width: 192, height: 59 },
    ],
  ],

  // Placeholder dates — confirm later.
  timeline: [
    { date: "Jan 15", title: "Applications open" },
    { date: "Feb 27", title: "Applications close", note: "11:59 PM ET" },
    { date: "Mar 6", title: "Decisions released" },
    { date: "Mar 20", title: "Day one — sponsor events & trading games" },
    { date: "Mar 21", title: "Day two — final games & awards" },
  ],

  problem: {
    text: "Roll a fair die and get paid its face value in dollars. You may reroll once, but must keep the second roll. What's a fair price?",
    answer: "$4.25",
  },

  faq: [
    {
      q: "Who can apply?",
      a: "Any current undergraduate or graduate student. You don't need to be at Michigan, and you don't need prior trading experience.",
    },
    {
      q: "Is there a cost?",
      a: "No. The competition is free, and food is provided both days.",
    },
    {
      q: "Is travel covered?",
      a: "Last year we reimbursed some travel and lodging. We'll share the 2027 details with accepted applicants.",
    },
    {
      q: "Do I need a team?",
      a: "No. Everyone applies and competes as an individual.",
    },
    {
      q: "How should I prepare?",
      a: "Brush up on probability and expected value, and practice mental math. We'll share a short prep guide with accepted applicants.",
    },
    {
      q: "Can I apply more than once?",
      a: "No. Each Google account can submit one application, so take your time before you hit submit.",
    },
  ],

  apply: {
    title: "Apply to compete",
    intro:
      "Sign in with Google to start your application. It takes about ten minutes, and you can only submit once.",
    years: ["Freshman", "Sophomore", "Junior", "Senior", "Graduate"],
    experience: [
      "None — I'm new to this",
      "Some — I've played around",
      "A lot — competitions or internships",
    ],
    questions: [
      {
        id: "why",
        label: "Why do you want to compete?",
        hint: "A few sentences is plenty.",
      },
      {
        id: "puzzle",
        label: "Tell us about a problem you enjoyed solving.",
        hint: "Math, games, code — anything counts.",
      },
    ],
  },
} as const;

export type Site = typeof site;
