// ─────────────────────────────────────────────────────────────
// All the words on the site live here.
// Lesson: keeping content separate from components means you can
// update your career story without touching any layout code.
// ─────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Chitra V Kumar",
  role: "Data Analyst",
  // The headline answers "what do you do for me?" in one line.
  // Split in three so the middle words can be highlighted in the accent colour.
  headline: ["I turn messy business data into ", "clear decisions", ", and automate the reporting behind them."],
  status: "Open to Data Analyst roles",
  summary: `Data Analyst with 7+ years in tech across analytics, web development and QA. I analyse data in Python and SQL, build Power BI dashboards people actually use, and automate the manual reporting in between.`,
  // Put your resume PDF in /public with this exact name.
  resumeUrl: "/Chitra_V_Kumar_Resume.pdf",
  email: "vchitra521rt@gmail.com",
  linkedin: "https://www.linkedin.com/in/codewithchitra/",
  github: "https://github.com/ChitraVKumar",
  // TODO: set your location (e.g. "Coventry, UK"). Left empty = hidden.
  location: "",
};

// Lesson: numbers are scanned before sentences are read.
// Every number here must be one you can explain in an interview.
export const STATS = [
  { value: "7+", label: "Years in tech" },
  { value: "40+", label: "Hours saved per week" },
  { value: "95%", label: "Data accuracy achieved" },
  { value: "£1M+", label: "Revenue opportunities found" },
];

export const ABOUT_TEXT = [
  `I started in QA at Electronic Arts, moved into web development at Tandem Digital, and found what I enjoy most: taking messy, manual work and making it run by itself.`,
  `Most recently, as a Data Analyst at DHL Enviro Solutions, I replaced manual reporting with Python and SQL pipelines pulling from SAP, built Power BI dashboards for 50+ suppliers, and worked directly with Account Managers to turn their requirements into tools they use every day.`,
  `I hold an MSc in Cloud Computing (Distinction) from the University of Leicester, and I use AI assistants like Claude, ChatGPT and GitHub Copilot as part of how I design, debug and document solutions.`,
];

export const EDUCATION = [
  {
    degree: "M.Sc. Cloud Computing",
    school: "University of Leicester, UK",
    detail: "Distinction (7.9/10)",
    years: "2022 – 2024",
  },
  {
    degree: "B.Tech. Computer Science",
    school: "JB Institute of Engineering, India",
    detail: "Distinction (7.9/10)",
    years: "2010 – 2014",
  },
];

export const CERTIFICATIONS = ["Power BI for Data Analysts – Microsoft Press"];

// Lesson: one bullet = one result. Start with a verb, end with a number.
export const EXPERIENCES = [
  {
    years: "Feb 2024 – Dec 2025",
    role: "Data Analyst",
    company: "DHL Enviro Solutions",
    location: "Coventry, UK",
    highlights: [
      "Automated manual reporting and data-handling end to end, saving 40+ hours per week and raising data accuracy to 95%.",
      "Built and maintained Python and SQL pipelines pulling operational data from SAP; monitored runs, diagnosed failures from logs and fixed anomalies.",
      "Built Power BI supplier dashboards (DAX, Power Query) tracking 50+ suppliers, driving a 35% efficiency improvement.",
      "Analysed a £10M+ operational dataset in Python and SQL, surfacing £1M+ in revenue opportunities.",
      "Turned requirements from 4 Account Managers into working data tools, validating every output before release.",
    ],
    technologies: ["Python", "SQL", "SAP", "Power BI", "DAX", "Power Query"],
  },
  {
    years: "Sep 2020 – Aug 2022",
    role: "Associate Web Developer",
    company: "Tandem Digital",
    location: "India",
    highlights: [
      "Built data transformation pipelines serving analytics for 1,000+ users, with SQL checks after every deployment.",
      "Analysed user behaviour data in Python (Pandas, NumPy) to find bottlenecks, leading to 50% faster application response time.",
      "Developed web applications with integrated dashboards showing real-time business metrics.",
    ],
    technologies: ["Python", "Pandas", "NumPy", "SQL", "JavaScript"],
  },
  {
    years: "Dec 2014 – Feb 2018",
    role: "QA Analyst",
    company: "Electronic Arts (EA)",
    location: "India",
    highlights: [
      "Wrote Python scripts to automate regression test runs, cutting manual testing effort.",
      "Ran UAT cycles on game builds, logging defects with reproduction steps, impact and root cause.",
      "Analysed data from automated test frameworks to spot quality issues for engineering teams.",
    ],
    technologies: ["Python", "Test Automation", "UAT", "Jira"],
  },
];

