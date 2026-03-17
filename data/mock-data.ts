export type JobStatus = "Applied" | "OA" | "Interview" | "Rejected" | "Offer" | "Ghosted" | "Pending";

export const currentUser = {
  name: "Allan",
  role: "Agentic Systems Builder",
  timezone: "EAT",
  streakDays: 14,
};

export const dashboardMetrics = [
  { label: "Active Applications", value: "18", delta: "+4 this week", trend: "up" },
  { label: "New Opportunities", value: "27", delta: "+11 in 24h", trend: "up" },
  { label: "Savings Progress", value: "72%", delta: "$4,320 / $6,000", trend: "up" },
  { label: "Learning Streak", value: "14 days", delta: "+2 this week", trend: "up" },
  { label: "Pending Follow-ups", value: "6", delta: "2 due today", trend: "neutral" },
  { label: "Weekly Workouts", value: "4 / 5", delta: "1 session left", trend: "neutral" },
] as const;

export const financeTrend = [
  { month: "Oct", income: 4100, savings: 850, expenses: 3250 },
  { month: "Nov", income: 4350, savings: 1120, expenses: 3230 },
  { month: "Dec", income: 4600, savings: 1410, expenses: 3190 },
  { month: "Jan", income: 4950, savings: 1730, expenses: 3220 },
  { month: "Feb", income: 5100, savings: 1980, expenses: 3120 },
  { month: "Mar", income: 5400, savings: 2280, expenses: 3120 },
];

export const jobsPipeline = [
  { stage: "Applied", count: 10, color: "#64748b" },
  { stage: "OA", count: 4, color: "#0ea5e9" },
  { stage: "Interview", count: 3, color: "#22c55e" },
  { stage: "Offer", count: 1, color: "#14b8a6" },
];

export const todaysPriorities = [
  { title: "Follow up with NovaStack recruiter", due: "09:30", tag: "Career" },
  { title: "FastAPI async patterns revision", due: "11:00", tag: "Learning" },
  { title: "Review February spending anomalies", due: "14:15", tag: "Finance" },
  { title: "Strength session: Legs / Shoulders", due: "18:00", tag: "Gym" },
];

export const recentActivity = [
  { title: "Application sent to Orbital AI", context: "Senior AI Engineer", time: "18 min ago" },
  { title: "Savings rate improved", context: "Reached 42% this month", time: "1h ago" },
  { title: "Knowledge sync completed", context: "Added 16 notes from Deep Work", time: "2h ago" },
  { title: "Call with mentor scheduled", context: "Wednesday, 19:00", time: "3h ago" },
];

export const upcomingReminders = [
  { title: "Interview prep block", date: "2026-03-17", detail: "Behavioral + systems design" },
  { title: "Rent payment", date: "2026-03-20", detail: "Auto-pay verification" },
  { title: "Mum birthday gift", date: "2026-03-21", detail: "Order by Thursday" },
];

export const quickActions = [
  { title: "Add Job Application", description: "Log new role and set follow-up" },
  { title: "Plan Learning Sprint", description: "Build this week's roadmap" },
  { title: "Capture Knowledge Note", description: "Save key idea to memory vault" },
  { title: "Create Priority Task", description: "Drop urgent admin item" },
];

export const lifeOpsIntelligence = [
  "Your interview conversion is 17%. Push for 20% by targeting referrals this week.",
  "Spending in tools category is 12% above baseline. Review unused subscriptions.",
  "Best energy window this month: 09:00 to 12:00. Schedule deep work there.",
];

export type JobApplication = {
  id: string;
  company: string;
  role: string;
  dateApplied: string;
  status: JobStatus;
  salaryRange: string;
  nextFollowUp: string;
  notes: string;
  location: string;
};

