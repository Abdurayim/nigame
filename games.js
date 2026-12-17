const subjects = ['Matematika','Ona tili','Tabiiy fanlar','Ingliz tili','Mantiq'];
const formats = ['Viktorina','Juftini top','Rost yoki yolg‘on'];
const formatIcons = ['list-checks','puzzle','circle-check'];
const truth = ['Rost','Yolg‘on'];
const games = [];
function game(title,subject,grade,type,art,rows,reflection){
  const questions = rows.map(([text,answer,...rest]) => ({
    text, answer: type===2 ? truth[Number(!answer)] : answer,
    options: type===2 ? truth : [answer,...rest]
  }));
  games.push({id:'lab'+games.length,title,subject:subjects[subject],grade:String(grade),type,art,questions,reflection});
}
game('Raqamlarni top',0,1,0,'123',[
 ['🍎 🍎 🍎  Nechta olma bor?','3','2','4','5'],['5 dan keyin qaysi son keladi?','6','4','7','8'],
 ['Ikki va uch birga nechta bo‘ladi?','5','3','4','6'],['🍃 🍃 🍃 🍃  Nechta barg bor?','4','2','3','5'],
 ['Qaysi son eng katta?','9','6','3','8'],['Bo‘sh savatda nechta olma bor?','0','1','2','3'],
 ['4 bilan 6 orasida qaysi son bor?','5','3','7','2'],['Ikki juft qo‘lqop nechta qo‘lqop?','4','2','6','8']
],'Beshta donani ikki guruhga ajrating. Yana qanday usul bor?');
game('Harf va so‘z',1,1,1,'ABC',[['A','Anor'],['B','Baliq'],['D','Daraxt'],['K','Kitob'],['M','Maktab'],['O','Olma']],'Bitta harfni tanlang. Shu harf bilan boshlanadigan yana ikki so‘z ayting.');
game('Tabiat olami',2,1,2,'globe',[['Quyosh bizga yorug‘lik beradi.',true],['Baliqlar daraxtda yashaydi.',false],['Barcha barglar doim yashil bo‘ladi.',false],['Qushlarning patlari bor.',true],['Qor issiqda eriydi.',true],['Yer tekis shaklda.',false]],'Barglarni rangidan tashqari yana qaysi belgisiga qarab ajratish mumkin?');
game('Ranglarni o‘rganamiz',3,2,1,'RGB',[['🔴','Red'],['🟡','Yellow'],['🟢','Green'],['🔵','Blue'],['🟣','Purple'],['🟠','Orange']],'Sinfingizdagi uchta buyumning rangini inglizcha ayting.');
game('Naqshni davom ettir',4,1,0,'shapes',[['🔵 🟡 🔵 🟡 …','🔵','🟡','🟢','🔴'],['1, 2, 1, 2, …','1','2','3','4'],['🍎 🍎 🍐 🍎 🍎 …','🍐','🍎','🍓','🍋'],['2, 4, 6, …','8','9','7','5'],['⭐ 🌙 🌙 ⭐ …','🌙','⭐','☀️','☁️']],'Yangi naqsh tuzing. Sherigingiz uning qoidasini topa oladimi?');
game('Tezkor hisob',0,2,0,'+−=',[['13 + 7','20','19','21','18'],['24 − 9','15','16','17','14'],['18 + 14','32','33','34','22'],['55 − 12','43','33','44','42'],['9 + 8','17','18','16','19']],'20 ni hosil qilishning uchta yo‘lini toping.');
game('Qarama-qarshi so‘zlar',1,2,1,'Aa',[['Katta','Kichik'],['Baland','Past'],['Yaqin','Uzoq'],['Issiq','Sovuq'],['Tez','Sekin'],['Og‘ir','Yengil']],'Bir juft so‘zdan foydalanib kichik hikoya tuzing.');
game('Ko‘paytirish jadvali',0,3,1,'×÷',[['6 × 4','24'],['7 × 5','35'],['8 × 4','32'],['9 × 6','54'],['8 × 7','56'],['9 × 9','81']],'24 ta donani teng guruhlarga necha usulda bo‘la olasiz?');
game('Quyosh tizimi',2,4,0,'globe',[['Yerning tabiiy yo‘ldoshi qaysi?','Oy','Mars','Quyosh','Venera'],['Qaysi biri yulduz?','Quyosh','Oy','Yer','Mars'],['Quyoshga eng yaqin sayyora qaysi?','Merkuriy','Venera','Yer','Mars'],['Qaysi sayyora eng katta?','Yupiter','Uran','Yer','Mars']],'Quyosh tizimining modelini sinfdagi qaysi buyumlar yordamida tuzgan bo‘lardingiz?');
game('Hayvonlar nomi',3,3,1,'ABC',[['Tulki','Fox'],['Ayiq','Bear'],['Toshbaqa','Turtle'],['Ot','Horse'],['Quyon','Rabbit'],['Qo‘y','Sheep']],'Bir hayvonni inglizcha so‘zlar va harakatlar bilan tasvirlang.');
game('Sonlar siri',4,4,2,'123',[['Har bir juft son 2 ga bo‘linadi.',true],['99 dan keyin 101 keladi.',false],['Eng kichik uch xonali son 100.',true],['7 × 8 = 54',false],['Har bir toq son 3 ga bo‘linadi.',false]],'Sherigingizga son haqida topishmoq ayting.');
game('So‘z turkumlari',1,4,0,'ABC',[['Qaysi so‘z ot?','Kitob','Oq','Yetti','Yozdi'],['Qaysi so‘z sifat?','Shirin','O‘qidi','Bola','O‘n'],['Qaysi so‘z harakatni bildiradi?','Kuldi','Olma','Chiroyli','Sariq'],['Qaysi so‘z son?','To‘qqiz','Suv','Yumshoq','Uchdi']],'Bitta ot, sifat va fe’l qatnashgan gap tuzing.');
function artwork(g){
  const kind=subjects.indexOf(g.subject);
  const art=g.art||['123','ABC','globe','Aa','shapes'][kind];
  const bg=['#a4ebd5','#ffd2aa','#a9ddff','#f4c2e4','#cfbfff'][kind];
  const ink='#29233d';
  const colors=['#ff787e','#ffda48','#8e79fa'];
  const face='<g fill="'+ink+'" stroke="none"><ellipse cx="-14" cy="0" rx="4" ry="7"/><ellipse cx="14" cy="0" rx="4" ry="7"/></g><path d="M-7 8q7 10 14 0" fill="none"/>';
  const globe='<g transform="translate(191 100) rotate(9)"><circle r="65" fill="#4eaaff"/><path fill="#76df85" d="M-55-35Q-35-68-4-65L-14-48-7-36-30-25-24-10-37 0-24 17-3 19 6 29-6 46-12 62Q-33 56-34 32L-48 15-57 3-63-15ZM25-59Q52-49 62-19L45-25 34-17 15-32 29-42ZM65 1Q64 40 29 58L18 42 30 25 40 22 44 8Z"/><path d="M-42-31q8-12 19-16" stroke="white" stroke-width="6" fill="none"/><g transform="translate(0 1) scale(1.25)">'+face+'</g><path d="M-34 10h7m54 0h7" stroke="#ff9ca9" stroke-width="7"/></g>';
  const shapes='<g transform="translate(126 106) rotate(-14)"><rect x="-40" y="-40" width="80" height="80" rx="13" fill="#ff8980"/>'+face+'</g><g transform="translate(247 106) rotate(14)"><circle r="43" fill="#68d6bc"/>'+face+'</g><g transform="translate(188 89)"><path d="M-51 42L0-55 51 42Z" fill="#ffdc55"/>'+face+'</g>';
  const letters=Array.from(art).map((letter,i)=>{
    const offset=i-(art.length-1)/2;
    return '<g transform="translate('+(190+offset*77)+' '+(138+Math.abs(offset)*9)+') rotate('+(offset*14)+')"><text text-anchor="middle" font-size="118" font-weight="1000" paint-order="stroke" stroke-width="9" y="5" fill="'+ink+'">'+letter+'</text><text text-anchor="middle" font-size="118" font-weight="1000" paint-order="stroke" stroke-width="7" fill="'+colors[i]+'">'+letter+'</text></g>';
  }).join('');
  return '<div class="art" style="background:'+bg+'"><svg viewBox="0 0 380 184" aria-hidden="true" stroke="'+ink+'" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><g fill="none" stroke-width="3"><path d="M38 86l14 6m-4-10-6 15M316 128l12 12m-12 0 12-12" opacity=".55"/><path d="M63 145l6-11 7 11 8-11M287 42l6-9 6 9 6-9" stroke="#fff" stroke-width="5"/><path d="M170 26l-4-10m17 8 3-10m13 12 7-9" stroke="white" stroke-width="4"/></g><path fill="#ffdd48" d="M311 60l5 12 12 4-12 4-5 12-4-12-12-4 12-4Z"/><path fill="white" stroke-width="2.5" d="M92 47l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/><circle cx="277" cy="159" r="5" fill="#ff8faa" stroke="none"/>'+(specialArt(g.type)|| (art==='globe'?globe:art==='shapes'?shapes:letters))+'</svg></div>';
}

