// ─────────────────────────────────────────────────────────────
// All the words on the site live here.
// Lesson: keeping content separate from components means you can
// update your career story without touching any layout code.
// ─────────────────────────────────────────────────────────────

import churnImage from "../assets/projects/churn.webp";
import ecommerceImage from "../assets/projects/ecommerce.webp";
import manhattanImage from "../assets/projects/manhattan.webp";
import mobilityImage from "../assets/projects/mobility.webp";
import tutorlensImage from "../assets/projects/tutorlens.webp";
import twitterImage from "../assets/projects/twitter.webp";

export const PROFILE = {
  name: "Chitra V Kumar",
  role: "Data Analyst",
  // The headline answers "what do you do for me?" in one line.
  // Split in three so the middle words can be highlighted in the accent colour.
  headline: ["I turn messy business data into ", "clear decisions", ", and automate the reporting behind them."],
  status: "Open to Data Analyst roles",
  summary: `Data Analyst with 2 years of hands-on analytics experience and a background in web development and QA. I analyse data in Python and SQL, build Power BI dashboards people actually use, and automate the manual reporting in between.`,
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
  { value: "2", label: "Years in data analytics" },
  { value: "40+", label: "Hours saved per week" },
  { value: "95%", label: "Data accuracy achieved" },
  { value: "£1M+", label: "Revenue opportunities found" },
];

