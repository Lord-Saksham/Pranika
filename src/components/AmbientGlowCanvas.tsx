import { useEffect, useState } from 'react';

interface AmbientGlowCanvasProps {
  celebrationBurstKey: number;
}

interface PetalSpec {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  color: string;
}

const PETALS: PetalSpec[] = [
  { id: 1, leftPercent: 7, sizePx: 9, durationSec: 16, delaySec: 0, color: '#F6C6D7' },
  { id: 2, leftPercent: 18, sizePx: 7, durationSec: 19, delaySec: 3, color: '#E4D4F8' },
  { id: 3, leftPercent: 31, sizePx: 10, durationSec: 22, delaySec: 1.5, color: '#FAD9C8' },
  { id: 4, leftPercent: 46, sizePx: 8, durationSec: 18, delaySec: 5, color: '#F6C6D7' },
  { id: 5, leftPercent: 61, sizePx: 9, durationSec: 21, delaySec: 2, color: '#E4D4F8' },
  { id: 6, leftPercent: 74, sizePx: 7, durationSec: 17, delaySec: 4.5, color: '#FAD9C8' },
  { id: 7, leftPercent: 86, sizePx: 10, durationSec: 20, delaySec: 1, color: '#F6C6D7' },
  { id: 8, leftPercent: 93, sizePx: 8, durationSec: 23, delaySec: 6, color: '#E9DCF8' },
];

export function AmbientGlowCanvas({ celebrationBurstKey }: AmbientGlowCanvasProps) {
  const [showBurst, setShowBurst] = useState(false);

  useEffect(() => {
    if (celebrationBurstKey === 0) return;
    setShowBurst(true);
    const timer = window.setTimeout(() => setShowBurst(false), 2600);
    return () => window.clearTimeout(timer);
  }, [celebrationBurstKey]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Soft pastel fairy-light glow orbs (feathered via radial gradient without heavy blur filters) */}
      <div
        className="animate-float-glow absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(249, 200, 218, 0.42) 0%, rgba(249, 200, 218, 0.14) 42%, rgba(249, 200, 218, 0) 72%)',
        }}
      />
      <div
        className="animate-float-glow-slow absolute top-[24%] -right-28 h-[460px] w-[460px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(223, 206, 249, 0.38) 0%, rgba(223, 206, 249, 0.12) 42%, rgba(223, 206, 249, 0) 72%)',
        }}
      />
      <div
        className="animate-float-glow absolute bottom-[-120px] left-[28%] h-[380px] w-[380px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 224, 198, 0.40) 0%, rgba(255, 224, 198, 0.12) 42%, rgba(255, 224, 198, 0) 72%)',
        }}
      />

      {/* Gentle drifting blossom petals */}
      {PETALS.map((petal) => (
        <span
          key={petal.id}
          className="animate-petal-drift absolute top-0 rounded-tl-full rounded-br-full opacity-0"
          style={{
            left: `${petal.leftPercent}%`,
            width: `${petal.sizePx}px`,
            height: `${petal.sizePx * 1.25}px`,
            backgroundColor: petal.color,
            animationDuration: `${petal.durationSec}s`,
            animationDelay: `${petal.delaySec}s`,
          }}
        />
      ))}

      {/* Golden fairy-light sparkle burst when candle wish is triggered */}
      {showBurst && (
        <div className="absolute inset-0 transition-opacity duration-500">
          {Array.from({ length: 18 }).map((_, idx) => {
            const left = 12 + ((idx * 47) % 76);
            const top = 16 + ((idx * 29) % 58);
            const size = 6 + (idx % 4) * 3;
            return (
              <span
                key={idx}
                className="absolute rounded-full animate-ping"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: idx % 2 === 0 ? '#F2B880' : '#E58AA6',
                  animationDuration: `${1.1 + (idx % 3) * 0.4}s`,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
