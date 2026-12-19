import { useEffect, useState } from 'react'

interface Props {
  src: string
  alt: string
  caption: string
  loading?: 'lazy' | 'eager'
  priority?: boolean
}

export default function ArchFigure({ src, alt, caption, loading = 'lazy', priority = false }: Props) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <figure className="case-figure">
      <div className="arch-frame">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Enlarge diagram"
          style={{ padding: 0, border: 'none', background: 'none', cursor: 'zoom-in', width: '100%' }}
        >
          <img src={src} alt={alt} loading={priority ? 'eager' : loading} width={1280} height={720} />
        </button>
      </div>
      <figcaption>
        {caption}{' '}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mono"
          style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', padding: 0, fontSize: 13 }}
        >
          View larger
        </button>
      </figcaption>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Enlarged diagram" onClick={() => setOpen(false)}>
          <button type="button" className="btn btn--ghost lightbox__close" onClick={() => setOpen(false)}>
            Close
          </button>
          <img src={src} alt={alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </figure>
  )
}
