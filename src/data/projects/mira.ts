import type { Project } from '@/types'

/** Text from mira.md. Screens and framework names from the repository and hackathon deck. */
export const mira: Project = {
  slug: 'mira-ai',
  number: '02',
  name: 'Mira AI',
  category: 'AI security assistant',
  variant: 'phones',
  accent: '#a78bfa',
  tagline: 'AI-powered online threat detection assistant.',
  achievement: 'Second Prize',
  team: 'Team leader, Group B',
  summary:
    'An AI-powered security assistant that helps users analyze suspicious messages and links to recognize potential online threats.',
  proof: 'Built by a team of eight that I led. Explains scams in Burmese and English.',
  introduction: [
    'Mira AI helps people identify suspicious messages, links and potential online threats, which is difficult without technical cybersecurity knowledge.',
    'It combines optical character recognition, AI image analysis, URL extraction and external threat intelligence, and answers in Burmese or English so security awareness reaches more people.',
    'The project received Second Prize and represents my experience applying AI to a real-world problem.',
  ],
  problem: 'Online threats rely on misleading communication and social engineering more than on sophisticated technical attacks.',
  problemPoints: [
    { title: 'Little security awareness', detail: 'Many people cannot tell a legitimate message from a phishing attempt or a fraud.' },
    { title: 'Threats inside images', detail: 'Misleading information often arrives as a screenshot, which text analysis alone cannot read.' },
    { title: 'Misleading links', detail: 'A link can look trustworthy and lead somewhere suspicious, and few users know how to check it.' },
    { title: 'Language access', detail: 'Security explanations are rarely accessible to people who mainly communicate in Burmese.' },
  ],
  solution: 'An accessible workflow for analyzing suspicious content. The goal is not only to label something suspicious, but to explain why to be cautious.',
  solutionPoints: [
    'Accepts text, images and content containing links',
    'Reads images with OCR and Gemini Vision',
    'Extracts URLs and checks them against VirusTotal',
    'Explains the findings in Burmese or English',
  ],
  stack: ['AI', 'Gemini Vision', 'OCR', 'VirusTotal', 'URL analysis'],
  features: [
    { title: 'Text analysis', items: ['Submit a suspicious message', 'Spot misleading communication'] },
    { title: 'Image analysis', items: ['Submit screenshots', 'OCR extracts the text', 'Gemini Vision reads the visual content'] },
    { title: 'URL extraction', items: ['Finds links in messages and in image text'] },
    { title: 'Threat intelligence', items: ['Checks extracted URLs with VirusTotal'] },
    { title: 'AI explanations', items: ['Explains suspicious content in an understandable way'] },
    { title: 'Two languages', items: ['Results in Burmese or English'] },
  ],
  architecture: {
    summary: 'A multi-stage workflow that combines image processing, AI, URL extraction and external security intelligence.',
    tiers: [
      {
        title: 'Input',
        nodes: [
          { name: 'User interface', note: 'React: text, images, links' },
          { name: 'Floating Mira widget', note: 'Screen capture on request' },
        ],
      },
      {
        title: 'Processing',
        nodes: [
          { name: 'Express API', note: 'Upload validation' },
          { name: 'OCR', note: 'Text from images' },
          { name: 'Gemini Vision', note: 'Visual interpretation' },
          { name: 'URL extraction' },
        ],
      },
      {
        title: 'Intelligence and result',
        nodes: [
          { name: 'VirusTotal API', note: 'Threat intelligence for URLs' },
          { name: 'Result generation', note: 'Burmese or English' },
        ],
      },
    ],
    flowTitle: 'How a suspicious message is analyzed',
    flow: [
      { title: 'Receive', detail: 'The user provides text, an image or a link.' },
      { title: 'Read', detail: 'OCR and image analysis turn the content into something that can be examined.' },
      { title: 'Find the links', detail: 'URLs are extracted from the message or the image text.' },
      { title: 'Check them', detail: 'VirusTotal supplies available threat intelligence.' },
      { title: 'Explain', detail: 'AI analysis combines the findings into a result in Burmese or English.' },
    ],
    source: 'Project notes and repository source',
  },
  technologies: [
    { group: 'AI and image processing', items: ['Gemini Vision API', 'OCR'] },
    { group: 'Cybersecurity', items: ['VirusTotal API', 'URL extraction', 'Threat intelligence'] },
    { group: 'Frontend', items: ['React', 'Tailwind CSS', 'Framer Motion'] },
    { group: 'Backend', items: ['Node.js', 'Express', 'TypeScript', 'Multer'] },
  ],
  challenges: [
    {
      title: 'Different input formats',
      detail: 'Text, images and links each need different processing.',
      approach: 'A workflow that directs each input type to the right processing stage.',
    },
    {
      title: 'Text locked in images',
      detail: 'Suspicious information is often shared as screenshots.',
      approach: 'OCR turns image content into text that can be processed further.',
    },
    {
      title: 'Combining AI and threat intelligence',
      detail: 'AI explains context, while VirusTotal knows about URLs. They answer different questions.',
      approach: 'Use both inside a multi-stage workflow instead of relying on one source.',
    },
    {
      title: 'Results people understand',
      detail: 'Cybersecurity terms are hard for ordinary users.',
      approach: 'Clear explanations with Burmese and English output.',
    },
    {
      title: 'Uncertain detection',
      detail: 'Neither an AI assessment nor a threat database proves that something is safe or malicious.',
      approach: 'Word findings carefully and avoid false certainty.',
    },
  ],
  decisions: [
    { title: 'AI plus security data', detail: 'Gemini Vision handles visual understanding and VirusTotal handles URL intelligence, so conclusions do not rest on AI alone.' },
    { title: 'OCR before text analysis', detail: 'Image content has to become readable text before text-based processing can use it.' },
    { title: 'URLs as their own stage', detail: 'A dangerous link can hide inside an ordinary-looking message.' },
    { title: 'Multilingual output', detail: 'Burmese and English make the application accessible to the people it is for.' },
    { title: 'Separate stages', detail: 'Image processing, extraction, checks and results stay easier to understand and maintain.' },
  ],
  screenshots: [
    { src: '/work/mira/home.webp', alt: 'Simulated phone home screen with the floating Mira button', caption: 'A simulated phone with Mira floating above it', width: 334, height: 574, kind: 'phone' },
    { src: '/work/mira/scan.webp', alt: 'Mira asking whether to scan a suspicious PayPal email', caption: 'One tap to scan the current screen', width: 334, height: 571, kind: 'phone' },
    { src: '/work/mira/result-en.webp', alt: 'High risk phishing report with red flags in English', caption: 'Risk level, findings and red flags', width: 334, height: 571, kind: 'phone' },
    { src: '/work/mira/result-my.webp', alt: 'Scam report on a Telegram chat written in Burmese', caption: 'The same report in Burmese', width: 334, height: 574, kind: 'phone' },
    { src: '/work/mira/chat.webp', alt: 'Follow-up chat where Mira recommends what to do', caption: 'Follow-up questions in plain language', width: 334, height: 574, kind: 'phone' },
  ],
  lessons: {
    takeaway: 'AI applications become more useful when they solve a specific real-world problem rather than simply demonstrating an AI model.',
    learned: [
      'Integrating external AI APIs',
      'Working with Gemini Vision',
      'OCR workflows',
      'Extracting information from images',
      'Processing suspicious URLs',
      'Integrating external threat intelligence',
      'Combining multiple information sources',
      'Designing accessible AI applications',
      'Explaining security in understandable language',
    ],
  },
  limitations: [
    'The demonstration runs against simulated apps in the browser.',
    'The team’s plan names a native Android overlay and on-device models as later stages.',
  ],
  repositories: [{ label: 'Repository', url: 'https://github.com/HtetShine1868/mira-ai' }],
  demoUrl: '',
}
