import { useEffect, useRef, type ReactNode } from 'react'

/** A sheet over the city. The browser's own dialog keeps focus inside and closes on Escape. */
export function Panel({ label, wide, paper, children, onClose }: { label: string; wide?: boolean; paper?: boolean; children: ReactNode; onClose: () => void }) {
  const el = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = el.current!
    if (!d.open) d.showModal()
    // Reading starts at the text, not at the button that closes it
    d.querySelector<HTMLElement>('[tabindex="-1"]')?.focus()
    return () => d.close()
  }, [])
  return (
    <dialog ref={el} className="panel" data-wide={wide || undefined} data-paper={paper || undefined} aria-label={label} onCancel={(e) => { e.preventDefault(); onClose() }} onClick={(e) => { if (e.target === el.current) onClose() }}>
      <div className="panel-body">
        <button type="button" className="panel-close" onClick={onClose} aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
        {children}
      </div>
    </dialog>
  )
}
