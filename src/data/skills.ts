import type { ProjectSlug, SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    note: 'What people see and touch',
    skills: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    note: 'Where the rules live',
    skills: [
      { name: 'Java', icon: 'java' },
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'PHP', icon: 'php' },
      { name: 'Laravel', icon: 'laravel' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    note: 'What has to stay true',
    skills: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Supabase', icon: 'supabase' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    note: 'The everyday bench',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Postman', icon: 'postman' },
      { name: 'VS Code', icon: 'code' },
      { name: 'IntelliJ IDEA', icon: 'intellij' },
    ],
  },
  {
    id: 'engineering',
    title: 'Engineering',
    note: 'How the parts talk safely',
    skills: [
      { name: 'REST APIs', icon: 'api' },
      { name: 'JWT', icon: 'jwt' },
      { name: 'OAuth2', icon: 'key' },
      { name: 'API Integration', icon: 'plug' },
      { name: 'Security', icon: 'shield' },
    ],
  },
  {
    id: 'ai',
    title: 'AI',
    note: 'Models put to work',
    skills: [
      { name: 'Gemini API', icon: 'gemini' },
      { name: 'OCR', icon: 'scan' },
      { name: 'AI integration', icon: 'spark' },
    ],
  },
]

/**
 * Which projects use which technology. This drives the connection lines in the
 * skills section. It records usage, not proficiency.
 */
export const projectSkills: Record<ProjectSlug, string[]> = {
  'ecommerce-platform': [
    'HTML', 'CSS', 'React', 'TypeScript', 'Tailwind CSS', 'Java', 'Spring Boot', 'PostgreSQL',
    'Supabase', 'Git', 'GitHub', 'REST APIs', 'JWT', 'OAuth2', 'Security',
  ],
  'mira-ai': [
    'HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Git', 'GitHub',
    'REST APIs', 'API Integration', 'Security', 'Gemini API', 'OCR', 'AI integration',
  ],
  savebite: [
    'HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'Git', 'GitHub', 'Postman',
    'REST APIs', 'JWT', 'OAuth2', 'API Integration', 'Security', 'Gemini API', 'AI integration',
  ],
  skillhub: [
    'HTML', 'CSS', 'JavaScript', 'React', 'Java', 'Spring Boot', 'PostgreSQL', 'Git', 'GitHub',
    'REST APIs', 'JWT', 'OAuth2', 'API Integration', 'Security', 'Gemini API', 'AI integration',
  ],
  rentease: [
    'HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'PHP', 'Laravel', 'MySQL', 'Git', 'GitHub',
  ],
}
