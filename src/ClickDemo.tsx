import type { CSSProperties } from 'react'
import type { Img } from './cases/vulcan'

const base = import.meta.env.BASE_URL

export type ClickDemoData = {
  // Page before the click, and the dialog the click opens.
  page: Img
  popup: Img
  ratio: string
  // Where the pointer clicks, and the dialog's left / top / width, all in % of the page.
  target: [number, number]
  box: [number, number, number]
  label: string
}

// A looping walkthrough: the pointer travels to a button, clicks it, and the
// dialog opens over a dimmed page. Reduced-motion visitors see the open dialog.
export function ClickDemo({ d }: { d: ClickDemoData }) {
  return (
    <figure
      className="cs-demo"
      role="img"
      aria-label={d.label}
      style={{ aspectRatio: d.ratio, '--tx': `${d.target[0]}%`, '--ty': `${d.target[1]}%` } as CSSProperties}
    >
      <img className="cs-demo-page" src={base + d.page.src} alt="" loading="lazy" decoding="async" />
      <span className="cs-demo-ring" aria-hidden="true" />
      <span className="cs-demo-dim" aria-hidden="true" />
      <img
        className="cs-demo-popup"
        src={base + d.popup.src}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ left: `${d.box[0]}%`, top: `${d.box[1]}%`, width: `${d.box[2]}%` }}
      />
      <svg className="cs-demo-cursor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 3l14 8.5-6.2 1.4L9.6 19z" />
      </svg>
    </figure>
  )
}
