// import logo from "../assets/logo.png";
// import heroVideo from "../assets/hero.mp4";

// export default function Hero() {
//    const btnClass =
//     "inline-flex items-center justify-center min-w-[180px] px-8 py-3 rounded-full " +
//     "border border-white/70 text-white font-medium " +
//     "transition-all duration-200 " +
//     "hover:border-white hover:bg-white/15 " +
//     "hover:shadow-[0_0_30px_rgba(255,255,255,0.6),0_0_60px_rgba(255,255,255,0.25)]";
//   return (
//     <section className="relative overflow-hidden py-20 min-h-[600px] flex items-center">
//       {/* Фоновое видео */}
//       <video
//         className="absolute inset-0 w-full h-full object-cover"
//         autoPlay
//         muted
//         loop
//         playsInline
        
//       >
//         <source src={heroVideo} type="video/mp4" />

//       </video>

//       {/* Затемняющий оверлей для читаемости текста */}
//       {/* Затемняющий оверлей */}
// <div className="absolute inset-0 bg-[color-mix(in_oklab,oklch(0.21_0.04_265.76)_40%,#000000b0)]" />

//       {/* Контент */}
//       <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-14 w-full">
//         <div className="text-white md:col-start-2 md:justify-self-end max-w-xl">
//           {/* <span className="uppercase tracking-wider text-white/80">
//             Ручная работа
//           </span> */}

//           <h1 className="mt-4 text-5xl font-bold leading-tight">
//             Гипсовые тарелочки для битья
//           </h1>

//           <p className="mt-6 text-lg text-white/90">
//             Ручная работа. Авторские тарелочки для свадебной традиции и ярких моментов на вашем празднике. Красиво, эмоционально, по-настоящему запоминается.
//           </p>

//           <div className="flex flex-wrap gap-4 mt-8">
//             <a href="#gallery" className={btnClass}>Галерея</a>
//             <a href="#contacts" className={btnClass}>Связаться</a>
//           </div>
//         </div>

        
//       </div>
//     </section>
//   );
// }

import heroVideo from "../assets/hero.mp4";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center">
      {/* Видео — остаётся */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Оверлей — один градиент, чище */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-950/30" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/70 to-transparent" />

      {/* Контент */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-14 w-full">
        <div className="hidden lg:block" /> {/* видео видно */}

        <div className="text-white max-w-xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur-sm">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-sky-400 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-sky-400" />
            </span>
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-white/90">
              Ручная работа
            </span>
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
            Гипсовые тарелочки{" "}
            <span className="text-sky-300">для битья</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-lg">
            Авторские тарелочки для свадебной традиции и ярких моментов вашего праздника. Красиво, эмоционально, по-настоящему запоминается.
          </p>

          {/* Кнопки */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#gallery"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 font-medium
                         transition-all duration-300
                         hover:bg-sky-50 hover:shadow-[0_0_30px_rgba(255,255,255,0.4),0_0_60px_rgba(255,255,255,0.2)]
                         active:scale-[0.98]"
            >
              Смотреть галерею
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#contacts"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 text-white font-medium
                         ring-1 ring-white/30 backdrop-blur-sm
                         transition-all duration-300
                         hover:bg-white/20 hover:ring-white/50
                         active:scale-[0.98]"
            >
              Связаться
            </a>
          </div>

          {/* Соцдоказательство */}
          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/70">

            <div className="hidden sm:block w-px h-4 bg-white/20" />

            <a
              href="https://max.ru/u/f9LHodD0cOI1-ifWDhFCmf73VqIWobUecLuEP3GpdFNp0OZhB0zDFhtExYI"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-2 px-3 py-1.5 -mx-3 rounded-full
                transition-all duration-300 cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60
                active:scale-95

                /* ---- мобильные: всегда «как при hover» ---- */
                bg-white/10 text-white
                shadow-[0_0_20px_rgba(52,211,153,0.35)]

                /* ---- десктоп (sm+): сбрасываем и включаем только на hover ---- */
                sm:bg-transparent sm:text-white/70 sm:shadow-none
                sm:hover:bg-white/10 sm:hover:text-white
                sm:hover:shadow-[0_0_20px_rgba(52,211,153,0.35)]"
            >
              {/* точка-индикатор */}
              <span className="relative flex w-2 h-2">
                {/* пульсирующее кольцо: на мобильных мигает всегда, на десктопе — только при hover */}
                <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping
                  sm:animate-none sm:group-hover:animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400
                  scale-125 transition-transform duration-300
                  sm:scale-100 sm:group-hover:scale-125" />
              </span>

              {/* текст: на мобильных зелёный всегда, на десктопе — при hover */}
              <span className="text-emerald-300 transition-colors duration-300
                sm:text-white/70 sm:group-hover:text-emerald-300">
                Отвечаем в течение часа
              </span>
            </a>

          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#process"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/70 hover:text-white transition-colors"
        aria-label="Прокрутить вниз"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M6 13l6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}