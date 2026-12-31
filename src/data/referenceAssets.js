// data/referenceAssets.js — 100% bespoke assets generated specifically for Vishwas Gupta
// 5 flagship projects synced directly with public/resume_updated.pdf
import heroCharacter from '../assets/hero-character.png';
import iconLakehouse from '../assets/portfolio/icon-lakehouse.png';
import iconNeural from '../assets/portfolio/icon-neural.png';
import iconSpark from '../assets/portfolio/icon-spark.png';
import iconCubes from '../assets/portfolio/icon-cubes.png';
import projFinops from '../assets/portfolio/proj-finops.jpg';
import projGlobe from '../assets/portfolio/proj-globe.jpg';
import projArchival from '../assets/portfolio/proj-archival.jpg';
import projRag from '../assets/portfolio/proj-rag.jpg';
import projCv from '../assets/portfolio/proj-cv.jpg';

export const HERO_PORTRAIT_URL = heroCharacter;

export const ABOUT_DECORS = {
  topLeft: { src: iconLakehouse, alt: '3D cloud data lakehouse stack', width: 516, height: 544 },
  bottomLeft: { src: iconSpark, alt: '3D PySpark energy prism', width: 698, height: 814 },
  topRight: { src: iconNeural, alt: '3D AI neural core sphere', width: 714, height: 519 },
  bottomRight: { src: iconCubes, alt: '3D modular data pipeline cubes', width: 644, height: 574 },
};

// All 5 flagship projects from public/resume_updated.pdf — each with its OWN unique main 3D visual
export const REFERENCE_PROJECTS = [
  {
    number: '01',
    category: 'BDO India · FinOps',
    name: 'Global Fabric Optimization',
    summary:
      'Optimized Microsoft Fabric across 9 global regions, 150+ firms & ~20 capacities. Right-sized F32/F16 to F8/F4 SKUs and fixed Delta VACUUM gaps.',
    buttonLabel: 'View Resume',
    href: null,
    metric: '58 TB',
    metricLabel: 'OneLake Storage Reclaimed',
    subMetric: '96–97% storage cut · 75% lower compute capacity',
    metricBg: 'linear-gradient(135deg, #18011F 0%, rgba(182, 0, 168, 0.36) 55%, #0C0C0C 100%)',
    topLeftImage: projGlobe,
    topLeftAlt: 'Global cloud network across 9 regions and 150+ firms',
    topLeftWidth: 1152,
    topLeftHeight: 864,
    mainImage: projFinops,
    mainAlt: 'Microsoft Fabric FinOps compute and storage optimization 3D render',
    mainWidth: 1152,
    mainHeight: 864,
  },
  {
    number: '02',
    category: 'BDO India · Archival',
    name: 'CRM Archival & Databricks',
    summary:
      'Re-architected Dataverse archival from Synapse Link to Link to Fabric with near-RT OneLake sync, watermarked loads, Delta MERGE & Unity Catalog.',
    buttonLabel: 'View Resume',
    href: null,
    metric: '320M+',
    metricLabel: 'Records Governed in Delta Lake',
    subMetric: 'Reconciliation · Audit Ingestion · Service-Principal Auth',
    metricBg: 'linear-gradient(135deg, #220B04 0%, rgba(190, 76, 0, 0.36) 55%, #0C0C0C 100%)',
    topLeftImage: iconLakehouse,
    topLeftAlt: '3D layered data lakehouse stack for Databricks archival',
    topLeftWidth: 516,
    topLeftHeight: 544,
    mainImage: projArchival,
    mainAlt: 'Enterprise Bronze Silver Gold medallion lakehouse archival monolith 3D render',
    mainWidth: 1152,
    mainHeight: 864,
  },
  {
    number: '03',
    category: 'Enterprise · Platform',
    name: 'Medallion Data Platform',
    summary:
      'Metadata-driven Azure SQL & REST API ingestion into Bronze, Silver & Gold Lakehouses with PySpark, DLQ, logging, Terraform & Octopus Deploy.',
    buttonLabel: 'View Resume',
    href: null,
    metric: '5 Envs',
    metricLabel: 'SBX · DEV · TST · ACC · PRD',
    subMetric: 'Watermarking · Automated Alerts · CI/CD Pipelines',
    metricBg: 'linear-gradient(135deg, #121520 0%, rgba(100, 105, 115, 0.42) 55%, #0C0C0C 100%)',
    topLeftImage: iconSpark,
    topLeftAlt: '3D PySpark energy prism representing ETL orchestration',
    topLeftWidth: 698,
    topLeftHeight: 814,
    mainImage: iconCubes,
    mainAlt: '3D modular interlocking data pipeline cubes for Medallion Architecture',
    mainWidth: 644,
    mainHeight: 574,
  },
  {
    number: '04',
    category: 'Applied AI · Privacy',
    name: 'RAG Agent + MCP Server',
    summary:
      'Hybrid RAG integrating Microsoft Copilot Studio with a custom Python MCP server. Keeps original PDFs local with event-driven Watchdog vector sync.',
    buttonLabel: 'View Resume',
    href: null,
    metric: '100%',
    metricLabel: 'Local PDF Document Privacy',
    subMetric: 'Azure Vector Embeddings · Source-Cited Answers',
    metricBg: 'linear-gradient(135deg, #1E081F 0%, rgba(118, 33, 176, 0.42) 55%, #0C0C0C 100%)',
    topLeftImage: iconNeural,
    topLeftAlt: '3D AI neural core representing Copilot Studio RAG agent',
    topLeftWidth: 714,
    topLeftHeight: 519,
    mainImage: projRag,
    mainAlt: 'Privacy-preserving hybrid RAG and MCP server AI agent 3D render',
    mainWidth: 1152,
    mainHeight: 864,
  },
  {
    number: '05',
    category: 'Computer Vision · Open Source',
    name: 'Wall Detection & Vision Lab',
    summary:
      'YOLO + OpenCV object detection estimating company-owned wall height & width via FastAPI REST endpoints — plus 7 public Vision & ML GitHub repos.',
    buttonLabel: 'Live Project',
    href: 'https://github.com/GeekyVishwas',
    metric: 'YOLO + CV',
    metricLabel: 'FastAPI Spatial Inference API',
    subMetric: '4,342-URL Validator · 7+ Open-Source Repos',
    metricBg: 'linear-gradient(135deg, #161822 0%, rgba(187, 204, 215, 0.25) 55%, #0C0C0C 100%)',
    topLeftImage: projGlobe,
    topLeftAlt: '3D global node sphere symbolizing multi-project deployment',
    topLeftWidth: 1152,
    topLeftHeight: 864,
    mainImage: projCv,
    mainAlt: 'Computer vision optical lens casting wireframe detection boxes 3D render',
    mainWidth: 1152,
    mainHeight: 864,
  },
];
