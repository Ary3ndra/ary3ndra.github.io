// Edit this file to change what the site says about you.
// Every page reads from here, so you rarely need to touch the .astro files.

export const profile = {
  name: 'Aryendra',
  role: 'DevOps Engineer',
  tagline:
    'I build and run cloud infrastructure: Terraform, CI/CD pipelines, containers, and the automation that keeps them boring.',
  location: 'India',
  email: '', // optional: add a public contact email, or leave empty to hide it
  links: {
    github: 'https://github.com/Ary3ndra',
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  },
  about: [
    'TODO: two or three sentences about what you work on today.',
    'TODO: what kind of platform or DevOps role you are looking for next.',
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Cloud', items: ['Azure', 'AWS'] },
  { group: 'Infrastructure as Code', items: ['Terraform'] },
  { group: 'CI/CD', items: ['GitHub Actions', 'Azure DevOps'] },
  { group: 'Containers', items: ['Docker', 'Kubernetes'] },
  { group: 'Scripting', items: ['Bash', 'Python'] },
  { group: 'Observability', items: ['Prometheus', 'Grafana'] },
];

// Headline numbers shown under the hero. Keep each one honest and checkable.
// Leave the list empty to hide the section.
export const impact: { value: string; label: string }[] = [
  // { value: '40%', label: 'cut in CI build time' },
  // { value: '120+', label: 'Terraform modules maintained' },
  // { value: '99.95%', label: 'uptime on the AKS platform' },
];

// Leave empty to hide the section. `link` can point to a Credly badge.
export const certifications: { name: string; issuer: string; year: string; link?: string }[] = [
  // { name: 'Azure Administrator Associate (AZ-104)', issuer: 'Microsoft', year: '2025' },
  // { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'CNCF', year: '2025' },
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
    title: 'This portfolio',
    summary:
      'Static site built with Astro and deployed to GitHub Pages by a GitHub Actions workflow on every push to main.',
    stack: ['Astro', 'GitHub Actions', 'GitHub Pages'],
    repo: 'https://github.com/Ary3ndra/ary3ndra.github.io',
    featured: true,
  },
  {
    title: 'TODO: your next project',
    summary:
      'Describe the problem, what you built, and one number that shows the result (build time cut, cost saved, uptime).',
    stack: ['Terraform', 'Azure'],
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
    company: 'TODO: Company',
    title: 'DevOps Engineer',
    period: '20XX to present',
    points: [
      'TODO: one line per achievement, start with a verb, include a number where you can.',
    ],
  },
];
