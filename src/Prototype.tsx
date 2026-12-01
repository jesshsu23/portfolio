import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { cymetricsProto, type ProtoSpot } from './cases/cymetricsProto'

const base = import.meta.env.BASE_URL
const data = cymetricsProto
const src = (id: string) => `${base}${data.dir}${id}.webp`
const pct = (v: number, of: number) => `${(v / of) * 100}%`
const OPEN = new Set(data.open)
const UNLOCK_KEY = 'jh-proto-unlocked'

export type ProtoText = { label: string; lockTitle: string; placeholder: string; submit: string; wrong: string; back: string }

async function sha256(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

// A free click-through of the product inside a browser window: one exported frame at a
// time with invisible hotspots over it. Pages taller than the screen scroll inside it.
export default function Prototype({ text }: { text: ProtoText }) {
  const [id, setId] = useState(data.start)
  const [hover, setHover] = useState<ProtoSpot | null>(null)
  // The frame being left stays underneath while the new one fades in.
  const [prev, setPrev] = useState<string | null>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const s = data.screens[id]
  // Everything but Dashboard and History is locked until the password is entered once.
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(UNLOCK_KEY) === '1'
    } catch {
      return false
    }
  })
  const [wrong, setWrong] = useState(false)
  const locked = !unlocked && !OPEN.has(id)

  useEffect(() => {
    if (locked) field.current?.focus({ preventScroll: true })
  }, [locked])

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const value = field.current?.value ?? ''
    if ((await sha256(value)) === data.key) {
      setUnlocked(true)
      setWrong(false)
      try {
        sessionStorage.setItem(UNLOCK_KEY, '1')
      } catch {
        // storage unavailable: stays unlocked until the page is left
      }
    } else {
      setWrong(true)
      field.current?.select()
    }
  }

  const go = (to: string) => {
    const el = scroller.current
    // Same-height frames are states of one page: keep the scroll position.
    if (el && (data.screens[to].h !== s.h || (!unlocked && !OPEN.has(to)))) el.scrollTop = 0
    setHover(null)
    setWrong(false)
    setPrev(data.screens[to].h === s.h ? id : null)
    setId(to)
  }

  // Timed states (scanning, toasts) advance on their own.
  useEffect(() => {
    if (!s.auto || locked) return
    const t = setTimeout(() => go(s.auto![1] as string), s.auto[0] as number)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, locked])

  // Fetch whatever this screen can lead to, so the next click is instant.
  useEffect(() => {
    const next = new Set<string>()
    for (const sp of s.spots) {
      if (sp.to) next.add(sp.to)
      if (sp.hover) next.add(sp.hover)
    }
    if (s.auto) next.add(s.auto[1] as string)
    for (const n of next) if (unlocked || OPEN.has(n)) new Image().src = src(n)
  }, [s, unlocked])

  const box = (r: number[]): CSSProperties => ({ left: pct(r[0], s.w), top: pct(r[1], s.h), width: pct(r[2], s.w), height: pct(r[3], s.h) })

  return (
    <figure className="cs-proto">
      {/* A browser window rather than the laptop: it can be as tall as the dashboard frame. */}
      <div className="cs-proto-win">
        <div className="cs-proto-bar" aria-hidden="true">
          <span className="cs-proto-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="cs-proto-title">Cymetrics Customer Portal</span>
        </div>
        <div className={locked ? 'cs-proto-scroll is-locked' : 'cs-proto-scroll'} ref={scroller} tabIndex={locked ? -1 : 0} role="group" aria-label={text.label}>
              <div
                className="cs-proto-page"
                style={{ aspectRatio: `${s.w} / ${s.h}` }}
                // Hover zones are found from the pointer position, so they never sit on top of a button.
                onPointerMove={(e) => {
                  const b = e.currentTarget.getBoundingClientRect()
                  const x = ((e.clientX - b.left) / b.width) * s.w
                  const y = ((e.clientY - b.top) / b.height) * s.h
                  const hit = s.spots.find((sp) => sp.hover && x >= sp.r[0] && x <= sp.r[0] + sp.r[2] && y >= sp.r[1] && y <= sp.r[1] + sp.r[3]) ?? null
                  if (hit !== hover) setHover(hit)
                }}
                onPointerLeave={() => setHover(null)}
              >
                {prev && <img src={src(prev)} alt="" draggable={false} />}
                <img key={id} className="cs-proto-in" src={src(id)} alt={locked ? '' : s.name} draggable={false} />
                {hover?.hover && hover.clip && (
                  <img
                    className="cs-proto-hover"
                    src={src(hover.hover)}
                    alt=""
                    draggable={false}
                    style={{
                      clipPath: `inset(${pct(hover.clip[1], s.h)} ${pct(s.w - hover.clip[0] - hover.clip[2], s.w)} ${pct(s.h - hover.clip[1] - hover.clip[3], s.h)} ${pct(hover.clip[0], s.w)})`,
                    }}
                  />
                )}
                {!locked &&
                  s.spots.map((sp, i) =>
                  sp.hover ? null : sp.to ? (
                    <button key={`${id}-${i}`} type="button" className={`cs-proto-spot${sp.n ? ' is-nav' : ''}${sp.t ? ` is-${sp.t}` : ''}`} style={box(sp.r)} aria-label={data.screens[sp.to].name} onClick={() => go(sp.to!)} />
                  ) : (
                    <span key={`${id}-${i}`} className="cs-proto-block" style={box(sp.r)} />
                  ),
                )}
              </div>
            </div>
        {locked && (
          <form className="cs-proto-lock" onSubmit={submit} aria-label={text.lockTitle}>
            <span className="cs-proto-lock-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="5" y="11" width="14" height="9.5" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
            <div className="cs-proto-lock-row">
              <input ref={field} type="password" inputMode="numeric" autoComplete="off" placeholder={text.placeholder} aria-label={text.placeholder} aria-invalid={wrong} onInput={() => wrong && setWrong(false)} />
              <button type="submit">{text.submit}</button>
            </div>
            <span className="cs-proto-lock-wrong" role="alert">
              {wrong ? text.wrong : ''}
            </span>
            <button type="button" className="cs-proto-lock-back" onClick={() => go(data.start)}>
              {text.back}
            </button>
          </form>
        )}
      </div>
    </figure>
  )
}
