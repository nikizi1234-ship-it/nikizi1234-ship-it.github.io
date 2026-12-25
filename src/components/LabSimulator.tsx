import {useState} from 'react';
import {formatUptime, type RpiLiveStatus} from '../hooks/useRpiStatus';
import {onSpotlightMove} from '../lib/spotlight';

type SimTab = 'rpi' | 'cv' | 'bg';

const DETECTIONS = [
  {id: 'FLAME_01', label: 'fire', score: 0.94, x: 18, y: 20, w: 28, h: 36, color: '#67e8b1'},
  {id: 'SMOKE_02', label: 'smoke', score: 0.78, x: 52, y: 15, w: 32, h: 30, color: '#6fb6ff'},
  {id: 'HEAT_03', label: 'hotspot', score: 0.56, x: 34, y: 58, w: 24, h: 24, color: '#f2d9a2'},
  {id: 'GLARE_04', label: 'glare?', score: 0.34, x: 68, y: 56, w: 20, h: 24, color: '#8c96a8'},
];

interface LabSimulatorProps {
  bgIntensity: number;
  onBgIntensityChange: (val: number) => void;
  rpiData: RpiLiveStatus | null;
  rpiState: 'loading' | 'live' | 'offline';
  onRefreshRpi: () => void;
}

export function LabSimulator({
  bgIntensity,
  onBgIntensityChange,
  rpiData,
  rpiState,
  onRefreshRpi,
}: LabSimulatorProps) {
  const [tab, setTab] = useState<SimTab>('rpi');
  const [confidence, setConfidence] = useState(0.6);

  const isLive = rpiState === 'live' && rpiData !== null;
  const matched = DETECTIONS.filter((d) => d.score >= confidence);

  const isSleeping = isLive ? rpiData.minecraft_state === 'sleeping' : true;
  const ramUsedGB = isLive ? Number((rpiData.mem_used_mb / 1024).toFixed(2)) : 0;
  const ramTotalGB = isLive && rpiData.mem_total_mb > 0 ? Number((rpiData.mem_total_mb / 1024).toFixed(1)) : 8.0;
  const cpuLoad = isLive ? Math.round(rpiData.cpu_percent) : 0;
  const tempC = isLive ? rpiData.temp_c : 0;
  const diskFree = isLive ? rpiData.disk_free_gb : 0;
  const diskTotal = isLive ? rpiData.disk_total_gb : 0;
  const uptimeText = isLive ? formatUptime(rpiData.uptime_sec) : '—';

  const tempColor =
    tempC >= 70 ? 'text-sunlit' : tempC >= 58 ? 'text-earth' : 'text-mint';

  return (
    <div
      onMouseMove={onSpotlightMove}
      className="spotlight-card brackets card-surface relative rounded-2xl border border-earth/25 p-5 text-earth/45 shadow-[0_24px_70px_rgba(0,0,0,0.5)] md:p-6"
    >
      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-regolith">
            <span
              className={`pulse-dot h-2 w-2 rounded-full ${
                isLive
                  ? 'bg-mint shadow-[0_0_10px_rgba(103,232,177,0.9)]'
                  : rpiState === 'loading'
                    ? 'bg-earth'
                    : 'bg-sunlit'
              }`}
            />
            <span>{isLive ? 'RPi 5 · Live' : rpiState === 'loading' ? 'RPi 5 · Sync' : 'RPi 5 · Node'}</span>
          </div>
          <div className="flex gap-1 rounded-lg border border-white/10 bg-void/80 p-1">
            {(
              [
                ['rpi', 'RPi 5'],
                ['cv', 'CV Radar'],
                ['bg', 'Фон'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`rounded-md px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] transition-colors ${
                  tab === id ? 'bg-earth text-void font-medium' : 'text-dust hover:text-regolith'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'rpi' && (
          <div key="rpi" className="panel-enter mt-4 space-y-4">
            {isLive ? (
              <>
                <div className="rounded-xl border border-white/10 bg-void/90 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-dust">Живая телеметрия узла</span>
                    <span className="rounded-full border border-mint/45 bg-mint/10 px-2.5 py-0.5 text-[0.62rem] uppercase tracking-[0.12em] text-mint">
                      LIVE · 5s
                    </span>
                  </div>

                  <div className="mt-3.5 grid grid-cols-3 gap-2">
                    <div className="rounded-lg border border-white/[0.08] bg-void-2/80 px-2.5 py-2">
                      <span className="block font-mono text-[0.58rem] uppercase tracking-[0.12em] text-dust">
                        Темп. CPU
                      </span>
                      <span className={`mt-0.5 block font-mono text-sm font-medium ${tempColor}`}>
                        {tempC.toFixed(1)}°C
                      </span>
                    </div>
                    <div className="rounded-lg border border-white/[0.08] bg-void-2/80 px-2.5 py-2">
                      <span className="block font-mono text-[0.58rem] uppercase tracking-[0.12em] text-dust">
                        Диск своб.
                      </span>
                      <span className="mt-0.5 block font-mono text-sm text-regolith">
                        {diskFree} ГБ
                      </span>
                    </div>
                    <div className="rounded-lg border border-white/[0.08] bg-void-2/80 px-2.5 py-2">
                      <span className="block font-mono text-[0.58rem] uppercase tracking-[0.12em] text-dust">
                        Аптайм
                      </span>
                      <span className="mt-0.5 block font-mono text-sm text-regolith">
                        {uptimeText}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <div className="flex justify-between font-mono text-[0.68rem] text-dust">
                        <span>RAM Usage</span>
                        <span className="text-regolith">
                          {ramUsedGB} / {ramTotalGB} ГБ
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-earth to-cyan transition-all duration-500"
                          style={{width: `${Math.min(100, (ramUsedGB / Math.max(ramTotalGB, 1)) * 100)}%`}}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-mono text-[0.68rem] text-dust">
                        <span>CPU Load (4 cores ARM)</span>
                        <span className="text-regolith">{cpuLoad}%</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-mint to-earth transition-all duration-500"
                          style={{width: `${Math.min(100, cpuLoad)}%`}}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[0.63rem] uppercase tracking-[0.1em]">
                    <span className="text-dust">
                      MC: <strong className="text-regolith">{isSleeping ? 'zzZ Спит' : 'Активен'}</strong>
                    </span>
                    <span className="text-mint">
                      {rpiData.vision_worker_online ? 'Go Core + Vision OK' : 'Go Core · 24/7'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-void/60 px-3.5 py-2.5 font-mono text-[0.66rem] text-dust">
                  <span>
                    Диск: {diskFree} / {diskTotal} ГБ
                  </span>
                  <span>Load: {rpiData.load_avg}</span>
                </div>
              </>
            ) : (
              <div className="rounded-xl border border-white/10 bg-void/90 p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-regolith">Raspberry Pi 5 · 8 ГБ</span>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[0.62rem] uppercase tracking-[0.12em] text-dust">
                    {rpiState === 'loading' ? 'Подключение...' : 'Телеметрия недоступна'}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-dust">
                  {rpiState === 'loading'
                    ? 'Запрашиваю актуальные метрики CPU, температуры и памяти с домашнего узла...'
                    : 'Живые метрики (температура CPU, нагрузка и ОЗУ) отображаются при открытии сайта с узла Raspberry Pi 5 или при подключённом API телеметрии.'}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-mono text-[0.65rem] text-dust">/api/v1/public/status</span>
                  <button
                    type="button"
                    onClick={onRefreshRpi}
                    className="rounded-md border border-earth/40 bg-earth/10 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-earth transition-colors hover:bg-earth hover:text-void"
                  >
                    Обновить
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'cv' && (
          <div key="cv" className="panel-enter mt-4 space-y-4">
            <div className="relative h-44 overflow-hidden rounded-xl border border-white/10 bg-void/90">
              <div className="blueprint-grid absolute inset-0 opacity-50" />
              <div className="scan-line pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-cyan/20 to-transparent" />

              {DETECTIONS.map((det) => {
                const visible = det.score >= confidence;
                return (
                  <div
                    key={det.id}
                    style={{
                      left: `${det.x}%`,
                      top: `${det.y}%`,
                      width: `${det.w}%`,
                      height: `${det.h}%`,
                      borderColor: det.color,
                      opacity: visible ? 1 : 0.14,
                    }}
                    className="absolute rounded border border-dashed transition-all duration-300"
                  >
                    <span
                      style={{color: det.color}}
                      className="absolute -top-4 left-0 whitespace-nowrap font-mono text-[0.6rem] uppercase"
                    >
                      {det.label} {det.score.toFixed(2)}
                    </span>
                  </div>
                );
              })}

              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.12em] text-dust">
                <span>Active boxes: {matched.length}/4</span>
                <span className={matched.length > 0 ? 'text-mint' : 'text-sunlit'}>
                  {matched.length > 0 ? 'Cascade 2 (VLM) Ready' : 'No Trigger'}
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between font-mono text-[0.6875rem] uppercase tracking-[0.14em]">
                <span className="text-dust">Порог YOLO (Confidence)</span>
                <span className="text-earth">{confidence.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.25}
                max={0.95}
                step={0.01}
                value={confidence}
                onChange={(e) => setConfidence(Number(e.target.value))}
                aria-label="Порог уверенности детектора YOLO"
                className="range-tech mt-2.5"
              />
              <p className="mt-2 text-xs text-dust">
                Двигай ползунок, чтобы отсекать ложные блики и управлять срабатыванием первого каскада.
              </p>
            </div>
          </div>
        )}

        {tab === 'bg' && (
          <div key="bg" className="panel-enter mt-4 space-y-4">
            <div className="rounded-xl border border-white/10 bg-void/90 p-4">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.15em] text-earth">
                Управление живым фоном
              </p>
              <p className="mt-2 text-xs leading-relaxed text-dust">
                Поводи мышкой по странице — узлы на фоне соединяются в сеть и реагируют на курсор.
                Ползунок меняет скорость дрейфа, плотность связей и свечение орбит.
              </p>
              <div className="mt-4 flex items-center justify-between font-mono text-xs text-regolith">
                <span>Интенсивность</span>
                <span className="text-cyan">{Math.round(bgIntensity * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={bgIntensity}
                onChange={(e) => onBgIntensityChange(Number(e.target.value))}
                aria-label="Интенсивность фоновой анимации"
                className="range-tech mt-2.5"
              />
              <div className="mt-3 flex justify-between font-mono text-[0.62rem] uppercase tracking-[0.12em] text-dust">
                <span>Тихий</span>
                <span>Баланс</span>
                <span>Максимум</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
