import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }

const base = (p: P) => ({ width: p.size ?? 16, height: p.size ?? 16, viewBox: '0 0 24 24', fill: 'currentColor', ...p })

export function Github({ size, ...rest }: P) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  )
}

export function Linkedin({ size, ...rest }: P) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function Twitter({ size, ...rest }: P) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z" />
    </svg>
  )
}

export function Dribbble({ size, ...rest }: P) {
  return (
    <svg width={size ?? 16} height={size ?? 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...rest}>
      <circle cx="12" cy="12" r="10.5" />
      <path d="M4.2 6.4c4.6 3.3 10.6 4.4 16.6 2.3" />
      <path d="M2 14.2c5.6-1.4 11.7.1 15.4 4.9" />
      <path d="M8.1 2.6c4 4.6 6.1 10.6 6.2 18.2" />
    </svg>
  )
}

export function Figma({ size, ...rest }: P) {
  return (
    <svg width={size ?? 16} height={size ?? 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...rest}>
      <path d="M8.5 2.5h3.5v5H8.5a2.5 2.5 0 0 1 0-5z" />
      <path d="M12 2.5h3.5a2.5 2.5 0 0 1 0 5H12v-5z" />
      <path d="M12 7.5h3.5a2.5 2.5 0 0 1 0 5H12v-5z" />
      <path d="M8.5 7.5H12v5H8.5a2.5 2.5 0 0 1 0-5z" />
      <path d="M8.5 12.5H12v2.5a2.5 2.5 0 1 1-3.5-2.5z" />
    </svg>
  )
}
