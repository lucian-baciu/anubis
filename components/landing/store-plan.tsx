type StorePlanProps = {
  heatmap?: boolean;
  paths?: boolean;
  idPrefix?: string;
};

export function StorePlan({ heatmap = false, paths = false, idPrefix = "store" }: StorePlanProps) {
  const heatA = `${idPrefix}-heat-a`;
  const heatB = `${idPrefix}-heat-b`;
  const glow = `${idPrefix}-glow`;

  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-[#fbf8f0] shadow-soft">
      <svg viewBox="0 0 720 470" className="h-auto w-full" role="img" aria-label="Schema 2D magazin">
        <defs>
          <radialGradient id={heatA}>
            <stop offset="0%" stopColor="#f05243" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#f2b84b" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#0f8b7f" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={heatB}>
            <stop offset="0%" stopColor="#0f8b7f" stopOpacity="0.7" />
            <stop offset="52%" stopColor="#5bb5a9" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0f8b7f" stopOpacity="0" />
          </radialGradient>
          <filter id={glow}>
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect x="32" y="28" width="656" height="414" rx="24" fill="#fffdf8" stroke="#d8cfbf" strokeWidth="3" />
        <rect x="60" y="58" width="168" height="68" rx="10" fill="#e6f2ef" stroke="#9dc8bf" />
        <rect x="255" y="58" width="178" height="68" rx="10" fill="#fff1df" stroke="#e9c999" />
        <rect x="461" y="58" width="168" height="68" rx="10" fill="#e8eef6" stroke="#b8c8db" />
        <rect x="70" y="170" width="88" height="184" rx="10" fill="#f3eee3" stroke="#d0c4b2" />
        <rect x="192" y="170" width="88" height="184" rx="10" fill="#f3eee3" stroke="#d0c4b2" />
        <rect x="314" y="170" width="88" height="184" rx="10" fill="#f3eee3" stroke="#d0c4b2" />
        <rect x="436" y="170" width="88" height="184" rx="10" fill="#f3eee3" stroke="#d0c4b2" />
        <rect x="562" y="178" width="74" height="118" rx="12" fill="#f7dbd1" stroke="#e6a08d" />
        <rect x="530" y="340" width="108" height="54" rx="12" fill="#dff0ec" stroke="#94c9bf" />
        <path d="M310 442 L410 442 L410 407 L310 407 Z" fill="#fffdf8" stroke="#d8cfbf" strokeWidth="3" />
        <text x="110" y="98" textAnchor="middle" className="fill-[#50606d] text-[18px] font-semibold">vitrine</text>
        <text x="345" y="98" textAnchor="middle" className="fill-[#50606d] text-[18px] font-semibold">noutati</text>
        <text x="545" y="98" textAnchor="middle" className="fill-[#50606d] text-[18px] font-semibold">cabine</text>
        <text x="598" y="246" textAnchor="middle" className="fill-[#50606d] text-[17px] font-semibold">casa</text>
        <text x="584" y="373" textAnchor="middle" className="fill-[#50606d] text-[17px] font-semibold">ridicare</text>
        <text x="360" y="429" textAnchor="middle" className="fill-[#50606d] text-[16px] font-semibold">intrare</text>
        {heatmap && (
          <g filter={`url(#${glow})`}>
            <circle cx="352" cy="224" r="128" fill={`url(#${heatA})`} />
            <circle cx="594" cy="250" r="82" fill={`url(#${heatA})`} />
            <circle cx="137" cy="246" r="86" fill={`url(#${heatB})`} />
            <circle cx="360" cy="397" r="94" fill={`url(#${heatB})`} />
          </g>
        )}
        {paths && (
          <g fill="none" strokeLinecap="round" filter={`url(#${glow})`}>
            <path d="M360 414 C358 348 312 322 260 296 C204 268 178 229 215 183 C252 136 342 143 405 178 C468 213 520 229 596 235" stroke="#f06f55" strokeWidth="18" strokeOpacity="0.72" />
            <path d="M360 414 C408 355 474 349 554 372" stroke="#0f8b7f" strokeWidth="13" strokeOpacity="0.78" />
            <path d="M360 414 C286 358 181 348 115 282" stroke="#f2b84b" strokeWidth="10" strokeOpacity="0.76" />
          </g>
        )}
        <g>
          <circle cx="58" cy="52" r="10" fill="#243642" />
          <circle cx="664" cy="52" r="10" fill="#243642" />
          <circle cx="665" cy="414" r="10" fill="#243642" />
        </g>
      </svg>
      <div className="absolute left-4 top-4 rounded-md bg-white/88 px-3 py-2 text-xs font-semibold text-foreground shadow-sm">
        Magazin demo 168 mp
      </div>
    </div>
  );
}
