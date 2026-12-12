const features = [
  {
    title: "Звонко бьются",
    desc: "Сочный звук и яркий момент — так, как должно быть на празднике.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      </svg>
    ),
  },
  {
    title: "В наличии",
    desc: "Готовые наборы уже на складе — можно забрать сегодня.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7l9-4 9 4-9 4-9-4z" />
        <path d="M3 7v10l9 4 9-4V7" />
        <path d="M12 11v10" />
      </svg>
    ),
  },
  {
    title: "Скидки",
    desc: "Чем больше набор — тем выгоднее цена.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 5L5 19" />
        <circle cx="6.5" cy="6.5" r="2.5" />
        <circle cx="17.5" cy="17.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Самовывоз",
    desc: "Заберите лично в удобное время, без ожидания.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Под заказ",
    desc: "Свой цвет, надпись и количество — оформим под ваш стиль.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16M4 12h16M4 18h16" />
        <circle cx="8" cy="6" r="2" />
        <circle cx="16" cy="12" r="2" />
        <circle cx="10" cy="18" r="2" />
      </svg>
    ),
  },
  {
    title: "Доставка",
    desc: "По городу и всей стране — аккуратно и в срок.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 3h13v13H1z" />
        <path d="M14 8h5l3 3v5h-8z" />
        <circle cx="5.5" cy="18.5" r="1.5" />
        <circle cx="17.5" cy="18.5" r="1.5" />
      </svg>
    ),
  },
];

export default function Advantages() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Лёгкий фон: сетка + световое пятно */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.35]
          [background-image:linear-gradient(to_right,rgb(226_232_240)_1px,transparent_1px),linear-gradient(to_bottom,rgb(226_232_240)_1px,transparent_1px)]
          [background-size:56px_56px]
          [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full
          bg-sky-200/40 blur-3xl -z-10"
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-sky-600 font-medium mb-4">
            Преимущества
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Почему выбирают нас
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl mx-auto">
            Продумали всё, чтобы вы просто пришли, выбрали и красиво отметили праздник.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const featured = i === 0; // «Звонко бьются» — акцентная карточка
            return (
              <article
                key={f.title}
                style={{ animationDelay: `${i * 70}ms` }}
                className={`
                  group relative rounded-3xl p-7 overflow-hidden
                  opacity-0 animate-[cardIn_0.7s_ease-out_forwards]
                  transition-all duration-300
                  ${featured
                    ? "bg-slate-900 text-white shadow-xl shadow-slate-900/20 ring-1 ring-white/10"
                    : "bg-white text-slate-900 ring-1 ring-slate-200/80 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.15)] hover:-translate-y-1"}
                `}
              >
                {/* Радиальный свет в акцентной карточке */}
                {featured && (
                  <div
                    aria-hidden
                    className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-sky-400/30 blur-3xl group-hover:bg-sky-400/50 transition-colors duration-500"
                  />
                )}

                {/* Верхняя акцентная полоска на hover (для обычных карточек) */}
                {!featured && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 h-[3px] w-0 rounded-full bg-gradient-to-r from-sky-300 via-sky-500 to-sky-300 group-hover:w-16 transition-all duration-500" />
                )}

                {/* Иконка */}
                <div
                  className={`
                    relative inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-6
                    transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110
                    ${featured
                      ? "bg-white/10 text-sky-300 ring-1 ring-white/15"
                      : "bg-sky-50 text-sky-600 ring-1 ring-sky-100"}
                  `}
                >
                  <span className="w-6 h-6 block">{f.icon}</span>
                </div>

                <h3 className={`relative text-xl font-semibold mb-2 ${featured ? "text-white" : "text-slate-900"}`}>
                  {f.title}
                </h3>
                <p className={`relative text-sm leading-relaxed ${featured ? "text-white/70" : "text-slate-500"}`}>
                  {f.desc}
                </p>

                {/* Стрелка «подробнее» */}
                <span
                  className={`
                    absolute bottom-6 right-6 opacity-0 translate-x-2
                    group-hover:opacity-100 group-hover:translate-x-0
                    transition-all duration-300
                    ${featured ? "text-sky-300" : "text-sky-500"}
                  `}
                  aria-hidden
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </article>
            );
          })}
        </div>
      </div>

      {/* keyframes для появления карточек */}
      <style>{`
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}