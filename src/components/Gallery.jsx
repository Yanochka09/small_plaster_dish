import { useState } from "react";
import Designer from "../assets/Designer.png";
import Designer1 from "../assets/Designer1.png";

const items = [
  {
    id: 1,
    src: Designer,
    alt: "Гипсовая тарелочка — авторская работа",
    title: "Тарелочка «Классика»",
    span: "sm:col-span-2 sm:row-span-2", // крупная ячейка
    ratio: "aspect-square",
    priceFrom: "37 ₽",
    prices: [
      { label: "До 500 шт.", value: "45 ₽" },
      { label: "От 500 шт.", value: "42 ₽" },
      { label: "От 1000 шт.", value: "40 ₽" },
      { label: "От 1500 шт.", value: "37 ₽" },
    ],
  },
  {
    id: 2,
    src: Designer1,
    alt: "Гипсовая тарелочка — фактурная",
    title: "Тарелочка «Фактура»",
    span: "sm:col-span-2 sm:row-span-1",
    ratio: "aspect-[2/1] sm:aspect-auto sm:h-full",
    priceFrom: "90 ₽",
    prices: [{ label: "Цена", value: "90 ₽ / шт" }],
  },
  // заглушки, пока не добавили фото — скрыты на мобильных
  { id: 3, placeholder: true, title: "Скоро", span: "sm:col-span-1" },
  { id: 4, placeholder: true, title: "Скоро", span: "sm:col-span-1" },
];

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" className="relative py-24 overflow-hidden bg-white">
      {/* Мягкое световое пятно */}
      <div
        aria-hidden
        className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full bg-sky-200/30 blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-sky-600 font-medium mb-4">
            Портфолио
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Галерея работ
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl mx-auto">
            Каждая тарелочка создаётся вручную — от фактуры до оттенка.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 auto-rows-[220px] sm:auto-rows-[240px] gap-4">
          {items.map((it) => {
            if (it.placeholder) {
              return (
                <div
                  key={it.id}
                  className={`relative rounded-3xl overflow-hidden ring-1 ring-slate-200/70
                    bg-[linear-gradient(135deg,#f8fafc_0%,#eef2f7_100%)]
                    hidden sm:flex items-center justify-center ${it.span || ""}`}
                >
                  {/* dotted-паттерн */}
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-40
                      [background-image:radial-gradient(rgb(148_163_184)_1px,transparent_1px)]
                      [background-size:16px_16px]"
                  />
                  <span className="relative text-xs uppercase tracking-[0.2em] text-slate-400 font-medium">
                    {it.title}
                  </span>
                </div>
              );
            }

            return (
              <button
                key={it.id}
                onClick={() => setActive(it)}
                className={`group relative rounded-3xl overflow-hidden ring-1 ring-slate-200/70
                  text-left cursor-zoom-in
                  transition-all duration-500
                  hover:ring-sky-300 hover:shadow-[0_18px_40px_-12px_rgba(56,189,248,0.35)]
                  ${it.span || ""}`}
              >
                <div className={`w-full h-full overflow-hidden ${it.ratio}`}>
                  <img
                    src={it.src}
                    alt={it.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* ===== Прайс-карточка (всегда видимая, стекло) ===== */}
                {it.prices && (
                  <div
                    className="absolute top-3 left-3 z-10
                      bg-slate-900/75 backdrop-blur-md text-white
                      ring-1 ring-white/15 rounded-2xl shadow-lg shadow-slate-900/25
                      px-3 py-2 sm:px-4 sm:py-2.5
                      max-w-[calc(100%-1.5rem)]
                      transition-transform duration-300 group-hover:-translate-y-0.5"
                  >
                    {it.prices.length === 1 ? (
                      <div className="flex items-baseline gap-2">
                        <span className="text-[10px] uppercase tracking-[0.15em] text-white/60">
                          Цена
                        </span>
                        <span className="font-semibold text-sm sm:text-base whitespace-nowrap">
                          {it.prices[0].value}
                        </span>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-baseline gap-2 mb-1.5 pb-1.5 border-b border-white/15">
                          <span className="text-[10px] uppercase tracking-[0.15em] text-white/60">
                            Опт
                          </span>
                          <span className="font-semibold text-sm sm:text-base">
                            от {it.priceFrom}
                          </span>
                        </div>
                        <div className="space-y-1">
                          {it.prices.map((p, i) => (
                            <div
                              key={i}
                              className="flex items-baseline justify-between gap-4 text-[11px] sm:text-xs"
                            >
                              <span className="text-white/70 whitespace-nowrap">
                                {p.label}
                              </span>
                              <span className="font-semibold whitespace-nowrap">
                                {p.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Затемнение + подпись при hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between
                  opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0
                  transition-all duration-300">
                  <span className="text-white text-sm font-medium">{it.title}</span>
                  <span className="w-8 h-8 rounded-full bg-white/15 ring-1 ring-white/25 backdrop-blur flex items-center justify-center text-white">
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-4.3-4.3" />
                    </svg>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ===== Lightbox ===== */}
      {active && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm
            flex items-center justify-center p-4
            animate-[fadeIn_0.2s_ease-out]"
          onClick={() => setActive(null)}
        >
          {/* Крестик — в правом верхнем углу экрана */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActive(null);
            }}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[60]
              w-11 h-11 rounded-full bg-white/10 hover:bg-white/20
              ring-1 ring-white/25 backdrop-blur
              text-white flex items-center justify-center
              transition-colors"
            aria-label="Закрыть"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <div
            className="relative max-w-4xl w-full animate-[popIn_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.src}
              alt={active.alt}
              className="w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl"
            />

            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <div className="text-white/90 text-sm sm:text-base font-medium">
                  {active.title}
                </div>
                {active.prices && (
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs sm:text-sm">
                    {active.prices.length === 1 ? (
                      <span className="text-sky-300 font-semibold">
                        {active.prices[0].value}
                      </span>
                    ) : (
                      active.prices.map((p, i) => (
                        <span key={i} className="text-white/70">
                          {p.label}{" "}
                          <span className="text-sky-300 font-semibold">
                            {p.value}
                          </span>
                        </span>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes popIn  { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </section>
  );
}