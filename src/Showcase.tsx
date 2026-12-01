import { useState } from 'react'
import type { Img } from './cases/vulcan'

// One large piece with the rest as dimmed thumbnails beside it. Clicking a thumbnail
// swaps it into the large slot, and the piece it replaces takes its place in the grid.
export function Showcase({ imgs, base }: { imgs: Img[]; base: string }) {
  // order[0] is on show; the rest fill the grid in order.
  const [order, setOrder] = useState(() => imgs.map((_, i) => i))

  const show = (slot: number) => {
    const next = [...order]
    ;[next[0], next[slot]] = [next[slot], next[0]]
    setOrder(next)
  }

  const main = imgs[order[0]]
  return (
    <div className="cs-showcase">
      <img key={main.src} className="cs-showcase-main" src={base + main.src} alt={main.alt} decoding="async" />
      {order.slice(1).map((i, k) => (
        <button key={imgs[i].src} type="button" className="cs-showcase-thumb" onClick={() => show(k + 1)}>
          <img src={base + imgs[i].src} alt={imgs[i].alt} loading="lazy" decoding="async" />
        </button>
      ))}
    </div>
  )
}
