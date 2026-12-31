// data/showcase.js — Vishwas Gupta's real content structured for the Jack-inspired redesign
// Synced with public/resume_updated.pdf

export const marqueeRow1 = [
  { label: 'FinOps', value: '58 TB', sub: 'OneLake Reclaimed', accent: 'from-[#18011F] via-[#7621B0]/40 to-[#0C0C0C]' },
  { label: 'Compute', value: '75%', sub: 'SKU Capacity Saved', accent: 'from-[#1A1C24] via-[#646973]/30 to-[#0C0C0C]' },
  { label: 'Global Scale', value: '150+', sub: 'Firms Supported', accent: 'from-[#1E081F] via-[#B600A8]/35 to-[#0C0C0C]' },
  { label: 'Footprint', value: '9', sub: 'Global Regions', accent: 'from-[#161922] via-[#BBCCD7]/20 to-[#0C0C0C]' },
  { label: 'Dataverse', value: '320M+', sub: 'Records Archived', accent: 'from-[#220B04] via-[#BE4C00]/35 to-[#0C0C0C]' },
  { label: 'Platform', value: 'Fabric', sub: 'OneLake & Pipelines', accent: 'from-[#18011F] via-[#7621B0]/35 to-[#0C0C0C]' },
  { label: 'Lakehouse', value: 'Delta', sub: 'MERGE & VACUUM', accent: 'from-[#1A1C24] via-[#646973]/30 to-[#0C0C0C]' },
  { label: 'Databricks', value: 'Unity', sub: 'Governed Catalog', accent: 'from-[#1D1224] via-[#B600A8]/30 to-[#0C0C0C]' },
  { label: 'Architecture', value: '3-Tier', sub: 'Bronze · Silver · Gold', accent: 'from-[#161922] via-[#BBCCD7]/20 to-[#0C0C0C]' },
  { label: 'IaC & CI/CD', value: '5 Envs', sub: 'Terraform & Octopus', accent: 'from-[#220B04] via-[#BE4C00]/35 to-[#0C0C0C]' },
  { label: 'Storage', value: '97%', sub: '40 TB → 1.2 TB', accent: 'from-[#18011F] via-[#7621B0]/40 to-[#0C0C0C]' },
];

export const marqueeRow2 = [
  { label: 'Applied AI', value: 'RAG', sub: 'MCP Server + Watchdog', accent: 'from-[#1E081F] via-[#B600A8]/35 to-[#0C0C0C]' },
  { label: 'Copilot', value: '6+ Flows', sub: 'Power Apps AI Agent', accent: 'from-[#18011F] via-[#7621B0]/40 to-[#0C0C0C]' },
  { label: 'Migration', value: '4,342', sub: 'URLs Validated', accent: 'from-[#161922] via-[#BBCCD7]/20 to-[#0C0C0C]' },
  { label: 'Microsoft', value: 'AI-102', sub: 'Azure AI Certified', accent: 'from-[#220B04] via-[#BE4C00]/35 to-[#0C0C0C]' },
  { label: 'IBM / Coursera', value: 'AI Dev', sub: 'Specialization Cert', accent: 'from-[#1A1C24] via-[#646973]/30 to-[#0C0C0C]' },
  { label: 'BDO India', value: '2× SPOT', sub: 'Consecutive Awards', accent: 'from-[#1E081F] via-[#B600A8]/35 to-[#0C0C0C]' },
  { label: 'Global IT', value: 'Jul 26', sub: 'Above & Beyond', accent: 'from-[#18011F] via-[#7621B0]/40 to-[#0C0C0C]' },
  { label: 'MBA', value: '8.65', sub: 'Analytics & Data Sci', accent: 'from-[#161922] via-[#BBCCD7]/20 to-[#0C0C0C]' },
  { label: 'Vision AI', value: 'YOLO', sub: 'Wall Height & Width', accent: 'from-[#220B04] via-[#BE4C00]/35 to-[#0C0C0C]' },
  { label: 'Analytics', value: 'ML', sub: 'Fraud Anomaly Engine', accent: 'from-[#1A1C24] via-[#646973]/30 to-[#0C0C0C]' },
];

