// data/resume.js — Synced with public/resume_updated.pdf

export const resumeData = {
  name: 'Vishwas Gupta',
  title: 'Associate Consultant — Data Engineering & AI Development',
  contact: {
    phone: '+91-7860745246',
    email: 'vishwasgupta666@gmail.com',
    linkedin: 'https://linkedin.com/in/vishwasgupta07',
    github: 'https://github.com/GeekyVishwas',
    portfolio: 'https://geekyvishwas.github.io/Vishwas_Portfolio/',
    location: 'Vadodara, Gujarat, India',
    permanentLocation: 'Gorakhpur, Uttar Pradesh, India',
  },
  summary:
    'Data Engineer & Applied AI Developer with 2.5+ years of consulting experience at BDO India, specializing in enterprise data platforms, cloud cost optimization, and AI-powered automation. Experienced in Microsoft Fabric, Azure Databricks, Azure, Python, PySpark, and SQL. Optimized global infrastructure supporting 150+ firms across 9 regions, achieving up to 97% storage reduction and 75% lower provisioned compute capacity on fourfold SKU downgrades. Completed an MBA in Analytics & Data Science.',

  impactStats: [
    { value: '2.5+', label: 'Years Experience' },
    { value: '96–97%', label: 'Storage Reclaimed (~58 TB)' },
    { value: '75%', label: 'Compute Capacity Saved' },
    { value: '150+', label: 'Global Firms (9 Regions)' },
  ],

  experience: [
    {
      company: 'BDO India Service Pvt. Ltd.',
      location: 'Vadodara, Gujarat, India',
      role: 'Associate Consultant – Data Engineering & AI Development',
      period: 'April 2024 – Present',
      highlights: [
        'Global Microsoft Fabric Optimization & FinOps: Optimized Fabric infrastructure across 9 global regions, 150+ firms, and approximately 20 capacities. Right-sized F32/F16 workloads to F8/F4, achieving 75% reduction in provisioned compute capacity on fourfold SKU downgrades. Resolved Delta VACUUM maintenance gaps, reclaiming ~58 TB of OneLake storage (40 TB to 1.2 TB; 20 TB to 0.8 TB), delivering 96–97% storage reduction.',
        'Enterprise Data Archival & Governed Data Access: Engineered a Dataverse archival platform using Fabric, OneLake, Azure Databricks, PySpark, and Delta Lake, including a source table with 320M+ records. Implemented incremental processing, audit ingestion, and reconciliation with secure retrieval via Unity Catalog, Databricks SQL APIs, Power Automate, Power Apps, and service-principal authentication.',
        'Enterprise Data Engineering & Medallion Architecture: Built scalable ETL/ELT pipelines integrating Azure SQL and REST APIs with Bronze, Silver, and Gold Lakehouses through Fabric Pipelines and PySpark Notebooks. Implemented pagination, data validation, failure alerts, and automated infrastructure provisioning using Terraform, Octopus Deploy, and CI/CD pipelines.',
        'Enterprise AI Solutions & Business Automation: Designed and deployed a Microsoft Copilot Studio agent supporting 6+ business workflows, including appointments, orders, invoice retrieval, tasks, and case management. Integrated conversational business operations into Canvas and Model-Driven Power Apps through Power Automate and Prompt Actions.',
      ],
    },
  ],

  education: [
    {
      degree: 'Master of Business Administration (MBA)',
      specialization: 'Analytics & Data Science | CGPA: 8.65 / 10',
      institution: 'Manipal University Jaipur, Rajasthan',
      period: '2024 – 2026',
    },
    {
      degree: 'Bachelor of Technology (B.Tech)',
      specialization: 'Information Technology | SGPA: 7.94 / 10',
      institution: 'Buddha Institute of Technology (AKTU), Gorakhpur, U.P.',
      period: '2020 – 2024',
    },
  ],

  certifications: [
    {
      name: 'Microsoft Certified: Azure AI Engineer Associate',
      issuer: 'Microsoft',
      code: 'AI-102',
      detail: 'Azure AI Services, Azure OpenAI, AI Solution Development',
      url: 'https://learn.microsoft.com/en-us/users/vishwasgupta-2965/credentials/5b0bf3db8810f946',
      status: 'Active',
    },
    {
      name: 'IBM AI Developer Specialization Certificate',
      issuer: 'IBM / Coursera',
      code: 'IBM AI',
      detail: 'Generative AI, Python, Machine Learning, Deep Learning, AI Applications',
      url: 'https://www.coursera.org/account/accomplishments/specialization/2M9F5QT2604S',
      status: 'Active',
    },
  ],

  achievements: [
    {
      title: 'Global IT Above & Beyond Recognition — July 2026',
      org: 'BDO Global IT',
      description:
        'Featured in the global IT recognition initiative for professional contributions and commitment to successful project delivery.',
    },
    {
      title: 'SPOT Awards — 2 Consecutive Quarters',
      org: 'BDO India Service Pvt. Ltd.',
      description:
        'Recognized for exceptional performance, proactive project ownership, technical contributions, and consistent delivery of high-impact enterprise solutions.',
    },
  ],

  skills: {
    'Programming & Query Languages': 'Python, PySpark, SQL, T-SQL, Apache Spark, JSON',
    'Cloud & Data Platforms':
      'Microsoft Fabric, Microsoft Azure, Azure Databricks, Azure SQL Database, Azure Data Lake Storage Gen2 (ADLS), OneLake, Delta Lake, Unity Catalog, Microsoft Dataverse',
    'Data Engineering & Architecture':
      'ETL/ELT, Medallion Architecture (Bronze/Silver/Gold), Lakehouse, Fabric Pipelines, Spark Notebooks, Incremental Ingestion, Delta MERGE, Watermarking, Data Modeling, Data Quality, Schema Evolution, Data Reconciliation, Metadata-Driven ETL, Dead-Letter Queue (DLQ)',
    'Cloud Optimization & Platform Engineering':
      'FinOps, Fabric Capacity Management, Spark Optimization, Performance Tuning, Workload Scheduling, Delta VACUUM, Resource Monitoring, Fabric Activator',
    'Generative AI & Machine Learning':
      'Azure AI Foundry, Azure OpenAI, AI Agents, Microsoft Copilot Studio, Fabric Data Agent, Generative AI, RAG, Vector Embeddings, Model Context Protocol (MCP), Prompt Engineering, Machine Learning, Anomaly Detection, Computer Vision, YOLO',
    'Enterprise Integration & Power Platform':
      'REST APIs, FastAPI, Databricks SQL Statement Execution API, Power Automate, Power Apps (Canvas and Model-Driven Apps), Microsoft Dataverse, API Integration',
    'DevOps, Infrastructure & Security':
      'Terraform, Octopus Deploy, Azure DevOps, Git, CI/CD Pipelines, Unit Testing, System Testing, Microsoft Entra ID, Service Principals, OAuth 2.0',
    'Frameworks & Developer Tools':
      'Pandas, NumPy, Scikit-learn, OpenCV, Watchdog, SSMS, Postman, VS Code, Jupyter Notebooks, Azure Portal',
  },
};

