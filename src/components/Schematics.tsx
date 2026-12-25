import type {SchematicKind} from '../content';

export function SchematicVisual({kind}: {kind: SchematicKind}) {
  if (kind === 'vision') {
    return (
      <svg viewBox="0 0 280 120" fill="none" aria-hidden="true" className="h-28 w-full">
        <rect x="18" y="16" width="112" height="88" rx="6" stroke="currentColor" strokeOpacity="0.28" />
        <path d="M28 38V26H40M120 38V26H108M28 82V94H40M120 82V94H108" stroke="#6fb6ff" strokeWidth="1.6" />
        <rect x="48" y="38" width="52" height="44" rx="2" stroke="#5ce1e6" strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx="74" cy="60" r="4" fill="#6fb6ff" className="pulse-dot" />
        <text x="51" y="34" fill="#6fb6ff" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          YOLO 0.94
        </text>
        <path d="M130 42H164M130 60H164M130 78H164" stroke="#6fb6ff" strokeOpacity="0.55" className="flow-line" />
        <circle cx="174" cy="36" r="6" stroke="#6fb6ff" strokeWidth="1.4" />
        <circle cx="174" cy="60" r="6" stroke="#6fb6ff" strokeWidth="1.4" />
        <circle cx="174" cy="84" r="6" stroke="#6fb6ff" strokeWidth="1.4" />
        <path d="M180 36L212 48M180 60L212 48M180 60L212 72M180 84L212 72" stroke="#6fb6ff" strokeOpacity="0.65" className="flow-line" />
        <circle cx="218" cy="48" r="6" stroke="#5ce1e6" strokeWidth="1.4" />
        <circle cx="218" cy="72" r="6" stroke="#5ce1e6" strokeWidth="1.4" />
        <path d="M224 48L252 60M224 72L252 60" stroke="#f2d9a2" strokeOpacity="0.8" className="flow-line" />
        <circle cx="258" cy="60" r="7" stroke="#f2d9a2" strokeWidth="1.5" />
      </svg>
    );
  }

  if (kind === 'embedded') {
    return (
      <svg viewBox="0 0 280 120" fill="none" aria-hidden="true" className="h-28 w-full">
        <rect x="92" y="26" width="96" height="68" rx="6" stroke="#6fb6ff" strokeWidth="1.5" fill="#0b1322" />
        <rect x="106" y="40" width="68" height="40" rx="3" stroke="currentColor" strokeOpacity="0.35" />
        <text x="114" y="58" fill="#e4e8f0" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          ESP32/STM
        </text>
        <text x="122" y="71" fill="#5ce1e6" fontSize="7" fontFamily="IBM Plex Mono, monospace">
          I2C · SPI
        </text>
        {[38, 52, 66, 80].map((y) => (
          <g key={y}>
            <path d={`M66 ${y}H92`} stroke="#6fb6ff" strokeOpacity="0.7" strokeWidth="1.4" className="flow-line" />
            <circle cx="62" cy={y} r="2.5" fill="#5ce1e6" />
            <path d={`M188 ${y}H214`} stroke="#6fb6ff" strokeOpacity="0.7" strokeWidth="1.4" className="flow-line" />
            <circle cx="218" cy={y} r="2.5" fill="#f2d9a2" />
          </g>
        ))}
        <path d="M22 60H52M228 60H252" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 3" />
        <path d="M238 42C247 49 247 71 238 78" stroke="#5ce1e6" strokeWidth="1.4" strokeLinecap="round" className="pulse-dot" />
        <path d="M247 34C260 45 260 75 247 86" stroke="#5ce1e6" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'cad') {
    return (
      <svg viewBox="0 0 280 120" fill="none" aria-hidden="true" className="h-28 w-full">
        <polygon points="140,18 206,46 140,74 74,46" stroke="#6fb6ff" strokeWidth="1.4" fill="rgba(111,182,255,0.08)" />
        <polygon points="74,46 140,74 140,104 74,76" stroke="#6fb6ff" strokeWidth="1.4" strokeOpacity="0.75" />
        <polygon points="206,46 140,74 140,104 206,76" stroke="#5ce1e6" strokeWidth="1.4" strokeOpacity="0.85" />
        <path d="M140 18V74M107 32L173 60" stroke="#6fb6ff" strokeOpacity="0.45" className="flow-line" />
        <path d="M52 46H66M52 76H66M56 46V76" stroke="#f2d9a2" strokeWidth="1.1" />
        <text x="20" y="64" fill="#f2d9a2" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          32mm
        </text>
        <path d="M214 46H228M214 76H228" stroke="currentColor" strokeOpacity="0.3" />
        <text x="218" y="64" fill="#8c96a8" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          ±0.2
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 120" fill="none" aria-hidden="true" className="h-28 w-full">
      <rect x="24" y="34" width="66" height="52" rx="6" stroke="#6fb6ff" strokeWidth="1.4" fill="#0b1322" />
      <text x="39" y="57" fill="#e4e8f0" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        RPi 5
      </text>
      <text x="35" y="72" fill="#6fb6ff" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">
        8GB ARM
      </text>
      <path d="M90 60H122" stroke="#5ce1e6" strokeWidth="1.6" className="flow-line" />
      <rect x="122" y="28" width="68" height="64" rx="6" stroke="#5ce1e6" strokeWidth="1.4" fill="#0b1322" />
      <text x="136" y="54" fill="#e4e8f0" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        GO API
      </text>
      <text x="132" y="71" fill="#8c96a8" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">
        + PYTHON
      </text>
      <path d="M190 48H216M190 72H216" stroke="#f2d9a2" strokeWidth="1.5" className="flow-line" />
      <rect x="216" y="36" width="42" height="22" rx="4" stroke="#f2d9a2" strokeWidth="1.3" />
      <text x="226" y="50" fill="#f2d9a2" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        WEB
      </text>
      <rect x="216" y="62" width="42" height="22" rx="4" stroke="#6fb6ff" strokeWidth="1.3" />
      <text x="229" y="76" fill="#6fb6ff" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        TG
      </text>
    </svg>
  );
}
