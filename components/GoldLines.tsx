// Thin gold lines drifting slowly in the dark band (Cypher's dark section). CSS moves them.
export function GoldLines() {
  return (
    <svg className="gold" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="goldline" x1="0" x2="1">
          <stop offset="0" stopColor="#C9A45C" stopOpacity="0" /><stop offset=".45" stopColor="#E9C77B" /><stop offset=".6" stopColor="#9FC4FF" /><stop offset="1" stopColor="#C9A45C" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="g1" stroke="url(#goldline)" d="M-50 620 C 300 520, 520 760, 860 600 S 1300 380, 1500 460" />
      <path className="g2" stroke="url(#goldline)" strokeOpacity=".5" d="M-50 690 C 340 600, 560 820, 900 660 S 1320 450, 1500 530" />
      <path className="g3" stroke="url(#goldline)" strokeOpacity=".3" d="M-50 760 C 380 690, 600 870, 940 720 S 1340 520, 1500 600" />
    </svg>
  )
}
