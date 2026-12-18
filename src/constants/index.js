// ─────────────────────────────────────────────────────────────
// All the words on the site live here.
// Lesson: keeping content separate from components means you can
// update your career story without touching any layout code.
// ─────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Chitra V Kumar",
  role: "Data Analyst",
  // The headline answers "what do you do for me?" in one line.
  headline: "I turn messy business data into clear decisions, and automate the reporting behind them.",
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
    title: "Twitter Sentiment Analysis",
    tag: "NLP · Streamlit",
    problem: "Track public sentiment across ~75,000 tweets without reading them by hand.",
    built: "An end-to-end NLP pipeline, iterating from VADER to Naive Bayes, Logistic Regression and Random Forest, with a Streamlit dashboard for real-time monitoring and validation at each stage.",
    result: "91.71% classification accuracy",
    technologies: ["Python", "Scikit-learn", "VADER", "Random Forest", "Streamlit"],
    // TODO: replace with the repo URL and live Streamlit URL.
    links: { code: "", demo: "" },
  },
  {
    title: "Real Estate Trend Analysis",
    tag: "Machine Learning",
    problem: "Find regional market patterns and estimate prices across 50,000+ property records.",
    built: "A pipeline from raw ingestion to model output, using K-Means clustering to group regional markets and a Random Forest model to estimate property prices.",
    result: "Regional market segments + price estimation model",
    technologies: ["Python", "Pandas", "K-Means", "Random Forest"],
    links: { code: "", demo: "" },
  },
  {
    title: "Revenue Analysis Framework",
    tag: "Power BI",
    problem: "Give the business one view of customer segments and revenue KPIs on a £10M+ dataset.",
    built: "DAX-driven Power BI dashboards tracking customer segments and revenue KPIs.",
    result: "Surfaced a £1M+ revenue opportunity",
    technologies: ["Power BI", "DAX", "Power Query", "SQL"],
    links: { code: "", demo: "" },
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
