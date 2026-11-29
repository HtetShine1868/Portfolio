import { useEffect } from 'react'

const BASE = 'Htet Aung Shine'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${BASE}` : `${BASE} — Full-Stack Developer`
  }, [title])
}
