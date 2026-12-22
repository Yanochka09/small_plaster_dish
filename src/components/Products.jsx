const products = [
  "Классическая тарелочка",
  "Тарелочка Лист",
  "Подсвечник",
  "Декоративный поднос",
  "Кашпо",
  "Интерьерный декор",
];

export default function Products() {
  return (
    <section id="products" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">
          Каталог
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {products.map((item) => (
            <div
              key={item}
              className="
                group
                rounded-3xl
                overflow-hidden
                bg-white
                shadow-md
                hover:shadow-2xl
                hover:-translate-y-1
                duration-300
              "
            >
              <div className="aspect-square bg-gradient-to-br from-[#AFC4D1] to-[#E9DFD2] flex items-center justify-center">
                Фото
              </div>

              <div className="p-6">
                <h3 className="font-semibold text-xl">
                  {item}
                </h3>

                <button className="mt-5 w-full py-3 rounded-full bg-[#7D9EB2] text-white">
                  Подробнее
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}