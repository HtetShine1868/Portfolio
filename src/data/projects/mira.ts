import type { Project } from '@/types'

/** Sourced from the brief, the repository and the Group B hackathon deck. */
export const mira: Project = {
  slug: 'mira-ai',
  number: '02',
  name: 'Mira AI',
  category: 'AI security assistant',
  variant: 'phones',
  achievement: 'Second Prize',
  team: 'Team leader, Group B',
  summary:
    'An AI-powered security assistant that helps users analyze suspicious messages and links to recognize potential online threats.',
  problem:
    'Online scams target people who are less familiar with technology, including older relatives. Existing security tools tend to answer with technical alerts that do not help someone decide what to do next.',
  solution:
    'A floating companion that captures the screen on request, analyses it with Gemini Vision and replies with a risk level, the red flags it noticed and the next steps, in Burmese or English.',
  stack: ['AI', 'Gemini Vision', 'OCR', 'VirusTotal', 'URL analysis'],
  features: [
    'OCR-based text extraction',
    'AI-powered image analysis',
    'URL extraction',
    'Threat intelligence integration',
    'Burmese and English results',
  ],
  architecture: {
    summary: 'A small, stateless pipeline: one screenshot in, one structured security report out.',
    tiers: [
      {
        title: 'Companion',
        nodes: [
          { name: 'Floating Mira widget', note: 'React' },
          { name: 'Screen capture', note: 'Sent as form data' },
        ],
      },
      {
        title: 'Analysis API',
        nodes: [
          { name: 'Upload validation', note: 'Image types, 5 MB, held in memory' },
          { name: 'Prompt controller', note: 'Security template plus language' },
          { name: 'JSON cleaner', note: 'Normalises model output' },
        ],
      },
      {
        title: 'Intelligence',
        nodes: [
          { name: 'Gemini Vision', note: 'Enforced response schema' },
          { name: 'VirusTotal and URL checks', note: 'Diagram detail to be added', pending: true },
        ],
      },
    ],
    flowTitle: 'From a tap to an answer',
    flow: [
      { title: 'Tap Mira', detail: 'The person asks for a scan of the current screen.' },
      { title: 'Validate', detail: 'The API accepts supported image types up to 5 MB and never writes them to disk.' },
      { title: 'Ask the model', detail: 'The image goes to Gemini with a security analyst prompt and a strict response schema.' },
      { title: 'Clean the reply', detail: 'Markdown fences and stray text are stripped before parsing.' },
      { title: 'Explain', detail: 'Mira shows the risk level, red flags and actions, then answers follow-up questions.' },
    ],
    source: 'Repository source and the team’s data-flow slide',
  },
  technologies: [
    { group: 'Frontend', items: ['React', 'Tailwind CSS', 'Framer Motion'] },
    { group: 'Backend', items: ['Node.js', 'Express', 'TypeScript', 'Multer'] },
    { group: 'Intelligence', items: ['Gemini Vision', 'OCR', 'VirusTotal', 'URL analysis'] },
  ],
  challenges: [
    { title: 'Answers a worried person can use', detail: 'A verdict is not enough. The report has to say what was spotted and what to do, without jargon.' },
    { title: 'Model output that must be parsed', detail: 'Language models can wrap JSON in markdown or add text around it, which breaks a strict front end.' },
    { title: 'Demonstrating threats safely', detail: 'A live demo needs convincing scams without sending anyone to a real malicious page.' },
  ],
  decisions: [
    { title: 'Ask for a schema, then clean anyway', detail: 'The request enforces a response structure, and a small cleaner protects against anything that slips through.' },
    { title: 'Screenshots stay in memory', detail: 'Uploads are buffered and passed on without being saved to disk.' },
    { title: 'A demo mode without a key', detail: 'Realistic mock reports let the whole experience run when no API key is configured.' },
    { title: 'Simulated apps as the test ground', detail: 'Mail, chat, banking, browser and social screens carry deliberate red flags for Mira to catch.' },
  ],
  screenshots: [
    { src: '/work/mira/home.webp', alt: 'Simulated phone home screen with the floating Mira button', caption: 'A simulated phone with Mira floating above it', width: 334, height: 574, kind: 'phone' },
    { src: '/work/mira/scan.webp', alt: 'Mira asking whether to scan a suspicious PayPal email', caption: 'One tap to scan the current screen', width: 334, height: 571, kind: 'phone' },
    { src: '/work/mira/result-en.webp', alt: 'High risk phishing report with red flags in English', caption: 'Risk level, findings and red flags', width: 334, height: 571, kind: 'phone' },
    { src: '/work/mira/result-my.webp', alt: 'Scam report on a Telegram chat written in Burmese', caption: 'The same report in Burmese', width: 334, height: 574, kind: 'phone' },
    { src: '/work/mira/chat.webp', alt: 'Follow-up chat where Mira recommends what to do', caption: 'Follow-up questions in plain language', width: 334, height: 574, kind: 'phone' },
  ],
  lessons: [],
  limitations: [
    'The demonstration runs against simulated apps in the browser.',
    'The team’s plan names a native Android overlay and on-device models as later stages.',
  ],
  repositories: [{ label: 'Repository', url: 'https://github.com/HtetShine1868/mira-ai' }],
  demoUrl: '',
}