export const experiencePillars = [
  {
    num: '01',
    name: 'Global Microsoft Fabric Optimization & FinOps',
    meta: '9 Regions · 150+ Firms · ~58 TB Reclaimed',
    desc: 'Right-sized F32/F16 workloads to F8/F4 through utilization analysis and phased monitoring, achieving 75% reduction in provisioned compute capacity on fourfold SKU downgrades. Resolved Delta VACUUM maintenance gaps, reclaiming ~58 TB of OneLake storage (40 TB → 1.2 TB; 20 TB → 0.8 TB) for 96–97% storage reduction.',
    tags: ['Microsoft Fabric', 'OneLake', 'FinOps', 'Delta VACUUM', 'Spark Optimization'],
  },
  {
    num: '02',
    name: 'Enterprise Data Archival & Governed Data Access',
    meta: '320M+ Records · Unity Catalog',
    desc: 'Engineered a Dataverse archival platform using Fabric, OneLake, Azure Databricks, PySpark, and Delta Lake, including a 320M+ record source table. Implemented incremental loads, reconciliation, audit ingestion, and secure retrieval via Unity Catalog, Databricks SQL APIs, Power Automate, Power Apps, and service-principal auth.',
    tags: ['Dataverse', 'Azure Databricks', 'PySpark', 'Delta Lake', 'Unity Catalog'],
  },
  {
    num: '03',
    name: 'Enterprise Data Engineering & Medallion Architecture',
    meta: 'SBX · DEV · TST · ACC · PRD',
    desc: 'Built scalable metadata-driven ETL/ELT pipelines integrating Azure SQL and REST APIs with Bronze, Silver, and Gold Lakehouses through Fabric Pipelines and PySpark Notebooks. Implemented pagination, watermarking, structured logging, DLQ, validation, failure alerts, Terraform, Octopus Deploy, and CI/CD pipelines.',
    tags: ['Azure SQL', 'REST APIs', 'Medallion ETL', 'Terraform', 'Octopus Deploy'],
  },
  {
    num: '04',
    name: 'Enterprise AI Solutions & Business Automation',
    meta: 'Copilot Studio · 6+ Workflows',
    desc: 'Designed and deployed a Microsoft Copilot Studio agent supporting 6+ business workflows including appointments, orders, invoice retrieval, tasks, and case management. Integrated conversational business operations into Canvas and Model-Driven Power Apps through Power Automate and Prompt Actions.',
    tags: ['Copilot Studio', 'Power Apps', 'Power Automate', 'Prompt Actions'],
  },
  {
    num: '05',
    name: 'Recognition, Awards & Continuous Growth',
    meta: 'Global IT · 2× SPOT · MBA 8.65',
    desc: 'Featured in BDO Global IT Above & Beyond Recognition (July 2026) and earned SPOT Awards for 2 consecutive quarters for proactive ownership and high-impact delivery. Completed MBA in Analytics & Data Science (CGPA 8.65/10), Azure AI-102, and IBM AI Developer Specialization.',
    tags: ['Above & Beyond 2026', '2× SPOT Award', 'Azure AI-102', 'IBM AI Dev', 'MBA'],
  },
];

export const capabilities = experiencePillars;

