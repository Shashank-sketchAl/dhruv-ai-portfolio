export const projects = [
  {
  "id": "ai-career-agent",
  "number": "01",
  "title": "AI Career Agent",
  "subtitle": "AI-Powered Career Guidance Platform",
  "category": "GenAI / Full Stack",
  "status": "Completed",
  "description": "Compares a resume PDF with a job description, identifies skill gaps, computes a weighted match score and generates a career roadmap.",
  "technologies": [
    "Python",
    "FastAPI",
    "Gemini API",
    "React"
  ],
  "problem": "Students often do not know how well their resume fits a role or what to learn next.",
  "approach": "Text is extracted from the resume, compared with the job description using the Gemini API, and turned into prioritised skills and a roadmap.",
  "github": "https://github.com/Shashank-sketchAl/ai-career-agent",
  "demo": "https://frontend-psi-navy-3dglne6ox0.vercel.app",
  "featured": true
},

  {
    id: "asd-genai",
    number: "02",
    title: "ASD + GenAI",
    subtitle:
      "Early Detection of Autism Spectrum Disorder using Machine Learning with GenAI",
    category: "AI Research",
    status: "In Progress",
    description:
      "A research-oriented system exploring machine learning for early autism screening, combining questionnaire-based prediction, SHAP analysis and grounded GenAI for understandable reporting.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "SVM",
      "XGBoost",
      "SHAP",
      "GenAI",
    ],
    problem:
      "The project explores how machine learning can support early autism screening while making predictions understandable rather than presenting only a binary model output.",
    approach:
      "Age-appropriate questionnaire datasets are processed separately. Multiple machine-learning models are evaluated, followed by SHAP-based analysis and a grounded GenAI layer designed to explain model-supported findings.",
    github: "",
    demo: "",
    featured: true,
  },

  {
    id: "gap-finder",
    number: "03",
    title: "Gap Finder",
    subtitle:
      "Agentic ML Fairness Auditing for Tabular Models",
    category: "Responsible AI / Agentic AI",
    status: "Prototype",
    description:
      "An agentic system designed to help ML teams identify subgroup performance gaps that can remain hidden behind a single overall accuracy score.",
    technologies: [
      "Python",
      "Machine Learning",
      "Data Analysis",
      "SHAP",
      "Agentic AI",
    ],
    problem:
      "Small ML teams may evaluate overall model accuracy without checking whether performance differs across groups such as age, sex or other relevant subgroups.",
    approach:
      "The proposed system takes a dataset and target, performs an automated audit, generates analysis code, evaluates subgroup behaviour and produces a plain-language report with potential risks.",
    github: "",
    demo: "",
    featured: true,
  },

  {
    id: "agentic-honeypot",
    number: "04",
    title: "Agentic Honeypot",
    subtitle: "AI-powered Scam Detection API",
    category: "GenAI / Backend",
    status: "Prototype",
    description:
      "A FastAPI-based project exploring how generative AI can be used to analyse suspicious interactions and support scam-detection workflows.",
    technologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "SQLite",
      "Google GenAI",
    ],
    problem:
      "Suspicious interactions often require contextual analysis instead of relying only on fixed keywords or simple rules.",
    approach:
      "The system combines a structured API layer with generative AI capabilities to process and analyse suspicious interaction data.",
    github: "",
    demo: "",
    featured: true,
  },

  {
    id: "medical-record",
    number: "05",
    title: "Medical Record Interoperability",
    subtitle:
      "Healthcare Data & Interoperability Platform",
    category: "Healthcare / AI",
    status: "Project",
    description:
      "A healthcare-focused project exploring structured medical information and interoperability between healthcare systems.",
    technologies: [
      "Python",
      "Healthcare",
      "FHIR",
      "Machine Learning",
      "Web Development",
    ],
    problem:
      "Healthcare information can be fragmented across systems, making structured interoperability important for useful digital health applications.",
    approach:
      "The project explores structured healthcare information and interoperability concepts through a web-based platform.",
    github: "https://github.com/Shashank-sketchAl/medical-record-interoperability-platform",
    demo: "",
    featured: false,
  },

  {
    id: "customer-churn",
    number: "06",
    title: "Customer Churn Prediction",
    subtitle: "Machine Learning Classification",
    category: "Machine Learning",
    status: "Completed",
    description:
      "Predicts telecom customer churn with a Random Forest model (79.4% test accuracy), served by FastAPI to a Next.js dashboard.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "FastAPI",
      "Next.js",
    ],
    problem:
      "Businesses need to identify customers who may leave so that retention strategies can be considered earlier.",
    approach:
      "Customer data is cleaned and explored before preprocessing, feature preparation, model training and classification evaluation.",
    github: "https://github.com/Shashank-sketchAl/customer-churn-prediction",
    demo: "https://customer-churn-prediction-coral.vercel.app",
    featured: true,
  },

  {
    id: "cricnomics",
    number: "07",
    title: "CricNomics",
    subtitle: "IPL Player Auction Analysis",
    category: "Data Science / ML",
    status: "Project",
    description:
      "A data-driven IPL player auction project exploring player attributes, auction information and machine-learning approaches.",
    technologies: [
      "Python",
      "Pandas",
      "Data Analysis",
      "XGBoost",
      "Machine Learning",
    ],
    problem:
      "Player auction decisions involve multiple performance and contextual variables that can be explored through data.",
    approach:
      "Player and auction attributes are analysed to identify patterns and build predictive machine-learning experiments.",
    github: "",
    demo: "",
    featured: false,
  },
];