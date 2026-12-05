import projectData from "./projects.json";

// All content below is sourced directly from Harshit's resume and public
// GitHub repositories. No skills, employers, or metrics have been invented.

export const profile = {
  name: "Harshit Gupta",
  roles: ["Data Scientist", "Machine Learning", "Data Analyst", "Business Intelligence"],
  tagline:
    "Turning raw, messy data into predictions and decisions — one model, one query, one insight at a time.",
  location: "Delhi, India",
  email: "harshitgupta7004@gmail.com",
  phone: "+91-8448098182",
  linkedin: "https://linkedin.com/in/harshit-guptaaaa",
  github: "https://github.com/Harshitgupta077",
  githubUsername: "Harshitgupta077",
  resumeFile: "/resume/Harshit_Gupta_Portfolio.pdf",
  summary:
    "Bachelor of Computer Applications (BCA) graduate (2026, GPA 8.04/10) with hands-on experience in machine learning, predictive modeling, NLP, and exploratory data analysis using Python, SQL, Pandas, NumPy, and scikit-learn. Built end-to-end ML pipelines for customer churn prediction, fraud detection, and email spam classification, covering data preprocessing, feature engineering, hyperparameter tuning, and model evaluation. Skilled in data visualization and business intelligence (Power BI, Excel, Matplotlib, Seaborn) and completed a 3-month data analysis internship. Also built websites for two businesses (a retail clothing shop and a finance/CPA firm) and delivered technical writing for a client on statistics, Python, and SQL in document format.",
  goals:
    "Seeking an entry-level Data Scientist role where I can own problems end-to-end — from cleaning the data and engineering features, to training and evaluating the model, to shipping the dashboard or insight a stakeholder actually uses.",
};

export const stats = [
  { label: "GPA", value: "8.04", suffix: "/10" },
  { label: "Internship", value: "3", suffix: " mo" },
  { label: "Public repos", value: "7", suffix: "" },
  { label: "Certifications", value: "3", suffix: "" },
];

export type SkillCategory = {
  title: string;
  blurb: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    blurb: "Languages used daily for analysis, modeling, and automation.",
    skills: ["Python", "SQL"],
  },
  {
    title: "Machine Learning",
    blurb: "Applied ML for classification and prediction problems.",
    skills: [
      "Supervised Learning",
      "Classification",
      "Regression",
      "Clustering",
      "Logistic Regression",
      "Predictive Modeling",
      "Feature Engineering",
      "Hyperparameter Tuning",
      "Model Evaluation",
      "scikit-learn",
    ],
  },
  {
    title: "NLP",
    blurb: "Turning raw text into features a model can learn from.",
    skills: ["Text Preprocessing", "TF-IDF", "Text Classification"],
  },
  {
    title: "Data Analysis",
    blurb: "Turning raw tables into structured, decision-ready insight.",
    skills: [
      "Pandas",
      "NumPy",
      "Exploratory Data Analysis (EDA)",
      "Data Cleaning",
      "Data Preprocessing",
      "Statistical Analysis",
      "Time-Series Analysis",
      "Anomaly Detection",
    ],
  },
  {
    title: "Visualization & BI",
    blurb: "Dashboards and reports built for business stakeholders.",
    skills: [
      "Power BI",
      "DAX",
      "Excel (PivotTables, Dashboards)",
      "Tableau (fundamentals)",
      "Matplotlib",
      "Seaborn",
      "Data Visualization",
      "KPI Reporting",
    ],
  },
  {
    title: "Databases & Tools",
    blurb: "Day-to-day working environment.",
    skills: ["SQL Server", "Jupyter Notebook", "VS Code", "Git", "GitHub"],
  },
  {
    title: "Additional",
    blurb: "Client work beyond data science.",
    skills: ["Website Development", "Technical Writing (Statistics, Python, SQL)", "Documentation"],
  },
];

export type Experience = {
  role: string;
  org: string;
  location: string;
  duration: string;
  bullets: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Data Analysis Intern",
    org: "Outrix",
    location: "Remote",
    duration: "June 2024 – August 2024",
    bullets: [
      "Analyzed Superstore e-commerce transaction data using Python (Pandas, NumPy), performing EDA, data cleaning, and visualization (Matplotlib, Seaborn) to uncover customer behavior trends and product performance patterns.",
      "Performed time-series analysis on Apple, Google, Microsoft, and Amazon stock data, visualizing price trends, moving averages, and trading volume patterns.",
      "Built an interactive Excel dashboard tracking revenue, profit, and region-wise performance, streamlining KPI reporting for business stakeholders.",
      "Used SQL Server, Power BI, and Excel to clean, query, and visualize business data, translating findings into clear, actionable reports.",
    ],
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "scikit-learn", "SQL Server", "Power BI", "Excel"],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  detail: string;
};

export const certifications: Certification[] = [
  {
    name: "Data Science and Analytics",
    issuer: "MeitY, Government of India — issued by CETPA",
    date: "2026",
    detail:
      "Covered SQL, R, Tableau, spreadsheets, statistical analysis, anomaly detection, optimization, and business analytics through hands-on case studies.",
  },
  {
    name: "Python 101 for Data Science",
    issuer: "IBM (Cognitive Class)",
    date: "2026",
    detail:
      "Python, NumPy, Pandas, data preprocessing, and data visualization with Matplotlib and Seaborn.",
  },
  {
    name: "AI Fundamentals",
    issuer: "Google",
    date: "",
    detail: "Foundational concepts in artificial intelligence.",
  },
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  features: string[];
  category: string;
  github: string;
  stars: number;
};

export const projects: Project[] = projectData;

export const learningJourney = [
  "Learning Python",
  "Data Analysis",
  "SQL",
  "Machine Learning",
  "NLP",
  "Data Visualization",
  "Predictive Modeling",
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "JIMS Engineering Management Technical Campus (JEMTEC)",
  gpa: "8.04 / 10",
  duration: "June 2023 – June 2026",
  prior: [
    { level: "Higher Secondary Education", school: "GBSSS, Delhi", date: "June 2023" },
    { level: "Secondary Education", school: "Brahmananda Public School, Noida", date: "June 2021" },
  ],
};
