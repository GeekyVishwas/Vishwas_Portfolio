// data/skills.js — Synced with public/resume_updated.pdf

export const skillCategories = [
  {
    id: 'languages',
    label: 'Programming & Query Languages',
    skills: [
      { name: 'Python', level: 92 },
      { name: 'PySpark / Apache Spark', level: 88 },
      { name: 'SQL / T-SQL', level: 90 },
      { name: 'JSON', level: 88 },
    ],
  },
  {
    id: 'data-cloud',
    label: 'Cloud & Data Platforms',
    skills: [
      { name: 'Microsoft Fabric & OneLake', level: 92 },
      { name: 'Azure Databricks & Unity Catalog', level: 86 },
      { name: 'Delta Lake & ADLS Gen2', level: 88 },
      { name: 'Azure SQL DB & Dataverse', level: 85 },
    ],
  },
  {
    id: 'architecture',
    label: 'Data Engineering & FinOps',
    skills: [
      { name: 'Medallion Architecture & ETL/ELT', level: 90 },
      { name: 'FinOps & Capacity Management', level: 90 },
      { name: 'Delta MERGE / VACUUM / Watermarking', level: 88 },
      { name: 'Metadata-Driven ETL & DLQ', level: 85 },
    ],
  },
  {
    id: 'ai-ml',
    label: 'Generative AI & ML',
    skills: [
      { name: 'Copilot Studio & Fabric Data Agent', level: 88 },
      { name: 'RAG, Vector Embeddings & MCP', level: 84 },
      { name: 'Azure AI Foundry & OpenAI', level: 82 },
      { name: 'YOLO, OpenCV & Anomaly Detection', level: 80 },
    ],
  },
  {
    id: 'integration',
    label: 'Enterprise Integration & Power Platform',
    skills: [
      { name: 'REST APIs & FastAPI', level: 86 },
      { name: 'Databricks SQL Execution API', level: 82 },
      { name: 'Power Automate', level: 85 },
      { name: 'Power Apps (Canvas & Model-Driven)', level: 80 },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps, Infra & Security',
    skills: [
      { name: 'Terraform & Octopus Deploy', level: 80 },
      { name: 'Azure DevOps, Git & CI/CD', level: 84 },
      { name: 'Entra ID, Service Principals & OAuth 2.0', level: 80 },
      { name: 'Unit & System Testing', level: 82 },
    ],
  },
];

export const techStack = [
  'Python',
  'PySpark',
  'SQL / T-SQL',
  'Microsoft Fabric',
  'Azure Databricks',
  'OneLake',
  'Delta Lake',
  'Unity Catalog',
  'ADLS Gen2',
  'Microsoft Dataverse',
  'Azure AI Foundry',
  'Azure OpenAI',
  'Copilot Studio',
  'RAG',
  'Model Context Protocol',
  'FastAPI',
  'YOLO',
  'OpenCV',
  'Terraform',
  'Octopus Deploy',
  'Azure DevOps',
  'Power Automate',
  'Power Apps',
  'Watchdog',
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'Git',
];
