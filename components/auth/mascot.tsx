// Benda yang keluar dari dompet, urut sesuai BENEFITS di hero.tsx.
const ITEMS = [
  // Wallet: uang tunai dan kartu
  <g key="wallet">
    <g transform="rotate(-10 84 60)">
      <rect x="52" y="6" width="62" height="100" rx="4" className="fill-income" />
      <circle cx="83" cy="36" r="13" className="fill-white" />
    </g>
    <g transform="rotate(8 160 60)">
      <rect x="126" y="4" width="66" height="100" rx="8" className="fill-accent" />
      <path d="M126 24h66" strokeWidth="10" />
      <path d="M138 46h18" />
    </g>
  </g>,
  // Transaksi: struk
  <g key="transaksi" transform="rotate(4 120 60)">
    <path d="M76 -8l11 8 11-8 11 8 11-8 11 8 11-8 11 8 11-8v112h-88z" className="fill-white" />
    <path d="M90 18h32M90 34h24M90 50h30M140 18h10M140 34h10M140 50h10" />
  </g>,
  // Budget: diagram batang
  <g key="budget">
    <rect x="66" y="-10" width="108" height="110" rx="8" className="fill-white" />
    <rect x="80" y="28" width="20" height="80" className="fill-income" />
    <rect x="110" y="6" width="20" height="100" className="fill-warning" />
    <rect x="140" y="40" width="20" height="70" className="fill-expense" />
  </g>,
  // Goal: bendera di puncak
  <g key="goal">
    <path d="M50 104l70-80 70 80z" className="fill-accent" />
    <path d="M120 26v-42" />
    <path d="M120 -16h44l-11 13 11 13h-44z" className="fill-expense" />
  </g>,
];

// Dompet yang mengintip dari balik form. Gerakannya ada di app/(auth)/auth.css.
export function Mascot({ item, className }: { item: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 240 180"
      aria-hidden
      className={className}
      overflow="visible"
      stroke="#111111"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <g className="mascot">
        {ITEMS.map((art, i) => (
          <g key={i} className="mascot-item" data-active={i === item}>
            {art}
          </g>
        ))}

        <g className="mascot-coin">
          <circle cx="124" cy="40" r="17" className="fill-warning" />
          <path d="M124 33v14" />
        </g>

        <g className="mascot-body">
          <rect x="32" y="76" width="188" height="130" rx="14" fill="#111111" />
          <rect x="26" y="70" width="188" height="130" rx="14" className="fill-secondary" />
          <path d="M40 84h160" strokeWidth="3" strokeDasharray="7 8" />
          <g className="mascot-face">
            <g stroke="none" className="fill-expense">
              <ellipse cx="66" cy="142" rx="10" ry="6" />
              <ellipse cx="174" cy="142" rx="10" ry="6" />
            </g>
            {[92, 148].map((x) => (
              <g key={x} className="mascot-eye">
                <circle cx={x} cy="118" r="15" className="fill-white" />
                <circle cx={x} cy="118" r="6.5" fill="#111111" stroke="none" className="mascot-pupil" />
              </g>
            ))}
            <path d="M109 138q11 11 22 0" className="mascot-smile" />
            <path d="M109 146q11 -10 22 0" className="mascot-frown" />
          </g>
        </g>

        {/* Saat diam, tangan memegang tepi form. */}
        <g className="mascot-hand mascot-hand-left">
          <ellipse cx="58" cy="176" rx="22" ry="21" className="fill-secondary" />
          <path d="M51 158v11M64 158v11" strokeWidth="3" />
        </g>
        <g className="mascot-hand mascot-hand-right">
          <ellipse cx="182" cy="176" rx="22" ry="21" className="fill-secondary" />
          <path d="M176 158v11M189 158v11" strokeWidth="3" />
        </g>
      </g>
    </svg>
  );
}
