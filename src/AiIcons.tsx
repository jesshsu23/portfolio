// Small 3D icons for the "Designing with AI" steps. They borrow the hero
// blob's palette (blue, violet, magenta, coral, a touch of cyan), its soft
// upper-left sheen and its film grain, so they read as the same material.

function Grain({ id }: { id: string }) {
  return (
    <filter id={id} filterUnits="userSpaceOnUse" x="0" y="0" width="64" height="64" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="2" seed="7" result="noise" />
      <feColorMatrix in="noise" type="saturate" values="0" result="mono" />
      <feComponentTransfer in="mono" result="soft">
        <feFuncR type="linear" slope="0.7" intercept="0.15" />
        <feFuncG type="linear" slope="0.7" intercept="0.15" />
        <feFuncB type="linear" slope="0.7" intercept="0.15" />
        <feFuncA type="discrete" tableValues="1" />
      </feComponentTransfer>
      <feBlend in="soft" in2="SourceGraphic" mode="overlay" result="grained" />
      <feComposite in="grained" in2="SourceGraphic" operator="in" />
    </filter>
  )
}

function Research() {
  return (
    <svg viewBox="0 0 64 64">
      <defs>
        <Grain id="aii1-grain" />
        <radialGradient id="aii1-ring" gradientUnits="userSpaceOnUse" cx="17" cy="14" r="42">
          <stop offset="0" stopColor="#9fd8ff" />
          <stop offset="0.3" stopColor="#4f8dff" />
          <stop offset="0.62" stopColor="#8c4dff" />
          <stop offset="1" stopColor="#e23fc8" />
        </radialGradient>
        <linearGradient id="aii1-handle" gradientUnits="userSpaceOnUse" x1="38" y1="44" x2="58" y2="52">
          <stop offset="0" stopColor="#ff8a5c" />
          <stop offset="0.5" stopColor="#f240d9" />
          <stop offset="1" stopColor="#7a35d8" />
        </linearGradient>
        <radialGradient id="aii1-glass" gradientUnits="userSpaceOnUse" cx="20" cy="18" r="22">
          <stop offset="0" stopColor="#d6f8ff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#6fb4ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#5a4fe8" stopOpacity="0.5" />
        </radialGradient>
      </defs>
      <ellipse cx="34" cy="58" rx="20" ry="3" fill="#000" opacity="0.35" />
      <g filter="url(#aii1-grain)">
        <path d="M41 41 54 54" fill="none" stroke="url(#aii1-handle)" strokeWidth="9.5" strokeLinecap="round" />
        <circle cx="26" cy="26" r="13.5" fill="url(#aii1-glass)" />
        <circle cx="26" cy="26" r="17" fill="none" stroke="url(#aii1-ring)" strokeWidth="8" />
      </g>
      {/* rim shading and highlights */}
      <circle cx="26" cy="26" r="13.2" fill="none" stroke="#1a0f3d" strokeOpacity="0.3" strokeWidth="1" />
      <path d="M12.5 21.5a14.5 14.5 0 0 1 12-10" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M43.5 42 51 49.5" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="21" cy="20" rx="4.2" ry="2.4" transform="rotate(-38 21 20)" fill="#fff" opacity="0.5" />
    </svg>
  )
}

// A rounded isometric plate: top face plus the visible front edge.
function Plate({ y, top, side }: { y: number; top: string; side: string }) {
  const face = (dy: number) => `M32 ${y - 11 + dy} 54 ${y + dy} 32 ${y + 11 + dy} 10 ${y + dy}Z`
  return (
    <>
      <path d={face(5)} fill={side} stroke={side} strokeWidth="5" strokeLinejoin="round" />
      <path d={`M10 ${y}v5M54 ${y}v5`} stroke={side} strokeWidth="5" strokeLinecap="round" />
      <path d={face(0)} fill={top} stroke={top} strokeWidth="5" strokeLinejoin="round" />
    </>
  )
}

