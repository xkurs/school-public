(() => {
  "use strict";

  const disclosure = document.getElementById("site-quote");
  if (!disclosure) return;
  const latin = disclosure.querySelector("[data-quote-latin]");
  const translation = disclosure.querySelector("[data-quote-translation]");
  const source = disclosure.querySelector("[data-quote-source]");
  disclosure.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") disclosure.open = true;
  });
  disclosure.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") disclosure.open = false;
  });
  disclosure.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      disclosure.open = false;
      latin.focus();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (!disclosure.contains(event.target)) disclosure.open = false;
  });

  const quotes = [
    {
      "latin": "Sapere aude.",
      "translation": "Решись быть мудрым.",
      "author": "Гораций",
      "source": "Послания, I.2.40 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/horace/epist1.shtml"
    },
    {
      "latin": "Homines dum docent discunt.",
      "translation": "Обучая других, люди учатся сами.",
      "author": "Сенека",
      "source": "Нравственные письма к Луцилию, 7.8 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/sen/seneca.ep1.shtml"
    },
    {
      "latin": "Felix qui potuit rerum cognoscere causas.",
      "translation": "Счастлив тот, кто сумел познать причины вещей.",
      "author": "Вергилий",
      "source": "Георгики, II.490 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/vergil/geo2.shtml"
    },
    {
      "latin": "Nihil in studiis parvum est.",
      "translation": "В учении нет мелочей.",
      "author": "Квинтилиан",
      "source": "Об образовании оратора, X.3.31 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/quintilian/quintilian.institutio10.shtml"
    },
    {
      "latin": "Inprimisque hominis est propria veri inquisitio atque investigatio.",
      "translation": "Человеку особенно свойственны поиск и исследование истины.",
      "author": "Цицерон",
      "source": "Об обязанностях, I.13",
      "source_url": "https://www.thelatinlibrary.com/cicero/off1.shtml"
    },
    {
      "latin": "Tamdiu discendum est quamdiu nescias.",
      "translation": "Нужно учиться, пока чего-то не знаешь.",
      "author": "Сенека",
      "source": "Нравственные письма к Луцилию, 76.3 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/sen/seneca.ep9.shtml"
    },
    {
      "latin": "Dimidium facti, qui coepit, habet.",
      "translation": "Кто начал, тот уже сделал половину дела.",
      "author": "Гораций",
      "source": "Послания, I.2.40 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/horace/epist1.shtml"
    },
    {
      "latin": "Nullum esse librum tam malum ut non aliqua parte prodesset.",
      "translation": "Нет такой плохой книги, в которой не нашлось бы чего-нибудь полезного.",
      "author": "Плиний Старший, в передаче Плиния Младшего",
      "source": "Плиний Младший. Письма, III.5.10 (фрагмент косвенной речи)",
      "source_url": "https://www.thelatinlibrary.com/pliny.ep3.html"
    },
    {
      "latin": "Longum iter est per praecepta, breve et efficax per exempla.",
      "translation": "Путь через наставления долог, через примеры — краток и действенен.",
      "author": "Сенека",
      "source": "Нравственные письма к Луцилию, 6.5 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/sen/seneca.ep1.shtml"
    },
    {
      "latin": "Ipsa denique utilissima est exercitationi difficultas.",
      "translation": "Сама трудность чрезвычайно полезна для упражнения.",
      "author": "Квинтилиан",
      "source": "Об образовании оратора, X.5.7",
      "source_url": "https://www.thelatinlibrary.com/quintilian/quintilian.institutio10.shtml"
    },
    {
      "latin": "Nullam rem e nihilo gigni divinitus umquam.",
      "translation": "Ничто никогда не возникает из ничего по воле богов.",
      "author": "Лукреций",
      "source": "О природе вещей, I.150 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/lucretius/lucretius1.shtml"
    },
    {
      "latin": "In hoc aliquid gaudeo discere, ut doceam.",
      "translation": "Я радуюсь, узнавая что-то, чтобы научить других.",
      "author": "Сенека",
      "source": "Нравственные письма к Луцилию, 6.4 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/sen/seneca.ep1.shtml"
    },
    {
      "latin": "Omnes enim trahimur et ducimur ad cognitionis et scientiae cupiditatem.",
      "translation": "Всех нас влечёт стремление к познанию и знанию.",
      "author": "Цицерон",
      "source": "Об обязанностях, I.18 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/cicero/off1.shtml"
    },
    {
      "latin": "Est quadam prodire tenus, si non datur ultra.",
      "translation": "Можно продвинуться хотя бы немного, если дальше пока не дано.",
      "author": "Гораций",
      "source": "Послания, I.1.32",
      "source_url": "https://www.thelatinlibrary.com/horace/epist1.shtml"
    },
    {
      "latin": "Non est quod timeas ne operam perdideris, si tibi didicisti.",
      "translation": "Не бойся, что потрудился зря, если учился для себя.",
      "author": "Сенека",
      "source": "Нравственные письма к Луцилию, 7.9 (фрагмент)",
      "source_url": "https://www.thelatinlibrary.com/sen/seneca.ep1.shtml"
    }
  ];

  const dayLength = 86400000;
  const moscowOffset = 3 * 3600000;
  let lastDay;
  let timer;
  function refresh() {
    const moscowTime = Date.now() + moscowOffset;
    const day = Math.floor(moscowTime / dayLength);
    if (day !== lastDay) {
      const quote = quotes[(day % quotes.length + quotes.length) % quotes.length];
      latin.textContent = quote.latin;
      translation.textContent = quote.translation;
      source.textContent = quote.author || quote.source;
      source.href = quote.source_url;
      source.title = quote.source;
      disclosure.hidden = false;
      lastDay = day;
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(refresh, (day + 1) * dayLength - moscowTime);
  }
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  refresh();
})();
