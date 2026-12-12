const steps = [
  {
    title: "Форма",
    desc: "Готовим форму и гипсовую смесь нужной плотности",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7l9-4 9 4-9 4-9-4z" />
        <path d="M3 12l9 4 9-4" />
        <path d="M3 17l9 4 9-4" />
      </svg>
    ),
  },
  {
    title: "Заливка",
    desc: "Аккуратно заливаем и даём полностью застыть",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c-4 4.5-6 7.5-6 10.5a6 6 0 0 0 12 0C18 10.5 16 7.5 12 3z" />
      </svg>
    ),
  },
  {
    title: "Шлифовка",
    desc: "Убираем неровности и доводим поверхность",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
        <path d="M18 16l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7z" />
      </svg>
    ),
  },
  {
    title: "Покраска",
    desc: "Грунтуем и покрываем цветом — под ваш стиль",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4l6 6-9 9H5v-6l9-9z" />
        <path d="M14 4l6 6" />
      </svg>
    ),
  },
  {
    title: "Отправка",
    desc: "Бережно упаковываем и отправляем к вам",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v12" />
        <path d="M8 7l4-4 4 4" />
        <path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 overflow-hidden">
      {/* Фон: сетка + мягкое световое пятно */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.35]
          [background-image:linear-gradient(to_right,rgb(226_232_240)_1px,transparent_1px),linear-gradient(to_bottom,rgb(226_232_240)_1px,transparent_1px)]
          [background-size:56px_56px]
          [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-sky-200/30 blur-3xl -z-10"
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-sky-600 font-medium mb-4">
            Процесс
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Как создаются изделия
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl mx-auto">
            Пять шагов ручной работы — от первой формы до момента, когда тарелочка попадает к вам.
          </p>
        </div>

        {/* ===== Десктоп: горизонтальный timeline ===== */}
        <div className="hidden md:block relative">
          {/* Пунктирная линия через центры кружков */}
          <div
            aria-hidden
            className="absolute top-10 left-[10%] right-[10%] -translate-y-1/2
              border-t-2 border-dashed border-slate-300/80"
          />

          <div className="grid grid-cols-5 gap-4 relative">
            {steps.map((s, i) => (
              <div
                key={s.title}
                style={{ animationDelay: `${i * 100}ms` }}
                className="group flex flex-col items-center text-center
                  opacity-0 animate-[stepIn_0.7s_ease-out_forwards]"
              >
                {/* Кружок с иконкой */}
                <div className="relative">
                  <div
                    className="w-20 h-20 rounded-full bg-white
                      ring-2 ring-slate-200
                      flex items-center justify-center
                      text-slate-600
                      transition-all duration-300
                      group-hover:ring-sky-400
                      group-hover:text-sky-600
                      group-hover:shadow-[0_0_35px_rgba(125,211,252,0.45)]
                      group-hover:-translate-y-0.5"
                  >
                    <span className="w-7 h-7 block transition-transform duration-300 group-hover:scale-110">
                      {s.icon}
                    </span>
                  </div>
                  {/* Номер */}
                  <span
                    className="absolute -top-1 -right-1 w-7 h-7 rounded-full
                      bg-slate-900 text-white text-[11px] font-semibold
                      flex items-center justify-center
                      ring-2 ring-white
                      transition-all duration-300
                      group-hover:bg-sky-500"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-6 font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed max-w-[180px]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ===== Мобильные: вертикальный timeline ===== */}
        <div className="md:hidden relative">
          <div
            aria-hidden
            className="absolute left-10 top-10 bottom-10 w-px border-l-2 border-dashed border-slate-300/80"
          />
          <div className="space-y-8">
            {steps.map((s, i) => (
              <div
                key={s.title}
                style={{ animationDelay: `${i * 100}ms` }}
                className="relative flex items-start gap-6
                  opacity-0 animate-[stepIn_0.7s_ease-out_forwards]"
              >
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-full bg-white ring-2 ring-slate-200 flex items-center justify-center text-slate-600">
                    <span className="w-7 h-7 block">{s.icon}</span>
                  </div>
                  <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-slate-900 text-white text-[11px] font-semibold flex items-center justify-center ring-2 ring-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="pt-3">
                  <h3 className="font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-1 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes stepIn {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}