function Prototype() {
  return (
    <svg viewBox="0 0 64 64">
      <defs>
        <Grain id="aii2-grain" />
        <linearGradient id="aii2-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9a6b" />
          <stop offset="1" stopColor="#f240d9" />
        </linearGradient>
        <linearGradient id="aii2-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d86bff" />
          <stop offset="1" stopColor="#7a45f0" />
        </linearGradient>
        <linearGradient id="aii2-c" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9fe6ff" />
          <stop offset="0.45" stopColor="#4f95ff" />
          <stop offset="1" stopColor="#5a4fe8" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="59" rx="21" ry="3" fill="#000" opacity="0.35" />
      <g filter="url(#aii2-grain)">
        <Plate y={44} top="url(#aii2-a)" side="#a3248f" />
        <Plate y={32} top="url(#aii2-b)" side="#4f2aa8" />
        <Plate y={20} top="url(#aii2-c)" side="#2f3fae" />
      </g>
      {/* sheen on the top plate, then the cursor that makes it a prototype */}
      <path d="M14 19.5 32 10.5 40 14.5" fill="none" stroke="#fff" strokeOpacity="0.65" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m33 18 12.5 4.2-5 1.9 3.2 5-2.7 1.6-3.2-5-3.3 3.6z" fill="#1a0f3d" opacity="0.35" transform="translate(1.2 1.6)" />
      <path d="m33 18 12.5 4.2-5 1.9 3.2 5-2.7 1.6-3.2-5-3.3 3.6z" fill="#fff" stroke="#fff" strokeWidth="0.8" strokeLinejoin="round" />
    </svg>
  )
}

function Models() {
  return (
    <svg viewBox="0 0 64 64">
      <defs>
        <Grain id="aii3-grain" />
        <radialGradient id="aii3-a" cx="0.34" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#c8f4ff" />
          <stop offset="0.3" stopColor="#4f9dff" />
          <stop offset="0.75" stopColor="#4a45d8" />
          <stop offset="1" stopColor="#2a1f8a" />
        </radialGradient>
        <radialGradient id="aii3-b" cx="0.34" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#f3c8ff" />
          <stop offset="0.32" stopColor="#b06bff" />
          <stop offset="0.78" stopColor="#6a2fc8" />
          <stop offset="1" stopColor="#3d1880" />
        </radialGradient>
        <radialGradient id="aii3-c" cx="0.34" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffd9c2" />
          <stop offset="0.3" stopColor="#ff7a59" />
          <stop offset="0.75" stopColor="#e23fc8" />
          <stop offset="1" stopColor="#8a1f86" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="59" rx="22" ry="3" fill="#000" opacity="0.35" />
      {/* far half of the orbit ring sits behind the chosen sphere */}
      <path d="M11.5 22.5a21 6.5 -14 0 1 41-10.2" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
      <g filter="url(#aii3-grain)">
        <circle cx="17" cy="45" r="10.5" fill="url(#aii3-b)" />
        <circle cx="46" cy="45" r="10.5" fill="url(#aii3-c)" />
        <circle cx="32" cy="21" r="14" fill="url(#aii3-a)" />
      </g>
      <path d="M52.5 12.3a21 6.5 -14 0 1 -41 10.2" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="26.5" cy="14" rx="4.6" ry="2.6" transform="rotate(-32 26.5 14)" fill="#fff" opacity="0.55" />
      <ellipse cx="13" cy="40" rx="3" ry="1.7" transform="rotate(-32 13 40)" fill="#fff" opacity="0.45" />
      <ellipse cx="42" cy="40" rx="3" ry="1.7" transform="rotate(-32 42 40)" fill="#fff" opacity="0.45" />
    </svg>
  )
}

const ICONS = [Research, Prototype, Models]

export function AiIcon({ index }: { index: number }) {
  const Icon = ICONS[index]
  return Icon ? (
    <span className="ai-icon" aria-hidden="true">
      <Icon />
    </span>
  ) : null
}
