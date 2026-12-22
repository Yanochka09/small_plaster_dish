import { useState, useEffect, useRef } from "react";

const socials = [
  {
    name: "Авито",
    handle: "avito.ru — отзывы и заказы",
    href: "https://www.avito.ru/brands/32898c0ba273799ce43b44d5091ac583",
    hint: "Наши отзывы и заказы",
    accent: "emerald",
    wordmark: true, // ← флаг: словесный логотип, контейнер шире
    icon: (
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/a/a1/Avito_logo.svg"
        alt="Авито"
        className="w-full h-full object-contain"
        loading="lazy"
      />
    ),
  },
  {
    name: "ВКонтакте",
    handle: "vk.ru/gips_tarelochka",
    href: "https://vk.ru/gips_tarelochka",
    hint: "Фото, отзывы, новости",
    accent: "blue",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M13.16 18.3c-6.1 0-9.55-4.17-9.7-11.1h3.03c.1 5.08 2.4 7.22 4.17 7.66V7.2h2.86v4.36c1.76-.19 3.6-2.14 4.23-4.36h2.86c-.48 2.73-2.48 4.68-3.92 5.5 1.44.66 3.72 2.36 4.6 5.6h-3.15c-.68-2.1-2.36-3.72-4.6-3.95v3.95h-.38z" />
      </svg>
    ),
  },
];

const accentMap = {
  emerald: {
    hoverRing: "group-hover:ring-emerald-300",
    hoverShadow: "group-hover:shadow-[0_18px_40px_-12px_rgba(52,211,153,0.35)]",
    iconBg: "bg-emerald-50 text-emerald-600 ring-emerald-200/60 group-hover:bg-emerald-500 group-hover:text-white group-hover:ring-emerald-500",
  },
  blue: {
    hoverRing: "group-hover:ring-blue-300",
    hoverShadow: "group-hover:shadow-[0_18px_40px_-12px_rgba(96,165,250,0.35)]",
    iconBg: "bg-blue-50 text-blue-500 ring-blue-200/60 group-hover:bg-blue-400 group-hover:text-white group-hover:ring-blue-400",
  },
};

const checklist = [
  "Индивидуальный дизайн под ваш стиль",
  "Поможем с выбором и количеством",
  "Доставка по городу и всей стране",
];