formats.push('Omad charxpalagi','Xotira kartalari','Sudrab joyla','Yashirin sonlar');
formatIcons.push('rotate-ccw','copy','maximize','search');
game('Hikoya to‘qi',1,2,3,'ABC',['Sehrli kalit','Oltin baliq','Oyga sayohat','Uchar gilam','Sirli eshik','Gapirgan gul'].map(t=>[t]),'Ikki mavzuni birlashtirib, yangi hikoya tuza olasizmi?');
game('Mevalar',3,1,4,'Aa',[['🍎','Apple'],['🍇','Grapes'],['🍒','Cherries'],['🍋','Lemon'],['🍌','Banana'],['🍐','Pear']],'Qaysi mevani yana qo‘shgan bo‘lardingiz?');
game('Kim qayerda yashaydi?',2,1,5,'globe',[['🐝 Asalari','Asalari uyasi'],['🐟 Baliq','Suv'],['🐻 Ayiq','In'],['🐦 Qush','Uya']],'Qushga uya qurish uchun nimalar kerak?');
game('Juft sonlarni top',0,1,6,'246',['2','4','6','8','10'].map(t=>[t]),'Keyingi uchta juft sonni qanday topasiz?');
games.at(-1).limit=10;
games.unshift(...games.splice(-4));
const instructions=['To‘g‘ri javobni tanlang.','Chap va o‘ng ustundagi mos juftlarni toping.','Gap rostmi yoki yolg‘onmi?','Charxpalakni aylantiring. Tushgan mavzu bo‘yicha gapiring. Har bir bo‘lak bir marta tushadi.','Ikkita kartani oching va mos juftlarni eslab qoling.','Chapdagi kartani o‘ngdagi mos joyga sudrang yoki ikkalasini ketma-ket bosing.','Ko‘rsatilgan sonlarni maydondan topib bosing.'];
const unitUZ=t=>['savol','juft','savol','bo‘lak','juft','juft','son','karta','so‘z','savol','qator'][t];
const isPair=t=>[1,4,5,7,8,9,10].includes(+t);
const palette=['#ff938e','#ffda60','#75e2bb','#85cdff','#beacff','#ffaaca','#ffc07a','#88e3e7'];
function specialArt(type){
  const card=(x,a,c,v)=>`<g transform="translate(${x} 101) rotate(${a})"><rect x="-41" y="-54" width="82" height="110" rx="13" fill="${c}"/><text text-anchor="middle" font-size="74" y="27" fill="white" font-weight="1000">${v}</text></g>`;
  switch(type){
    case 3:return '<g transform="translate(190 99)"><circle r="73" fill="white"/>'+palette.map((c,i)=>`<path transform="rotate(${45*i})" d="M0 0L-25-60A65 65 0 0 1 25-60Z" fill="${c}"/>`).join('')+'<circle r="16" fill="white"/><path d="M-12-81H12L0-51Z" fill="#ff665a"/></g>';
    case 4:return card(151,-15,'#8155ea','?')+card(227,12,'#ff797d','♥');
    case 5:return '<rect x="205" y="59" width="86" height="86" rx="19" stroke-dasharray="8 8" fill="#ffffff88"/><path d="M175 98h59m-12-12 12 12-12 12" fill="none"/><rect x="90" y="54" width="86" height="86" rx="19" transform="rotate(-9 133 97)" fill="#ffda60"/><path d="M139 98l13 66 12-20 16 20 11-9-16-20 21-5Z" fill="white"/>';
    case 6:return '<g fill="#fff" font-weight="1000" text-anchor="middle" font-size="74"><text x="110" y="131" fill="#ffda60">2</text><text x="269" y="104" fill="#ff938e">8</text><path d="M218 124l37 36" stroke-width="19"/><path d="M218 124l37 36" stroke="#8854ec" stroke-width="12"/><circle cx="183" cy="91" r="51" fill="#fff" stroke-width="6"/><text x="183" y="116" fill="#75e2bb">6</text></g>';
  }
}