// Lesson: a project is a mini case study — Problem → What I built → Result.
// Recruiters trust what they can click. Add a link the moment one exists.
export const PROJECTS = [
  {
    title: "TutorLens: AI Progress Reports",
    visual: "tutorlens", // which mini chart to draw on the card
    tag: "SQL · Python · Gemini AI",
    problem: "Tutors track test scores in spreadsheets but rarely see trends, and writing parent updates takes hours.",
    built: "An Excel → SQLite → Python pipeline that finds each student's monthly trend and weakest topics, then uses Gemini to draft a parent-ready report from only that student's numbers.",
    result: "Flagged a student falling 52.5% → 38.4% in 3 months",
    note: "Independent case study on simulated, anonymised data.",
    technologies: ["Excel", "SQL", "SQLite", "Python", "pandas", "Gemini AI"],
    // TODO: add the repo URL once the repository is made public.
    links: { code: "", demo: "" },
  },
  {
    title: "Manhattan Real Estate Analysis",
    visual: "clusters",
    tag: "Python · Machine Learning",
    problem: "What drives sale prices across Manhattan, and can they be predicted from property features?",
    built: "Cleaned 27,395 NYC sales records down to 22,798, explored price by neighbourhood and building class, then compared Linear Regression, Random Forest and per-cluster K-Means models.",
    result: "Random Forest explained ~50% of price variance (R² 0.50)",
    technologies: ["Python", "pandas", "Scikit-learn", "Random Forest", "K-Means"],
    links: { code: "https://github.com/ChitraVKumar/Manhattan-Real-Estate-Analysis", demo: "" },
  },
  {
    title: "Twitter Sentiment Analysis",
    visual: "sentiment",
    tag: "NLP · Streamlit",
    problem: "Sort ~55,700 brand and gaming tweets into Positive, Negative or Neutral without reading them by hand.",
    built: "An NLP pipeline (cleaning, lemmatisation, TF-IDF) comparing a VADER baseline with Naive Bayes, Logistic Regression and Random Forest, plus a Streamlit dashboard for single-tweet and CSV predictions.",
    result: "91.7% accuracy, up from a 49% VADER baseline",
    technologies: ["Python", "Scikit-learn", "VADER", "Random Forest", "Streamlit"],
    // TODO: add the live Streamlit URL once deployed.
    links: { code: "https://github.com/ChitraVKumar/twitter-sentiment-analysis", demo: "" },
  },
];

// Lesson: grouped skills read like a job description; a wall of logos doesn't.
export const SKILL_GROUPS = [
  {
    title: "Languages & Databases",
    skills: ["Python", "SQL (Advanced)", "R (Basics)", "SQL Server", "PostgreSQL", "MySQL", "BigQuery"],
  },
  {
    title: "BI & Reporting",
    skills: ["Power BI", "DAX", "Power Query", "Tableau", "Excel (Advanced)"],
  },
  {
    title: "Data Pipelines & ETL",
    skills: ["ETL / ELT", "dbt", "Batch & incremental loads", "SAP integration", "Data modelling", "Data validation"],
  },
  {
    title: "ML & NLP",
    skills: ["Scikit-learn", "Random Forest", "Logistic Regression", "Naive Bayes", "VADER", "K-Means"],
  },
  {
    title: "AI & Automation",
    skills: ["Claude", "ChatGPT", "GitHub Copilot", "Prompt engineering", "Zapier", "Python automation", "Streamlit"],
  },
  {
    title: "Cloud & Tools",
    skills: ["REST APIs", "AWS (Basics)", "GCP BigQuery", "Git / GitHub", "Jupyter", "Jira"],
  },
];

export const NAV_LINKS = [
  { label: "What I do", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Toolkit", href: "#skills" },
  { label: "About", href: "#about" },
];

// Lesson: this is the "Services" idea from the reference site, translated for an
// analyst. Each card ends with a proof line taken straight from real experience.
export const SERVICES = [
  {
    title: "Analyse",
    tagline: "Find the money and the problems hiding in your data.",
    description: "Exploratory and root-cause analysis in Python and SQL on large operational datasets, written up as clear recommendations.",
    points: ["Exploratory & trend analysis", "Customer and supplier segmentation", "Data cleaning and validation", "Predictive models when they help"],
    tools: ["Python", "SQL", "Pandas", "Scikit-learn"],
    proof: "£1M+ in opportunities found in a £10M+ dataset",
  },
  {
    title: "Visualise",
    tagline: "Dashboards people open every morning.",
    description: "Power BI and Tableau dashboards built with the people who use them, with DAX measures and data models that stay fast.",
    points: ["KPI and performance dashboards", "Data modelling & DAX", "Power Query transformations", "Stakeholder requirements"],
    tools: ["Power BI", "DAX", "Tableau", "Excel"],
    proof: "Supplier dashboards for 50+ suppliers, +35% efficiency",
  },
  {
    title: "Automate",
    tagline: "Stop rebuilding the same report every week.",
    description: "Python and SQL pipelines that pull from systems like SAP, check themselves and refresh reports without anyone touching them.",
    points: ["Automated reporting", "ETL from SAP and APIs", "Data quality checks", "Documentation and handover"],
    tools: ["Python", "SQL", "dbt", "SAP"],
    proof: "40+ hours a week saved, 95% data accuracy",
  },
];

export const PROCESS = [
  { title: "Understand the question", text: "Start with the decision someone needs to make, not with the data." },
  { title: "Clean & model", text: "Pull, validate and shape the data so every number can be trusted." },
  { title: "Analyse & visualise", text: "Find the answer, then show it in a way that takes seconds to read." },
  { title: "Automate & hand over", text: "Make it refresh on its own, and document it so others can own it." },
];
