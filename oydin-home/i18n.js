/* Oydin Home demo: RU (default, written in the page) and UZ (Latin script) for every visible string.
   Elements carry data-i18n="key" (their inner HTML), data-i18n-alt / data-i18n-label / data-i18n-content
   (an attribute). The Russian text is read from the page itself the first time, so the HTML stays the source
   for RU. Runs as a classic script at the end of <body>, before the deferred modules, so a visitor who chose UZ
   gets the Uzbek words before the hero enters and the moments split their text. */
(function () {
  var UZ = {
    'title': 'Oydin Home: Toshkentdagi fabrikadan mebel',
    'og-desc': "Divan, yotoqxona, oshxona va ovqatlanish to'plamlari o'z ishlab chiqarishimizdan, O'zbekiston bo'ylab yetkazib berish bilan.",
    'meta-desc': "Divan, yotoqxona, oshxona va ovqatlanish to'plamlari o'z ishlab chiqarishimizdan: O'zbekiston bo'ylab yetkazib berish va Uzum Nasiya, Alif orqali muddatli to'lov. ZA Studio demo-konsepti.",
    'skip': "Asosiy qismga o'tish",
    'lang-group': 'Sayt tili',
    'menu': 'Menyu',
    'nav-catalog': 'Katalog',
    'nav-making': 'Ishlab chiqarish',
    'nav-installments': 'Nasiya',
    'nav-showrooms': 'Shourumlar',
    'menu-furniture': 'Mebel',
    'menu-buying': 'Xarid',
    'm-sofa': '«Bahor» divani<span>Burchakli, 280 × 180 sm</span>',
    'm-bed': '«Ipak» yotoqxonasi<span>Karavot, shkaf, ikki tumba</span>',
    'm-kitchen': "«Navro'z» oshxonasi<span>To'g'ri, 3 m, MDF emal</span>",
    'm-dining': "«Dasturxon» to'plami<span>Stol va oltita stul</span>",
    'm-inst': "Nasiya<span>6, 12 yoki 24 oyga</span>",
    'm-delivery': "Yetkazib berish<span>Toshkent bo'ylab bepul</span>",
    'm-showrooms': "Shourumlar<span>Toshkentning uch tumanida</span>",
    'm-card-t': "O'z ishlab chiqarishimiz",
    'm-card-l': "Karkas va qoplama Toshkentda",
    'cta': 'Telegramda buyurtma',
    'hero-h': 'Toshkentdagi fabrikadan mebel',
    'hero-lead': "Divan, yotoqxona va oshxonalarni o'zimiz tayyorlaymiz. O'zbekiston bo'ylab yetkazish, 24 oygacha nasiya.",
    'hero-2': "Katalogni ko'rish",
    'cat-h': 'Katalog va narxlar',
    'cat-p': "Oylik to'lov 12 oylik nasiya uchun. Narxlar shourumda va Telegramda bir xil.",
    't1-h': '«Bahor» divani', 't1-f': 'Burchakli, 280 × 180 sm, velyur', 't1-p': "4 890 000 so'mdan", 't1-m': "yoki oyiga 408 000 so'm",
    't2-h': '«Ipak» yotoqxonasi', 't2-f': 'Karavot 160 × 200, shkaf, ikki tumba', 't2-p': "11 400 000 so'mdan", 't2-m': "yoki oyiga 950 000 so'm",
    't3-h': "«Navro'z» oshxonasi", 't3-f': "To'g'ri, 3 m, MDF emal fasadlar", 't3-p': "8 950 000 so'mdan", 't3-m': "yoki oyiga 746 000 so'm",
    't4-h': "«Dasturxon» to'plami", 't4-f': '180 sm stol va oltita stul', 't4-p': "6 200 000 so'mdan", 't4-m': "yoki oyiga 517 000 so'm",
    'cus-h': "Xonangizga mos o'lcham va mato",
    'cus-p': "Mebelni o'zimiz ishlab chiqaramiz, shuning uchun divan uzunligi, qoplama matosi va fasad rangi buyurtmangizga qarab o'zgaradi. Xona rasmini Telegramga yuboring, narxini 30 daqiqada hisoblaymiz.",
    'mk-h': 'Divanni qanday tayyorlaymiz',
    'mk-p': "Har bir buyurtma uch bosqichdan o'tadi: sexdagi karkasdan uyingizdagi yig'ishgacha.",
    'ch1-h': 'Karkas', 'ch1-p': "Karkasni Toshkentdagi o'z sexmizda, buyurtmadagi o'lcham bo'yicha yig'amiz.",
    'ch2-h': 'Qoplama', 'ch2-p': "Shourumda yoki Telegramdagi rasm bo'yicha tanlagan matoingizni bichib, karkasga tortamiz.",
    'ch3-h': "Yetkazib berish va yig'ish", 'ch3-p': "Toshkent bo'ylab bepul olib kelamiz va yig'ib beramiz, viloyatlarga 2 kundan.",
    'st-label': 'Narx haqida',
    'st': "Narx va oylik to'lovni bizga yozishdan oldin ko'rasiz. Shourumda, Telegramda va saytda <strong>narx bitta</strong>, o'lcham va matoni o'zgartirish hisob-kitobi esa bepul.",
    'in-h': 'Uzum Nasiya va Alif orqali nasiya',
    'in-p': "Boshlang'ich to'lovsiz va ortiqcha to'lovsiz, 6, 12 yoki 24 oyga. Faqat pasport yoki ID-karta kerak.",
    'in-cap': '«Bahor» divani, 4 890 000 so\'m',
    'in-6': '6 oy', 'in-12': '12 oy', 'in-24': '24 oy',
    'in-6v': "oyiga 815 000 so'm", 'in-12v': "oyiga 408 000 so'm", 'in-24v': "oyiga 204 000 so'm",
    'sp-h': "«Bahor» divani: o'lcham, kafolat, yetkazish",
    'sp-p': "Burchakli divan, shourumda ko'rsatilgan komplektda.",
    'sp-1': "O'lcham", 'sp-1v': '280 × 180 sm',
    'sp-2': 'Qoplama', 'sp-2v': 'Velyur, rang tanlovda',
    'sp-3': 'Kafolat', 'sp-3v': '24 oy: karkas, mexanizm, furnitura',
    'sp-4': 'Toshkent', 'sp-4v': "Bepul yetkazish va yig'ish",
    'sp-5': 'Viloyatlar', 'sp-5v': '2 kundan',
    'sh-h': 'Toshkentning uch tumanida shourum',
    'sh-p': "Buyurtmadan oldin divanda o'tirib ko'ring va matoni ushlab ko'ring.",
    'sh-1': 'Yunusobod', 'sh-2': 'Chilonzor', 'sh-3': "Mirzo Ulug'bek",
    'sh-area': "Hududni ko'rish",
    'sh-days': 'Har kuni',
    'faq-h': 'Savollar',
    'faq-p': "Qolgan savollarga menejer Telegramda javob beradi.",
    'q1': "Boshlang'ich to'lovsiz nasiya mumkinmi?", 'a1': "Ha, Uzum Nasiya yoki Alif orqali 6, 12 yoki 24 oyga. Faqat pasport yoki ID-karta kerak.",
    'q2': 'Viloyatlarga yetkazib berasizmi?', 'a2': "Ha, O'zbekistonning barcha viloyatlariga, 2 kundan. Muddat va narxni menejer Telegramda aytadi.",
    'q3': "O'lcham yoki rangni o'zgartirish mumkinmi?", 'a3': "Ha, mebelni o'zimiz tayyorlaymiz: uzunlik, mato va fasad rangi buyurtma bo'yicha.",
    'q4': "Toshkent bo'ylab yetkazish qancha turadi?", 'a4': "Bepul, yig'ish bilan birga.",
    'q5': 'Kafolat qanday?', 'a5': '24 oy: karkas, mexanizmlar va furnituraga.',
    'cl-h': 'Mebelni Telegramda buyurtma qiling',
    'cl-p': "Model va tumaningizni yozing, yetkazish narxi va muddatini aytamiz.",
    'ft-lede': "Toshkentda o'zimiz tayyorlaydigan mebel.",
    'ft-cat': 'Katalog', 'ft-sofas': 'Divanlar', 'ft-beds': 'Yotoqxonalar', 'ft-kitchens': 'Oshxonalar', 'ft-dining': "Ovqatlanish to'plamlari",
    'ft-buy': 'Xarid', 'ft-inst': 'Nasiya', 'ft-delivery': 'Yetkazib berish', 'ft-faq': 'Savollar',
    'ft-show': 'Shourumlar',
    'ft-co': 'Brend', 'ft-making': 'Ishlab chiqarish', 'ft-warranty': 'Kafolat',
    'demo': "ZA Studio sayt konsepti. Oydin Home - o'ylab topilgan brend, narx va kontaktlar - namuna.",
    'toast': "Demo: haqiqiy saytda bu tugma Oydin Home Telegram chatini model nomi bilan ochadi.",
    'credits': 'Suratlar: Wikimedia Commons',
    'alt-hero': "Deraza oldidagi mehmonxonada kulrang matoli burchak divan va jurnal stoli",
    'alt-sofa': "Jigarrang qoplamali divan va lolalar turgan stolcha",
    'alt-bed': "Yorug' yotoqxonada yumshoq kulrang bosh tomonli karavot, tumba va stul",
    'alt-kitchen': "Yaltiroq fasadli oq burchak oshxona",
    'alt-dining': "Feruza rang velyur qoplamali ovqatlanish stoli va stullar",
    'alt-fabric': "Turli rang va fakturadagi qoplama matolar namunalari",
    'alt-leather': "Qavilgan teridan divan suyanchig'i",
    'alt-frame': "Prujinali yog'och kreslo karkasi va uning ustidagi ombir",
    'alt-upholster': "Usta qo'llari kreslo karkasiga to'ldirgich joylamoqda",
    'alt-assembly': "Usta mebel karkasiga yog'och oyoq o'rnatmoqda",
    'alt-inst': "Parketli yorug' mehmonxonadagi ko'k divan",
    'alt-showroom': "Mebel shourumi zalidagi kulrang burchak divanlar",
    'alt-close': "Yog'och bosh tomonli karavot va tumbalar turgan yotoqxona",
    'alt-faq': "Keng mehmonxonadagi kulrang divan va yog'och jurnal stoli",
    'alt-workshop': "Dastgohlar va duradgorlik stollari bo'lgan sex",
    'cr-title': "Oydin Home: suratlar mualliflari",
    'cr-desc': "Oydin Home demo saytidagi suratlar mualliflari, litsenziyalari va manbalari.",
    'cr-h': 'Suratlar mualliflari',
    'cr-p': "Bu demo saytdagi suratlar vaqtincha mebelning o'z suratlari o'rnida turibdi. Barchasi Wikimedia Commons'dan ko'rsatilgan litsenziyalar asosida olingan.",
    'cr-back': 'Bosh sahifaga qaytish'
  };
  var ATTRS = { 'data-i18n-alt': 'alt', 'data-i18n-label': 'aria-label', 'data-i18n-content': 'content' };
  var ru = {};       // the page's own Russian, read once
  var lang = 'ru';
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function apply(l) {
    lang = l === 'uz' ? 'uz' : 'ru';
    each('[data-i18n]', function (el) {
      var k = el.getAttribute('data-i18n');
      if (!(k + '@html' in ru)) ru[k + '@html'] = el.innerHTML;
      var html = lang === 'uz' ? UZ[k] : ru[k + '@html'];
      if (html == null || el.innerHTML === html) return;
      el.innerHTML = html;
      // a statement the word-highlight moment split keeps its spoken text in step
      if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    });
    Object.keys(ATTRS).forEach(function (a) {
      each('[' + a + ']', function (el) {
        var k = el.getAttribute(a), at = ATTRS[a];
        if (!(k + '@' + at in ru)) ru[k + '@' + at] = el.getAttribute(at);
        var v = lang === 'uz' ? UZ[k] : ru[k + '@' + at];
        if (v != null) el.setAttribute(at, v);
      });
    });
    if (!('title' in ru)) ru.title = document.title;
    document.title = lang === 'uz' ? UZ[document.body.getAttribute('data-title-key') || 'title'] : ru.title;
    document.documentElement.lang = lang === 'uz' ? 'uz-Latn' : 'ru';
    each('.lang [data-lang]', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    try { localStorage.setItem('oydin-lang', lang); } catch (e) { /* private mode */ }
  }
  var start = 'ru';
  try { start = new URLSearchParams(location.search).get('lang') || localStorage.getItem('oydin-lang') || 'ru'; } catch (e) { /* none */ }
  if (start === 'uz') apply('uz');
  each('.lang [data-lang]', function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); }); });

  // Telegram is not wired in the demo: every order action says so in a short toast instead of leaving the page
  var toast = document.getElementById('toast'), timer = 0;
  each('[data-tg]', function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var msg = lang === 'uz' ? UZ.toast : toast.getAttribute('data-ru');
      toast.textContent = msg;
      toast.hidden = false;
      requestAnimationFrame(function () { toast.classList.add('is-on'); });
      clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove('is-on'); timer = setTimeout(function () { toast.hidden = true; }, 200); }, 4000);
    });
  });
})();
