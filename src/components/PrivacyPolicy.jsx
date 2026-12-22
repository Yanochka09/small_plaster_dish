export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#f3f4f8] text-[#38454F] py-10 px-4 sm:py-14 sm:px-6 md:py-24">
      <div className="max-w-3xl mx-auto">
        {/* Кнопка «На главную» */}
        <a
          href="#/"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-sky-600 transition-colors mb-5 sm:mb-6 md:mb-8"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 shrink-0"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          На главную
        </a>

        {/* Карточка с текстом */}
        <article className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 md:p-12 shadow-sm border border-slate-100">
          {/* Шапка */}
          <header className="mb-7 sm:mb-9 md:mb-10 pb-5 sm:pb-6 md:pb-8 border-b border-slate-100">
            <span className="inline-block text-[10px] sm:text-xs uppercase tracking-[0.2em] text-sky-600 font-medium mb-2 sm:mb-3">
              Документы
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-2 sm:mb-3 leading-tight">
              Политика конфиденциальности
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Редакция от 21 декабря 2026 г.
            </p>
          </header>

          {/* Тело документа */}
          <div className="space-y-7 sm:space-y-9 md:space-y-10 text-sm sm:text-[15px] leading-relaxed text-slate-600 break-words">
            <section>
              <h2 className="text-base sm:text-lg md:text-xl font-semibold text-[#38454F] mb-2 sm:mb-3">
                1. Общие положения
              </h2>
              <div className="space-y-2.5 sm:space-y-3">
                <p>
                  1.1. Настоящая Политика конфиденциальности (далее — Политика)
                  определяет порядок обработки и защиты информации о пользователях
                  сайта <strong className="text-[#38454F]">[адрес сайта]</strong>{" "}
                  (далее — Сайт).
                </p>
                <p>
                  1.2. Сайт носит{" "}
                  <strong className="text-[#38454F]">
                    информационный (ознакомительный) характер
                  </strong>{" "}
                  и предназначен для демонстрации изделий ручной работы из гипса.
                </p>
                <p>
                  1.3. Владелец Сайта:{" "}
                  <strong className="text-[#38454F]">
                    Жаркова Галина Николаевна
                  </strong>
                  , e-mail:{" "}
                  <strong className="text-[#38454F] break-all">peace_quiet@mail.ru</strong> (далее
                  — Владелец).
                </p>
                <p>
                  1.4. Используя Сайт, Пользователь подтверждает, что ознакомлен с
                  настоящей Политикой и согласен с её условиями.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-base sm:text-lg md:text-xl font-semibold text-[#38454F] mb-2 sm:mb-3">
                2. Какие данные мы обрабатываем
              </h2>
              <div className="space-y-2.5 sm:space-y-3">
                <p>
                  2.1.{" "}
                  <strong className="text-[#38454F]">
                    Персональные данные через Сайт не собираются.
                  </strong>{" "}
                  На Сайте отсутствуют формы обратной связи, регистрация, личный
                  кабинет, комментарии и иные способы ввода персональных данных.
                </p>
                <p>
                  2.2. Сайт <strong className="text-[#38454F]">не использует</strong>{" "}
                  файлы cookie для идентификации пользователей и{" "}
                  <strong className="text-[#38454F]">не подключает</strong> системы
                  веб-аналитики (Яндекс Метрика, Google Analytics и т.п.).
                </p>
                <p>
                  2.3. Владелец может получать{" "}
                  <strong className="text-[#38454F]">технические данные</strong>,
                  автоматически передаваемые при посещении Сайта (IP-адрес, тип
                  браузера, дата и время посещения), которые используются
                  исключительно в обезличенном виде для обеспечения работы Сайта и не
                  позволяют идентифицировать Пользователя.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-base sm:text-lg md:text-xl font-semibold text-[#38454F] mb-2 sm:mb-3">
                3. Переходы по внешним ссылкам
              </h2>
              <div className="space-y-2.5 sm:space-y-3">
                <p>
                  3.1. На Сайте размещены{" "}
                  <strong className="text-[#38454F]">
                    ссылки на сторонние сервисы
                  </strong>
                  :
                </p>
                <ul className="list-disc pl-4 sm:pl-5 space-y-1 sm:space-y-1.5 marker:text-sky-400">
                  <li>
                    <a
                      href="https://vk.ru/gips_tarelochka"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-600 hover:text-sky-700 underline-offset-4 hover:underline break-words"
                    >
                      ВКонтакте
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.avito.ru/brands/32898c0ba273799ce43b44d5091ac583"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-600 hover:text-sky-700 underline-offset-4 hover:underline break-words"
                    >
                      Авито
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://max.ru/u/f9LHodD0cOI1-ifWDhFCmf73VqIWobUecLuEP3GpdFNp0OZhB0zDFhtExYI"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-600 hover:text-sky-700 underline-offset-4 hover:underline break-words"
                    >
                      Мессенджер «Макс»
                    </a>
                  </li>
                </ul>
                <p>
                  3.2. При переходе по таким ссылкам Пользователь покидает Сайт.
                  Обработка данных на сторонних сервисах регулируется{" "}
                  <strong className="text-[#38454F]">
                    политиками конфиденциальности соответствующих сервисов
                  </strong>
                  , и Владелец Сайта за неё ответственности не несёт.
                </p>
                <p>
                  3.3. Владелец не передаёт и не раскрывает какие-либо данные о
                  Пользователях третьим лицам.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-base sm:text-lg md:text-xl font-semibold text-[#38454F] mb-2 sm:mb-3">
                4. Меры по защите информации
              </h2>
              <div className="space-y-2.5 sm:space-y-3">
                <p>
                  4.1. Владелец принимает необходимые организационные и технические
                  меры для защиты информации, получаемой в связи с работой Сайта, от
                  неправомерного доступа, изменения, раскрытия или уничтожения.
                </p>
                <p>
                  4.2. Доступ к администрированию Сайта ограничен кругом
                  уполномоченных лиц.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-base sm:text-lg md:text-xl font-semibold text-[#38454F] mb-2 sm:mb-3">
                5. Права пользователей
              </h2>
              <div className="space-y-2.5 sm:space-y-3">
                <p>
                  5.1. Поскольку персональные данные через Сайт не собираются, отзыв
                  согласия и удаление данных не требуется.
                </p>
                <p>
                  5.2. По любым вопросам, связанным с настоящей Политикой,
                  Пользователь может обратиться к Владельцу по e-mail:{" "}
                  <strong className="text-[#38454F] break-all">peace_quiet@mail.ru</strong> или в
                   <strong className="text-[#38454F]"> <a
                      href="https://max.ru/u/f9LHodD0cOI1-ifWDhFCmf73VqIWobUecLuEP3GpdFNp0OZhB0zDFhtExYI"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-600 hover:text-sky-700 underline-offset-4 hover:underline break-words"
                    >
                      Мессенджер «Макс»
                    </a></strong>.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-base sm:text-lg md:text-xl font-semibold text-[#38454F] mb-2 sm:mb-3">
                6. Заключительные положения
              </h2>
              <div className="space-y-2.5 sm:space-y-3">
                <p>
                  6.1. Владелец вправе вносить изменения в настоящую Политику. Новая
                  редакция вступает в силу с момента её размещения на Сайте.
                </p>
                <p>
                  6.2. Действующая редакция Политики всегда доступна по адресу:{" "}
                  <strong className="text-[#38454F] break-all">
                    [адрес сайта]/privacy.html
                  </strong>
                  .
                </p>
              </div>
            </section>
          </div>
        </article>

        {/* Подвал страницы */}
        <p className="text-center text-[11px] sm:text-xs text-slate-400 mt-6 sm:mt-8">
          © {new Date().getFullYear()} ГипсТарелочка
        </p>
      </div>
    </main>
  );
}