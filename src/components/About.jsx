import { useState } from "react";

const plates = [
  "Свадьба",
  "День рождения", 
  "Творчество",
  "Тренинги",
  "Корпоративы",
  "Снятие стресса",
];

function PlateChip({ label, index, variant = "light" }) {
  return (
    <div className={`
      group shrink-0 flex items-center gap-4 px-6 py-4 rounded-full
      transition-all duration-300
      ${variant === "dark" 
        ? "bg-slate-900 text-white ring-1 ring-white/10 hover:ring-sky-400/60 hover:shadow-[0_12px_32px_-8px_rgba(56,189,248,0.35)]"
        : "bg-white text-slate-900 ring-1 ring-slate-200/80 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] hover:ring-sky-300 hover:shadow-[0_12px_32px_-8px_rgba(56,189,248,0.25)]"
      }
    `}>
      <span className={`
        w-10 h-10 rounded-full flex items-center justify-center
        text-sm font-semibold transition-all duration-300
        ${variant === "dark"
          ? "bg-white/10 text-sky-300 ring-1 ring-white/15 group-hover:bg-sky-500 group-hover:text-white group-hover:ring-sky-500"
          : "bg-gradient-to-br from-sky-50 to-sky-100 text-sky-600 ring-1 ring-sky-200/60 group-hover:from-sky-500 group-hover:to-sky-400 group-hover:text-white group-hover:ring-sky-400"
        }
      `}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="font-medium text-lg whitespace-nowrap">{label}</span>
    </div>
  );
}

export default function PlateReasons() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center mb-16">
        <span className="inline-block text-xs uppercase tracking-[0.2em] text-sky-600 font-medium mb-4">
          Поводы
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Где и зачем бить тарелки
        </h2>
        <p className="mt-4 text-slate-500 max-w-xl mx-auto">
          От свадьбы до корпоратива — тарелочки подойдут для любого события, где хочется эмоций.
        </p>
      </div>

      <div 
        className="relative space-y-5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Row 1: left */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div 
            className="flex gap-5 w-max"
            style={{ 
              animation: `marqueeLeft 40s linear infinite`,
              animationPlayState: paused ? "paused" : "running"
            }}
          >
            {[...plates, ...plates, ...plates].map((label, i) => (
              <PlateChip key={i} label={label} index={i % plates.length} />
            ))}
          </div>
        </div>

        {/* Row 2: right, dark variant */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div 
            className="flex gap-5 w-max"
            style={{ 
              animation: `marqueeRight 50s linear infinite`,
              animationPlayState: paused ? "paused" : "running"
            }}
          >
            {[...plates.slice().reverse(), ...plates.slice().reverse(), ...plates.slice().reverse()].map((label, i) => (
              <PlateChip key={i} label={label} index={i % plates.length} variant="dark" />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marqueeLeft {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-100% / 3)); }
        }
        @keyframes marqueeRight {
          from { transform: translateX(calc(-100% / 3)); }
          to { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}