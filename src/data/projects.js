// data/projects.js — Synced with public/resume_updated.pdf + existing open-source projects

export const professionalProjects = [
  {
    id: 'fabric-finops',
    title: 'Global Microsoft Fabric Optimization & FinOps',
    metric: '58 TB',
    metricLabel: 'OneLake Reclaimed',
    description:
      'Optimized Fabric infrastructure across 9 global regions, 150+ firms, and ~20 capacities. Right-sized F32/F16 workloads to F8/F4 (75% lower provisioned compute on fourfold SKU downgrades) and resolved Delta VACUUM gaps, reclaiming ~58 TB (96–97% storage reduction).',
    tech: ['Microsoft Fabric', 'FinOps', 'OneLake', 'Delta VACUUM', 'Spark Optimization'],
    category: 'Data Engineering',
    type: 'professional',
  },
  {
    id: 'crm-archival',
    title: 'Enterprise CRM Archival & Databricks Integration',
    metric: '320M+',
    metricLabel: 'Records Governed',
    description:
      'Designed a Dataverse archival platform migrating from Synapse Link (ADLS Gen2) to Link to Microsoft Fabric. Built near-real-time OneLake sync, watermark-based incremental loads, Delta MERGE, reconciliation, and governed Unity Catalog access including a 320M+ record table.',
    tech: ['Microsoft Dataverse', 'Azure Databricks', 'PySpark', 'Delta Lake', 'Unity Catalog', 'SQL'],
    category: 'Data Engineering',
    type: 'professional',
  },
  {
    id: 'medallion-pipeline',
    title: 'Enterprise Data Engineering Platform – Medallion Architecture',
    metric: '5 Envs',
    metricLabel: 'SBX to PRD CI/CD',
    description:
      'Engineered a metadata-driven data platform integrating Azure SQL Database with Bronze, Silver, and Gold Lakehouses via Fabric Pipelines and modular PySpark Notebooks. Added watermarking, structured logging, DLQ, Delta retention/VACUUM, and Terraform/Octopus Deploy across SBX, DEV, TST, ACC, and PRD.',
    tech: ['Microsoft Fabric', 'Azure SQL Database', 'PySpark', 'Delta Lake', 'Terraform', 'Octopus Deploy'],
    category: 'Data Engineering',
    type: 'professional',
  },
  {
    id: 'rag-mcp',
    title: 'Privacy-Preserving RAG Agent with MCP Server Integration',
    metric: '100%',
    metricLabel: 'Local PDF Privacy',
    description:
      'Architected a hybrid RAG solution integrating Microsoft Copilot Studio with a custom Python MCP server. Kept original PDFs locally while publishing vector embeddings to an Azure container with event-driven Python Watchdog sync for additions, updates, and deletions.',
    tech: ['Copilot Studio', 'Python', 'MCP', 'Azure', 'Vector Embeddings', 'Watchdog', 'RAG'],
    category: 'AI & ML',
    type: 'professional',
  },
  {
    id: 'migration-validator',
    title: 'Enterprise Website Migration Validation Platform',
    metric: '4,342',
    metricLabel: 'URLs Validated',
    description:
      'Developed a content-first migration validation platform comparing source and target sites independently of HTML structure. Handles large inventories including a 4,342-URL sitemap, detecting missing/repeated content, images, navigation, and widgets with HTML and CSV/Excel reports.',
    tech: ['Python', 'Browser Automation', 'Concurrent Processing', 'DOM Analysis', 'CSV/Excel'],
    category: 'Data Engineering',
    type: 'professional',
  },
  {
    id: 'json-validation',
    title: 'Automated Cross-Environment JSON Validation Tool',
    metric: 'Auto',
    metricLabel: 'Env Reconciliation',
    description:
      'Developed an automated JSON comparison tool for Finance and Supply Chain teams, identifying missing fields, mismatched values, and discrepancies across application environments to streamline release verification.',
    tech: ['JSON', 'Data Validation', 'Process Automation', 'Environment Reconciliation'],
    category: 'Data Engineering',
    type: 'professional',
  },
  {
    id: 'ai-agent',
    title: 'End-to-End AI Conversational Agent – Copilot Studio',
    metric: '6+',
    metricLabel: 'Business Workflows',
    description:
      'Designed and deployed a Microsoft Copilot Studio agent supporting 6+ workflows including appointments, orders, invoice retrieval, tasks, and case management — integrated into Canvas and Model-Driven Power Apps via Power Automate and Prompt Actions.',
    tech: ['Copilot Studio', 'Power Automate', 'Canvas App', 'Model-Driven App', 'Prompt Actions'],
    category: 'AI & ML',
    type: 'professional',
  },
  {
    id: 'wall-detection',
    title: 'Intelligent Computer Vision – Wall Detection & Measurement',
    metric: 'YOLO',
    metricLabel: 'Spatial Inference',
    description:
      'Engineered a YOLO-based object detection solution to classify company-owned walls from images with spatial measurement logic for height and width estimation, exposed via FastAPI REST endpoints.',
    tech: ['Python', 'YOLO', 'OpenCV', 'FastAPI', 'Computer Vision'],
    category: 'Computer Vision',
    type: 'professional',
  },
  {
    id: 'fraud-detection',
    title: 'Financial Fraud Detection & Transaction Anomaly Analytics',
    metric: 'ML',
    metricLabel: 'Anomaly Detection',
    description:
      'Developed a financial transaction analytics solution using EDA, feature engineering, statistical techniques, and ML anomaly detection to identify suspicious transaction patterns for business investigation.',
    tech: ['Python', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn'],
    category: 'AI & ML',
    type: 'professional',
  },
];

export const personalProjects = [
  {
    id: 'face-matching',
    title: 'Face Matching Web App',
    description:
      'A Streamlit-based web application that matches faces between two images (captured via webcam or uploaded) and provides an accuracy percentage with visual feedback using OpenCV.',
    tech: ['Python', 'Streamlit', 'OpenCV', 'Computer Vision'],
    category: 'Computer Vision',
    type: 'personal',
    github: 'https://github.com/GeekyVishwas/Face-Matching-Web-App',
  },
  {
    id: 'smart-attendance',
    title: 'Smart Attendance Management System',
    description:
      'Face-recognition-based attendance system using Python, OpenCV, and dlib. Captures user images, trains a classifier, and records attendance automatically into CSV or a MySQL database.',
    tech: ['Python', 'OpenCV', 'face_recognition', 'dlib', 'MySQL'],
    category: 'Computer Vision',
    type: 'personal',
    github: 'https://github.com/GeekyVishwas/Smart-Attendance-Management-System',
  },
  {
    id: 'hand-gesture',
    title: 'Hand Gesture Presentation Control',
    description:
      'Enables gesture-based control of presentations using OpenCV and Mediapipe. Supports next/previous slides, pointing, underlining, and erasing — no mouse or keyboard needed.',
    tech: ['Python', 'OpenCV', 'Mediapipe', 'Computer Vision'],
    category: 'Computer Vision',
    type: 'personal',
    github: 'https://github.com/GeekyVishwas/Hand-Gesture-Based-Presentation-Control',
  },
  {
    id: 'diabetes-prediction',
    title: 'Diabetes Prediction App',
    description:
      'Machine learning-powered Streamlit web application that predicts diabetes risk based on user-inputted health parameters with trained ML models for accurate, swift risk assessments.',
    tech: ['Python', 'Streamlit', 'Scikit-learn', 'Machine Learning'],
    category: 'AI & ML',
    type: 'personal',
    github: 'https://github.com/GeekyVishwas/diabetes_prediction',
  },
  {
    id: 'rock-paper-scissors',
    title: 'Hand Gesture Rock Paper Scissors',
    description:
      'Interactive hand-gesture-based Rock Paper Scissors game using OpenCV and a Hand Tracking Module. The user plays live against the computer by showing their choice to the webcam.',
    tech: ['Python', 'OpenCV', 'Hand Tracking Module'],
    category: 'Computer Vision',
    type: 'personal',
    github: 'https://github.com/GeekyVishwas/Rock-Paper-Scissors-Game',
  },
  {
    id: 'mini-alexa',
    title: 'Mini Alexa Voice Assistant',
    description:
      'A Python voice assistant inspired by Alexa that listens to voice commands, searches Wikipedia, plays music, and tells jokes — responding via speech synthesis using pyttsx3.',
    tech: ['Python', 'speech_recognition', 'pyttsx3', 'Wikipedia API'],
    category: 'AI & ML',
    type: 'personal',
    github: 'https://github.com/GeekyVishwas/Mini-Alexa',
  },
  {
    id: 'ball-tracking',
    title: 'Real-Time Ball Tracking',
    description:
      'Tracks the trajectory of a specific object (green ball) in a video stream using OpenCV computer vision techniques. Provides real-time visual feedback with path visualization.',
    tech: ['Python', 'OpenCV', 'Computer Vision'],
    category: 'Computer Vision',
    type: 'personal',
    github: 'https://github.com/GeekyVishwas/Ball-tracking',
  },
];

export const allProjects = [...professionalProjects, ...personalProjects];

export const categories = ['All', 'Professional', 'Personal', 'Data Engineering', 'AI & ML', 'Computer Vision'];

// Data cards powering the 3D Hero fan (strictly real work, zero stock images)
export const heroCards = [
  {
    id: 'fabric-finops',
    eyebrow: 'Microsoft Fabric',
    metric: '58 TB',
    title: 'OneLake FinOps',
    sub: '96–97% storage reclaimed · 75% lower compute across 150+ firms',
    tag: '01 / 05',
  },
  {
    id: 'crm-archival',
    eyebrow: 'Azure Databricks',
    metric: '320M+',
    title: 'CRM Archival',
    sub: 'Dataverse to OneLake & Unity Catalog Delta Lake',
    tag: '02 / 05',
  },
  {
    id: 'rag-mcp',
    eyebrow: 'Applied AI',
    metric: 'RAG + MCP',
    title: 'Private AI Agent',
    sub: 'Local PDFs with Python Watchdog & Azure vector index',
    tag: '03 / 05',
  },
  {
    id: 'medallion-pipeline',
    eyebrow: 'Platform Eng.',
    metric: '5 Envs',
    title: 'Medallion ETL',
    sub: 'Metadata-driven Bronze / Silver / Gold · Terraform CI/CD',
    tag: '04 / 05',
  },
  {
    id: 'migration-validator',
    eyebrow: 'Automation',
    metric: '4,342',
    title: 'URL Validator',
    sub: 'Content-first migration audits & interactive reports',
    tag: '05 / 05',
  },
];
