/** Nods to the two apps behind the DJ sets and the tracks, redrawn instead of copied. */
export const fruit = (
  <svg viewBox="0 0 52 52">
    <defs>
      <radialGradient id="fruit-skin" cx="0.32" cy="0.28" r="0.85"><stop stopColor="#ffd769" /><stop offset="0.45" stopColor="#ff9233" /><stop offset="1" stopColor="#e2481c" /></radialGradient>
      <linearGradient id="fruit-leaf" x2="0.7" y2="1"><stop stopColor="#b9e34f" /><stop offset="1" stopColor="#2c7a33" /></linearGradient>
    </defs>
    <path d="M15.500 19c-3 9-1.500 21 4.500 26 3 2.500 6.500 1 9.500-2.500 6-7 10-13.500 9.500-21.500-4.500-6-18.500-7-23.500-2z" fill="url(#fruit-skin)" />
    <path d="M30.500 15c.8-4 2.700-6.500 5.500-9" stroke="#a5d64a" strokeWidth="2" strokeLinecap="round" fill="none" />
    <g fill="url(#fruit-leaf)" stroke="#1f5c28" strokeWidth="0.6">
      <path d="M31 14.500c6-2.500 12 4 10.500 12.500-5-1-9.500-5.500-10.500-12.500z" />
      <path d="M29 15c-3.500-7-12.500-6.500-15.500 3 5.500.8 12 .5 15.500-3z" />
      <path d="M28.500 14c-5 4-5.500 10.500-1 12.500 5-.5 8-6 6-12z" />
    </g>
    <g fill="#4a1a0c"><circle cx="20.500" cy="31" r="1.600" /><circle cx="28.500" cy="32.500" r="1.600" /></g>
    <path d="M22.300 35c.8 1.500 2.700 1.800 3.800.7" stroke="#4a1a0c" strokeWidth="1.400" strokeLinecap="round" fill="none" />
  </svg>
)

export const recordCrate = (
  <svg viewBox="0 0 52 52">
    <path d="M26 8.500l15 8.700v17.600l-15 8.700-15-8.700V17.200z" fill="#fff" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
    <path d="M26 26L7 15M26 26l19-11M26 26v22" stroke="#0b0b0d" strokeWidth="4.500" />
    <circle cx="26" cy="26" r="13" fill="#0b0b0d" />
    <g fill="none" stroke="#6b6b73" strokeWidth="0.9"><circle cx="26" cy="26" r="10.300" /><circle cx="26" cy="26" r="8" /></g>
    <circle cx="26" cy="26" r="5.400" fill="rgb(218 0 92)" />
    <circle cx="26" cy="26" r="1.300" fill="#fff" />
  </svg>
)
