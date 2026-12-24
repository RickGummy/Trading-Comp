// All site copy lives here. Placeholder content — edit freely.

export const site = {
  club: "Traders at Michigan",
  short: "TAM",
  name: "TAM Trading Competition",
  season: "Spring 2027",
  date: "April 10–11, 2027",
  location: "Ann Arbor, Michigan",
  tagline: "Markets, games, and a little bit of nerve.",
  applyDeadline: "March 14, 2027",

  nav: [
    { label: "About", href: "/#about" },
    { label: "Format", href: "/#format" },
    { label: "Timeline", href: "/#timeline" },
    { label: "FAQ", href: "/#faq" },
  ],

  about: {
    title: "About the competition",
    body: [
      "The TAM Trading Competition is a two-day event run by Traders at Michigan. Teams of students trade against each other — and against us — in a series of games built around market making, estimation, and fast decisions under uncertainty.",
      "No finance background needed. If you like puzzles, probability, or just thinking quickly, you will do well here.",
    ],
    stats: [
      { value: "200", label: "traders" },
      { value: "2", label: "days" },
      { value: "5", label: "games" },
    ],
  },

  format: [
    {
      n: "01",
      title: "Market making",
      body: "Quote two-sided markets on questions with uncertain answers. Tight spreads earn edge; bad ones get picked off.",
    },
    {
      n: "02",
      title: "Estimation rounds",
      body: "Fermi-style questions with confidence intervals. Calibration matters as much as being right.",
    },
    {
      n: "03",
      title: "Order book games",
      body: "A live simulated exchange. Read the flow, manage inventory, and keep your risk in check.",
    },
    {
      n: "04",
      title: "Final table",
      body: "Top teams trade head-to-head in front of the room for the title and the prizes.",
    },
  ],

  timeline: [
    { date: "Jan 20", title: "Applications open" },
    { date: "Mar 14", title: "Applications close", note: "11:59 PM ET" },
    { date: "Mar 21", title: "Decisions released" },
    { date: "Apr 10", title: "Day one — practice rounds & games" },
    { date: "Apr 11", title: "Day two — finals & awards" },
  ],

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
      q: "Do I need a team?",
      a: "No. You can apply solo or with up to three teammates. Solo applicants are matched into teams before the event.",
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
