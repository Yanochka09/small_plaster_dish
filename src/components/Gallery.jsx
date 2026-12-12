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
  },
  {
    id: 2,
    src: Designer1,
    alt: "Гипсовая тарелочка — фактурная",
    title: "Тарелочка «Фактура»",
    span: "sm:col-span-2 sm:row-span-1",
    ratio: "aspect-[2/1] sm:aspect-auto sm:h-full",
  },
  // заглушки, пока не добавили фото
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
                    flex items-center justify-center ${it.span || ""}`}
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
          <div
            className="relative max-w-4xl w-full animate-[popIn_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.src}
              alt={active.alt}
              className="w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />
            <div className="mt-4 flex items-center justify-between">
              <span className="text-white/90 text-sm">{active.title}</span>
              <button
                onClick={() => setActive(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 ring-1 ring-white/20
                  text-white flex items-center justify-center transition-colors"
                aria-label="Закрыть"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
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