export default function Contacts() {
  const [animated, setAnimated] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contacts" className="relative py-16 overflow-hidden">
      {/* Фон: сетка + световое пятно */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.35]
          [background-image:linear-gradient(to_right,rgb(226_232_240)_1px,transparent_1px),linear-gradient(to_bottom,rgb(226_232_240)_1px,transparent_1px)]
          [background-size:56px_56px]
          [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-sky-200/30 blur-3xl -z-10"
      />

      <div className="max-w-5xl mx-auto px-6">
        {/* ===== Заголовок ===== */}
        <div className="text-center">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-sky-600 font-medium mb-4">
            Контакты
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Свяжитесь с нами —{" "}
            <span className="text-sky-600">обсудим ваш праздник</span>
          </h2>
          <p className="mt-5 text-slate-500 max-w-xl mx-auto leading-relaxed">
            Принимаем индивидуальные заказы: цвет, надпись, количество и упаковка — под ваш стиль. Поможем выбрать и подскажем по срокам.
          </p>

          {/* Бейдж «ответ за час» */}
          {/* <div className="mt-8 inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-slate-50 ring-1 ring-slate-200/80">
            <span className="relative flex w-2.5 h-2.5">
              <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm text-slate-700 font-medium">
              Отвечаем в течение часа
            </span>
          </div> */}
        </div>

        {/* ===== Горизонтальный чек-лист с прокатывающейся тарелкой ===== */}
        <div ref={listRef} className="relative mt-16 max-w-3xl mx-auto">
          {/* Трек */}
          <div className="relative h-0.5 rounded-full bg-slate-200/70">
            <div
              className={`h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-500 transition-[width] duration-[6000ms] ease-out ${
                animated ? "w-full" : "w-0"
              }`}
            />
          </div>

          {/* Катящаяся тарелка */}
          <div
            className="absolute -top-[15px] transition-[left] duration-[6000ms] ease-out will-change-[left]"
            style={{ left: animated ? "calc(100% - 32px)" : "0px" }}
          >
            <div
              className={`relative w-8 h-8 rounded-full bg-gradient-to-br from-white via-sky-50 to-sky-100 ring-2 ring-sky-400 shadow-[0_2px_10px_rgba(56,189,248,0.35)] ${
                animated ? "animate-[plateRollX_6s_ease-out_forwards]" : ""
              }`}
            >
              {/* голубая каёмочка */}
              <div className="absolute inset-[3px] rounded-full border border-sky-300/90" />
              {/* тонкая внутренняя линия ободка */}
              <div className="absolute inset-[7px] rounded-full border border-sky-200/70" />
              {/* мягкий блик, вращается вместе с тарелкой */}
              <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(255,255,255,0.95),rgba(255,255,255,0)_30%,rgba(255,255,255,0)_70%,rgba(255,255,255,0.6))] opacity-70" />
            </div>
          </div>

          {/* Пункты — три колонки, всплывают по мере проезда тарелки */}
          <div className="mt-8 grid sm:grid-cols-3 gap-x-6 gap-y-4">
            {checklist.map((t, i) => (
              <div
                key={t}
                className={`flex items-start gap-2 text-sm text-slate-600 transition-all duration-500 ease-out ${
                  animated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                }`}
                style={{ transitionDelay: `${1000 + i * 2000}ms` }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 mt-0.5 text-sky-500 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M5 12l5 5L20 7" />
                </svg>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ===== Мессенджеры и соцсети — внизу ===== */}
        <div className="mt-16 grid sm:grid-cols-3 gap-3">
          {socials.map((s) => {
            const a = accentMap[s.accent];
            return (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  group flex items-center gap-3 p-4
                  rounded-2xl bg-white
                  ring-1 ring-slate-200/80
                  shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)]
                  transition-all duration-300
                  hover:-translate-y-0.5
                  ${a.hoverRing} ${a.hoverShadow}
                `}
              >
                {/* Контейнер иконки: для словесного логотипа — шире */}
                <div
                  className={`
                    ${s.wordmark ? "w-14 h-10" : "w-10 h-10"}
                    rounded-xl flex items-center justify-center
                    ring-1 shrink-0
                    transition-all duration-300
                    ${a.iconBg}
                  `}
                >
                  {s.wordmark ? (
                    s.icon
                  ) : (
                    <span className="w-4.5 h-4.5 block">{s.icon}</span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-slate-900 truncate">{s.name}</div>
                  <div className="text-xs text-slate-500 truncate">{s.handle}</div>
                </div>

                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 text-slate-400 shrink-0 transition-all duration-300 group-hover:text-slate-900 group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            );
          })}

          <a
            href="https://max.ru/u/f9LHodD0cOI1-ifWDhFCmf73VqIWobUecLuEP3GpdFNp0OZhB0zDFhtExYI" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-3 p-4 rounded-2xl
              bg-slate-900 text-white ring-1 ring-white/10 overflow-hidden
              shadow-xl shadow-slate-900/20
              transition-all duration-300
              hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgba(56,189,248,0.5)]"
          >
            <div
              aria-hidden
              className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-sky-400/25 blur-3xl group-hover:bg-sky-400/40 transition-colors duration-500"
            />
            <div className="relative w-10 h-10 rounded-xl bg-white/10 ring-1 ring-white/20 flex items-center justify-center shrink-0
              group-hover:bg-sky-500 group-hover:ring-sky-500 transition-all duration-300">
                <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/12/%D0%9B%D0%BE%D0%B3%D0%BE%D1%82%D0%B8%D0%BF_MAX.svg"
                alt="MAX"
                className="w-6 h-6 object-contain"
                loading="lazy"
              />
            </div>
            <div className="relative min-w-0 flex-1">
              <div className="text-xs uppercase tracking-[0.18em] text-sky-300 font-medium mb-0.5">
                Быстрый ответ
              </div>
              <div className="text-sm font-semibold truncate">Написать в Max</div>
            </div>
             <svg
              viewBox="0 0 24 24"
              className="relative w-3.5 h-3.5 text-white/70 shrink-0 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        <p className="mt-6 text-xs text-slate-400 text-center">
          Переход по ссылкам безопасен и бесплатен.
        </p>
      </div>

      <style>{`
        @keyframes plateRollX {
          from { transform: rotate(0deg); }
          to   { transform: rotate(1800deg); }
        }
      `}</style>
    </section>
  );
}