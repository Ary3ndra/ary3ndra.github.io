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

export type Project = {
  title: string;
  summary: string;
  stack: string[];
  repo?: string;
  link?: string;
};

export const projects: Project[] = [
  {
    title: 'This portfolio',
    summary:
      'Static site built with Astro and deployed to GitHub Pages by a GitHub Actions workflow on every push to main.',
    stack: ['Astro', 'GitHub Actions', 'GitHub Pages'],
    repo: 'https://github.com/Ary3ndra/ary3ndra.github.io',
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
