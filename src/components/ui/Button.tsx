import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type Variant = 'solid' | 'outline' | 'ink'

const base =
  'group inline-flex min-h-13 items-center justify-between gap-6 rounded-full py-2 pl-6 pr-2 text-[0.95rem] font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, { shell: string; badge: string }> = {
  solid: { shell: 'bg-lime text-ink hover:bg-bright', badge: 'bg-ink text-lime' },
  outline: { shell: 'border border-line text-bright hover:border-lime', badge: 'bg-graphite text-bright group-hover:bg-lime group-hover:text-ink' },
  ink: { shell: 'bg-ink text-bright hover:bg-graphite', badge: 'bg-lime text-ink' },
}

function Content({ children, variant, down }: { children: ReactNode; variant: Variant; down?: boolean }) {
  const Icon = down ? ArrowDownRight : ArrowUpRight
  return (
    <>
      <span>{children}</span>
      <span className={`grid size-9 place-items-center rounded-full transition-colors duration-300 ${variants[variant].badge}`}>
        <Icon className="size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45" aria-hidden="true" />
      </span>
    </>
  )
}

type Common = { variant?: Variant; down?: boolean; children: ReactNode; className?: string }

export function ButtonLink({ variant = 'solid', down, children, className = '', ...props }: Common & LinkProps) {
  return (
    <Link {...props} className={`${base} ${variants[variant].shell} ${className}`}>
      <Content variant={variant} down={down}>{children}</Content>
    </Link>
  )
}

export function Button({ variant = 'solid', down, children, className = '', ...props }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" {...props} className={`${base} ${variants[variant].shell} ${className}`}>
      <Content variant={variant} down={down}>{children}</Content>
    </button>
  )
}
