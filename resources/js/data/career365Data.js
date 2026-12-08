import {
  Shield,
  Cloud,
  Server,
  Lock,
  Laptop,
  Code2,
  Database,
  BarChart3,
  Sparkles,
  Layers,
  Terminal
} from 'lucide-react';

export const WHATSAPP_NUMBER = '917905343569';

export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/**
 * Interactive Lab Scenarios showcasing real Microsoft 365 & Cloud administration tasks.
 */
export const LAB_SCENARIOS = [
  {
    id: 'exchange',
    label: 'Exchange Mail Flow',
    command: 'Get-MessageTrace -SenderAddress "hr@campus.edu" -StartDate (Get-Date).AddHours(-2)',
    env: 'Exchange Online PowerShell',
    output: [
      'Connecting to Exchange Online Management Shell v3.5...',
      'Authenticated as: admin@career365lab.onmicrosoft.com',
      '',
      'Received              SenderAddress     RecipientAddress       Status     Size',
      '--------              -------------     ----------------       ------     ----',
      '12/07/2026 18:42:11   hr@campus.edu     student01@campus.edu   Delivered  48 KB',
      '12/07/2026 18:43:05   hr@campus.edu     placement@corp.in      Pending    112 KB',
      '',
      '✓ Diagnostic: SPF/DKIM aligned. Connector TLS 1.3 verified.'
    ]
  },
  {
    id: 'entra',
    label: 'Entra ID Conditional Access',
    command: 'Get-MgIdentityConditionalAccessPolicy | Select DisplayName, State',
    env: 'Microsoft Graph CLI',
    output: [
      'Importing Microsoft.Graph.Identity.SignIns...',
      'Tenant: Career365-Enterprise-Sandbox (Zero Trust Mode)',
      '',
      'DisplayName                                State',
      '-----------                                -----',
      'CA01-Require-MFA-All-Users                 enabled',
      'CA02-Block-Legacy-Authentication           enabled',
      'CA03-Require-Compliant-Intune-Device       enabledForReportingButNotEnforced',
      '',
      '✓ Security Score Impact: +18% Identity Hardening Verified.'
    ]
  },
  {
    id: 'intune',
    label: 'Intune Autopilot',
    command: 'Get-MgDeviceManagementWindowsAutopilotDeviceIdentity | Format-Table SerialNumber, GroupTag',
    env: 'Microsoft Intune Endpoint Lab',
    output: [
      'Querying Windows Autopilot Deployment Service...',
      '',
      'SerialNumber        GroupTag               DeploymentProfile',
      '------------        --------               -----------------',
      'PF3X98A1            BU-LAB-WORKSTATION     ZeroTouch-EntraJoin-Win11',
      'PF3X98B4            BU-LAB-WORKSTATION     ZeroTouch-EntraJoin-Win11',
      '',
      '✓ BitLocker + Defender for Endpoint baselines queued for auto-enrolment.'
    ]
  },
  {
    id: 'azure',
    label: 'Azure VM & NSG',
    command: 'az vm list --resource-group rg-prod-cloud --output table',
    env: 'Azure Cloud Shell',
    output: [
      'Name               ResourceGroup    Location      PowerState    PublicIps',
      '-----------------  ---------------  ------------  ------------  -------------',
      'vm-web-prod-01     rg-prod-cloud    centralindia  VM running    20.204.118.42',
      'vm-sql-prod-01     rg-prod-cloud    centralindia  VM running    Private VNet',
      '',
      '✓ NSG Inbound Rule: Port 443 Allowed | RDP 3389 Restricted via Bastion.'
    ]
  }
];

