export const projects = [
  {
    id: "asd-genai",
    number: "01",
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
    number: "02",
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
    number: "03",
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
    number: "04",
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
    github: "",
    demo: "",
    featured: false,
  },

  {
    id: "customer-churn",
    number: "05",
    title: "Customer Churn Prediction",
    subtitle: "Machine Learning Classification",
    category: "Machine Learning",
    status: "Completed",
    description:
      "A machine-learning project focused on predicting customer churn through preprocessing, feature analysis, model training and evaluation.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "XGBoost",
    ],
    problem:
      "Businesses need to identify customers who may leave so that retention strategies can be considered earlier.",
    approach:
      "Customer data is cleaned and explored before preprocessing, feature preparation, model training and classification evaluation.",
    github: "",
    demo: "",
    featured: false,
  },

  {
    id: "cricnomics",
    number: "06",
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