export default function ProgressRing({ value }:{value:number}) {
  const r = 16, c = 2*Math.PI*r, pct = Math.max(0, Math.min(100, value));
  const off = c - (pct/100)*c;
  return (
    <svg width="44" height="44" className="shrink-0">
      <circle cx="22" cy="22" r={r} stroke="#e5e7eb" strokeWidth="4" fill="none"/>
      <circle cx="22" cy="22" r={r} stroke="currentColor" strokeWidth="4" fill="none"
              strokeDasharray={c} strokeDashoffset={off}
              className="text-green-500 -rotate-90 origin-center"/>
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="10">{pct}</text>
    </svg>
  );
}