export const timeline = [
  {
    year: '2026',
    title: 'Global IT Above & Beyond Recognition',
    org: 'BDO Global IT — July 2026',
    description:
      'Featured in the global IT recognition initiative for technical impact and commitment to enterprise delivery.',
  },
  {
    year: '2026',
    title: 'Completed MBA — Analytics & Data Science',
    org: 'Manipal University Jaipur',
    description:
      'Completed MBA with CGPA 8.65 / 10 alongside full-time consulting in data engineering and AI.',
  },
  {
    year: '2025',
    title: 'Global Fabric FinOps & 320M+ Archival Platform',
    org: 'BDO India Service Pvt. Ltd.',
    description:
      'Reclaimed ~58 TB OneLake storage (96–97% reduction), lowered compute capacity by 75%, and built Dataverse–Databricks archival.',
  },
  {
    year: '2025',
    title: 'IBM AI Developer Specialization',
    org: 'IBM / Coursera',
    description:
      'Completed specialization covering Generative AI, Python, Machine Learning, Deep Learning, and AI Applications.',
  },
  {
    year: '2024',
    title: 'Azure AI Engineer Certified (AI-102)',
    org: 'Microsoft',
    description:
      'Earned Microsoft Certified: Azure AI Engineer Associate credential covering Azure AI Services and Azure OpenAI.',
  },
  {
    year: '2024',
    title: 'Joined BDO India & 2× SPOT Awards',
    org: 'BDO India Service Pvt. Ltd.',
    description:
      'Started April 2024; recognized across two consecutive quarters for proactive ownership and enterprise delivery.',
  },
  {
    year: '2024',
    title: 'Graduated B.Tech in Information Technology',
    org: 'Buddha Institute of Technology (AKTU), Gorakhpur',
    description: 'Graduated with SGPA 7.94 / 10.',
  },
];
