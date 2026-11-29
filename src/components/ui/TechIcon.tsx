import { Braces, Code2, KeyRound, Plug, ScanText, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react'
import {
  siCss, siGit, siGithub, siGooglegemini, siHtml5, siIntellijidea, siJavascript, siJsonwebtokens,
  siLaravel, siMysql, siOpenjdk, siPhp, siPostgresql, siPostman, siReact, siSpringboot, siSupabase,
  siTailwindcss, siTypescript,
} from 'simple-icons'

const brands: Record<string, { path: string }> = {
  html: siHtml5, css: siCss, javascript: siJavascript, react: siReact, typescript: siTypescript,
  tailwind: siTailwindcss, java: siOpenjdk, springboot: siSpringboot, php: siPhp, laravel: siLaravel,
  mysql: siMysql, postgresql: siPostgresql, supabase: siSupabase, git: siGit, github: siGithub,
  postman: siPostman, intellij: siIntellijidea, jwt: siJsonwebtokens, gemini: siGooglegemini,
}

/** Concepts, and tools without a distributable brand mark. */
const glyphs: Record<string, LucideIcon> = {
  code: Code2, api: Braces, key: KeyRound, plug: Plug, shield: ShieldCheck, scan: ScanText, spark: Sparkles,
}

export function TechIcon({ name, className = 'size-5' }: { name: string; className?: string }) {
  const brand = brands[name]
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d={brand.path} />
      </svg>
    )
  }
  const Glyph = glyphs[name] ?? Code2
  return <Glyph className={className} aria-hidden="true" />
}