export const featuredProjects = [
  {
    num: '01',
    category: 'BDO India · FinOps',
    title: 'Global Fabric Optimization',
    buttonLabel: 'Internal Case',
    summary: 'Optimized Microsoft Fabric across 9 global regions, 150+ firms, and ~20 capacities.',
    metrics: [
      { k: '58 TB', v: 'OneLake Reclaimed' },
      { k: '96–97%', v: 'Storage Cut (40→1.2 TB)' },
      { k: '75%', v: 'Lower Compute SKU' },
    ],
    stack: ['Microsoft Fabric', 'OneLake', 'Delta VACUUM', 'FinOps', 'Spark Optimization'],
    flow: ['F32 / F16 Audit', 'Utilization Analysis', 'Phased Right-Sizing → F8 / F4', 'Delta VACUUM Automation'],
    palette: 'from-[#18011F] via-[#7621B0]/45 to-[#0C0C0C]',
  },
  {
    num: '02',
    category: 'BDO India · Archival',
    title: 'CRM Archival & Databricks',
    buttonLabel: 'Internal Case',
    summary: 'Re-architected Dataverse archival from Synapse Link to Link to Fabric with Unity Catalog.',
    metrics: [
      { k: '320M+', v: 'Records Source Table' },
      { k: 'Delta', v: 'MERGE & Reconciliation' },
      { k: 'Entra ID', v: 'Service-Principal Auth' },
    ],
    stack: ['Dataverse', 'Fabric OneLake', 'Azure Databricks', 'Unity Catalog', 'PySpark'],
    flow: ['Dataverse Near-RT Sync', 'OneLake Landing', 'Incremental Watermark Load', 'Unity Catalog SQL API'],
    palette: 'from-[#220B04] via-[#BE4C00]/40 to-[#0C0C0C]',
  },
  {
    num: '03',
    category: 'Applied AI · Privacy',
    title: 'RAG Agent + MCP Server',
    buttonLabel: 'Internal Case',
    summary: 'Hybrid RAG integrating Copilot Studio with a custom Python MCP server keeping PDFs local.',
    metrics: [
      { k: '100%', v: 'Local PDF Privacy' },
      { k: 'MCP', v: 'Custom Python Server' },
      { k: 'Live', v: 'Watchdog Event Sync' },
    ],
    stack: ['Copilot Studio', 'Python', 'MCP', 'Azure Vectors', 'Watchdog', 'RAG'],
    flow: ['Local PDF Watcher', 'Chunk & Embed Locally', 'Azure Vector Container', 'Cited Copilot Responses'],
    palette: 'from-[#1E081F] via-[#B600A8]/40 to-[#0C0C0C]',
  },
  {
    num: '04',
    category: 'Enterprise · Platform',
    title: 'Medallion Data Platform',
    buttonLabel: 'Internal Case',
    summary: 'Metadata-driven Bronze, Silver, and Gold Lakehouse automated across 5 environments.',
    metrics: [
      { k: '5 Envs', v: 'SBX · DEV · TST · ACC · PRD' },
      { k: 'DLQ', v: 'Dead-Letter & Alerts' },
      { k: 'IaC', v: 'Terraform & Octopus' },
    ],
    stack: ['Microsoft Fabric', 'Azure SQL DB', 'PySpark', 'Delta Lake', 'Terraform', 'CI/CD'],
    flow: ['Azure SQL / REST APIs', 'Bronze Raw Ingestion', 'Silver Validated Delta', 'Gold Analytics Lakehouse'],
    palette: 'from-[#141720] via-[#646973]/40 to-[#0C0C0C]',
  },
  {
    num: '05',
    category: 'Open Source · GitHub',
    title: 'Computer Vision & ML Lab',
    buttonLabel: 'Live Project',
    href: 'https://github.com/GeekyVishwas',
    summary: '7 public Python repositories spanning face recognition, hand-gesture control, and ML apps.',
    metrics: [
      { k: '7+', v: 'Open-Source Repos' },
      { k: 'YOLO', v: 'Detection & OpenCV' },
      { k: 'Python', v: 'Streamlit & Scikit-learn' },
    ],
    stack: ['Python', 'OpenCV', 'Mediapipe', 'dlib', 'Streamlit', 'Scikit-learn'],
    flow: ['Face Matching Web App', 'Smart Attendance (MySQL)', 'Gesture Presentation Control', 'Diabetes Risk ML App'],
    palette: 'from-[#161922] via-[#BBCCD7]/25 to-[#0C0C0C]',
  },
];
