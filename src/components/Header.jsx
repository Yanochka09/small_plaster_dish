// import { useState } from "react";
// import logo from "../assets/logo.png";

// const links = [
//   { href: "#process", label: "О нас" },
//   // { href: "#products", label: "Каталог" },
//   { href: "#gallery", label: "Галерея" },
//   { href: "#contacts", label: "Контакты" },
// ];

// export default function Header() {
//   const [open, setOpen] = useState(false);

//   return (
//     <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         {/* Логотип */}
//         <a href="#" className="flex items-center gap-3 group">
//           <img
//             src={logo}
//             alt=""
//             className="w-16 brightness-0 transition-transform duration-500 ease-out group-hover:rotate-[20deg]"
//           />
//          <span className="font-display text-xl tracking-tight">
//           ГипсТарелочка
//         </span>
//         </a>

//         {/* Навигация — десктоп */}
//         <nav className="hidden md:flex items-center gap-1">
//           {links.map((l) => (
//             <a
//               key={l.href}
//               href={l.href}
//               className="relative px-4 py-2 rounded-full text-slate-700 transition-all duration-200
//                          hover:text-[#7D9EB2] hover:bg-slate-100
//                          active:scale-95"
//             >
//               {l.label}
//             </a>
//           ))}
//         </nav>

//         {/* Бургер — мобилка */}
//         <button
//           onClick={() => setOpen((v) => !v)}
//           className="md:hidden relative w-10 h-10 rounded-full hover:bg-slate-100 active:scale-90 transition-all flex items-center justify-center"
//           aria-label={open ? "Закрыть меню" : "Открыть меню"}
//           aria-expanded={open}
//         >
//           <div className="w-5 h-4 relative">
//             <span
//               className={`absolute left-0 w-5 h-0.5 bg-slate-800 rounded transition-all duration-300 ${
//                 open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
//               }`}
//             />
//             <span
//               className={`absolute left-0 top-1/2 -translate-y-1/2 w-5 h-0.5 bg-slate-800 rounded transition-all duration-300 ${
//                 open ? "opacity-0 scale-x-0" : "opacity-100"
//               }`}
//             />
//             <span
//               className={`absolute left-0 w-5 h-0.5 bg-slate-800 rounded transition-all duration-300 ${
//                 open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
//               }`}
//             />
//           </div>
//         </button>
//       </div>

//       {/* Мобильное меню */}
//       <div
//         className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
//           open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
//         }`}
//       >
//         <nav className="px-6 pb-4 flex flex-col gap-1">
//           {links.map((l) => (
//             <a
//               key={l.href}
//               href={l.href}
//               onClick={() => setOpen(false)}
//               className="px-4 py-3 rounded-xl text-slate-700
//                          hover:bg-slate-100 hover:text-[#7D9EB2]
//                          active:bg-slate-200 transition-colors"
//             >
//               {l.label}
//             </a>
//           ))}
//         </nav>
//       </div>
//     </header>
//   );
// }

import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

const links = [
  { href: "#process", label: "О нас" },
  { href: "#gallery", label: "Галерея" },
  { href: "#contacts", label: "Контакты" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/80 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 shadow-[0_4px_20px_-8px_rgba(15,23,42,0.08)]"
          : "border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Лого */}
        <a href="#" className="flex items-center gap-2 group">
          <img
            src={logo}
            alt=""
            className="w-12 brightness-0 transition-transform duration-500 ease-out group-hover:rotate-[20deg]"
          />
          <span className="font-display text-xl tracking-tight text-slate-900">
            Гипс<span className="text-sky-600">Тарелочка</span>
          </span>
        </a>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative px-4 py-2 rounded-full text-slate-700 text-sm font-medium transition-all duration-200
                         hover:text-sky-600 hover:bg-sky-50 active:scale-95"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* CTA desktop */}
          <a
            href="#contacts"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium
                       transition-all duration-300
                       hover:bg-sky-600 hover:shadow-[0_10px_30px_-10px_rgba(56,189,248,0.6)]
                       active:scale-[0.98]"
          >
            Связаться
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>

          {/* Бургер */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden relative w-10 h-10 rounded-full hover:bg-slate-100 active:scale-90 transition-all flex items-center justify-center"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
          >
            <div className="w-5 h-4 relative">
              <span className={`absolute left-0 w-5 h-0.5 bg-slate-800 rounded transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-5 h-0.5 bg-slate-800 rounded transition-all duration-300 ${open ? "opacity-0 scale-x-0" : "opacity-100"}`} />
              <span className={`absolute left-0 w-5 h-0.5 bg-slate-800 rounded transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-6 pb-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-xl text-slate-700 font-medium
                         hover:bg-sky-50 hover:text-sky-600
                         active:bg-sky-100 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacts"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white font-medium
                       hover:bg-sky-600 transition-colors"
          >
            Связаться
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  );
}