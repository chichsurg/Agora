import { useEffect, useSyncExternalStore } from 'react'
import { Check, X } from 'lucide-react'

// Confirmation brève en bas d'écran. Jamais utilisée pour un vote : le choix reste privé.
interface Toast { id: number; text: string; link?: { label: string; to: string } }
let current: Toast | null = null
const listeners = new Set<() => void>()
const set = (t: Toast | null) => { current = t; listeners.forEach((l) => l()) }

export const toast = (text: string, link?: Toast['link']) => set({ id: Date.now(), text, link })

export function Toaster() {
  const t = useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb) }, () => current)
  useEffect(() => {
    if (!t) return
    const timer = setTimeout(() => { if (current?.id === t.id) set(null) }, 5000)
    return () => clearTimeout(timer)
  }, [t])
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 z-40 flex justify-center lg:left-64" style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 5rem)' }}>
      {t && (
        <div key={t.id} className="toast pointer-events-auto flex max-w-md items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-4 text-sm font-semibold text-bg shadow-card">
          <Check size={17} aria-hidden="true" /> <span>{t.text}</span>
          {t.link && <a href={t.link.to} onClick={() => set(null)} className="inline-flex min-h-11 items-center px-1 underline">{t.link.label}</a>}
          <button type="button" onClick={() => set(null)} aria-label="Fermer le message" className="grid size-11 place-items-center rounded-full"><X size={16} aria-hidden="true" /></button>
        </div>
      )}
    </div>
  )
}
