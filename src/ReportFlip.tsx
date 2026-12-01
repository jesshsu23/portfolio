import { useLayoutEffect, useRef, useState } from 'react'
import type { Img } from './cases/vulcan'

export type ReportPage = { label: string; title: string; body: string[]; img: Img }
export type ReportText = { prev: string; next: string }

type Turn = { from: number; dir: 1 | -1 }

const DURATION = 950
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
// Viewing distance, and the room above and below the page for its near edge to loom into.
const DEPTH = 2600
const MARGIN = 0.14

// A report you leaf through like a book: clicking lifts the page by its outer edge and
// turns it over the spine on the left, and the note above it follows.
export function ReportFlip({ pages, text, base }: { pages: ReportPage[]; text: ReportText; base: string }) {
  const [index, setIndex] = useState(0)
  const [turn, setTurn] = useState<Turn | null>(null)
  const leaf = useRef<HTMLCanvasElement>(null)
  const cast = useRef<HTMLDivElement>(null)
  const imgs = useRef<(HTMLImageElement | null)[]>([])
  const n = pages.length
  // Forward turns the page being left; backward lays the previous page back down.
  const turning = turn ? (turn.dir === 1 ? turn.from : index) : -1

  const go = (dir: 1 | -1) => {
    if (turn) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIndex((index + dir + n) % n)
      return
    }
    setTurn({ from: index, dir })
    setIndex((index + dir + n) % n)
  }

  useLayoutEffect(() => {
    const el = leaf.current
    const shadow = cast.current
    const img = imgs.current[turning]
    const ctx = el?.getContext('2d')
    if (!turn || !el || !shadow || !img || !ctx) return
    const W = el.clientWidth
    const full = el.clientHeight
    const H = full / (1 + 2 * MARGIN)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    el.width = Math.round(W * dpr)
    el.height = Math.round(full * dpr)
    const rad = Math.PI / 180

    // The page is painted column by column along its bent profile, so the sheet is one
    // continuous surface: no panels, no seams.
    const draw = (p: number) => {
      const e = ease(p)
      // How far the page has swung about the spine; just past upright it is edge-on and gone.
      const swing = 93 * e
      // Early on the outer edge leads and the sheet bows; it straightens as it comes upright.
      const bend = 0.85 * (1 - e)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, el.width, el.height)
      ctx.globalAlpha = swing < 72 ? 1 : Math.max(0, 1 - (swing - 72) / 18)
      // Walk the bent profile: where each point along the sheet lands on screen, how much
      // perspective enlarges it there, and how far it has turned from the light.
      const steps = 96
      const sx: number[] = [0]
      const sf: number[] = [1]
      const sa: number[] = [Math.min(swing * (1 - bend), 93)]
      let x = 0
      let z = 0
      for (let i = 0; i < steps; i++) {
        const angle = Math.min(swing * (1 + bend * ((2 * (i + 0.5)) / steps - 1)), 93)
        if (angle >= 90) break
        x += Math.cos(angle * rad) * (W / steps)
        z += Math.sin(angle * rad) * (W / steps)
        const f = DEPTH / (DEPTH - z)
        sx.push(W / 2 + (x - W / 2) * f)
        sf.push(f)
        sa.push(angle)
      }
      // Then paint one device pixel column at a time, each sampled from where it falls on
      // the sheet. Whole pixels, no overlap: nothing for a seam to form on.
      const last = sx.length - 1
      const end = Math.floor(sx[last] * dpr)
      let k = 0
      for (let d = 0; d < end; d++) {
        const at = (d + 0.5) / dpr
        while (k < last - 1 && sx[k + 1] < at) k++
        const t = Math.min(Math.max((at - sx[k]) / (sx[k + 1] - sx[k]), 0), 1)
        const u = (k + t) / steps
        const h = H * mix(sf[k], sf[k + 1], t) * dpr
        const y = (el.height - h) / 2
        const span = img.naturalWidth / (steps * (sx[k + 1] - sx[k]) * dpr)
        ctx.drawImage(img, Math.min(u * img.naturalWidth, img.naturalWidth - span), 0, span, img.naturalHeight, d, y, 1, h)
        ctx.fillStyle = `rgb(0 0 0 / ${0.5 * Math.sin(mix(sa[k], sa[k + 1], t) * rad) ** 1.5})`
        ctx.fillRect(d, y, 1, h)
      }
      const reach = last > 0 ? sx[last] : 0
      // Shadow the leaf throws on the page under it, trailing its outer edge.
      const edge = (reach / W) * 100
      const dark = 0.38 * Math.sin(Math.min(p, 1) * Math.PI) ** 0.7
      shadow.style.background = `linear-gradient(to right, rgb(0 0 0 / ${dark * 0.45}) 0%, rgb(0 0 0 / ${dark}) ${edge}%, rgb(0 0 0 / 0) ${Math.min(edge + 16, 100)}%)`
    }

    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - t0) / DURATION, 1)
      draw(turn.dir === 1 ? t : 1 - t)
      if (t < 1) raf = requestAnimationFrame(tick)
      else setTurn(null)
    }
    draw(turn.dir === 1 ? 0 : 1)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [turn, turning])

  return (
    <div className="cs-report cs-card">
      <div className="cs-report-notes" aria-live="polite">
        {pages.map((p, i) => (
          <div key={p.label} className={i === index ? 'is-on' : ''} aria-hidden={i !== index}>
            <h3>{p.title}</h3>
            {p.body.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        ))}
      </div>
      <button type="button" className="cs-report-stage" onClick={() => go(1)} aria-label={text.next}>
        {pages.map((p, i) => (
          <img
            key={p.img.src}
            ref={(el) => {
              imgs.current[i] = el
            }}
            className={i !== turning && (i === index || i === turn?.from) ? 'is-on' : ''}
            src={base + p.img.src}
            alt={i === index ? p.img.alt : ''}
            decoding="async"
          />
        ))}
        {turn && (
          <>
            <div ref={cast} className="cs-report-cast" />
            <canvas ref={leaf} className="cs-report-leaf" style={{ inset: `${-MARGIN * 100}% 0` }} />
          </>
        )}
      </button>
      <div className="cs-report-nav">
        <button type="button" onClick={() => go(-1)} aria-label={text.prev}>
          ←
        </button>
        <span lang="en">
          {String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <button type="button" onClick={() => go(1)} aria-label={text.next}>
          →
        </button>
      </div>
    </div>
  )
}