export const FAQ_ITEMS = [
  {
    q: 'How does the pilot batch work for Bundelkhand University?',
    a: 'We begin with a zero-friction introductory Microsoft 365 workshop for interested final-year students, followed by a focused pilot batch aligned to your academic timetable so faculty can evaluate real engagement and lab outcomes before scaling.'
  },
  {
    q: 'What does "Lifetime Support" actually include?',
    a: 'There is no expiry tied to a batch end date. Students continue receiving mock interviews, resume updates, and company introductions until placed—and can return later for job switches or training on new technology tracks at zero extra cost.'
  },
  {
    q: 'Are vendor certification exam fees included in the package?',
    a: 'Career365Academy provides complete certification path guidance, exam-objective study plans, hands-on labs, and timed mock tests. Students book and pay exam fees directly to the certifying vendor (Microsoft, AWS, Cisco, etc.).'
  },
  {
    q: 'Do students need prior cloud or coding experience?',
    a: 'No prior cloud administration experience is required. Every track is structured into 5 progressive layers starting from core foundations and advancing into real-world enterprise labs, troubleshooting, and interview readiness.'
  }
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Introductory Campus Workshop',
    subtitle: 'Zero-friction orientation for final-year students',
    description:
      'Live demonstration of real Microsoft 365 & Azure enterprise environments, career roadmaps, and hands-on cloud sandboxes right on campus.',
    outcome: 'Students experience live tenant administration before enrolling.'
  },
  {
    step: '02',
    title: '5-Layer Structured Training',
    subtitle: 'Foundations to production-grade troubleshooting',
    description:
      'Every track progresses through Foundations, Core Administration, Security & Governance, Real-Time Ticket Labs, and Mock Interviews.',
    outcome: 'Eliminates theory-only gaps with repeatable enterprise lab scenarios.'
  },
  {
    step: '03',
    title: 'Global Certification Readiness',
    subtitle: 'Mapped to Microsoft, AWS, and Cisco exam blueprints',
    description:
      'Objective-by-objective study plans, timed practice tests, and scenario walkthroughs for MS-900, MS-102, AZ-104, SC-300, and AWS SAA.',
    outcome: 'High first-attempt readiness with employer-verified credentials.'
  },
  {
    step: '04',
    title: 'Lifetime Placement & Career Support',
    subtitle: 'No expiry tied to batch completion',
    description:
      'Dedicated Technical + HR mock interviews, ATS resume positioning, and ongoing referrals until placed—plus free upskilling for future job switches.',
    outcome: 'Long-term career partnership for every Bundelkhand University graduate.'
  }
];

export const TRACK_CATEGORIES = [
  'All',
  'Core Flagship',
  'Cloud',
  'Infrastructure',
  'Security',
  'Modern Workplace',
  'Engineering',
  'Data',
  'Low-Code & BI',
  'Emerging Tech'
];

