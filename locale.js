'use strict';
const ui=[
["niGame (nigame.uz, НиГейм) — o‘yinlar va o‘yin yaratish sayti.","niGame (nigame.uz) is a website of classroom games and a game maker.","niGame (nigame.uz, НиГейм, Нигейм) — сайт игр и конструктор игр для уроков."],
["Boshlang‘ich sinf o‘qituvchilari uchun interaktiv o‘yinlar","Interactive games for primary school teachers","Интерактивные игры для учителей начальных классов"],
["niGame — 1–4-sinf darslari uchun didaktik o‘yinlar yaratadigan bepul onlayn platforma. Ro‘yxatdan o‘tish shart emas.","niGame is a free online tool for making learning games for grades 1–4. No sign-up needed.","niGame — бесплатный онлайн-конструктор дидактических игр для 1–4 классов. Регистрация не нужна."],
["Tayyor o‘yinni tanlang yoki o‘zingiz yarating, so‘ng uni havola yoki QR kod orqali o‘quvchilarga yuboring.","Pick a ready-made game or build your own, then send it to students with a link or QR code.","Выберите готовую игру или создайте свою и отправьте её ученикам по ссылке или QR-коду."],
["Matematika, ona tili, tabiiy fanlar, ingliz tili va mantiq uchun o‘yin turlari:","Game types for math, language arts, science, English and logic:","Типы игр по математике, родному языку, естествознанию, английскому и логике:"],
["niGame muallifi","Creator of niGame","Автор niGame"],
["Barcha huquqlar himoyalangan.","All rights reserved.","Все права защищены."],
["niGame — Boshlang‘ich sinf o‘yinlari","niGame — Primary school games","niGame — Игры для начальной школы"],
["O‘yinlar","Games","Игры"],
["Mening o‘yinlarim","My games","Мои игры"],
["Saqlanganlar","Saved","Избранное"],
["Yordam","Help","Помощь"],
["O‘yin yaratish","Create game","Создать игру"],
["Har bir darsni","Turn every lesson","Превратите урок"],
["o‘yinga aylantiring!","into a game!","в игру!"],
["Boshlang‘ich sinflar uchun interaktiv o‘yinlar yarating","Create interactive games for primary school","Создавайте игры для начальной школы"],
["yoki tayyor o‘yinlardan foydalaning.","or start with a ready-made activity.","или используйте готовые задания."],
["Tasodifiy o‘yin","Random game","Случайная игра"],
["O‘yin turi","Game type","Тип игры"],
["Barcha o‘yin turlari","All game types","Все типы игр"],
["O‘yinni ochish","Open game","Открыть игру"],
["Natijalar","Results","Результаты"],
["Tayyor o‘yinlar","Ready-to-play games","Готовые игры"],
["O‘yin qidirish...","Search games…","Поиск игр…"],
["O‘yin qidirish","Search games","Поиск игр"],
["Sinf","Grade","Класс"],
["Barcha sinflar","All grades","Все классы"],
["Yana ko‘rsatish","Show more","Показать ещё"],
["Brauzer saqlashga ruxsat bermadi. O‘zgarishlar faqat shu oynada qoladi.","Storage is blocked. Changes will only last in this tab.","Сохранение недоступно. Изменения останутся только в этой вкладке."],
["Barchasi","All","Все"],
["Saqlash","Save","Сохранить"],
["Tahrirlash","Edit","Изменить"],
["Saqlanganlardan olib tashlandi","Removed from saved games","Удалено из избранного"],
["O‘yin saqlandi","Game saved","Игра сохранена"],
["Mos o‘yin topilmadi","No matching games","Игры не найдены"],
["Birinchi o‘yiningizni yarating","Create your first game","Создайте первую игру"],
["Hozircha saqlangan o‘yin yo‘q","No saved games yet","В избранном пока пусто"],
["Boshqa nom yoki fanni sinab ko‘ring.","Try another name or subject.","Попробуйте другое название или предмет."],
["Tayyor o‘yinni tanlang va xatcho‘pni bosing yoki o‘zingizga moslab tahrirlang.","Bookmark a game or edit a copy to make it your own.","Добавьте игру в избранное или измените её копию."],
["Filtrlarni tozalash","Clear filters","Сбросить фильтры"],
["O‘yinlarni ko‘rish","Browse games","Смотреть игры"],
["Yopish","Close","Закрыть"],
["Qanday foydalaniladi?","How to play","Как пользоваться"],
["O‘yin kartasini oching. Havolani nusxalang yoki QR kodni ko‘rsating.","Open a game card. Copy the link or show the QR code.","Откройте карточку игры. Скопируйте ссылку или покажите QR-код."],
["O‘quvchi natijasini o‘zi yuboradi. Uni Natijalar bo‘limida saqlang.","Students send their own scores. Save them under Results.","Ученики сами отправляют результаты. Сохраните их в разделе «Результаты»."],
["O‘yinlar shu brauzerda saqlanadi. Nusxa olish uchun Ulashish tugmasini bosing.","Games are saved in this browser. Choose Share to download a copy.","Игры хранятся в этом браузере. Чтобы скачать копию, нажмите «Поделиться»."],
["Tanlangan filtrlar bo‘yicha o‘yin topilmadi.","No games match these filters.","По этим фильтрам игр нет."],
["Boshlash","Start","Начать"],
["Nusxani tahrirlash","Edit a copy","Изменить копию"],
["O‘chirish","Delete","Удалить"],
["Ulashish","Share","Поделиться"],
["Bu o‘yinni o‘chirasizmi?","Delete this game?","Удалить эту игру?"],
["O‘yin o‘chirildi","Game deleted","Игра удалена"],
["O‘yinni tahrirlash","Edit game","Редактировать игру"],
["O‘yin nomi","Game title","Название игры"],
["Masalan, Raqamlarni top","For example, Find the numbers","Например, Найди числа"],
["Fan","Subject","Предмет"],
["Juftlarni ro‘yxatdan kiritish","Paste a list of pairs","Вставить список пар"],
["Har bir qatorga bitta juft yozing. Ikki ustunni jadvaldan ham ko‘chirish mumkin.","Enter one pair per line or paste two columns from a spreadsheet.","Введите по паре в строке или вставьте два столбца из таблицы."],
["Juftlar ro‘yxati","List of pairs","Список пар"],
["Ro‘yxatni qo‘shish","Add list","Добавить список"],
["O‘yin oxiridagi ijodiy savol (ixtiyoriy)","Reflection question (optional)","Вопрос для обсуждения (необязательно)"],
["Yana qanday yo‘l bilan yechish mumkin?","How else could you solve it?","Как ещё можно решить эту задачу?"],
["Saqlash va o‘ynash","Save and play","Сохранить и играть"],
["Old tomoni","Front","Лицевая сторона"],
["Ishora","Clue","Подсказка"],
["Savol yoki bo‘sh joyli gap","Question or sentence with a blank","Вопрос или предложение с пропуском"],
["Topshiriq","Task","Задание"],
["Sudraladigan karta","Draggable card","Карточка"],
["Chap tomon","Left side","Слева"],
["Savol","Question","Вопрос"],
["Orqa tomoni","Back","Оборотная сторона"],
["So‘z","Word","Слово"],
["Javob","Answer","Ответ"],
["To‘g‘ri tartib","Correct order","Верный порядок"],
["Mos joy","Drop target","Место для карточки"],
["O‘ng tomon","Right side","Справа"],
["-javob to‘g‘ri"," correct answer"," правильный ответ"],
["Qatorni o‘chirish","Remove row","Удалить строку"],
["Ko‘rsatma","Instructions","Инструкция"],
["Tushgan so‘z bilan gap tuzing.","Make a sentence with the chosen word.","Составьте предложение с выпавшим словом."],
["Har bir bo‘lak bir martadan tushadi. Uzun matnlar raqam bilan ko‘rsatiladi.","Each segment appears once. Long prompts are numbered.","Каждый сектор выпадает один раз. Длинные задания обозначены числами."],
["0 dan boshlab butun sonlarni vergul yoki bo‘shliq bilan ajrating. Qolgan sonlar tasodifiy tanlanadi.","Separate whole numbers starting at 0 with spaces or commas. Other numbers are random.","Введите целые числа от 0 через пробел или запятую. Остальные числа подбираются случайно."],
["To‘g‘ri javob yonidagi doirachani belgilang.","Select the circle next to the correct answer.","Отметьте кружок рядом с правильным ответом."],
["Ishora va 2–20 harfli so‘z kiriting. Masalan, Meva = olma.","Enter a clue and a word of 2–20 letters. Example: Fruit = apple.","Введите подсказку и слово из 2–20 букв. Пример: Фрукт = яблоко."],
["Topshiriqni va 2–16 ta so‘z yoki sonni to‘g‘ri tartibda, bo‘shliq bilan ajratib yozing.","Enter a task and 2–16 words or numbers in order, separated by spaces.","Введите задание и 2–16 слов или чисел в правильном порядке через пробел."],
["Juft qo‘shish","Add pair","Добавить пару"],
["Savol qo‘shish","Add question","Добавить вопрос"],
["O‘yin nomini kiriting.","Enter a game title.","Введите название игры."],
["Har bir qatorni to‘ldiring va javoblarni takrorlamang. To‘g‘ri javobni belgilang.","Fill in every row, use different answers and mark the correct one.","Заполните все строки, укажите разные ответы и отметьте правильный."],
["1–20 ta turli son kiriting. Belgilangan chegaradan oshmang va kamida bitta chalg‘ituvchi son uchun joy qoldiring.","Enter 1–20 distinct numbers in range. Leave room for at least one extra number.","Введите 1–20 разных чисел в заданных пределах. Оставьте место для лишнего числа."],
["Har bir qatorda 2–16 ta so‘z yoki son bo‘lsin.","Each row needs 2–16 words or numbers.","В каждой строке должно быть 2–16 слов или чисел."],
["Har bir so‘z 2–20 harfdan iborat bo‘lsin. Bo‘sh joy ishlatmang.","Enter 2–20 letters per word without spaces.","В каждом слове должно быть 2–20 букв без пробелов."],
["Kamida ikki juft kiriting. Har bir ustundagi so‘zlar turlicha bo‘lsin.","Enter at least two pairs. Each column must contain unique entries.","Введите минимум две пары без повторов в каждом столбце."],
["Kamida bitta savol qo‘shing.","Add at least one question.","Добавьте хотя бы один вопрос."],
["Bitta o‘yinga 500 tagacha qator kiriting.","A game can have up to 500 rows.","В игре может быть до 500 строк."],
["O‘yin yakunlandi","Game complete","Игра завершена"],
["Barcha juftliklar topildi!","All pairs found!","Все пары найдены!"],
["Ajoyib natija!","Great work!","Отличная работа!"],
["Yana mashq qilamiz!","Keep practising!","Давай ещё потренируемся!"],
["Xato urinishlar:","Misses:","Ошибки:"],
["To‘g‘ri javoblar:","Correct answers:","Верные ответы:"],
["Qayta o‘ynash","Play again","Играть ещё"],
["O‘yinlarga qaytish","Back to games","К списку игр"],
["Keyingi savol","Next question","Следующий вопрос"],
["To‘g‘ri! 🎉","Correct! 🎉","Верно! 🎉"],
["To‘g‘ri javob:","Correct answer:","Правильный ответ:"],
["Mos juftlarni toping","Find the matching pairs","Найди пары"],
["To‘g‘ri!","Correct!","Верно!"],
["Boshqa juftlikni sinab ko‘ring.","Try a different pair.","Попробуй другую пару."],
["Davom etish","Continue","Продолжить"],
["Barcha bo‘laklar tushdi!","All segments completed!","Все секторы пройдены!"],
["Barakalla!","Well done!","Молодец!"],
["Ro‘yxatga yana bir qarang.","Check the list again.","Посмотри на список ещё раз."],
["Topdingiz!","You found it!","Получилось!"],
["Yana urinib ko‘ring.","Try again.","Попробуй ещё раз."],
["To‘g‘ri juftlik!","A match!","Пара найдена!"],
["Eslab qolgan kartalar","Cards remembered","Карточек запомнено"],
["To‘g‘ri javoblar","Correct answers","Верные ответы"],
["Javob:","Answer:","Ответ:"],
["Kartani ag‘darish","Flip card","Перевернуть"],
["Takrorlayman","Review again","Повторю"],
["Bildim","I knew it","Знаю"],
["Tekshirish","Check","Проверить"],
["Oxirgi harfni o‘chirish","Undo last choice","Отменить последний выбор"],
["Ulashish uchun","Share link","Ссылка"],
["Nusxalash","Copy","Копировать"],
["Nusxalandi!","Copied!","Скопировано!"],
["Yuborish","Send","Отправить"],
["O‘yinni ulashish","Share game","Поделиться игрой"],
["O‘yin faylini yuklash","Download game file","Скачать игру"],
["Bu mahalliy nusxa. Sayt internetga joylangach havola va QR kod ishlaydi. Hozir o‘yin faylini yuboring yoki qisqa kodni «O‘yinni ochish»ga kiriting.","Offline copy. Send the file or paste the code into Open game. Publish the site for direct links.","Локальная копия. Отправьте файл или вставьте код в «Открыть игру». Прямые ссылки доступны после публикации."],
["O‘yin havola uchun juda katta. Faylni yuboring.","This game is too large for a link. Send the file.","Игра слишком большая для ссылки. Отправьте файл."],
["O‘quvchiga havola yoki faylni yuboring. Natija avtomatik kelmaydi. O‘quvchi yakunda uni sizga yuboradi.","Send the link or file. Students must send their results back after playing.","Отправьте ссылку или файл. После игры ученики сами отправят результаты."],
["Natijani ulashish","Share result","Поделиться результатом"],
["O‘qituvchingizga natijani o‘zingiz yuboring. Taxallus ishlating. Havolani olgan har kim natijani ko‘ra oladi.","Send your result to the teacher. Use a nickname. Anyone with the link can see the result.","Отправь результат учителю. Используй псевдоним. Результат виден всем, у кого есть ссылка."],
["Taxallus yoki o‘quvchi kodi","Nickname or student code","Псевдоним или код ученика"],
["Masalan, Lola7","For example, Lola7","Например, Лола7"],
["Natija yaratish","Create result link","Создать ссылку"],
["Havola yoki kodni o‘qituvchingizga yuboring. U «Natijalar» bo‘limida ochiladi.","Send the link or code to your teacher to open in Results.","Отправь учителю ссылку или код для раздела «Результаты»."],
["Shu qurilmada saqlash","Save on this device","Сохранить на устройстве"],
["Aylantirishlar","Spins","Вращения"],
["Mustaqil baho","Self-assessment","Самооценка"],
["Bajarildi","Completed","Выполнено"],
["uz-UZ","en-GB","ru-RU"],
["· Xatolar:","· Mistakes:","· Ошибки:"],
["O‘quvchilar yuborgan natijalar faqat shu brauzerda saqlanadi. Ular mustaqil tekshirilmagan.","Submitted results are stored only in this browser and are unverified.","Присланные результаты хранятся только в этом браузере и не проверены."],
["Natijani saqlash","Save result","Сохранить результат"],
["Natija havolasi yoki kodi","Result link or code","Ссылка или код результата"],
["Ko‘rish","View","Посмотреть"],
["Natija saqlandi","Result saved","Результат сохранён"],
["Natijani o‘chirasizmi?","Delete this result?","Удалить результат?"],
["O‘chirildi","Deleted","Удалено"],
["Natija kodi noto‘g‘ri.","Invalid result code.","Неверный код результата."],
["O‘yin havolasi yoki kodi","Game link or code","Ссылка или код игры"],
["Ochish","Open","Открыть"],
["Yoki niGame faylini tanlang","Or select a niGame file","Или выберите файл niGame"],
["O‘yinni saqlash uchun «Nusxani tahrirlash»ni bosing.","Select Edit a copy to save the game.","Чтобы сохранить игру, нажмите «Изменить копию»."],
["Fayl yoki kod noto‘g‘ri.","Invalid file or code.","Неверный файл или код."],
["Havola ochilmadi","Could not open link","Не удалось открыть ссылку"],
["To‘liq havolani tekshiring yoki yangilangan brauzerda oching.","Check the full link or use an up-to-date browser.","Проверьте ссылку или обновите браузер."],
["Yorug‘ rejim","Light mode","Светлая тема"],
["Tungi rejim","Dark mode","Тёмная тема"],
["O‘yin juda katta. «Ulashish» orqali faylni yuklang.","Game too large. Download the file under Share.","Большая игра. Скачайте файл через «Поделиться»."],
["Shablon kodi","Template code","Код шаблона"],
["Shablon havolasi","Template link","Ссылка на шаблон"],
["QR kodda shablon kodi bor. Uni «O‘yinni ochish»ga kiriting.","This QR contains a code. Paste it into Open game.","В QR-коде хранится код шаблона. Вставьте его в «Открыть игру»."],
["Sayt manzilini sozlash","Set website address","Указать адрес сайта"],
["Sayt manzili","Website address","Адрес сайта"],
["niGame bosh sahifa","niGame home","Главная niGame"],
["Har qatorga bitta mavzu, ism yoki topshiriq yozing (2–24)","One topic, name or task per line (2–24)","По одной теме, имени или заданию в строке (2–24)"],
["Olma&#10;Uzum&#10;Anor","Apple&#10;Grape&#10;Pear","Яблоко&#10;Виноград&#10;Груша"],
["Olma = Apple&#10;Anor = Pomegranate","Red = Apple&#10;Yellow = Lemon","Яблоко = Apple&#10;Груша = Pear"],
["Topiladigan sonlar (1–20 ta)","Numbers to find (1–20 entries)","Числа для поиска (от 1 до 20 чисел)"],
["Maydondagi eng katta son (5–999)","Largest number on the board (5–999)","Максимальное число на поле (5–999)"],
["Kamida ikkita takrorlanmaydigan juftlik kiriting.","Enter at least two different pairs.","Введите минимум две разные пары."],
["Savol va javobni kartaning ikki tomoniga kiriting.","Enter the question on the front and the answer on the back.","На одной стороне напишите вопрос, на другой — ответ."],
["Savol va qisqa javob kiriting. Masalan, 2 + 3 = 5.","Enter a question and a short answer. Example: 2 + 3 = 5.","Введите вопрос и короткий ответ. Пример: 2 + 3 = 5."],
["Har bir qatorda ikkita qiymatni = yoki tab bilan ajrating. Har biri 150 belgidan oshmasin.","Separate each pair with = or a tab. Limit each entry to 150 characters.","Разделите пары знаком = или табуляцией. До 150 символов на значение."],
["2–24 ta qator kiriting. Har qator 150 belgidan oshmasin.","Enter 2–24 lines of up to 150 characters each.","Введите 2–24 строки по 150 символов или меньше."],
["Kamida bitta qator kiriting.","Enter at least one row.","Введите хотя бы одну строку."],
["Bir xil kartani turli juftlarda ishlatmang.","Use each card in only one pair.","Не используйте одну карточку в разных парах."],
["Endi mos joyni tanlang.","Now choose the matching space.","Теперь выбери подходящее место."],
["Aylantirish","Spin","Крутить"],
["QR kodni yuklash","Download QR code","Скачать QR-код"],
["QR kod yaratilmadi. Havolani nusxalang.","QR code unavailable. Copy the link.","Не удалось создать QR-код. Скопируйте ссылку."],
["QR kod uchun matn juda uzun.","Too long for a QR code.","Слишком много текста для QR-кода."],
["Bu natija saqlangan.","Result already saved.","Результат уже сохранён."],
["Saqlangan natijalar","Saved results","Сохранённые результаты"],
["QR kod uchun havola juda uzun. Uni nusxalab yuboring.","Link too long for a QR code. Copy it instead.","Ссылка слишком длинная для QR-кода. Скопируйте её."],
["Kamerani QR kodga qarating yoki havolani yuboring.","Scan the QR code or send the link.","Отсканируйте QR-код или отправьте ссылку."],
["Brauzer manzilni saqlay olmadi.","Could not save the address.","Не удалось сохранить адрес."],
["soniya","sec","сек."],
["(ixtiyoriy)","(optional)","(необязательно)"],
["-javob"," • Answer"," • Ответ"],
["-juft"," • Pair"," • Пара"],
["-savol"," • Question"," • Вопрос"],
["-karta"," • Card"," • Карта"],
["O‘zgarishlar saqlanmagan. Chiqasizmi?","Discard unsaved changes?","Выйти без сохранения?"]];
const picker=document.getElementById('language');
// Each language has its own page (/, /ru/, /en/) so search engines can index it.
let lang=document.documentElement.dataset.pageLang||'uz';
if(!['ru','uz','en'].includes(lang))lang='uz';
picker.value=lang;
document.getElementById('create').title=LTitle();
function LTitle(){return lang==='ru'?'Создать игру':lang==='en'?'Create game':'O‘yin yaratish'}
document.getElementById('shortLang').textContent=lang.toUpperCase();
document.documentElement.lang=lang;
picker.onchange=()=>{
  try{localStorage.setItem('niGame.lang',picker.value)}catch{}
  const root=location.pathname.replace(/(?:(?:ru|en)\/)?(?:index\.html)?$/,'');
  location.assign(root+(picker.value==='uz'?'':picker.value+'/'));
};
const L=(uz,en,ru)=>lang==='en'?en:lang==='ru'?ru:uz;
const words=new Map(ui.map(row=>[row[0],L(...row)]));
const keys=[...words.keys()].sort((a,b)=>b.length-a.length);
const pattern=new RegExp(keys.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gu');
// Only static UI strings go through T. Teacher-authored content stays untouched.
const T=s=>lang==='uz'?s:s.replace(pattern,k=>words.get(k));
if(lang!=='uz'){
  document.title=T(document.title);
  for(const el of document.querySelectorAll('body *:not(script,svg,svg *)')){
    for(const n of el.childNodes)if(n.nodeType===3)n.data=T(n.data);
    for(const key of ['title','placeholder','aria-label'])if(el.hasAttribute(key))el.setAttribute(key,T(el.getAttribute(key)));
  }
}
const gradeName=n=>L(n+'-sinf','Grade '+n,n+' класс');
const boolLabel=v=>truth.indexOf(v)===0?L(v,'True','Верно'):L(v,'False','Неверно');
const subjectName=s=>!s?'':L(s,['Math','Language arts','Science','English','Logic'][subjects.indexOf(s)],['Математика','Родной язык','Естествознание','Английский','Логика'][subjects.indexOf(s)]);
const unit=t=>L(unitUZ(t),['questions','pairs','questions','segments','pairs','pairs','numbers','cards','words','questions','tasks'][t],['вопр.','пар','вопр.','сект.','пар','пар','чис.','карт.','сл.','вопр.','зад.'][t]);
if(lang!=='uz'){
 const lines=s=>s.trim().split('\n').map(row=>row.split('|')[lang==='ru'?1:0]);
 formats.splice(0,formats.length,...lines(`
Quiz|Викторина
Match pairs|Найди пару
True or false|Правда или ложь
Spin the wheel|Колесо удачи
Memory cards|Найди по памяти
Drag and drop|Перетаскивание
Hidden numbers|Спрятанные числа
Flashcards|Карточки
Build a word|Составь слово
Type the answer|Введи ответ
Put in order|Расставь по порядку`));
 instructions.splice(0,instructions.length,...lines(`
Choose the correct answer.|Выбери правильный ответ.
Match each item on the left with one on the right.|Подбери к каждому элементу слева пару справа.
Is the statement true or false?|Верно ли утверждение?
Spin and talk about the topic. Each segment appears once.|Крути колесо и расскажи о выпавшей теме. Каждый сектор выпадает один раз.
Turn over two cards at a time to find matching pairs.|Открывай по две карточки и запоминай пары.
Drag each card to its match or tap the two in order.|Перетащи карточку к её паре или нажми на них по очереди.
Find and tap the numbers in the list.|Найди на поле числа из списка и нажми на них.
Think of the answer, then flip the card.|Подумай над ответом и переверни карточку.
Tap the letters in order to spell the word.|Нажимай на буквы по порядку, чтобы собрать слово.
Type your answer and check it.|Введи ответ и проверь его.
Tap the pieces in order. Use ⌫ to undo.|Нажимай на части по порядку. Кнопка ⌫ отменяет выбор.`));
 const titles=lines(`
Find the numbers|Найди числа
Letters and words|Буквы и слова
The natural world|Мир природы
Learn colours|Учим цвета
Continue the pattern|Продолжи узор
Mental maths|Устный счёт
Opposites|Антонимы
Times tables|Таблица умножения
The solar system|Солнечная система
Animal names|Названия животных
Number secrets|Тайны чисел
Parts of speech|Части речи
Tell a story|Придумай историю
Fruit|Фрукты
Animal homes|Кто где живёт?
Find even numbers|Найди чётные числа
Animal world|Мир животных
What grows in the garden?|Что растёт в саду?
Quick calculations|Считаем быстро
Build a sentence|Составь предложение
Smallest to largest|От меньшего к большему
Colourful seasons|Краски времён года
English sentences|Английские предложения
Time in order|Время по порядку
Multiples of three|Числа, кратные трём
Units of measurement|Единицы измерения
Water mysteries|Тайны воды
My classroom|Мой класс
Riddles|Загадки
Which number is missing?|Какого числа не хватает?
Fairy-tale characters|Герои сказок`);
 const reflections=lines(`
Split five objects into two groups. How else could you do it?|Раздели пять предметов на две группы. Как ещё это можно сделать?
Name two more words starting with one of these letters.|Назови ещё два слова на одну из этих букв.
How else could you sort leaves besides colour?|По каким признакам, кроме цвета, можно разделить листья на группы?
Name the colours of three things in your classroom in English.|Назови по-английски цвета трёх предметов в классе.
Invent a pattern. Can a friend guess the rule?|Придумай узор. Сможет ли друг угадать правило?
Find three ways to make 20.|Найди три способа получить 20.
Tell a story using a pair of opposites.|Придумай историю с парой антонимов.
How many ways can you split 24 objects into equal groups?|Сколькими способами можно разложить 24 предмета на равные группы?
What would you use to make a model of the solar system?|Из чего можно сделать модель Солнечной системы?
Describe an animal using English words and gestures.|Опиши животное по-английски и покажи его движениями.
Make up a number riddle for a friend.|Загадай другу загадку о числе.
Use a noun, adjective and verb in one sentence.|Составь предложение с существительным, прилагательным и глаголом.
Can you combine two topics into one story?|Сочини одну историю на две темы.
What other fruit would you add?|Какой ещё фрукт ты добавишь?
What does a bird need to build a nest?|Что нужно птице для постройки гнезда?
How would you find the next three even numbers?|Как найти следующие три чётных числа?
Make an English sentence about an animal.|Составь предложение о животном по-английски.
Make up a riddle about your favourite fruit.|Придумай загадку о любимом фрукте.
Which problem could you solve two different ways?|Какой пример можно решить двумя способами?
Add one word. How does the meaning change?|Добавь одно слово. Как изменился смысл?
Can you say the numbers in reverse order?|Назови числа в обратном порядке.
Draw the same tree in four seasons.|Нарисуй одно дерево в разные времена года.
Make an English sentence about yourself.|Составь предложение о себе по-английски.
Show your day in three pictures.|Покажи свой день в трёх рисунках.
How did you find the next number?|Как ты нашёл следующее число?
Which unit would you use to measure a desk?|В каких единицах измеришь длину парты?
Why does a puddle shrink after rain?|Почему лужа уменьшается после дождя?
Name three things in your bag in English.|Назови по-английски три вещи из портфеля.
Make up a riddle about an object in class.|Придумай загадку о предмете в классе.
Hide a number in a sequence for a friend.|Спрячь число в ряду для друга.
How would you help your character?|Как бы ты помог герою?`);
 // Each row identifies the built-in game, followed by localised question fields.
 const content=lines(`
0;🍎 🍎 🍎 How many apples?;What comes after 5?;What is two plus three?;🍃 🍃 🍃 🍃 How many leaves?;Which number is largest?;How many apples are in an empty basket?;What comes between 4 and 6?;How many gloves are in two pairs?|0;🍎 🍎 🍎 Сколько яблок?;Какое число идёт после 5?;Сколько будет два плюс три?;🍃 🍃 🍃 🍃 Сколько листьев?;Какое число самое большое?;Сколько яблок в пустой корзине?;Какое число между 4 и 6?;Сколько перчаток в двух парах?
1;A~Apple;B~Book;D~Dog;K~Kite;M~Moon;O~Orange|1;А~Арбуз;Б~Белка;Д~Дом;К~Книга;М~Мяч;О~Окно
2;The sun gives us light.;Fish live in trees.;All leaves are always green.;Birds have feathers.;Snow melts in the heat.;Earth is flat.|2;Солнце даёт нам свет.;Рыбы живут на деревьях.;Все листья всегда зелёные.;У птиц есть перья.;В тепле снег тает.;Земля плоская.
6;Big~Small;High~Low;Near~Far;Hot~Cold;Fast~Slow;Heavy~Light|6;Большой~Маленький;Высокий~Низкий;Близко~Далеко;Горячий~Холодный;Быстро~Медленно;Тяжёлый~Лёгкий
8;What is Earth’s natural satellite?~Moon~Mars~Sun~Venus;Which is a star?~Sun~Moon~Earth~Mars;Which planet is closest to the Sun?~Mercury~Venus~Earth~Mars;Which planet is largest?~Jupiter~Uranus~Earth~Mars|8;Какой естественный спутник у Земли?~Луна~Марс~Солнце~Венера;Что из этого звезда?~Солнце~Луна~Земля~Марс;Какая планета ближе всего к Солнцу?~Меркурий~Венера~Земля~Марс;Какая планета самая большая?~Юпитер~Уран~Земля~Марс
9;🦊;🐻;🐢;🐴;🐇;🐑|9;Лиса;Медведь;Черепаха;Лошадь;Кролик;Овца
10;Every even number is divisible by 2.;101 comes directly after 99.;100 is the smallest three-digit number.;7 × 8 = 54;Every odd number is divisible by 3.|10;Все чётные числа делятся на 2.;Сразу после 99 идёт 101.;100 — наименьшее трёхзначное число.;7 × 8 = 54;Все нечётные числа делятся на 3.
11;Which is a noun?~Pencil~Quickly~Seven~Wrote;Which is an adjective?~Happy~Read~Child~Ten;Which word describes an action?~Laughed~Apple~Pretty~Yellow;Which is a number?~Nine~Water~Soft~Flew|11;Где существительное?~Книга~Белый~Семь~Писал;Где прилагательное?~Сладкий~Читал~Ребёнок~Десять;Какое слово обозначает действие?~Смеялся~Яблоко~Красивый~Жёлтый;Где числительное?~Девять~Вода~Мягкий~Летел
12;Magic key;Golden fish;Trip to the Moon;Flying carpet;Secret door;Talking flower|12;Волшебный ключ;Золотая рыбка;Полёт на Луну;Ковёр-самолёт;Тайная дверь;Говорящий цветок
14;🐝 Bee~Hive;🐟 Fish~Water;🐻 Bear~Den;🐦 Bird~Nest|14;🐝 Пчела~Улей;🐟 Рыба~Вода;🐻 Медведь~Берлога;🐦 Птица~Гнездо
17;🍎~apple;🍐~pear;🍇~grapes;🍒~cherry|17;🍎~яблоко;🍐~груша;🍇~виноград;🍒~вишня
19;What season arrived?~Spring arrived.;What did Lola read?~Lola read a book.;What bloomed?~A red flower bloomed.;Where did the children play?~The children played outside.|19;Что наступило?~Наступила весна.;Что прочитала Лола?~Лола прочитала книгу.;Что распустилось?~Распустился красный цветок.;Где играли дети?~Дети играли в саду.
20;Single digits;Even numbers;Odd numbers;Tens|20;Однозначные числа;Чётные числа;Нечётные числа;Десятки
21;Spring;Summer;Autumn;Winter|21;Весна;Лето;Осень;Зима
22;Talk about swimming.;Introduce your pet.;Ask about someone’s home.;Describe a team sport.|22;Я умею плавать.;Это моя собака.;Где ты живёшь?;Мы играем в футбол.
23;Start at dawn~dawn day evening night;Start with the earliest time;Start with Monday~Monday Tuesday Wednesday Thursday Friday Saturday Sunday|23;Начни с утра~утро день вечер ночь;Начни с самого раннего времени;Начни с понедельника~понедельник вторник среда четверг пятница суббота воскресенье
25;1 kilometre~1000 metres;1 metre~100 centimetres;1 hour~60 minutes;1 day~24 hours;1 kilogram~1000 grams|25;1 километр~1000 метров;1 метр~100 сантиметров;1 час~60 минут;1 сутки~24 часа;1 килограмм~1000 граммов
26;Ice is solid water.;Water evaporates only when boiling.;Snow is made of ice crystals.;Water vapour is a gas.;Ice always sinks in water.|26;Лёд — это твёрдое состояние воды.;Вода испаряется только при кипении.;Снег состоит из кристаллов льда.;Водяной пар — это газ.;Лёд всегда тонет в воде.
27;📕;🖊️;A table for studying;📏;🎒|27;Книга;Ручка;Парта;Линейка;Сумка
28;I have teeth but no mouth.~Comb;I open over your head in the rain.~Umbrella;I leave marks and get shorter as you write.~Pencil;My face has numbers and my hands tell time.~Clock|28;Есть зубья, но нет рта.~Расчёска;Я раскрываюсь над головой в дождь.~Зонт;Оставляю след и становлюсь короче, когда ты пишешь.~Карандаш;На циферблате цифры, а стрелки показывают время.~Часы
30;Clever fox;Brave rabbit;Wise owl;Magic fish;Tiny ant;White dove|30;Хитрая лиса;Смелый заяц;Мудрая сова;Волшебная рыбка;Крошечный муравей;Белый голубь`);
 for(const g of games){
   const id=Number(g.id.slice(3));
   g.title=titles[id];g.reflection=reflections[id];
   const row=content.find(s=>s.startsWith(id+';'));
   if(!row)continue;
   row.split(';').slice(1).forEach((entry,i)=>{
     const [text,...options]=entry.split('~');
     const q=g.questions[i];q.text=text;
     if(options.length){q.options=options;q.answer=options[0]}
   });
 }
}