export const jobApplications: JobApplication[] = [
  {
    id: "APP-1021",
    company: "NovaStack",
    role: "AI Platform Engineer",
    dateApplied: "2026-03-02",
    status: "Interview",
    salaryRange: "$110k - $145k",
    nextFollowUp: "2026-03-18",
    notes: "Strong fit on LangGraph and orchestration.",
    location: "Remote-US",
  },
  {
    id: "APP-1022",
    company: "LatticeFlow",
    role: "LLM Engineer",
    dateApplied: "2026-03-05",
    status: "OA",
    salaryRange: "$95k - $130k",
    nextFollowUp: "2026-03-19",
    notes: "Complete coding challenge by Friday.",
    location: "Hybrid-Nairobi",
  },
  {
    id: "APP-1023",
    company: "Vectora Labs",
    role: "Agentic Systems Developer",
    dateApplied: "2026-03-07",
    status: "Applied",
    salaryRange: "$100k - $135k",
    nextFollowUp: "2026-03-22",
    notes: "Referred by Victor from DevRel meetup.",
    location: "Remote-EU",
  },
  {
    id: "APP-1024",
    company: "CloudPulse",
    role: "Backend AI Engineer",
    dateApplied: "2026-02-25",
    status: "Rejected",
    salaryRange: "$90k - $120k",
    nextFollowUp: "-",
    notes: "Position closed after internal transfer.",
    location: "Remote",
  },
  {
    id: "APP-1025",
    company: "PrimeOrbit",
    role: "Automation Engineer",
    dateApplied: "2026-02-20",
    status: "Ghosted",
    salaryRange: "$85k - $108k",
    nextFollowUp: "2026-03-20",
    notes: "Send one final check-in then archive.",
    location: "Remote-US",
  },
  {
    id: "APP-1026",
    company: "AgentForge",
    role: "AI Engineer",
    dateApplied: "2026-03-01",
    status: "Offer",
    salaryRange: "$120k - $150k",
    nextFollowUp: "2026-03-17",
    notes: "Negotiating relocation support and sign-on.",
    location: "Remote",
  },
];

export const jobAnalytics = [
  { label: "Total Applied", value: 62, delta: "+9 MoM" },
  { label: "Interviews", value: 14, delta: "22% conversion" },
  { label: "Rejections", value: 21, delta: "-6 this month" },
  { label: "Offers", value: 3, delta: "+1 pending" },
];

export type Opportunity = {
  id: string;
  role: string;
  company: string;
  location: string;
  type: "Remote" | "Hybrid";
  salary: string;
  matchScore: number;
  reason: string;
  skills: string[];
};

export const opportunities: Opportunity[] = [
  {
    id: "OP-201",
    role: "AI Infrastructure Engineer",
    company: "Crestline AI",
    location: "Berlin, DE",
    type: "Remote",
    salary: "$118k - $148k",
    matchScore: 93,
    reason: "Strong overlap with FastAPI, orchestration, and Dockerized deployments.",
    skills: ["FastAPI", "Docker", "Postgres", "LLM Ops"],
  },
  {
    id: "OP-202",
    role: "Agent Workflow Developer",
    company: "ArcNova",
    location: "Toronto, CA",
    type: "Hybrid",
    salary: "$102k - $132k",
    matchScore: 88,
    reason: "Requires practical experience with LangGraph and agent evaluation loops.",
    skills: ["Python", "Agents", "Evaluation", "TypeScript"],
  },
  {
    id: "OP-203",
    role: "Backend Engineer, AI Products",
    company: "Northbound",
    location: "Remote-US",
    type: "Remote",
    salary: "$110k - $140k",
    matchScore: 91,
    reason: "Excellent fit for RAG architecture and API-first product mindset.",
    skills: ["RAG", "FastAPI", "Postgres", "Redis"],
  },
  {
    id: "OP-204",
    role: "LLM Platform Associate",
    company: "Polaris Grid",
    location: "Amsterdam, NL",
    type: "Remote",
    salary: "$98k - $121k",
    matchScore: 84,
    reason: "Needs stronger metrics storytelling, otherwise highly aligned.",
    skills: ["Prompting", "Telemetry", "Python", "CI/CD"],
  },
  {
    id: "OP-205",
    role: "Automation Systems Engineer",
    company: "BlueCurrent",
    location: "London, UK",
    type: "Hybrid",
    salary: "$94k - $119k",
    matchScore: 79,
    reason: "Good role expansion into enterprise workflow automations.",
    skills: ["n8n", "TypeScript", "SQL", "API Design"],
  },
  {
    id: "OP-206",
    role: "Senior AI Engineer",
    company: "ThreadWorks",
    location: "Remote-EU",
    type: "Remote",
    salary: "$125k - $165k",
    matchScore: 96,
    reason: "High fit: agent frameworks, backend rigor, and shipping velocity.",
    skills: ["Agents", "FastAPI", "Docker", "MLOps"],
  },
];

