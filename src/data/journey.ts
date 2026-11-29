import type { JourneyStage } from '@/types'

/** The order of learning. No dates, because none were provided. */
export const journeyStages: JourneyStage[] = [
  {
    title: 'HTML & CSS',
    description: 'Structure and layout: the first time an idea became something on a screen.',
    projects: [],
  },
  {
    title: 'JavaScript',
    description: 'Pages started to respond. State, events and data entered the picture.',
    projects: ['mira-ai', 'savebite', 'skillhub'],
  },
  {
    title: 'React',
    description: 'Interfaces as components, with routing and shared state across whole products.',
    projects: ['ecommerce-platform', 'mira-ai', 'savebite', 'skillhub'],
  },
  {
    title: 'Java & Spring Boot',
    description: 'Back-end services with security filters, transactions and clear module boundaries.',
    projects: ['ecommerce-platform', 'skillhub'],
  },
  {
    title: 'PHP & Laravel',
    description: 'A second back-end ecosystem: Livewire views, role permissions and policies.',
    projects: ['rentease'],
  },
  {
    title: 'Databases & REST APIs',
    description: 'Modelling data, designing endpoints and keeping both consistent under pressure.',
    projects: ['ecommerce-platform', 'savebite', 'skillhub', 'rentease'],
  },
  {
    title: 'Cloud deployment',
    description: 'Taking an app off the laptop: hosted front ends, hosted APIs and managed Postgres.',
    projects: ['ecommerce-platform', 'savebite'],
  },
  {
    title: 'AI integration',
    description: 'Putting models behind real features: vision analysis, structured output and a study tutor.',
    projects: ['mira-ai', 'savebite', 'skillhub'],
  },
]
