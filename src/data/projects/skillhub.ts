import type { Project, Screenshot } from '@/types'

const shot = (file: string, width: number, height: number, caption: string, alt: string): Screenshot => ({
  src: `/work/skillhub/${file}.webp`,
  width,
  height,
  caption,
  alt,
  kind: 'screen',
})

/** Sourced from the Group 1 project report and Spring Boot source. */
export const skillhub: Project = {
  slug: 'skillhub',
  number: '03',
  name: 'SkillHub',
  category: 'Career exploration and personalized learning ecosystem',
  variant: 'screens',
  team: 'University team project, Group 1',
  summary:
    'A platform that connects career discovery, personalized learning roadmaps, curated educational resources, and practical skill exchange.',
  problem:
    'Learners browse courses without knowing which career they are aiming for, what they already know or what to learn next. Generic paths waste time, and learning alone offers little help or proof of progress.',
  solution:
    'Choose a career, check your skills, see the gaps, follow a roadmap, learn with help, earn certificates and practise with peers. Learners, instructors and admins each get their own workspace.',
  stack: ['React', 'Spring Boot', 'Java', 'PostgreSQL', 'JWT', 'Google OAuth2', 'Gemini API'],
  features: [
    'Career discovery questionnaire',
    'Skills assessment and skill profile',
    'Personalized roadmap from skill gaps',
    'Courses, lessons and progress',
    'AI study tutor',
    'Instructor messaging and notifications',
    'Certificates and badges',
    'Skill Exchange group projects',
    'Instructor course authoring',
    'Admin approvals and platform management',
  ],
  architecture: {
    summary: 'A React client for three roles, a Spring Boot API organised by feature, and one relational database.',
    tiers: [
      {
        title: 'Client',
        nodes: [
          { name: 'Learner app', note: 'React, Vite' },
          { name: 'Instructor studio' },
          { name: 'Admin panel' },
        ],
      },
      {
        title: 'Spring Boot API',
        nodes: [
          { name: 'Auth and roles', note: 'JWT cookie, Google sign-in' },
          { name: 'Career and assessment' },
          { name: 'Roadmap and courses' },
          { name: 'Chat, certificates, Skill Exchange' },
          { name: 'AI tutor service' },
        ],
      },
      {
        title: 'Services and data',
        nodes: [
          { name: 'PostgreSQL', note: 'Users, skills, courses, progress' },
          { name: 'Google Gemini API', note: 'Lesson help' },
        ],
      },
    ],
    flowTitle: 'How a roadmap is generated',
    flow: [
      { title: 'Read the learner', detail: 'Current skill levels come from the assessment results.' },
      { title: 'Read the career', detail: 'Each career lists required skills, levels and importance.' },
      { title: 'Find the gaps', detail: 'A gap exists wherever the required level is higher than the current one.' },
      { title: 'Pick and order courses', detail: 'Courses are marked required, optional or already covered, then sorted by prerequisites.' },
      { title: 'Lock what comes later', detail: 'A course stays locked until its prerequisite is complete.' },
    ],
    source: 'Project report and RoadmapService source',
  },
  technologies: [
    { group: 'Frontend', items: ['React', 'Vite', 'React Router', 'Axios', 'Framer Motion'] },
    { group: 'Backend', items: ['Java 21', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'OAuth2 Client', 'Maven'] },
    { group: 'Data and AI', items: ['PostgreSQL', 'Google Gemini API'] },
  ],
  challenges: [
    { title: 'A path that respects what you know', detail: 'Advanced learners should skip basics and beginners should not start in the middle.' },
    { title: 'Order that makes sense', detail: 'Required courses depend on each other, so the roadmap has to follow prerequisites.' },
    { title: 'An AI service that can fail', detail: 'The tutor depends on an external API with keys and rate limits.' },
    { title: 'Guarding the sign-in', detail: 'Login endpoints need protection from repeated password guessing.' },
  ],
  decisions: [
    { title: 'Recommendations from gaps', detail: 'The roadmap is derived from required level minus current level, so every course can explain why it is there.' },
    { title: 'Model fallbacks', detail: 'The tutor tries a list of Gemini models and returns a prepared response if none can answer.' },
    { title: 'Throttle by address and account', detail: 'Five failed logins in fifteen minutes, or ten requests a minute, pause further attempts.' },
    { title: 'Three roles with clear limits', detail: 'Admins define structure, instructors fill it with courses and learners walk the path.' },
  ],
  screenshots: [
    shot('career-discovery', 1009, 581, 'Two ways in: find a career, or name one', 'SkillHub career discovery screen with two options'),
    shot('roadmap', 789, 589, 'A roadmap with required courses first', 'Frontend developer roadmap showing ordered required courses'),
    shot('career-paths', 1193, 549, 'Browsing career paths', 'Grid of technology career paths'),
    shot('courses', 978, 587, 'Course library with filters', 'Course library with search and level filters'),
    shot('ai-tutor', 1086, 575, 'The AI study tutor beside a lesson', 'Course page with an AI study tutor panel'),
    shot('skill-exchange', 923, 587, 'Skill Exchange projects looking for members', 'List of peer projects with open positions'),
    shot('certificates', 975, 569, 'Certificates issued on completion', 'Certificates page with three completed courses'),
    shot('admin', 1349, 601, 'Admin overview of the platform', 'Admin dashboard with platform counts'),
  ],
  lessons: [],
  limitations: [
    'Quizzes and assignments are lighter than a full learning management system.',
    'Recommendation quality depends on the content administrators set up.',
    'AI answers depend on external API availability.',
    'Messaging refreshes by polling.',
  ],
  repositories: [{ label: 'Repository', url: 'https://github.com/HtetShine1868/SkillHub' }],
  demoUrl: '',
}