export const opportunityGuidance = [
  "Roles with `Remote` and salary above $110k have your highest response rate.",
  "Profiles mentioning evaluation and observability map best to your recent projects.",
  "EU-based companies have shorter decision cycles in your current funnel.",
];

export const financeSummary = [
  { label: "Monthly Income", value: 5400, detail: "+6.2% from Feb" },
  { label: "Monthly Expenses", value: 3120, detail: "-1.5% from Feb" },
  { label: "Net Savings", value: 2280, detail: "+14% month-over-month" },
  { label: "Savings Rate", value: 42, detail: "Target: 45%" },
];

export const incomeVsExpenses = [
  { period: "W1", income: 1200, expenses: 760 },
  { period: "W2", income: 1300, expenses: 810 },
  { period: "W3", income: 1450, expenses: 870 },
  { period: "W4", income: 1450, expenses: 680 },
];

export const spendingByCategory = [
  { name: "Rent", value: 1200 },
  { name: "Food", value: 530 },
  { name: "Transport", value: 210 },
  { name: "Tools", value: 265 },
  { name: "Family", value: 380 },
  { name: "Fitness", value: 135 },
  { name: "Misc", value: 400 },
];

export const goalProjection = [
  { month: "Apr", projected: 4800, goal: 6000 },
  { month: "May", projected: 5150, goal: 6000 },
  { month: "Jun", projected: 5480, goal: 6000 },
  { month: "Jul", projected: 5860, goal: 6000 },
  { month: "Aug", projected: 6220, goal: 6000 },
];

export const transactions = [
  { id: "TX-110", name: "Client Retainer", category: "Income", amount: 1800, date: "2026-03-14" },
  { id: "TX-111", name: "Rent", category: "Housing", amount: -1200, date: "2026-03-01" },
  { id: "TX-112", name: "Render + Vercel", category: "Tools", amount: -98, date: "2026-03-09" },
  { id: "TX-113", name: "Family Support", category: "Family", amount: -250, date: "2026-03-12" },
  { id: "TX-114", name: "Gym Membership", category: "Fitness", amount: -45, date: "2026-03-03" },
  { id: "TX-115", name: "Course Bundle", category: "Career", amount: -120, date: "2026-03-10" },
];

export const financeGoals = [
  { title: "Emergency Fund", current: 5600, target: 9000, cadence: "On track for Sep 2026" },
  { title: "Career Investment Budget", current: 980, target: 1500, cadence: "Use for certifications + books" },
  { title: "Relocation / Freedom Fund", current: 8400, target: 15000, cadence: "Estimated completion in 8 months" },
];

export const knowledgeSources = [
  "Reality Transurfing",
  "Atomic Habits",
  "Deep Work",
  "Trading Notes",
  "Career Notes",
  "Personal Principles",
  "Interview Debriefs",
];

export const suggestedPrompts = [
  "What should I prioritize this week for interview readiness?",
  "Summarize my principles for disciplined execution.",
  "How do I avoid burnout while increasing applications?",
  "Give a decision framework for choosing offers.",
];

export const chatMessages = [
  {
    id: "m1",
    role: "assistant",
    content:
      "Based on your notes, your best leverage is a daily 90-minute deep work block before noon. Use it for one high-value pipeline action.",
    timestamp: "10:01",
  },
  {
    id: "m2",
    role: "user",
    content: "What does my knowledge system say about handling rejection momentum?",
    timestamp: "10:03",
  },
  {
    id: "m3",
    role: "assistant",
    content:
      "Your principles emphasize detachment from outcome and consistency of process. Track volume metrics weekly and treat rejection as routing data.",
    timestamp: "10:04",
  },
];

export const retrievedSources = [
  {
    title: "Atomic Habits - identity-based habits",
    snippet: "Focus on becoming the type of person who ships daily, not just finishing tasks.",
  },
  {
    title: "Career Notes - Q1 strategy",
    snippet: "Referrals outperform cold applications by 3x in interview conversion.",
  },
  {
    title: "Personal Principles - emotional control",
    snippet: "Do not negotiate with moods. Execute your operating rhythm.",
  },
];

export const favoriteKnowledge = [
  { title: "Deep Work", tag: "Focus" },
  { title: "Reality Transurfing", tag: "Mindset" },
  { title: "Systems Design Notes", tag: "Career" },
  { title: "Trading Journal", tag: "Decision quality" },
];

