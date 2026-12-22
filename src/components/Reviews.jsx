const reviews = [
  {
    id: 1,
    name: "Яна",
    date: "Апрель 2026",
    rating: 5,
    text: "Тарелочки - огонь. Решила взять для проведения психологического тренинга. Очень хорошая альтернатива. Звук бьющейся тарелки, аж завораживает. Продавец вежливая, добродушная, пунктуальная.",
    featured: true,
  },
  {
    id: 2,
    name: "Анастасия",
    date: "Июль 2026",
    rating: 5,
    text: "Спасибо огромное продавцу! Заказывала гипсовые тарелки, упаковано было просто идеально, всё пришло целое и невредимое. Продавец на связи, на все вопросы отвечал быстро и очень вежливо.",
  },
  {
    id: 3,
    name: "Карина",
    date: "Октябрь 2026",
    rating: 5,
    text: "Добрый день! Заказывала 10 ажурных тарелок с доставкой в другой город. Все пришло в целости и очень быстро. Тарелочки красивые. Рекомендую!.",
  },
];

function Stars({ count = 5, className = "" }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`} aria-label={`${count} из 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`w-4 h-4 ${i < count ? "fill-current" : "fill-current opacity-20"}`}
        >
          <path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9L12 2.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="relative py-16 overflow-hidden bg-white">
      {/* Фон: мягкое световое пятно */}
      <div
        aria-hidden
        className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full bg-sky-200/25 blur-3xl -z-10"
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Заголовок + рейтинг */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-sky-600 font-medium mb-4">
            Отзывы
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Нам доверяют праздники
          </h2>
        </div>

        {/* Сетка отзывов */}
        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <article
              key={r.id}
              style={{ animationDelay: `${i * 80}ms` }}
              className={`
                group relative flex flex-col rounded-3xl p-7 overflow-hidden
                opacity-0 animate-[reviewIn_0.6s_ease-out_forwards]
                transition-all duration-300
                ${
                  r.featured
                    ? "bg-slate-900 text-white ring-1 ring-white/10 shadow-xl shadow-slate-900/20"
                    : "bg-white text-slate-900 ring-1 ring-slate-200/80 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.15)]"
                }
              `}
            >
              {/* Свечение в акцентной карточке */}
              {r.featured && (
                <div
                  aria-hidden
                  className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-sky-400/30 blur-3xl group-hover:bg-sky-400/45 transition-colors duration-500"
                />
              )}

              {/* Иконка кавычек */}
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className={`absolute top-5 right-5 w-8 h-8 ${
                  r.featured ? "text-white/10" : "text-slate-100"
                }`}
                fill="currentColor"
              >
                <path d="M7 7c-2.2 0-4 1.8-4 4s1.8 4 4 4c.4 0 .8 0 1.2-.2-.7 2.3-2.6 3.7-4.9 3.9l.3 2C8.3 20.2 12 16.3 12 11c0-2.2-1.8-4-4-4zm10 0c-2.2 0-4 1.8-4 4s1.8 4 4 4c.4 0 .8 0 1.2-.2-.7 2.3-2.6 3.7-4.9 3.9l.3 2c4.7-.5 8.4-4.4 8.4-9.7 0-2.2-1.8-4-4-4z" />
              </svg>

              <Stars
                count={r.rating}
                className={r.featured ? "text-amber-300" : "text-amber-400"}
              />

              <p
                className={`relative mt-4 text-[15px] leading-relaxed ${
                  r.featured ? "text-white/80" : "text-slate-600"
                }`}
              >
                «{r.text}»
              </p>

              {/* Автор */}
              <div className="relative mt-auto pt-6 flex items-center gap-3">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    text-sm font-semibold ring-1
                    ${
                      r.featured
                        ? "bg-white/10 text-sky-300 ring-white/15"
                        : "bg-gradient-to-br from-sky-50 to-sky-100 text-sky-700 ring-sky-200/60"
                    }
                  `}
                >
                  {r.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">{r.name}</div>
                  <div
                    className={`text-xs truncate ${
                      r.featured ? "text-white/60" : "text-slate-500"
                    }`}
                  >
                    {r.date}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Ссылка на Авито */}
        {/* Ссылка на Авито */}
        <div className="mt-10 text-center">
          <a
            href="https://www.avito.ru/brands/32898c0ba273799ce43b44d5091ac583"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-50 ring-1 ring-slate-200/80 text-sm text-slate-600 transition-all duration-200 hover:bg-white hover:ring-sky-200 hover:text-slate-900 hover:shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" aria-hidden />
            <span>Все отзывы на Авито</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-3.5 h-3.5 text-slate-400 transition-all duration-200 group-hover:text-sky-600 group-hover:translate-x-0.5"
              aria-hidden
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes reviewIn {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}