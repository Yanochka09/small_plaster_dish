export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <span>© {new Date().getFullYear()} ГипсТарелочка</span>

        <nav className="flex items-center gap-6">
          <a
            href="#/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 transition-colors underline-offset-4 hover:underline"
          >
            Политика конфиденциальности
          </a>
        </nav>
      </div>
    </footer>
  );
}