/* A loose, hand-drawn frame. */
export default function Squiggle({ children }) {
  return (
    <div className="ed-squiggle">
      {children}
      <svg viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M10 10Q31 17 52 10Q73 -4 94 10Q116 16 137 10Q158 -5 179 10Q200 16 221 10Q242 -5 263 10Q284 19 306 10Q327 -3 348 10Q369 15 390 10Q384 31 390 52Q405 73 390 94Q381 116 390 137Q403 158 390 179Q382 200 390 221Q403 242 390 263Q383 284 390 306Q401 327 390 348Q382 369 390 390Q369 382 348 390Q327 405 306 390Q284 384 263 390Q242 402 221 390Q200 384 179 390Q158 402 137 390Q116 383 94 390Q73 402 52 390Q31 381 10 390Q16 369 10 348Q-2 327 10 306Q18 284 10 263Q-5 242 10 221Q16 200 10 179Q-2 158 10 137Q15 116 10 94Q-3 73 10 52Q16 31 10 10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
