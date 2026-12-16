import type { Project } from "@content/types";

type Theme = Project["theme"];

/** Illustrated placeholder shown until real screenshots are added. Colors come from the project's `theme`. */
export function ProjectArt({ theme, label }: { theme: Theme; label: string }) {
  const { accent, soft, device } = theme;
  const rows = [0, 1, 2];
  const phone = (x: number, y: number, w: number, h: number, o = 1) => (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={w * 0.17} fill="#fff" stroke={accent} strokeOpacity=".25" strokeWidth="2" />
      <rect x={x + w * 0.38} y={y + 8} width={w * 0.24} height="5" rx="2.5" fill={accent} fillOpacity=".25" />
      <rect x={x + 10} y={y + 26} width={w - 20} height={h * 0.2} rx="12" fill={accent} />
      <circle cx={x + 28} cy={y + 26 + h * 0.1} r="9" fill="#fff" fillOpacity=".85" />
      <rect x={x + 46} y={y + 26 + h * 0.1 - 7} width={w * 0.4} height="6" rx="3" fill="#fff" fillOpacity=".9" />
      <rect x={x + 46} y={y + 26 + h * 0.1 + 3} width={w * 0.25} height="5" rx="2.5" fill="#fff" fillOpacity=".55" />
      {rows.map((i) => (
        <g key={i}>
          <rect x={x + 10} y={y + 36 + h * 0.2 + i * (h * 0.17)} width={w - 20} height={h * 0.14} rx="10" fill={soft} />
          <circle cx={x + 28} cy={y + 36 + h * 0.2 + i * (h * 0.17) + h * 0.07} r="8" fill={accent} fillOpacity={0.35 + i * 0.2} />
          <rect x={x + 44} y={y + 36 + h * 0.2 + i * (h * 0.17) + h * 0.07 - 6} width={w * 0.45} height="5" rx="2.5" fill={accent} fillOpacity=".45" />
          <rect x={x + 44} y={y + 36 + h * 0.2 + i * (h * 0.17) + h * 0.07 + 3} width={w * 0.3} height="4" rx="2" fill={accent} fillOpacity=".2" />
        </g>
      ))}
      <rect x={x + w * 0.3} y={y + h - 14} width={w * 0.4} height="4" rx="2" fill={accent} fillOpacity=".3" />
    </g>
  );
  return (
    <svg role="img" aria-label={`${label} illustrated preview`} viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="800" height="500" fill={soft} />
      <circle cx="690" cy="70" r="150" fill={accent} fillOpacity=".12" />
      <circle cx="90" cy="440" r="170" fill="#fff" fillOpacity=".55" />
      <path d="M0 500V400c120-60 220 30 360-10s240-80 440-10v120Z" fill={accent} fillOpacity=".14" />
      <path d="M690 40l4 11 11 4-11 4-4 11-4-11-11-4 11-4Z" fill={accent} />
      <path d="M95 120l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill={accent} fillOpacity=".7" />
      {device === "phone" ? (
        <g className="floaty">
          <g transform="rotate(-9 230 290)">{phone(135, 95, 150, 320, 0.8)}</g>
          <g transform="rotate(9 570 290)">{phone(515, 95, 150, 320, 0.8)}</g>
          {phone(320, 55, 165, 370)}
        </g>
      ) : (
        <g className="floaty">
          <rect x="110" y="70" width="530" height="340" rx="22" fill="#fff" stroke={accent} strokeOpacity=".25" strokeWidth="2" />
          <path d="M110 92a22 22 0 0 1 22-22h486a22 22 0 0 1 22 22v28H110Z" fill={accent} fillOpacity=".12" />
          {[0, 1, 2].map((i) => <circle key={i} cx={134 + i * 18} cy="96" r="5" fill={accent} fillOpacity={0.3 + i * 0.25} />)}
          <rect x="140" y="140" width="470" height="120" rx="16" fill={accent} />
          <rect x="164" y="166" width="190" height="14" rx="7" fill="#fff" fillOpacity=".9" />
          <rect x="164" y="192" width="130" height="9" rx="4.5" fill="#fff" fillOpacity=".55" />
          <rect x="164" y="218" width="84" height="22" rx="11" fill="#fff" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={140 + i * 160} y="284" width="150" height="100" rx="14" fill={soft} />
              <circle cx={166 + i * 160} cy="312" r="10" fill={accent} fillOpacity=".5" />
              <rect x={156 + i * 160} y="338" width="100" height="7" rx="3.5" fill={accent} fillOpacity=".4" />
              <rect x={156 + i * 160} y="354" width="70" height="6" rx="3" fill={accent} fillOpacity=".2" />
            </g>
          ))}
          {phone(580, 200, 120, 240)}
        </g>
      )}
    </svg>
  );
}