export const learningObjective = "Land a remote AI Engineer / Agentic Systems role";

export const skillGaps = [
  { skill: "FastAPI at scale", progress: 62, priority: "High" },
  { skill: "Agent evaluation loops", progress: 48, priority: "High" },
  { skill: "Docker + deployment workflows", progress: 57, priority: "Medium" },
  { skill: "TypeScript fundamentals", progress: 45, priority: "Medium" },
  { skill: "Postgres optimization", progress: 39, priority: "High" },
];

export const weeklyRoadmap = [
  { day: "Mon", focus: "FastAPI async and background tasks", duration: "2h" },
  { day: "Tue", focus: "RAG chunking + retrieval evaluation", duration: "2h" },
  { day: "Wed", focus: "Dockerizing agent services", duration: "90m" },
  { day: "Thu", focus: "LangGraph orchestration project", duration: "2h" },
  { day: "Fri", focus: "TypeScript API layer basics", duration: "90m" },
  { day: "Sat", focus: "Systems design interview drills", duration: "2h" },
];

export const learningQueue = [
  "Build a mini RAG API with FastAPI + Postgres",
  "Implement agent memory + tool routing",
  "Study observability patterns for AI workflows",
  "Review advanced SQL query tuning",
];

export const recommendedTopics = [
  "Python backend",
  "FastAPI",
  "RAG systems",
  "AI agents",
  "LLM orchestration",
  "Docker",
  "Postgres",
  "TypeScript basics",
];

export const courseProgress = [
  { title: "Production FastAPI", provider: "Arjan Codes", progress: 74 },
  { title: "Practical RAG Systems", provider: "Maven", progress: 58 },
  { title: "Docker for AI Teams", provider: "KodeKloud", progress: 63 },
  { title: "TypeScript for Backends", provider: "Frontend Masters", progress: 41 },
];

export const studyPlanner = [
  { slot: "06:30", task: "Flash review: SQL + API patterns" },
  { slot: "09:00", task: "Deep block: Build feature from roadmap" },
  { slot: "20:30", task: "Reflect + capture notes in Knowledge" },
];

export const whatNext = [
  "Simulate one full interview loop with a friend",
  "Ship one portfolio-grade agent service demo",
  "Write one architecture post on your learning outcomes",
];

export const keyPeople = [
  {
    name: "Mum",
    type: "Family",
    importance: "High",
    lastContact: "2026-03-13",
    followUpDue: "2026-03-17",
    notes: "Check in on health appointment updates.",
  },
  {
    name: "Victor Njenga",
    type: "Professional",
    importance: "High",
    lastContact: "2026-03-09",
    followUpDue: "2026-03-18",
    notes: "Share latest project and request referral intro.",
  },
  {
    name: "Brenda",
    type: "Friends",
    importance: "Medium",
    lastContact: "2026-03-02",
    followUpDue: "2026-03-20",
    notes: "Plan Saturday coffee catch-up.",
  },
  {
    name: "Lena",
    type: "Romantic",
    importance: "High",
    lastContact: "2026-03-15",
    followUpDue: "2026-03-18",
    notes: "Confirm weekend dinner reservation.",
  },
];

export const relationshipReminders = [
  { title: "Call Dad", when: "Tonight", priority: "High" },
  { title: "Send thank-you note to mentor", when: "Tomorrow", priority: "Medium" },
  { title: "Plan Sunday family lunch", when: "This week", priority: "High" },
];

export const reachOutThisWeek = ["Victor Njenga", "Mum", "Lena", "Brian from AI meetup"];

export const relationshipTimeline = [
  { event: "Coffee catch-up with Brian", date: "2026-03-14", note: "Discussed startup hiring trends." },
  { event: "Mentor call", date: "2026-03-12", note: "Shared guidance on offer negotiation." },
  { event: "Family group call", date: "2026-03-10", note: "Planned Easter logistics." },
];

export const workoutOverview = [
  { day: "Mon", done: true, type: "Legs/Shoulders" },
  { day: "Tue", done: true, type: "Back/Arms" },
  { day: "Wed", done: false, type: "Conditioning" },
  { day: "Thu", done: true, type: "Chest/Core" },
  { day: "Fri", done: true, type: "Legs/Shoulders" },
  { day: "Sat", done: false, type: "Active Recovery" },
  { day: "Sun", done: false, type: "Rest" },
];

