export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center text-slate-500">
        © {new Date().getFullYear()} ГипсоТарелочка
      </div>
    </footer>
  );
}