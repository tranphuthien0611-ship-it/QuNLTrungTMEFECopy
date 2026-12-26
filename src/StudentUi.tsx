import type { ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  book: <path d="M12 7v14M3 18V5c3-1 6-.4 9 2 3-2.4 6-3 9-2v13c-3-1-6-.4-9 2-3-2.4-6-3-9-2Z"/>,
  search: <><circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4 4"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  calendar: <><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4m8-4v4"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  exit: <path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5m4-13 5 5-5 5M8 12h11"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  filter: <path d="M4 7h16M7 12h10m-7 5h4"/>,
  down: <path d="m6 9 6 6 6-6"/>,
  left: <path d="m14 6-6 6 6 6"/>,
  right: <path d="m10 6 6 6-6 6"/>,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18m-5 6h2"/></>,
  route: <><circle cx="6" cy="7" r="2"/><circle cx="18" cy="17" r="2"/><path d="M8 7h8a2.5 2.5 0 0 1 0 5h-8a2.5 2.5 0 0 0 0 5h8"/></>,
  pin: <><path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-5h4a6 6 0 0 1 6 5v2"/></>,
  receipt: <path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21V3Zm4 5h6m-6 5h6"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
}

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

export const action = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-efe px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#126b3a] focus-visible:outline-efe'
export const outline = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-efe-line bg-white px-3.5 py-2 text-sm font-semibold text-[#24563c] hover:bg-[#edf7f0]'
export const panel = 'rounded-xl border border-efe-line bg-white shadow-[0_3px_12px_#173c2409]'
export const fee = (value: number) => value.toLocaleString('vi-VN') + ' ₫'

export function Pill({ children, tone = 'mint' }: { children: ReactNode; tone?: 'mint' | 'amber' | 'rose' | 'neutral' }) {
  const tones = { mint: 'bg-[#dff2e6] text-[#18583a]', amber: 'bg-[#fff1d8] text-[#704700]', rose: 'bg-[#fde8e7] text-[#8d2729]', neutral: 'bg-[#edf1ef] text-[#40574b]' }
  return <span className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${tones[tone]}`}><span className="size-1.5 shrink-0 rounded-full bg-current"/>{children}</span>
}

export function StudentHeading({ title, description }: { title: string; description: string }) {
  return <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
    <div>
      <p className="mb-2 text-sm font-semibold text-[#18613d]">Không gian học viên <span aria-hidden="true" className="mx-1 text-efe-muted">/</span> {title}</p>
      <h1 className="text-[clamp(1.9rem,3.1vw,2.6rem)] leading-tight font-extrabold tracking-[-.045em]">{title}</h1>
      <p className="mt-2 text-sm leading-6 text-efe-muted sm:text-base">{description}</p>
    </div>
    <span className="rounded-full border border-[#c8e3d1] bg-[#e9f6ee] px-3 py-1.5 text-xs font-bold text-[#24563c]">Dữ liệu minh họa</span>
  </div>
}