export const todayWorkout = {
  title: "Back / Arms Power Session",
  duration: "70 min",
  intensity: "High",
  exercises: [
    "Deadlift 4x5",
    "Pull-ups 4x8",
    "Bent-over rows 4x10",
    "Barbell curls 4x12",
    "Face pulls 3x15",
  ],
};

export const gymMetrics = [
  { label: "Training Streak", value: "6 weeks" },
  { label: "Completed Workouts", value: "17 this month" },
  { label: "Avg Session", value: "64 min" },
  { label: "Readiness", value: "82%" },
];

export const workoutSplits = ["Legs/Shoulders", "Back/Arms", "Chest/Core", "Conditioning"];

export const completedWorkouts = [
  { name: "Legs/Shoulders", date: "2026-03-15", score: 92 },
  { name: "Chest/Core", date: "2026-03-13", score: 88 },
  { name: "Back/Arms", date: "2026-03-12", score: 90 },
  { name: "Conditioning", date: "2026-03-10", score: 84 },
];

export const personalRecords = [
  { lift: "Deadlift", value: "160 kg" },
  { lift: "Bench Press", value: "102 kg" },
  { lift: "Squat", value: "140 kg" },
  { lift: "5K Time", value: "24:08" },
];

export const recoveryCard = {
  sleep: "7h 18m",
  hrv: "58 ms",
  stress: "Low",
  recommendation: "Proceed with high intensity. Add 10m mobility cooldown.",
};

export const adminTasks = [
  { task: "Renew passport", bucket: "Documents", priority: "High", due: "2026-03-28" },
  { task: "File tax records", bucket: "Bills", priority: "High", due: "2026-03-24" },
  { task: "Update CV portfolio", bucket: "Career", priority: "Medium", due: "2026-03-22" },
  { task: "Book dental appointment", bucket: "Health", priority: "Medium", due: "2026-03-19" },
];

export const bills = [
  { name: "Internet", amount: 42, due: "2026-03-18" },
  { name: "Electricity", amount: 26, due: "2026-03-21" },
  { name: "Cloud Tools", amount: 58, due: "2026-03-23" },
];

export const documents = ["Passport", "National ID", "Portfolio Resume", "Contract Templates", "Insurance Docs"];

export const appointments = [
  { title: "Career Coach", date: "2026-03-17 19:00" },
  { title: "Dental Checkup", date: "2026-03-20 09:30" },
  { title: "Landlord Call", date: "2026-03-22 16:00" },
];

export const subscriptions = [
  { name: "OpenAI Pro", status: "Active", amount: "$20/mo" },
  { name: "Notion", status: "Active", amount: "$10/mo" },
  { name: "Cursor", status: "Active", amount: "$20/mo" },
  { name: "Video Streaming", status: "Review", amount: "$12/mo" },
];

export const priorityInbox = [
  "Landlord requested contract extension response",
  "Recruiter from Crestline asked for availability",
  "Bank flagged unusual payment - verify transaction",
];

export const upcomingDeadlines = [
  { item: "Tax filing draft", due: "2026-03-24" },
  { item: "Passport renewal docs", due: "2026-03-28" },
  { item: "Q2 planning review", due: "2026-03-30" },
];

export const settingsSections = {
  profile: {
    name: "Allan Mwenja",
    email: "allan@example.com",
    title: "AI Engineer",
  },
  preferences: [
    { label: "Compact density", enabled: true },
    { label: "Weekend planning digest", enabled: true },
    { label: "Auto-prioritize urgent tasks", enabled: false },
  ],
  notifications: [
    { label: "Interview reminders", enabled: true },
    { label: "Expense anomalies", enabled: true },
    { label: "Learning streak nudge", enabled: true },
    { label: "Relationship follow-up alerts", enabled: false },
  ],
  modules: [
    { label: "Career Agent", enabled: true },
    { label: "Finance Agent", enabled: true },
    { label: "Knowledge Agent", enabled: true },
    { label: "Social Agent", enabled: false },
    { label: "Gym Agent", enabled: false },
  ],
  integrations: [
    { name: "Google Calendar", status: "Connected" },
    { name: "Notion", status: "Connected" },
    { name: "GitHub", status: "Connected" },
    { name: "Bank Feeds", status: "Mock" },
  ],
};
