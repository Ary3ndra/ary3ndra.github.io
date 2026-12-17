// Edit this file to change what the site says about you.
// Every page reads from here, so you rarely need to touch the .astro files.

export const profile = {
  name: 'Aryendra',
  role: 'DevOps Engineer',
  tagline:
    'I run and automate Azure infrastructure at enterprise scale: 600+ servers, AKS, Terraform, and CI/CD on Azure DevOps and GitHub Actions.',
  location: 'Pune, India',
  email: '', // optional: add a public contact email, or leave empty to hide it
  links: {
    github: 'https://github.com/Ary3ndra',
    linkedin: 'https://www.linkedin.com/in/ary3ndra',
  },
  about: [
    'I have spent five years running Azure infrastructure in production. Today I look after SAP and enterprise workloads on a hub-and-spoke Azure estate: uptime, incident response, Azure Virtual Desktop, health reporting, and the automation that takes repeat work off the queue.',
    'I hold the Azure DevOps Engineer Expert (AZ-400) certification. Next, I want a platform or DevOps role where I build infrastructure with code and pipelines, not only keep it running.',
  ],
};

// Headline numbers shown in the Monitor stage. Keep each one honest and checkable.
// Leave the list empty to hide the section.
export const impact: { value: string; label: string }[] = [
  { value: '600+', label: 'servers managed on Azure' },
  { value: '99%', label: 'availability for SAP and enterprise workloads' },
  { value: '5 yrs', label: 'running cloud infrastructure in production' },
];

// Leave empty to hide the section. `link` can point to a Credly or Microsoft Learn badge.
export const certifications: { name: string; issuer: string; year: string; link?: string }[] = [
  {
    name: 'DevOps Engineer Expert (AZ-400)',
    issuer: 'Microsoft',
    year: '2026',
    link: 'https://learn.microsoft.com/api/credentials/share/en-gb/ary3ndra/6C4B1E3A682F4C86?sharingId=D79AF6234C3E2072',
  },
  {
    name: 'Azure Administrator Associate (AZ-104)',
    issuer: 'Microsoft',
    year: '2024',
    link: 'https://learn.microsoft.com/api/credentials/share/en-gb/ary3ndra/E83CAD09CAFA671?sharingId=D79AF6234C3E2072',
  },
  {
    name: 'Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    year: '2021',
    link: 'https://learn.microsoft.com/api/credentials/share/en-gb/ary3ndra/F60A2F129F4A3DD8?sharingId=D79AF6234C3E2072',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Cloud', items: ['Azure', 'Azure Virtual Desktop', 'AWS', 'GCP'] },
  { group: 'Infrastructure as Code', items: ['Terraform', 'OpenTofu', 'Bicep', 'Ansible'] },
  { group: 'CI/CD and GitOps', items: ['Azure DevOps', 'GitHub Actions', 'Argo CD', 'Flux CD'] },
  { group: 'Containers', items: ['Kubernetes (AKS)', 'Helm', 'Docker'] },
  { group: 'Scripting', items: ['Python', 'PowerShell', 'Bash'] },
  { group: 'Serverless', items: ['Azure Functions', 'Logic Apps'] },
  { group: 'Observability', items: ['Azure Monitor', 'Prometheus', 'Grafana', 'Loki'] },
  { group: 'Platform', items: ['Linux (RHEL, Ubuntu)', 'VNet / VPC', 'DNS', 'Load balancing'] },
];

export type Project = {
  title: string;
  summary: string;
  stack: string[];
  repo?: string;
  link?: string;
  featured?: boolean; // featured projects show on the home page (first three)
};

export const projects: Project[] = [
  {
    title: 'AzMon-Notify',
    summary:
      'A zero-cost relay for Azure Monitor alerts. It polls Alerts Management over the REST API with your own session, then sends notifications to ntfy, Telegram or a desktop toast, with a live local dashboard.',
    stack: ['Python', 'FastAPI', 'SQLite', 'Server-Sent Events', 'KQL'],
    repo: 'https://github.com/Ary3ndra/AzMon-notify',
    featured: true,
  },
  {
    title: 'Key Vault privileged access flow',
    summary:
      'Replaced a licensed third-party PAM tool with a privileged access flow built on Azure Key Vault, Python and Azure Functions, delivered through CI/CD. The team dropped the licence cost.',
    stack: ['Azure Key Vault', 'Azure Functions', 'Python', 'Azure DevOps'],
    featured: true,
  },
  {
    title: 'Self-healing infrastructure',
    summary:
      'Automation that scales and heals Azure infrastructure without a person in the loop, built on Python, Bash, Azure Functions and CI/CD pipelines.',
    stack: ['Python', 'Bash', 'Azure Functions', 'CI/CD'],
    featured: true,
  },
  {
    title: 'AVD image pipeline',
    summary:
      'CI/CD pipeline that builds and rolls out Azure Virtual Desktop images with Ansible, infrastructure as code and Python, replacing manual image updates.',
    stack: ['Azure Virtual Desktop', 'Ansible', 'Python', 'Azure DevOps'],
  },
  {
    title: 'Automated VM patching',
    summary:
      'Patch cycles driven from ServiceNow and Python, so maintenance windows no longer depend on someone running them by hand.',
    stack: ['Python', 'ServiceNow', 'Azure'],
  },
  {
    title: 'This portfolio',
    summary:
      'Static site built with Astro and deployed to GitHub Pages by a GitHub Actions workflow on every push to main.',
    stack: ['Astro', 'GitHub Actions', 'GitHub Pages'],
    repo: 'https://github.com/Ary3ndra/ary3ndra.github.io',
  },
];

export type Job = {
  company: string;
  title: string;
  period: string;
  stack?: string[];
  points: string[];
};

export const experience: Job[] = [
  {
    company: 'Maersk',
    title: 'Associate SAP Infrastructure Engineer',
    period: 'Mar 2024 to present · Pune',
    stack: ['Azure', 'AKS', 'Azure Virtual Desktop', 'Python', 'Ansible', 'Azure Functions'],
    points: [
      'Run a large hub-and-spoke Azure estate and hold 99% availability for SAP and other enterprise workloads.',
      'Built self-healing and auto-scaling automation with Python, Bash, Azure Functions and CI/CD pipelines.',
      'Replaced a licensed third-party PAM tool with a Key Vault based privileged access flow, cutting the licence cost.',
      'Diagnosed a critical SAP HANA backup outage and wrote the RCA and CLI runbook the team now uses as standard.',
      'Fixed Java out-of-memory failures on a production AKS cluster with no downtime.',
      'Automated VM patching through ServiceNow and Python, and AVD image updates through Ansible and CI/CD.',
    ],
  },
  {
    company: 'Tata Consultancy Services',
    title: 'System Engineer',
    period: 'Aug 2021 to Mar 2024 · New Delhi',
    stack: ['Azure', 'Terraform', 'Ansible', 'Azure DevOps', 'Prometheus', 'Grafana'],
    points: [
      'Built and ran Azure infrastructure with Terraform and Ansible across dev, UAT and production.',
      'Led the move to infrastructure as code and configuration management with Ansible and Python for repeatable deployments.',
      'Built end-to-end CI/CD pipelines on Azure DevOps that removed manual release steps.',
      'Set up Prometheus and Grafana monitoring through Ansible and pipelines.',
      'Automated route table provisioning and security gateway authentication with Python.',
      'Kept SOPs and onboarding docs current in Confluence.',
    ],
  },
];
