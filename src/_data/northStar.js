// Content for the hidden development plan page at /north-star/ ("My North Star").
// Edit the text here; the layout lives in src/north-star.njk and src/css/north-star.css.
// Writing rules (Core DNA): British English, no contractions in written text
// (exceptions: "let's" and quoted speech), plain words, no CV-speak.
// Text marked with <strong> is highlighted on the page.

module.exports = {
  version: "Version 4",
  date: "December 2026",
  nextReview: "January 2027",

  hero: {
    title: "My North Star",
    tagline: "Where I am, where I am going, and how you can help me get there.",
  },

  intro: {
    heading: "Hi, I am Reimund!",
    paragraphs: [
      "I am an HR Business Partner, and I believe HR done properly is a business competence. I am German, London has been home since 2018, and a piece of my heart has stayed in Hong Kong since 2014. That is why global, multicultural teams fascinate me.",
      "My mission is to show that HR is a real business discipline with a direct effect on performance, when people who know the craft do it. I support people so they can be their best selves at work, with a true \"come as you are\" approach.",
    ],
    dreamLead: "My ultimate dream? A world where the old phrase",
    dreamQuote: "\"HR is not your friend\"",
    dreamEnd: "no longer exists, and people and business thrive together.",
    outside: "Outside work: brand-new dad since September 2026, golfer, keen cook, and never far from a game controller.",
  },

  // The four values, as agreed in the Core DNA (stance line + why it matters to me)
  values: [
    {
      name: "Honesty",
      icon: "speech",
      stance: "Straight talk is the fastest route to trust.",
      text: "Direct communication is efficient communication. In my experience, people handle a hard truth far better than silence, half-truths or being kept in the dark, so I would rather say the difficult thing early and clearly. Honest does not mean harsh. I speak my mind with integrity and respect, and I care about how my words land. Trust is built in the open, and it builds faster when nobody has to guess.",
    },
    {
      name: "Courage",
      icon: "flag",
      stance: "Better a pioneer than a caretaker of \"how we've always done it\".",
      text: "\"We've always done it this way\" is not a strategy. I would rather explore: new ways of working, new tools, new answers to old HR problems, data and AI included. Being a pioneer means being brave enough to get things wrong and learn from it. It does not mean throwing away what works. The best ideas usually combine proven methods with fresh thinking, and the wisdom of peers and mentors.",
    },
    {
      name: "Kindness",
      icon: "heart",
      stance: "Assume good intent. Come as you are.",
      text: "A CPO I worked with always said \"assume good intent\", and it stuck with me. \"Come as you are\" means everyone should be able to be themselves at work and feel heard, respected and supported. I talk eye to eye with everyone, whatever their level. And kindness is not being a pushover: I assume good intent, and I still check the facts.",
    },
    {
      name: "Craft",
      icon: "compass",
      stance: "HR is a business discipline, not a personality trait.",
      text: "Being good with people is a great start, but it is not the job. HR done properly means knowing employment law, reading the data, understanding the P&L and making decisions that hold up, the same standard we would expect from Finance or Legal. That is how HR protects people and drives performance at the same time. It is also why I keep learning: a discipline has standards, and standards rise.",
    },
  ],

  journey: {
    numbers: [
      { value: "~10", label: "years in HR" },
      { value: "7", label: "companies" },
      { value: "4", label: "regions" },
      { value: "1", label: "constant: people and business", accent: true },
    ],
    chapters: [
      { company: "Vodafone", role: "Recruiter", text: "Started in talent acquisition at Vodafone" },
      { company: "toom Baumarkt", role: "HR Assistant", text: "Core HR and payroll for 14,000+ employees in SAP" },
      { company: "Gilead Sciences", role: "HR Shared Services Associate", text: "HR services and payroll across 5 European markets; ServiceNow SME" },
      { company: "Peloton", role: "People Generalist, Germany", text: "Scaled the German business from 60 to almost 260 people in a year as its sole HR contact" },
      { company: "Activision Blizzard", role: "HR Business Partner", text: "300-person EMEA remit through the Microsoft / Xbox integration" },
      { company: "Teads", role: "People & Culture Business Partner", text: "~160 people globally; headcount budget owner; AI champion for the global P&C team" },
      { company: "Taboola", role: "HR Business Partner – EMEA", text: "October 2026 to today: EMEA remit across Corporate, Commercial and Tech; introduced global Respect at Work training and an EU Pay Transparency request process", current: true },
    ],
  },

  ready: {
    subtitle: "Already operating at senior level",
    highlights: [
      { figure: "60→260", glow: "gold", title: "Scaling from zero", text: "Took Peloton Germany from <strong>60 to almost 260</strong> employees in a year as sole HR contact, building the workflows and processes that made that growth possible." },
      { figure: "300", figureNote: "· 60 roles", glow: "coral", title: "Integration & restructuring", text: "Partnered a <strong>300-person</strong> EMEA population through the Xbox integration, including <strong>60 redundancies</strong>: one of the hardest things HR does, and one that has to be done well and with humanity." },
      { figure: "~160", glow: "violet", title: "Commercial & budget ownership", text: "Managed the headcount budget for <strong>~160 people</strong> globally, finding the money when the business needed it." },
      { title: "Better promotion decisions", text: "Designed a talent scorecard for an EMEA leadership team that combined performance, potential (9-box), pay positioning and more, so promotion decisions were made on the full picture." },
      { title: "Data & AI", text: "Built an HR analytics dashboard from scratch, and championed AI adoption across a global P&C team." },
      { title: "Global", text: "Partnered leaders across EMEA, North America, LATAM and APAC." },
    ],
    nextLevelTitle: "What the next level asks of me",
    nextLevel: [
      { label: "Formal line management", target: "pillar-1", colour: "gold" },
      { label: "Deeper financial fluency", target: "pillar-2", colour: "coral" },
      { label: "A recognised spike", target: "pillar-3", colour: "rose" },
      { label: "Consistent influence at executive level", target: "pillar-4", colour: "violet" },
    ],
  },

  roadmap: [
    { when: "Now · 2026–27", role: "HR Business Partner", text: "Prove senior scope, take on people leadership, build my spike, and start building APAC depth from London." },
    { when: "Next · by end of 2027", role: "Senior HR Business Partner" },
    { when: "Then · 2028–2030", role: "People Director / Head of People", text: "Including a chapter on the ground in APAC." },
    { when: "North Star · ~2035", role: "Chief People Officer", text: "Trusted to make big, impactful decisions across the full HR remit: commercially minded, and always for people and business together.", star: true },
  ],

  pillars: [
    {
      id: "pillar-1", number: 1, colour: "gold", title: "Leading People",
      why: "You cannot lead an HR function without having led people.",
      done: [
        "Led the EMEA Disability Network (6 people, 2 years)",
        "De facto managed an HR Coordinator (Peloton) and an HR Advisor (Activision Blizzard)",
        "Leadership and management training at Peloton and Activision Blizzard",
      ],
      next: [
        "Formally mentor a junior HR colleague, with agreed goals, by January 2027",
        "Put my hand up to own the next junior hire or intern in the team",
        "A monthly 1:1 with myself: progress, roadblocks, honest feedback",
      ],
      measures: [
        "A mentee with goals in place by Q1 2027",
        "A direct report or formal people-lead responsibility by end of 2027",
      ],
      resource: { author: "Julie Zhuo", title: "The Making of a Manager" },
    },
    {
      id: "pillar-2", number: 2, colour: "coral", title: "Commercial & Strategic Acumen",
      why: "CPOs earn their seat by speaking the language of the business.",
      done: [
        "Partnered commercial leaders across global client groups",
        "Owned a headcount budget for ~160 roles",
      ],
      next: [
        "Complete a Finance for Non-Finance course by March 2027",
        "A quarterly P&L walkthrough with a Finance partner",
        "Join one commercial team meeting or business review per quarter as a \"fly on the wall\"",
        "Volunteer for the next org design project",
      ],
      measures: [
        "I can explain my client group's P&L and how people decisions move it",
        "I have contributed to an org design proposal by mid-2027",
      ],
      resource: { author: "A. G. Lafley & Roger L. Martin", title: "Playing to Win" },
    },
    {
      id: "pillar-3", number: 3, colour: "rose", title: "My Spike: HR Transformation through Data & AI", spike: true,
      why: "The next generation of CPOs will be the ones who reinvent how HR works, not just run it.",
      done: [
        "Built an HR analytics dashboard from scratch",
        "Designed a multi-factor talent scorecard for leadership promotion decisions",
        "AI champion for a global P&C team",
        "Built a full HR-systems transformation business case for a newly appointed CPO (~1,700 employees, 20+ countries)",
      ],
      next: [
        "Deliver one AI-enabled workflow improvement with measurable time saved",
        "Bring one data-driven people insight to my client group leaders every quarter",
        "Complete the Wharton People Analytics course (Coursera) by Q2 2027",
        "Share what I learn publicly: a post, a talk or a write-up",
      ],
      measures: [
        "Hours saved or a decision changed, in numbers",
        "People come to me for this without being asked",
      ],
      resource: { author: "Cole Nussbaumer Knaflic", title: "Storytelling with Data" },
    },
    {
      id: "pillar-4", number: 4, colour: "violet", title: "Decision Making & Executive Influence",
      why: "Good recommendations only matter if they land with senior leaders.",
      done: [
        "Moved my decision-making from instinct to data",
        "Partnered directly with C-suite leaders on key decisions",
      ],
      next: [
        "Take one data-backed recommendation to senior leadership every half-year, and ask for feedback afterwards",
        "Find a mentor at VP People or CPO level by Q1 2027",
        "Learn which HR KPIs matter in which situation from someone who truly masters people analytics",
      ],
      measures: [
        "Recommendations adopted",
        "A senior mentor in place",
      ],
      resource: { author: "Kim Scott", title: "Radical Candor" },
    },
  ],

  horizon: {
    quote: "\"I intend to spend a chapter of my career working on the ground in APAC, ideally before the end of 2030.\"",
    why: [
      { title: "A heart connection", text: "I lived in Hong Kong in 2014, and it never really left me." },
      { title: "Completing the global picture", text: "I have partnered every region from European hubs; now I want to work inside a major non-Western commercial hub." },
      { title: "A cultural deep dive", text: "Testing \"come as you are\" in a completely different business and social environment." },
      { title: "CPO readiness", text: "It is the experience that makes me a better partner to any global executive team." },
    ],
    how: [
      { stage: "Now, from London", items: ["APAC-facing projects and client groups", "Learn APAC compensation and employment landscapes", "Build a network of HR professionals in Hong Kong and across APAC"] },
      { stage: "Next", items: ["Business travel and short-term assignments"] },
      { stage: "Then", items: ["Relocation, when the role and the timing are right for the business and my family"], star: true },
    ],
  },

  help: [
    { who: "If you are my manager:", colour: "gold", text: "Stretch my scope. Give me honest feedback against senior-level expectations. Let's put a progression conversation in the diary for around July 2027, and open doors to APAC-facing work." },
    { who: "If you are a mentor:", colour: "coral", text: "Challenge my thinking, and introduce me to people in people analytics, HR transformation and APAC." },
    { who: "If you are anyone else:", colour: "violet", text: "Tell me where I fall short, or just grab a coffee with me. I love meeting new people." },
  ],

  alive: {
    text: "This plan is a living document: I review it every quarter and update it here.",
  },
};