formats.push('Bilim kartalari','So‘z tuz','Javobni yoz');
formatIcons.push('book-open','languages','pencil');
instructions.push('Javobni o‘ylang, so‘ng kartani ag‘daring.','Harflarni tartib bilan bosib so‘z tuzing.','Javobni yozing va tekshiring.');
game('Hayvonlar olami',3,2,7,'Aa',[['🐘','Elephant'],['🦁','Lion'],['🐯','Tiger'],['🐰','Rabbit'],['🐸','Frog']],'Qaysi hayvon haqida inglizcha gap tuza olasiz?');
game('Bog‘da nima o‘sadi?',1,1,8,'ABC',[['🍎','olma'],['🍐','nok'],['🍇','uzum'],['🍒','gilos']],'Sevimli mevangiz haqida topishmoq ayting.');
game('Tez hisobla',0,2,9,'7+5',[['15 + 7','22'],['32 − 4','28'],['24 + 9','33'],['40 − 15','25']],'Qaysi misolni ikki xil usulda yechdingiz?');
games.splice(4,0,...games.splice(-3));

formats.push('Tartibga sol');
formatIcons.push('list-checks');
instructions.push('Bo‘laklarni to‘g‘ri tartibda bosing. Oxirgi tanlovni ⌫ bilan bekor qilishingiz mumkin.');
const validSequence=s=>s.trim().split(/\s+/).length>=2&&s.trim().split(/\s+/).length<=16;
game('So‘zlardan gap tuz',1,2,10,'Aa',[
 ['Nima? Nima qildi?','Bahor keldi.'],['Kim? Nimani? Nima qildi?','Lola kitobni o‘qidi.'],['Qanday? Nima? Nima qildi?','Qizil gul ochildi.'],['Kimlar? Qayerda? Nima qilishdi?','Bolalar bog‘da o‘ynashdi.']
],'Gapga yana bitta so‘z qo‘shsangiz, ma’nosi qanday o‘zgaradi?');
game('Kichikdan kattaga',0,1,10,'123',[['Bir xonali sonlar','1 3 5 8'],['Juft sonlar','2 4 6 8 10'],['Toq sonlar','3 5 7 9'],['O‘nliklar','10 20 30 40']],'Sonlarni kamayish tartibida ayta olasizmi?');
game('Rangli fasllar',2,1,4,'globe',[['Bahor','🌷'],['Yoz','🏖️'],['Kuz','🍂'],['Qish','☃️']],'Bir xil daraxt to‘rt faslda qanday ko‘rinadi?');
game('English sentences',3,3,10,'ABC',[['Men suza olaman.','I can swim.'],['Bu mening itim.','This is my dog.'],['Siz qayerda yashaysiz?','Where do you live?'],['Biz futbol o‘ynaymiz.','We play football.']],'O‘zingiz haqingizda inglizcha gap tuzing.');
game('Bir kun ichida',4,2,10,'123',[['Tongdan boshlang','tong kun kech tun'],['Eng erta vaqtdan boshlang','07:00 10:30 12:00 18:15'],['Dushanbadan boshlang','dushanba seshanba chorshanba payshanba juma shanba yakshanba']],'Bir kuningizni uchta rasm bilan qanday ko‘rsatasiz?');
game('Uchga karrali sonlar',0,3,6,'369',['3','6','9','12','15','18','21','24','27','30'].map(t=>[t]),'Keyingi sonni qanday aniqladingiz?');
games.at(-1).limit=30;
game('O‘lchov birliklari',0,4,5,'123',[['1 kilometr','1000 metr'],['1 metr','100 santimetr'],['1 soat','60 daqiqa'],['1 sutka','24 soat'],['1 kilogramm','1000 gramm']],'Stol uzunligini qaysi birlikda o‘lchaysiz?');
game('Suvning sirlari',2,3,2,'globe',[['Muz suvning qattiq holatidir.',true],['Suv faqat qaynaganda bug‘lanadi.',false],['Qor muz kristallaridan iborat.',true],['Suv bug‘i gaz holatidadir.',true],['Muz suvda doim cho‘kadi.',false]],'Yomg‘irdan keyin ko‘lmak nega kichrayadi?');
game('Mening sinfim',3,2,8,'ABC',[['Kitob','book'],['Ruchka','pen'],['Parta','desk'],['Chizg‘ich','ruler'],['Sumka','bag']],'Sumkangizdagi uch buyumni inglizcha ayting.');
game('Topishmoqlar',1,3,7,'Aa',[['Tishi bor, og‘zi yo‘q.','Taroq'],['Yomg‘ir yog‘sa, boshim uzra ochiladi.','Soyabon'],['Izim qoladi, yozgan sari qisqaraman.','Qalam'],['Yuzimda raqamlar, qo‘llarim vaqtni ko‘rsatar.','Soat']],'Sinfdagi bir buyum haqida topishmoq tuzing.');
game('Qaysi son yetishmaydi?',4,4,9,'1?3',[['2, 4, 8, …, 32','16'],['81, 72, …, 54, 45','63'],['1, 4, 9, …, 25','16'],['1, 1, 2, 3, 5, …, 13','8']],'O‘zingiz ham bitta sonni yashirib, do‘stingizga qator tuzing.');
game('Ertak qahramonlari',1,1,3,'Aa',['Ayyor tulki','Jasur quyon','Dono boyqush','Sehrli baliq','Mitti chumoli','Oq kaptar'].map(t=>[t]),'Qahramoningizga qanday yordam berardingiz?');
games.splice(7,0,...games.splice(-12));
