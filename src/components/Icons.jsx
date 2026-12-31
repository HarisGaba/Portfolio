const Svg = ({ children, size = 16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{children}</svg>
)
export const ArrowUpRight = p => <Svg {...p}><path d="M7 17 17 7M8 7h9v9" /></Svg>
export const ArrowRight = p => <Svg {...p}><path d="M4 12h16m-6-6 6 6-6 6" /></Svg>
export const ArrowLeft = p => <Svg {...p}><path d="M20 12H4m6-6-6 6 6 6" /></Svg>
export const ArrowUp = p => <Svg {...p}><path d="M12 20V4m-6 6 6-6 6 6" /></Svg>
export const ArrowDown = p => <Svg {...p}><path d="M12 4v16m-6-6 6 6 6-6" /></Svg>
export const Pause = p => <Svg {...p}><path d="M9 6v12M15 6v12" /></Svg>
export const Play = p => <Svg {...p}><path d="m8 5 11 7-11 7z" /></Svg>
export const Close = p => <Svg {...p}><path d="m6 6 12 12M18 6 6 18" /></Svg>
export const Copy = p => <Svg {...p}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h4" /></Svg>
export const Check = p => <Svg {...p}><path d="m5 12 5 5 9-10" /></Svg>
export const Mail = p => <Svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></Svg>
export const Phone = p => <Svg {...p}><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z" /></Svg>
export const Github = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.500 12C23.500 5.65 18.35.5 12 .5z" /></svg>
)
export const Linkedin = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg>
)
export const Doc = p => <Svg {...p}><path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6" /></Svg>
