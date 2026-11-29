export interface ChapterMeta {
  id: string
  number: string
  title: string
}

const titles = [
  ['introduction', 'Introduction'],
  ['problem', 'The problem'],
  ['solution', 'The solution'],
  ['architecture', 'System architecture'],
  ['features', 'Main features'],
  ['technologies', 'Technologies'],
  ['challenges', 'Technical challenges'],
  ['decisions', 'Engineering decisions'],
  ['screens', 'Screens and demonstrations'],
  ['lessons', 'Lessons learned'],
  ['links', 'Code and live demo'],
] as const

export const chapters: ChapterMeta[] = titles.map(([id, title], index) => ({
  id,
  title,
  number: String(index + 1).padStart(2, '0'),
}))
