export function AmbientLayer({intensity}: {intensity: number}) {
  const glowOpacity = 0.08 + intensity * 0.1;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div
        className="absolute -top-44 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-500"
        style={{
          opacity: glowOpacity * 5,
          background:
            'radial-gradient(ellipse at center, rgba(111,182,255,0.22) 0%, rgba(92,225,230,0.08) 42%, transparent 72%)',
        }}
      />
      <div
        className="absolute bottom-[-220px] right-[-140px] h-[540px] w-[540px] rounded-full blur-3xl transition-opacity duration-500"
        style={{
          opacity: glowOpacity * 4.2,
          background: 'radial-gradient(circle, rgba(92,225,230,0.16) 0%, transparent 70%)',
        }}
      />
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-[0.18]"
      >
        <g className="orbit-slow" style={{transformOrigin: '1160px 190px'}}>
          <circle cx="1160" cy="190" r="410" stroke="#6fb6ff" strokeWidth="0.8" strokeDasharray="4 10" />
          <circle cx="1160" cy="-220" r="4" fill="#6fb6ff" />
        </g>
        <g className="orbit-reverse" style={{transformOrigin: '1160px 190px'}}>
          <circle cx="1160" cy="190" r="270" stroke="#5ce1e6" strokeWidth="0.65" strokeOpacity="0.65" strokeDasharray="2 8" />
          <circle cx="1430" cy="190" r="3" fill="#5ce1e6" />
        </g>
        <g className="orbit-slow" style={{transformOrigin: '150px 760px'}}>
          <circle cx="150" cy="760" r="320" stroke="#f2d9a2" strokeWidth="0.65" strokeDasharray="2 12" strokeOpacity="0.5" />
          <circle cx="470" cy="760" r="3.5" fill="#f2d9a2" />
        </g>
      </svg>
    </div>
  );
}
