console.log('main.js loaded');
const instagramButton = document.getElementById('instagramButton');
const instagramToast = document.getElementById('instagramToast');

if (instagramButton && instagramToast) {
  instagramButton.addEventListener('click', () => {
    instagramToast.classList.add('toast-visible');

    setTimeout(() => {
      instagramToast.classList.remove('toast-visible');
    }, 3500);
  });
}

const translations = {
  ro: {
    heroTitle: 'Descoperă colecția noastră de genți, portofele și centuri din piele naturală.',
    catalogTitle: 'Catalog',
    catalogSubtitle: 'Vezi produsele în Telegram',
    infoTitle: 'Informații',
    infoSubtitle: 'Comandă, livrare și returnare',
    followUs: 'Urmărește-ne pe:',
    naturalLeather: 'Piele naturală',
    quality: 'Calitate',
    fastDelivery: 'Livrare rapidă',
    instagramMessage:
      'Momentan nu suntem activi pe Instagram din cauza suspendărilor repetate de cont.',
    backHome: 'Înapoi',
    infoPageTitle: 'Tot ce trebuie să cunoști',
    infoPageSubtitle: 'Informații despre plasarea comenzii, livrare, achitare și retur.',

    orderInfoTitle: 'Informații despre plasarea comenzii',
    orderIntro: 'Pentru a plasa o comandă, te rugăm să ne oferi următoarele detalii:',
    orderAddress:
      'Adresa completă de livrare: oraș, sector, stradă și alte detalii care ar putea ajuta curierul.',
    orderName: 'Numele și prenumele.',
    orderPhone: 'Numărul de telefon pentru contact.',
    orderTime:
      'Intervalul orar în care ești disponibil/ă să primești comanda, de exemplu: adresa de muncă - 08:00 - 16:00 / acasă - 18:00 - 23:00.',

    deliveryTitle: 'Detalii despre livrare și achitare',
    deliveryFree: 'Livrarea este gratuită în toată Moldova pentru comenzi mai mari de 1000 lei.',
    deliveryTime:
      'Timpul estimat de livrare este de 3-6 zile lucrătoare. Pentru localitățile din afara Chișinăului, livrarea poate dura cu 1-2 zile lucrătoare în plus.',
    paymentInfo:
      'Achitarea poate fi efectuată la primirea comenzii, fie cash, fie prin transfer bancar.',
    checkProduct:
      'La primirea comenzii, te rugăm să verifici produsul. Returul se acceptă doar pe loc, în prezența curierului, dacă există defecte sau dacă produsul nu corespunde pozelor.',
    courierMessage:
      'Revenim cu un mesaj cu o zi înainte să vină curierul, după ora 22:00, pentru a confirma prezența ta.',
    courierCall:
      'Curierul te va contacta cu aproximativ 30 minute înainte de a ajunge la adresa ta.',

    returnTitle: 'Politica de retur și schimb',
    exchangePolicy:
      'Schimbarea produsului nu este acceptată pentru preferințe personale, cum ar fi dimensiunea sau culoarea. Toate specificațiile produselor sunt clar indicate în catalogul nostru online. Dacă ai nelămuriri, ne poți întreba înainte de a plasa comanda.',
    defectPolicy:
      'În cazul în care observi un defect, te rugăm să îl semnalezi curierului imediat la primirea produsului.',
    returnPolicy:
      'Retururile sunt acceptate doar pe loc, în prezența curierului, dacă produsul prezintă defecte vizibile sau nu corespunde descrierii din poze.',

    advanceTitle: 'Avans',
    advanceText:
      'Pentru fiecare comandă se achită un avans de 400 lei, pentru a evita situațiile în care comanda nu este ridicată. Acest avans se scade din totalul comenzii la livrare.',
  },

  ru: {
    heroTitle: 'Откройте нашу коллекцию сумок, кошельков и ремней из натуральной кожи.',
    catalogTitle: 'Каталог',
    catalogSubtitle: 'Смотрите товары в Telegram',
    infoTitle: 'Информация',
    infoSubtitle: 'Заказ, доставка и возврат',
    followUs: 'Следите за нами:',
    naturalLeather: 'Натуральная кожа',
    quality: 'Качество',
    fastDelivery: 'Быстрая доставка',
    instagramMessage:
      'В данный момент мы не активны в Instagram из-за повторных блокировок аккаунта.',
    backHome: 'Назад',
    infoPageTitle: 'Всё, что нужно знать',
    infoPageSubtitle: 'Информация об оформлении заказа, доставке, оплате и возврате.',

    orderInfoTitle: 'Информация об оформлении заказа',
    orderIntro: 'Чтобы оформить заказ, пожалуйста, предоставьте нам следующие данные:',
    orderAddress:
      'Полный адрес доставки: город, район, улица и другие детали, которые могут помочь курьеру.',
    orderName: 'Имя и фамилия.',
    orderPhone: 'Контактный номер телефона.',
    orderTime:
      'Временной интервал, в который вы доступны для получения заказа, например: рабочий адрес - 08:00 - 16:00 / дома - 18:00 - 23:00.',

    deliveryTitle: 'Детали доставки и оплаты',
    deliveryFree: 'Доставка бесплатная по всей Молдове для заказов свыше 1000 леев.',
    deliveryTime:
      'Ориентировочный срок доставки составляет 3-6 рабочих дней. Для населённых пунктов за пределами Кишинёва доставка может занять на 1-2 рабочих дня больше.',
    paymentInfo:
      'Оплата может быть произведена при получении заказа наличными или банковским переводом.',
    checkProduct:
      'При получении заказа просим проверить товар. Возврат принимается только на месте, в присутствии курьера, если есть дефекты или если товар не соответствует фотографиям.',
    courierMessage:
      'Мы отправим сообщение за день до приезда курьера, после 22:00, чтобы подтвердить ваше присутствие.',
    courierCall: 'Курьер свяжется с вами примерно за 30 минут до прибытия по адресу.',

    returnTitle: 'Политика возврата и обмена',
    exchangePolicy:
      'Обмен товара не принимается по личным предпочтениям, таким как размер или цвет. Все характеристики товаров ясно указаны в нашем онлайн-каталоге. Если у вас есть вопросы, вы можете уточнить их до оформления заказа.',
    defectPolicy:
      'Если вы заметили дефект, пожалуйста, сообщите об этом курьеру сразу при получении товара.',
    returnPolicy:
      'Возвраты принимаются только на месте, в присутствии курьера, если товар имеет видимые дефекты или не соответствует описанию на фотографиях.',

    advanceTitle: 'Предоплата',
    advanceText:
      'Для каждого заказа оплачивается предоплата в размере 400 леев, чтобы избежать ситуаций, когда заказ не забирают. Эта сумма вычитается из общей стоимости заказа при доставке.',
  },
};

const languageButton = document.getElementById('languageButton');
const languageText = document.getElementById('languageText');

let currentLanguage = localStorage.getItem('softyLanguage') || 'ro';

function setLanguage(language) {
  currentLanguage = language;
  localStorage.setItem('softyLanguage', language);

  document.documentElement.lang = language;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;

    if (translations[language] && translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  languageText.textContent = language.toUpperCase();
}

languageButton.addEventListener('click', () => {
  const nextLanguage = currentLanguage === 'ro' ? 'ru' : 'ro';
  setLanguage(nextLanguage);
});

setLanguage(currentLanguage);