export const TECHNOLOGY_TRACKS = [
  {
    id: 'm365',
    number: '01',
    name: 'Microsoft 365 Enterprise Administration',
    category: 'Core Flagship',
    accent: 'from-[#0B467C] to-[#0078D4]',
    icon: Shield,
    summary:
      'Master tenant architecture, Exchange Online mail flow, Entra ID identity, Teams governance, and SharePoint enterprise collaboration.',
    roles: ['M365 Administrator', 'Messaging Engineer', 'Modern Workplace Analyst'],
    certifications: ['MS-900', 'MS-102'],
    layers: [
      'Layer 1 — Cloud Tenant Foundations, DNS, Custom Domains & Licensing',
      'Layer 2 — Exchange Online Mail Flow, Connectors, SPF/DKIM/DMARC',
      'Layer 3 — Entra ID Users, Groups, SSPR, MFA & Conditional Access',
      'Layer 4 — SharePoint, OneDrive & Microsoft Teams Governance Labs',
      'Layer 5 — Real-Time Support Ticket Simulations & MS-102 Interview Prep'
    ]
  },
  {
    id: 'azure',
    number: '02',
    name: 'Microsoft Azure Cloud Infrastructure',
    category: 'Cloud',
    accent: 'from-sky-600 to-cyan-500',
    icon: Cloud,
    summary:
      'Design, deploy, and operate resilient Azure Virtual Networks, VMs, Load Balancers, Storage, and Azure Monitor observability.',
    roles: ['Azure Cloud Administrator', 'Cloud Support Engineer', 'Junior Cloud Architect'],
    certifications: ['AZ-900', 'AZ-104'],
    layers: [
      'Layer 1 — Azure Subscriptions, Resource Groups, RBAC & Policy',
      'Layer 2 — Virtual Networks, Subnets, Peering, NSGs & Bastion',
      'Layer 3 — Azure VMs, Scale Sets, App Services & Blob Storage',
      'Layer 4 — Backup, Site Recovery, Azure Monitor & Cost Governance',
      'Layer 5 — Production Incident Drills & AZ-104 Exam Readiness'
    ]
  },
  {
    id: 'aws',
    number: '03',
    name: 'AWS Solutions & Cloud Operations',
    category: 'Cloud',
    accent: 'from-amber-500 to-orange-600',
    icon: Server,
    summary:
      'Build scalable AWS architectures with EC2, VPC, S3, IAM, RDS, and CloudWatch following Well-Architected best practices.',
    roles: ['AWS Cloud Engineer', 'Cloud Ops Associate', 'Junior Solutions Architect'],
    certifications: ['CLF-C02', 'SAA-C03'],
    layers: [
      'Layer 1 — IAM Least Privilege, Organizations & Billing Alarms',
      'Layer 2 — VPC Networking, Subnets, NAT Gateways & Route Tables',
      'Layer 3 — EC2 Auto Scaling, Application Load Balancers & S3',
      'Layer 4 — RDS, Lambda Serverless & CloudWatch Observability',
      'Layer 5 — Multi-Tier Architecture Labs & AWS Interview Scenarios'
    ]
  },
  {
    id: 'networking',
    number: '04',
    name: 'Enterprise Networking & Hybrid Infra',
    category: 'Infrastructure',
    accent: 'from-slate-700 to-slate-900',
    icon: Layers,
    summary:
      'Bridge on-premises Windows Server, Active Directory, DNS/DHCP, and Cisco routing with hybrid cloud VPN and ExpressRoute.',
    roles: ['Network & System Administrator', 'Hybrid Infrastructure Engineer', 'IT Support Specialist'],
    certifications: ['CCNA', 'AZ-800'],
    layers: [
      'Layer 1 — OSI Model, IPv4 Subnetting, VLANs & Switching Basics',
      'Layer 2 — Windows Server Active Directory, GPO, DNS & DHCP',
      'Layer 3 — Routing Protocols, Firewalls & Site-to-Site VPNs',
      'Layer 4 — Hybrid Entra Connect & Seamless SSO Integration',
      'Layer 5 — Packet Capture Diagnostics & NOC Troubleshooting Labs'
    ]
  },
  {
    id: 'security',
    number: '05',
    name: 'Microsoft Security & SOC Operations',
    category: 'Security',
    accent: 'from-rose-600 to-red-500',
    icon: Lock,
    summary:
      'Implement Zero Trust with Entra ID Protection, Defender XDR, Purview DLP, and Microsoft Sentinel SIEM threat hunting.',
    roles: ['SOC Analyst L1/L2', 'Identity Security Engineer', 'M365 Security Admin'],
    certifications: ['SC-900', 'SC-200', 'SC-300'],
    layers: [
      'Layer 1 — Zero Trust Principles, Identity Risk & Privileged Access (PIM)',
      'Layer 2 — Microsoft Defender for Office 365 & Endpoint Hardening',
      'Layer 3 — Microsoft Purview Sensitivity Labels, DLP & Compliance',
      'Layer 4 — Microsoft Sentinel KQL Queries, Playbooks & Incident Triage',
      'Layer 5 — Live Phishing & Ransomware Tabletop Response Labs'
    ]
  },
  {
    id: 'intune',
    number: '06',
    name: 'Modern Workplace & Intune Endpoints',
    category: 'Modern Workplace',
    accent: 'from-indigo-600 to-blue-600',
    icon: Laptop,
    summary:
      'Automate zero-touch Windows Autopilot provisioning, macOS/mobile MDM policies, BitLocker encryption, and compliance baselines.',
    roles: ['Intune Endpoint Engineer', 'Modern Workplace Specialist', 'Desktop Engineering Lead'],
    certifications: ['MD-102'],
    layers: [
      'Layer 1 — MDM/MAM Architecture & Entra Device Join Models',
      'Layer 2 — Windows Autopilot Profiles, ESP & Dynamic Device Groups',
      'Layer 3 — App Packaging (Win32), Patch Rings & Update Compliance',
      'Layer 4 — BitLocker, AppLocker & Conditional Access Compliance',
      'Layer 5 — Endpoint Rollout Capstones & MD-102 Mock Assessments'
    ]
  },
  {
    id: 'devops',
    number: '07',
    name: 'DevOps, CI/CD & Cloud Automation',
    category: 'Engineering',
    accent: 'from-emerald-600 to-teal-600',
    icon: Terminal,
    summary:
      'Automate infrastructure and releases using Git, Docker, Kubernetes, Terraform, GitHub Actions, and Azure DevOps pipelines.',
    roles: ['Junior DevOps Engineer', 'Platform Automation Engineer', 'Site Reliability Associate'],
    certifications: ['AZ-400', 'Terraform Associate'],
    layers: [
      'Layer 1 — Linux Shell, Git Branching Workflows & YAML Pipelines',
      'Layer 2 — Docker Containerization & Multi-Stage Builds',
      'Layer 3 — Infrastructure as Code with Terraform & Bicep',
      'Layer 4 — Kubernetes (AKS) Deployments & GitHub Actions CI/CD',
      'Layer 5 — Blue-Green Release Lab & DevOps Technical Interviews'
    ]
  },
  {
    id: 'fullstack',
    number: '08',
    name: 'Full-Stack Cloud App Engineering',
    category: 'Engineering',
    accent: 'from-violet-600 to-purple-600',
    icon: Code2,
    summary:
      'Build production web applications with React, TypeScript, REST APIs, relational databases, and cloud-native deployments.',
    roles: ['Full-Stack Developer', 'Cloud Application Engineer', 'Backend API Developer'],
    certifications: ['AZ-204'],
    layers: [
      'Layer 1 — Modern JavaScript/TypeScript, HTML5 & Tailwind UI Systems',
      'Layer 2 — React Component Architecture, State & Routing',
      'Layer 3 — RESTful APIs, Authentication, Validation & Caching',
      'Layer 4 — Database Modeling, Migrations & Cloud App Hosting',
      'Layer 5 — End-to-End Capstone Deployment & Code Review Prep'
    ]
  },
  {
    id: 'data',
    number: '09',
    name: 'Data Engineering & SQL Analytics',
    category: 'Data',
    accent: 'from-cyan-600 to-blue-700',
    icon: Database,
    summary:
      'Design ETL/ELT pipelines, SQL data warehouses, Python transformations, and Azure Data Factory / Fabric workflows.',
    roles: ['Junior Data Engineer', 'SQL & ETL Developer', 'Cloud Data Analyst'],
    certifications: ['DP-900', 'DP-203'],
    layers: [
      'Layer 1 — Relational Modeling, Advanced SQL & Query Optimization',
      'Layer 2 — Python Data Processing with Pandas & Parquet',
      'Layer 3 — Azure Data Lake, Data Factory & Medallion Architecture',
      'Layer 4 — Microsoft Fabric & Synapse Analytics Pipelines',
      'Layer 5 — Real-World Pipeline Debugging & Data Interview Drills'
    ]
  },
  {
    id: 'power',
    number: '10',
    name: 'Power Platform & Power BI Analytics',
    category: 'Low-Code & BI',
    accent: 'from-yellow-500 to-amber-600',
    icon: BarChart3,
    summary:
      'Turn enterprise data into interactive executive dashboards with Power BI, DAX, Power Apps, and Power Automate workflows.',
    roles: ['Power BI Developer', 'Business Intelligence Analyst', 'Power Platform Maker'],
    certifications: ['PL-900', 'PL-300'],
    layers: [
      'Layer 1 — Power Query ETL, Star Schema & Data Modeling',
      'Layer 2 — DAX Measures, Time Intelligence & KPI Design',
      'Layer 3 — Power Apps Canvas/Model-Driven Business Apps',
      'Layer 4 — Power Automate Approvals & M365 Connectors',
      'Layer 5 — Executive Dashboard Portfolio & PL-300 Prep'
    ]
  },
  {
    id: 'ai',
    number: '11',
    name: 'Applied Cloud AI & Copilot Automation',
    category: 'Emerging Tech',
    accent: 'from-fuchsia-600 to-pink-600',
    icon: Sparkles,
    summary:
      'Deploy practical enterprise AI solutions using Azure OpenAI, Copilot Studio agents, RAG workflows, and responsible AI governance.',
    roles: ['AI Automation Specialist', 'Copilot Solutions Developer', 'Cloud AI Associate'],
    certifications: ['AI-900', 'AI-102'],
    layers: [
      'Layer 1 — Generative AI Foundations, Prompt Engineering & Tokens',
      'Layer 2 — Microsoft 365 Copilot Readiness & Data Governance',
      'Layer 3 — Copilot Studio Custom Campus & Enterprise Agents',
      'Layer 4 — Azure AI Services & Retrieval-Augmented Generation (RAG)',
      'Layer 5 — Capstone AI Assistant Build & Emerging Tech Interviews'
    ]
  }
];