export const ABOUT_TEXT = [
  `I started in QA at Electronic Arts, moved into web development at Tandem Digital, and found what I enjoy most: taking messy, manual work and making it run by itself.`,
  `Most recently, as a Data Analyst at DHL Enviro Solutions, I replaced manual reporting with Python and SQL pipelines pulling from SAP, built Power BI dashboards covering suppliers across the UK, and worked directly with Account Managers to turn their requirements into tools they use every day.`,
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
      "Built Power BI supplier dashboards (DAX, Power Query) covering suppliers across the UK, driving a 35% efficiency improvement.",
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
// Recruiters trust what they can click, so every card links to its code and report.
// Every figure below comes from that project's README. If one changes there, change it here.
const REPO = "https://github.com/ChitraVKumar";

export const PROJECTS = [
  {
    title: "E-commerce Sales Dashboard",
    image: ecommerceImage,
    imageAlt: "Sales dashboard with key figures, a monthly sales and profit chart, and profit by discount level",
    tag: "Data analysis · Web development",
    problem: "A store sells $2.3 million of goods and keeps only $286,000. Where does the profit go?",
    built: "A Python analysis that traces the loss to its cause, and an interactive dashboard in plain JavaScript with filters, a state map and a calculator for testing a discount limit.",
    result: "Discounts above 20% lost $135K",
    note: "Sample Superstore data about a fictional retailer.",
    technologies: ["Python", "pandas", "HTML", "CSS", "JavaScript"],
    links: {
      demo: "https://chitravkumar.github.io/-ecommerce-sales-dashboard/",
      report: `${REPO}/-ecommerce-sales-dashboard/blob/main/REPORT.md`,
      code: `${REPO}/-ecommerce-sales-dashboard`,
    },
  },
  {
    title: "Telco Customer Churn",
    image: churnImage,
    imageAlt: "Power BI dashboard showing churn rate by contract and by tenure, revenue lost and overall churn rate",
    tag: "SQL · Power BI · Machine learning",
    problem: "Which customers leave a telecom company, what does it cost, and who should be called first?",
    built: "KPIs in SQL and Python that check each other, a Power BI dashboard, and a model that ranks 7,043 customers by their risk of leaving.",
    result: "The riskiest 20% of customers include 51% of those who leave",
    note: "IBM sample data about a fictional company. Model tested on 1,761 customers it had not seen.",
    technologies: ["Python", "SQL", "Power BI", "DAX", "scikit-learn"],
    links: {
      demo: "",
      report: `${REPO}/telco-customer-churn/blob/main/REPORT.md`,
      code: `${REPO}/telco-customer-churn`,
    },
  },
  {
    title: "Bike-Share Demand Forecast",
    image: mobilityImage,
    imageAlt: "Bike-share dashboard with ride totals and a chart of rides per month over three years",
    tag: "SQL · Forecasting · Web development",
    problem: "When do people ride, how well can tomorrow be forecast, and where should bikes be left before the morning peak?",
    built: "A DuckDB and Python pipeline over 3.02 million real rides, with a day-ahead forecast, a bike placement simulation and an interactive web dashboard.",
    result: "21.4% forecast error, against 25.5% for the best simple rule",
    note: "Public bike-share data for Jersey City and Hoboken. Tested on a full year the model had not seen.",
    technologies: ["SQL", "DuckDB", "Python", "scikit-learn", "JavaScript"],
    links: {
      demo: "",
      report: `${REPO}/Mobility-Metrics-Analysis/blob/main/reports/REPORT.md`,
      code: `${REPO}/Mobility-Metrics-Analysis`,
    },
  },
  {
    title: "Manhattan Real Estate Analysis",
    image: manhattanImage,
    imageAlt: "Bar chart of price error by model: neighborhood median 41.2%, linear regression 43.2%, random forest 33.7%, random forest with building history 30.3%",
    tag: "Data cleaning · Machine learning",
    problem: "What drives the price of a home in Manhattan, and how well can public records predict it?",
    built: "Cleaned 27,395 New York City sales records down to 14,756 real home sales, compared neighborhoods and home types, and tested price models on later sales.",
    result: "30% typical price error, against 41% for the neighborhood median",
    note: "City sales records from August 2012 to August 2013.",
    technologies: ["Python", "pandas", "scikit-learn", "Random Forest", "K-Means"],
    links: {
      demo: "",
      report: `${REPO}/Manhattan-Real-Estate-Analysis/blob/main/REPORT.md`,
      code: `${REPO}/Manhattan-Real-Estate-Analysis`,
    },
  },
  {
    title: "Twitter Sentiment Analysis",
    image: twitterImage,
    imageAlt: "Dashboard page that classifies a typed tweet as negative and shows which words drove the answer",
    tag: "NLP · Streamlit",
    problem: "Can a model tell whether a tweet about a brand is negative, neutral or positive, and how far can you trust it?",
    built: "A comparison of four approaches on 10,032 tweets, and a Streamlit dashboard that explains each prediction. I also found repeated tweets in the dataset that inflated the first accuracy score, and fixed the test.",
    result: "67.9% accuracy on unseen tweets, against 50.5% for VADER",
    technologies: ["Python", "scikit-learn", "NLTK", "Streamlit", "Plotly"],
    links: {
      demo: "",
      report: `${REPO}/twitter-sentiment-analysis/blob/main/REPORT.md`,
      code: `${REPO}/twitter-sentiment-analysis`,
    },
  },
  {
    title: "TutorLens: Student Progress Reports",
    image: tutorlensImage,
    imageAlt: "Student progress dashboard with average scores and each student's distance from classmates",
    tag: "SQL · Python · Web development",
    problem: "Which students need help, what should they practise, and how do you tell their parents?",
    built: "An Excel, SQLite and Python pipeline that finds trends and weak topics, a web dashboard for the tutor, and a written progress report for each student's parents.",
    result: "12 parent reports from one command, and 2 students flagged for help",
    note: "Independent case study on simulated data. No real students.",
    technologies: ["Excel", "SQL", "Python", "pandas", "JavaScript"],
    links: {
      demo: "",
      report: `${REPO}/student-performance-tracker/blob/main/REPORT.md`,
      code: `${REPO}/student-performance-tracker`,
    },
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
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Flask", "Django", "REST APIs"],
  },
  {
    title: "AI, Cloud & Tools",
    skills: ["Claude", "ChatGPT", "GitHub Copilot", "Prompt engineering", "Zapier", "Streamlit", "AWS (Basics)", "GCP BigQuery", "Git / GitHub", "Jupyter", "Jira"],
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
    proof: "Dashboards for suppliers across the UK, +35% efficiency",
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
