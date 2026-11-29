import type { Project, Screenshot } from '@/types'

const shot = (file: string, width: number, height: number, caption: string, alt: string): Screenshot => ({
  src: `/work/skillhub/${file}.webp`,
  width,
  height,
  caption,
  alt,
  kind: 'screen',
})

/** Text from skillhub.md. Framework names, limits and screens from the project report and source. */
export const skillhub: Project = {
  slug: 'skillhub',
  number: '04',
  name: 'SkillHub',
  category: 'Career exploration and personalized learning ecosystem',
  variant: 'screens',
  accent: '#60a5fa',
  tagline: 'Discover your path. Learn your way. Put skills into action.',
  team: 'University team project, Group 1',
  summary:
    'A platform that connects career discovery, personalized learning roadmaps, curated educational resources, and practical skill exchange.',
  proof: 'Three roles in one platform, from career assessment to certificates.',
  introduction: [
    'SkillHub helps people discover suitable career directions, identify the skills they need to develop and find relevant learning opportunities.',
    'It connects three stages of personal development: career discovery, personalized learning and practical application.',
    'Unlike platforms that mainly collect courses, SkillHub focuses on helping users understand what they should learn, why, and how to apply it.',
  ],
  problem: 'Many students and individuals struggle to plan their professional development.',
  problemPoints: [
    { title: 'Career uncertainty', detail: 'Without direction, people spend time on skills that do not match their long-term goals.' },
    { title: 'Information overload', detail: 'Thousands of courses make it hard to know which fit your level, which skills come first and what serves your career.' },
    { title: 'Fixed roadmaps', detail: 'A set sequence ignores different starting points, strengths, learning speeds and goals.' },
    { title: 'No practical application', detail: 'Theory alone does not build ability. Learners need to exchange knowledge, collaborate and apply it.' },
  ],
  solution: 'An interconnected ecosystem that takes a learner from choosing a direction to using what they learned.',
  solutionPoints: [
    { title: 'Career discovery', detail: 'Structured assessments of interests, strengths and abilities show career matches and the skills behind each one.' },
    { title: 'Personalized roadmaps', detail: 'Roadmaps built from goals and skill gaps, organized into phases. Opening a phase shows relevant and recommended courses.' },
    { title: 'Curated resources', detail: 'Courses connect to a central Skill Library, so content is organized around shared skills.' },
    { title: 'Skill exchange', detail: 'Users apply their knowledge through exchange and collaborative learning.' },
  ],
  stack: ['React', 'Spring Boot', 'Java', 'PostgreSQL', 'JWT', 'Google OAuth2', 'Gemini API'],
  features: [
    { title: 'Career assessment', items: ['Structured questions', 'Interests and strengths', 'Career recommendations', 'Skills linked to each career'] },
    { title: 'Career exploration', items: ['Career descriptions and information', 'Required skills'] },
    { title: 'Skill Library', items: ['One shared collection of skills', 'Courses at different levels connect to the same skill'] },
    { title: 'Personalized roadmap', items: ['Skill gap identification', 'Phases and milestones', 'Recommended courses', 'Progress tracking'] },
    { title: 'Course management', items: ['Instructor course creation', 'Lessons and difficulty levels', 'Skill mapping', 'Submission workflow'] },
    { title: 'Course quality control', items: ['Admin review before publishing', 'Approve or reject submissions'] },
    { title: 'Learning feedback', items: ['Course ratings', 'Student reviews', 'Course recommendations'] },
    { title: 'Skill exchange', items: ['Exchange knowledge', 'Collaborate on projects'] },
    { title: 'Support while learning', items: ['AI study tutor', 'Instructor messaging and notifications', 'Certificates and badges'] },
  ],
  architecture: {
    summary: 'Role-based application modules around one skill-oriented learning model.',
    tiers: [
      {
        title: 'Roles',
        nodes: [
          { name: 'Student', note: 'Assess, learn, collaborate' },
          { name: 'Instructor', note: 'Create and map courses' },
          { name: 'Administrator', note: 'Careers, skills, approvals' },
        ],
      },
      {
        title: 'React and Spring Boot',
        nodes: [
          { name: 'Authentication and roles', note: 'JWT, Google sign-in' },
          { name: 'Assessment and career matching' },
          { name: 'Skill Library and course mapping' },
          { name: 'Roadmap and progress' },
          { name: 'Skill Exchange and AI tutor' },
        ],
      },
      {
        title: 'Services and data',
        nodes: [
          { name: 'PostgreSQL', note: 'Careers, skills, courses, progress' },
          { name: 'Google Gemini API', note: 'Lesson help' },
        ],
      },
    ],
    flowTitle: 'From assessment to practice',
    flow: [
      { title: 'Assess', detail: 'The learner answers structured questions.' },
      { title: 'Match', detail: 'Results connect to careers and the skills each one requires.' },
      { title: 'Find the gaps', detail: 'Required skills are compared with what the learner already has.' },
      { title: 'Plan phases', detail: 'Gaps become learning phases, each with relevant courses.' },
      { title: 'Learn and apply', detail: 'Progress is tracked, and skill exchange puts the learning to use.' },
    ],
    source: 'Project notes, project report and source',
  },
  technologies: [
    { group: 'Frontend', items: ['React', 'Vite', 'React Router', 'Axios', 'Framer Motion'] },
    { group: 'Backend', items: ['Java 21', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'OAuth2 Client', 'Maven'] },
    { group: 'Data and AI', items: ['PostgreSQL', 'Google Gemini API'] },
  ],
  challenges: [
    {
      title: 'Connecting careers, skills and courses',
      detail: 'One skill, such as Java, can belong to several careers and several courses at different levels.',
      approach: 'A central Skill Library with explicit relationships between careers, skills and courses.',
    },
    {
      title: 'Personal learning paths',
      detail: 'A fixed roadmap cannot represent different skill levels and needs.',
      approach: 'Build the roadmap around skill gaps and career requirements.',
    },
    {
      title: 'Duplicate skills',
      detail: '“Java”, “Java Programming” and “Java Development” can all mean the same skill.',
      approach: 'Instructors pick from the global Skill Library instead of creating their own entries.',
    },
    {
      title: 'Course quality',
      detail: 'Publishing every submission immediately reduces consistency.',
      approach: 'An administrator approval workflow for instructor courses.',
    },
    {
      title: 'Phases are not courses',
      detail: 'A roadmap and a course catalog serve different purposes.',
      approach: 'Keep phases as milestones and show matching courses when a phase is opened.',
    },
  ],
  decisions: [
    { title: 'Central Skill Library', detail: 'A shared reference connecting careers, courses and roadmaps, which reduces duplication.' },
    { title: 'Role-based workflows', detail: 'Administrator, instructor and student responsibilities stay separate, with clear access boundaries.' },
    { title: 'Course approval', detail: 'Submissions are reviewed before they become public.' },
    { title: 'Phase-based roadmaps', detail: 'Phases represent development milestones, while courses are individual resources.' },
    { title: 'Skill-to-course mapping', detail: 'Courses link to existing skills and levels, so relevant ones can be found for each need.' },
    { title: 'Recommendation logic', detail: 'Structured matching drives careers and gaps. Course suggestions can weigh relevance, difficulty and student feedback.' },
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
  lessons: {
    takeaway: 'Personalization is not recommending more content. It is helping people find the right direction, priorities and ways to apply what they know.',
    learned: [
      'Designing interconnected application modules',
      'Modeling careers, skills and courses',
      'Role-based workflows',
      'Structured assessment systems',
      'Skill gap analysis',
      'Organizing learning roadmaps',
      'Avoiding duplicated reference data',
      'Content approval workflows',
      'Connecting learning with practice',
    ],
  },
  limitations: [
    'Quizzes and assignments are lighter than a full learning management system.',
    'Recommendation quality depends on the content administrators set up.',
    'AI answers depend on external API availability.',
    'Messaging refreshes by polling.',
  ],
  repositories: [{ label: 'Repository', url: 'https://github.com/HtetShine1868/SkillHub' }],
  demoUrl: '',
}
