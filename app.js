'use strict';
const $ = selector => document.querySelector(selector);
const modal = $('#modal');
const icon = name => icons[name];
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
for (const el of document.querySelectorAll('[data-icon]')) el.outerHTML=icon(el.dataset.icon);
let page='all', subject='', timer, storageAvailable=true;
let library={mine:[],saved:[]};
try {
  library=JSON.parse(localStorage.getItem('oyinlab1'))||library;
} catch {storageAvailable=false}
const allGames=()=>[...library.mine,...games];
function toast(message){
  clearTimeout(timer);
  $('#toast').textContent=message;
  timer=setTimeout(()=>$('#toast').textContent='',3100);
}
function save(message){
  try{
    localStorage.setItem('oyinlab1',JSON.stringify(library));
    storageAvailable=true;
  }catch{storageAvailable=false}
  toast(storageAvailable?message:T('Brauzer saqlashga ruxsat bermadi. O‘zgarishlar faqat shu oynada qoladi.'));
  render();
}
const option=(value,label,current)=>'<option value="'+value+'" '+(value===current?'selected':'')+'>'+label+'</option>';
const grades=['1','2','3','4'];
let displayLimit=24;
$('#more').onclick=()=>{displayLimit+=24;render()};
$('#formatFilter').innerHTML+=formats.map((v,i)=>option(String(i),v)).join('');
$('#formatFilter').onchange=()=>{displayLimit=24;render()};
$('#grade').innerHTML+=grades.map(n=>option(n,gradeName(n))).join('');
function navigate(next){
  page=next;subject='';displayLimit=24;$('#formatFilter').value='';
  $('#search').value=$('#grade').value='';
  render();
  window.scrollTo(0,0);
}
for(const btn of document.querySelectorAll('[data-page]')) btn.onclick=()=>navigate(btn.dataset.page);
$('#search').oninput=render;
$('#grade').onchange=render;
const normalize=s=>s.toLowerCase().replace(/[‘’ʻʼ'`]/g,'').trim();
function filtered(){
  return allGames().filter(g=>(page==='all'||(page==='mine'?library.mine.includes(g):library.saved.includes(g.id)))&&
    (!$('#formatFilter').value||String(g.type)===$('#formatFilter').value)&&(!subject||g.subject===subject)&&(!$('#grade').value||g.grade===$('#grade').value)&&
    normalize(g.title+' '+subjectName(g.subject)+' '+formats[g.type]).includes(normalize($('#search').value)));
}
function render(){
  $('#hero').hidden=page!=='all';
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  $('#heading').textContent={all:T('Tayyor o‘yinlar'),mine:T('Mening o‘yinlarim'),saved:T('Saqlanganlar')}[page];
  $('#subjects').innerHTML=['',...subjects].map(s=>'<button aria-pressed="'+(s===subject)+'" class="'+(s===subject?'active':'')+'">'+(subjectName(s)||T('Barchasi'))+'</button>').join('');
  Array.from($('#subjects').children).forEach((b,i)=>b.onclick=()=>{subject=subjects[i-1]||'';render()});
  const list=filtered();
  $('#more').hidden=list.length<=displayLimit;
  $('#cards').innerHTML=list.slice(0,displayLimit).map(g=>{
    const marked=library.saved.includes(g.id);
    return '<article class="card">'+artwork(g)+'<span class="badge">'+icon(formatIcons[g.type])+formats[g.type]+'</span>'+
      '<button class="save '+(marked?'on':'')+'" aria-pressed="'+marked+T('" aria-label="Saqlash">')+icon('bookmark')+'</button>'+
      T('<button class="edit" title="Tahrirlash" aria-label="Tahrirlash">')+icon('pencil')+'</button>'+
      '<div class="info"><div><h3>'+esc(g.title)+'</h3><div class="meta">'+gradeName(g.grade)+' · '+subjectName(g.subject)+' · '+g.questions.length+' '+unit(g.type)+'</div></div>'+
      '<button class="round play" aria-label="'+esc(g.title)+'">'+icon('play')+'</button></div></article>';
  }).join('');
  Array.from($('#cards').children).forEach((card,i)=>{
    const g=list[i];
    card.querySelector('.play').onclick=()=>preview(g);
    card.querySelector('.edit').onclick=()=>editor(g);
    card.querySelector('.save').onclick=()=>{
      const saved=library.saved.includes(g.id);
      library.saved=saved?library.saved.filter(id=>id!==g.id):[...library.saved,g.id];
      save(saved?T('Saqlanganlardan olib tashlandi'):T('O‘yin saqlandi'));
    };
  });
  if(!list.length){
    const narrowed=$('#formatFilter').value||subject||$('#grade').value||$('#search').value;
    $('#cards').innerHTML='<div class="empty"><h3>'+(narrowed?T('Mos o‘yin topilmadi'):page==='mine'?T('Birinchi o‘yiningizni yarating'):T('Hozircha saqlangan o‘yin yo‘q'))+'</h3><p>'+(narrowed?T('Boshqa nom yoki fanni sinab ko‘ring.'):T('Tayyor o‘yinni tanlang va xatcho‘pni bosing yoki o‘zingizga moslab tahrirlang.'))+'</p><button class="primary">'+(narrowed?T('Filtrlarni tozalash'):T('O‘yinlarni ko‘rish'))+'</button></div>';
    $('.empty button').onclick=()=>navigate(narrowed?page:'all');
  }
}
function show(title,content,game=false){
  modal.className=game?'game':'';
  modal.innerHTML='<div class="line"><h2 id="dialogTitle">'+esc(title)+T('</h2><button class="round close" aria-label="Yopish">')+icon('x')+'</button></div>'+content;
  modal.oncancel=null;$('.close').onclick=()=>modal.requestClose?modal.requestClose():modal.close();
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
}
$('#help').onclick=()=>show(T('Qanday foydalaniladi?'), T('<p>O‘yin kartasini oching. Havolani nusxalang yoki QR kodni ko‘rsating.</p><p>O‘quvchi natijasini o‘zi yuboradi. Uni Natijalar bo‘limida saqlang.</p><p>O‘yinlar shu brauzerda saqlanadi. Nusxa olish uchun Ulashish tugmasini bosing.</p><p>Olimova Nigora Safar qizi · AIST · 1-A</p>'));
$('#random').onclick=()=>{
  const list=filtered();
  if(list.length)preview(list[Math.floor(Math.random()*list.length)]);
  else toast(T('Tanlangan filtrlar bo‘yicha o‘yin topilmadi.'));
};
function preview(g){
  const mine=library.mine.includes(g);
  show(g.title,'<div class="stage"><p>'+formats[g.type]+' · '+gradeName(g.grade)+' · '+subjectName(g.subject)+' · '+g.questions.length+' '+unit(g.type)+'</p>'+artwork(g)+'<p>'+esc(g.task||instructions[g.type])+'</p><div class="actions"><button class="primary" id="go">'+icon('play')+T('Boshlash</button><button class="soft" id="modify">')+icon('pencil')+(mine?T('Tahrirlash'):T('Nusxani tahrirlash'))+'</button>'+(mine?T('<button class="danger" id="remove">O‘chirish</button>'):'')+'</div></div>');
  $('#go').insertAdjacentHTML('afterend','<button class="soft" id="share">'+icon('upload')+T('Ulashish</button>'));
  templateLink(g);
  $('#share').onclick=()=>shareGame(g);
  $('#go').onclick=()=>start(g);
  $('#modify').onclick=()=>editor(g);
  if(mine)$('#remove').onclick=()=>{
    if(!confirm(T('Bu o‘yinni o‘chirasizmi?')))return;
    library.mine=library.mine.filter(item=>item.id!==g.id);
    library.saved=library.saved.filter(id=>id!==g.id);
    modal.close();save(T('O‘yin o‘chirildi'));
  };
}
$('#create').onclick=()=>editor();
function editor(g){
  const mine=library.mine.includes(g);
  const selectField=(name,label,options,current)=>'<label class="field">'+label+'<select name="'+name+'">'+options.map((s,i)=>option(String(i),s,String(current))).join('')+'</select></label>';
  show(mine?T('O‘yinni tahrirlash'):T('O‘yin yaratish'),T('<form id="builder"><label class="field">O‘yin nomi<input name="title" maxlength="70" placeholder="Masalan, Raqamlarni top" required value="')+esc(g?.title||'')+'"></label><div class="line">'+selectField('subject',T('Fan'),subjects.map(subjectName),subjects.indexOf(g?.subject))+selectField('grade',T('Sinf'),grades.map(gradeName),grades.indexOf(g?.grade))+'</div>'+selectField('type',T('O‘yin turi'),formats,g?.type||0)+T('<p id="hint"></p><details id="bulk" hidden><summary>Juftlarni ro‘yxatdan kiritish</summary><p>Har bir qatorga bitta juft yozing. Ikki ustunni jadvaldan ham ko‘chirish mumkin.</p><textarea id="pairs" aria-label="Juftlar ro‘yxati" placeholder="Olma = Apple&#10;Anor = Pomegranate"></textarea><button class="soft" type="button" id="paste">Ro‘yxatni qo‘shish</button><p role="alert" id="warning"></p></details><div id="rows"></div><button type="button" class="soft" id="add"></button><label class="field">O‘yin oxiridagi ijodiy savol (ixtiyoriy)<input name="reflection" maxlength="200" value="')+esc(g?.reflection||'')+T('" placeholder="Yana qanday yo‘l bilan yechish mumkin?"></label><p role="alert" id="error"></p><div class="actions"><button class="primary">Saqlash</button><button class="soft" value="play">Saqlash va o‘ynash</button></div></form>'));
  const form=$('#builder'), rows=$('#rows'), typeField=form.elements.type;
  let dirty=false;
  form.oninput=()=>dirty=true;
  form.addEventListener('click',e=>{if(e.target.closest('#add,#paste,.row button'))dirty=true});
  const discard=()=>!dirty||confirm(T('O‘zgarishlar saqlanmagan. Chiqasizmi?'));
  window.onbeforeunload=e=>{if(dirty&&modal.open&&form.isConnected){e.preventDefault();e.returnValue=''}};
  modal.addEventListener('close',()=>{window.onbeforeunload=null},{once:true});
  modal.oncancel=e=>{if(!discard())e.preventDefault()};
  $('.close').onclick=()=>{if(discard())modal.close()};
  let count=0;
  function renumber(){
    Array.from(rows.children).forEach((r,i)=>r.querySelector('b').textContent=(i+1)+(isPair(typeField.value)?T('-juft'):T('-savol')));
  }
  function add(q){
    const type=Number(typeField.value);
    const div=document.createElement('div');
    div.className='row';
    const field=(label,value,required=true)=>'<input type="text" aria-label="'+label+'" placeholder="'+label+'" maxlength="150" '+(required?'required':'')+' value="'+esc(value||'')+'">';
    const options=type===2?truth:q?.options||[];
    count++;
    let body=field(type>=7?[T('Old tomoni'),T('Ishora'),T('Savol yoki bo‘sh joyli gap'),T('Topshiriq')][type-7]:type===5?T('Sudraladigan karta'):isPair(type)?T('Chap tomon'):T('Savol'),q?.text);
    if(isPair(type))body+=field(type>=7?[T('Orqa tomoni'),T('So‘z'),T('Javob'),T('To‘g‘ri tartib')][type-7]:type===5?T('Mos joy'):T('O‘ng tomon'),q?.answer);
    else for(let i=0;i<(type===2?2:4);i++){
      body+='<div class="option"><input type="radio" aria-label="'+(i+1)+T('-javob to‘g‘ri" name="right')+count+'" '+((q?options[i]===q.answer:i===0)?'checked':'')+'>'+(type===2?boolLabel(truth[i]):field((i+1)+T('-javob')+(i>1?T(' (ixtiyoriy)'):''),options[i],i<2))+'</div>';
    }
    div.innerHTML=T('<div class="line"><b></b><button type="button" aria-label="Qatorni o‘chirish" class="round">')+icon('trash-2')+'</button></div>'+body;
    div.querySelector('button').onclick=()=>{div.remove();renumber()};
    rows.append(div);renumber();
  }
  rows.insertAdjacentHTML('beforebegin',`${T("\n    <div id=\"wheelSettings\"><label class=\"field\">Har qatorga bitta mavzu, ism yoki topshiriq yozing (2–24)\n    <textarea id=\"prompts\" rows=\"6\" placeholder=\"Olma&#10;Uzum&#10;Anor\"></textarea></label>\n    <label class=\"field\">Ko‘rsatma<input id=\"task\" maxlength=\"160\" placeholder=\"Tushgan so‘z bilan gap tuzing.\"></label></div>\n    <div id=\"numberSettings\"><label class=\"field\">Topiladigan sonlar (1–20 ta)\n    <textarea id=\"targets\" placeholder=\"2, 4, 6, 8, 10\"></textarea></label>\n    <label class=\"field\">Maydondagi eng katta son (5–999)<input id=\"limit\" type=\"number\" min=\"5\" max=\"999\"></label></div>")}`);
  $('#prompts').value=g?.type===3?g.questions.map(q=>q.text).join('\n'):'';
  $('#task').value=g?.task||'';
  $('#targets').value=g?.type===6?g.questions.map(q=>q.text).join(', '):'';
  $('#limit').value=g?.limit||20;
  function setup(){
    const t=+typeField.value, pairs=isPair(t);
    $('#wheelSettings').hidden=t!==3;
    $('#numberSettings').hidden=$('#limit').disabled=t!==6;
    $('#add').hidden=t===3||t===6;
    $('#bulk').hidden=!pairs;
    rows.innerHTML='';
    if(t===3||t===6){
      $('#hint').textContent=t===3?T('Har bir bo‘lak bir martadan tushadi. Uzun matnlar raqam bilan ko‘rsatiladi.'):T('0 dan boshlab butun sonlarni vergul yoki bo‘shliq bilan ajrating. Qolgan sonlar tasodifiy tanlanadi.');
      return;
    }
    $('#bulk').hidden=!pairs;
    rows.innerHTML='';
    $('#hint').textContent=pairs?T('Kamida ikkita takrorlanmaydigan juftlik kiriting.'):T('To‘g‘ri javob yonidagi doirachani belgilang.');
    if(t>=7)$('#hint').textContent=[T('Savol va javobni kartaning ikki tomoniga kiriting.'),T('Ishora va 2–20 harfli so‘z kiriting. Masalan, Meva = olma.'),T('Savol va qisqa javob kiriting. Masalan, 2 + 3 = 5.'),T('Topshiriqni va 2–16 ta so‘z yoki sonni to‘g‘ri tartibda, bo‘shliq bilan ajratib yozing.')][t-7];
    $('#add').innerHTML=icon('plus')+(pairs?T('Juft qo‘shish'):T('Savol qo‘shish'));
    if(g&&Number(typeField.value)===g.type)g.questions.forEach(add);
    else {add();if(pairs&&t<7)add()}
  }
  $('#paste').onclick=()=>{
    const pairs=$('#pairs').value.trim().split(/\r?\n/).filter(line=>line.trim()).map(line=>(line.includes('\t')?line.split('\t'):line.split(/=(?=[^=]*$)/)).map(s=>s.trim()));
    if(!pairs.length||pairs.some(pair=>pair.length!==2||pair.some(v=>!v||v.length>150))){
      $('#warning').textContent=T('Har bir qatorda ikkita qiymatni = yoki tab bilan ajrating. Har biri 150 belgidan oshmasin.');
      return;
    }
    for(const row of [...rows.children]){
      if(Array.from(row.querySelectorAll('input')).every(input=>!input.value.trim()))row.remove();
    }
    pairs.forEach(([text,answer])=>add({text,answer,options:[answer]}));
    $('#pairs').value='';
    $('#warning').textContent='';
    $('#bulk').open=false;
  };
  const drafts={};
  let previous=typeField.value;
  typeField.onchange=()=>{
    drafts[previous]=Array.from(rows.children);
    previous=typeField.value;
    setup();
    if(drafts[previous])rows.replaceChildren(...drafts[previous]);
    $('#error').textContent='';
  };
  $('#add').onclick=()=>{add();rows.lastChild.querySelector('input').focus()};
  setup();
  form.onsubmit=e=>{
    e.preventDefault();
    const type=Number(typeField.value);
    const fail=msg=>{$('#error').textContent=msg;$('#error').scrollIntoView({block:'nearest'})};
    const title=form.elements.title.value.trim();
    if(!title)return fail(T('O‘yin nomini kiriting.'));
    const questions=[];
    for(const row of rows.children){
      const [text,...values]=Array.from(row.querySelectorAll('input[type=text]'),el=>el.value.trim());
      const options=type===2?truth:values;
      const choice=isPair(type)?0:Array.from(row.querySelectorAll('input[type=radio]')).findIndex(v=>v.checked);
      const answer=options[choice];
      const filled=options.filter(Boolean);
      if(!text||!answer||filled.length<(isPair(type)?1:2)||new Set(filled.map(normalize)).size!==filled.length)return fail(T('Har bir qatorni to‘ldiring va javoblarni takrorlamang. To‘g‘ri javobni belgilang.'));
      questions.push({text,answer,options:filled});
    }
    if(type===3){
      const labels=$('#prompts').value.split(/\n/).map(s=>s.trim()).filter(Boolean);
      if(labels.length<2||labels.length>24||labels.some(t=>t.length>150))return fail(T('2–24 ta qator kiriting. Har qator 150 belgidan oshmasin.'));
      labels.forEach(text=>questions.push({text}));
    }else if(type===6){
      const targets=$('#targets').value.split(/[,;\s]+/).filter(Boolean);
      const limit=Number($('#limit').value);
      if(!limit||!targets.length||targets.length>20||targets.length>limit||targets.some(t=>!/^\d+$/.test(t)||+t>limit)||new Set(targets.map(Number)).size!==targets.length)return fail(T('1–20 ta turli son kiriting. Belgilangan chegaradan oshmang va kamida bitta chalg‘ituvchi son uchun joy qoldiring.'));
      targets.forEach(t=>questions.push({text:String(+t)}));
    }else if(type>=7){
      if(!questions.length)return fail(T('Kamida bitta qator kiriting.'));
      if(type===10&&questions.some(q=>!validSequence(q.answer)))return fail(T('Har bir qatorda 2–16 ta so‘z yoki son bo‘lsin.'));
      if(type===8&&questions.some(q=>!validWord(q.answer)))return fail(T('Har bir so‘z 2–20 harfdan iborat bo‘lsin. Bo‘sh joy ishlatmang.'));
    }else if(isPair(type)){
      if(type===4){
        const seen=new Set();
        for(const q of questions){
          const labels=new Set([normalize(q.text),normalize(q.answer)]);
          for(const label of labels){
            if(seen.has(label))return fail(T('Bir xil kartani turli juftlarda ishlatmang.'));
            seen.add(label);
          }
        }
      }
      if(questions.length<2||['answer','text'].some(key=>new Set(questions.map(q=>normalize(q[key]))).size<questions.length))return fail(T('Kamida ikki juft kiriting. Har bir ustundagi so‘zlar turlicha bo‘lsin.'));
    }else if(!questions.length)return fail(T('Kamida bitta savol qo‘shing.'));
    if(questions.length>500)return fail(T('Bitta o‘yinga 500 tagacha qator kiriting.'));
    const data={id:mine?g.id:'user'+Date.now(),title,type,grade:grades[form.elements.grade.value],subject:subjects[form.elements.subject.value],questions,reflection:form.elements.reflection.value.trim()};
    if(type===6)data.limit=+$('#limit').value;
    if(type===3)data.task=$('#task').value.trim();
    if(mine)library.mine[library.mine.indexOf(g)]=data;
    else library.mine.unshift(data);
    dirty=false;modal.close();navigate('mine');save(T('O‘yin saqlandi'));
    if(e.submitter?.value==='play')start(data);
  };
}
function shuffle(items){
  const result=[...items];
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
function start(g){
  playStarted=Date.now();
  if(g.type>=7)return practice(g);
  if(g.type>=3)return activity(g);
  const questions=shuffle(g.questions);
  let done=0,score=0,errors=0;
  const progress=()=>'<progress value="'+done+'" max="'+questions.length+'"></progress>';
  function finish(){
    show(T('O‘yin yakunlandi'),'<div class="stage"><img width="200" src="star.svg" alt=""><div class="result">'+(g.type===1?done:score)+' / '+questions.length+'</div><h3>'+(g.type===1?T('Barcha juftliklar topildi!'):score===done?T('Ajoyib natija!'):T('Yana mashq qilamiz!'))+'</h3><p>'+(g.type===1?T('Xato urinishlar: ')+errors:T('To‘g‘ri javoblar: ')+score)+'</p>'+(g.reflection?'<p class="feedback">💡 '+esc(g.reflection)+'</p>':'')+'<div class="actions"><button class="primary" id="again">'+icon('rotate-ccw')+T('Qayta o‘ynash</button><button class="soft" id="exit">O‘yinlarga qaytish</button></div></div>'),true);
    $('#again').onclick=()=>start(g);
    $('#exit').onclick=()=>modal.close();
    resultButton(g,g.type===1?done:score,g.type===1?errors:done-score);
  }
  function quiz(){
    if(done===questions.length)return finish();
    const q=questions[done];
    const choices=g.type===2?truth:shuffle(q.options);
    show(g.title,progress()+'<div class="stage"><p>'+(done+1)+' / '+questions.length+'</p><h3>'+esc(q.text)+'</h3><div class="answers">'+choices.map(a=>'<button>'+esc(g.type===2?boolLabel(a):a)+'</button>').join('')+'</div><div class="feedback" role="status"></div><div class="actions"><button class="primary" hidden id="next">'+(done+1===questions.length?T('Natijalar'):T('Keyingi savol'))+icon('arrow-right')+'</button></div></div>',true);
    const buttons=document.querySelectorAll('.answers button');
    buttons.forEach((btn,i)=>btn.onclick=()=>{
      const right=choices[i]===q.answer;
      if(right)score++;
      else btn.classList.add('wrong');
      buttons[choices.indexOf(q.answer)].classList.add('correct');
      buttons.forEach(b=>b.disabled=true);
      $('progress').value=++done;
      $('.feedback').textContent=right?T('To‘g‘ri! 🎉'):T('To‘g‘ri javob: ')+(g.type===2?boolLabel(q.answer):q.answer);
      $('#next').hidden=false;
      $('#next').onclick=quiz;
      $('#next').focus();
    });
  }
  function match(){
    if(done===questions.length)return finish();
    const batch=questions.slice(done,done+5);
    if(questions.length-done===6)batch.pop();
    const right=shuffle(batch);
    show(g.title,progress()+T('<div class="stage"><b>Mos juftlarni toping</b><div class="answers">')+batch.map((q,i)=>'<button>'+esc(q.text)+'</button><button>'+esc(right[i].answer)+'</button>').join('')+'</div><div class="feedback" role="status"></div></div>',true);
    let picks=[],matched=0;
    const buttons=document.querySelectorAll('.answers button');
    buttons.forEach((btn,i)=>btn.onclick=()=>{
      const side=i%2;
      buttons.forEach(b=>b.classList.remove('wrong'));
      picks[side]?.classList.remove('picked');
      picks[side]=btn;btn.classList.add('picked');
      if(!picks[0]||!picks[1])return;
      const ok=batch.some(q=>q.text===picks[0].textContent&&q.answer===picks[1].textContent);
      picks.forEach(b=>{b.className=ok?'correct':'wrong';b.disabled=ok});
      picks=[];
      $('.feedback').textContent=ok?T('To‘g‘ri!'):T('Boshqa juftlikni sinab ko‘ring.');
      if(!ok){errors++;return}
      $('progress').value=++done;
      if(++matched===batch.length){
        $('.feedback').innerHTML='<button class="primary">'+(done===questions.length?T('Natijalar'):T('Davom etish'))+'</button>';
        $('.feedback button').onclick=match;
        $('.feedback button').focus();
      }
    });
  }
  if(g.type===1)match();else quiz();
}
render();

function activity(g){
  const total=g.questions.length;
  let done=0,miss=0;
  show(g.title,`<progress value="0" max="${total}"></progress><div class="stage interactive">
    <b>${esc(g.task||instructions[g.type])}</b><div id="board"></div>
    <div class="feedback" role="status"></div><button id="continue" class="primary" hidden></button></div>`,true);
  const board=$('#board'),feedback=$('.feedback'),next=$('#continue'),bar=$('progress');
  function complete(more){
    next.hidden=false;
    next.textContent=done===total?T('Natijalar'):T('Davom etish');
    next.onclick=()=>{
      next.hidden=true;
      feedback.textContent='';
      if(done<total)return more();
      show(T('O‘yin yakunlandi'),`<div class="stage"><img width="180" src="star.svg" alt=""><div class="result">${done} / ${total}</div>
      <h3>${g.type===3?T('Barcha bo‘laklar tushdi!'):T('Barakalla!')}</h3>
      ${g.type!==3?T('<p>Xato urinishlar: ')+miss+'</p>':''}
      ${g.reflection?'<p class="feedback">💡 '+esc(g.reflection)+'</p>':''}${T("\n      <div class=\"actions\"><button class=\"primary\" id=\"again\">Qayta o‘ynash</button><button class=\"soft\" id=\"exit\">O‘yinlarga qaytish</button></div></div>")}`,true);
      $('#again').onclick=()=>start(g);
      $('#exit').onclick=()=>modal.close();
      resultButton(g,done,miss);
    };
    next.focus();
  }
  if(g.type===3){
    const pool=[...g.questions];
    function wheel(){
      const n=pool.length,step=360/n;
      modal.scrollTop=0;
      const numbered=n>10||pool.some(q=>q.text.length>Math.min(9,54/n));
      const slices=pool.map((_,i)=>palette[i%palette.length]+' '+i*step+'deg '+(i+1)*step+'deg').join(',');
      board.innerHTML=`<div class="spinner"><div id="disc" style="background:conic-gradient(from ${-step/2}deg,${slices})">${pool.map((q,i)=>`<span style="transform:rotate(${step*i}deg) translateY(-34%) rotate(${step*i>90&&step*i<270?180:0}deg)">${numbered?i+1:esc(q.text)}</span>`).join('')}</div></div>
      <button id="spin" class="primary">${icon('rotate-ccw')}${T(" Aylantirish</button>\n      ")}${numbered?'<div class="legend">'+pool.map((q,i)=>'<span>'+(i+1)+'. '+esc(q.text)+'</span>').join('')+'</div>':''}`;
      const disc=$('#disc'),spin=$('#spin');
      spin.onclick=async()=>{
        spin.disabled=true;
        const index=Math.floor(Math.random()*n);
        const turn='rotate('+(1440-index*step)+'deg)';
        const animation=disc.animate([{transform:'rotate(0deg)'},{transform:turn}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?50:2600,easing:'cubic-bezier(.15,.65,.16,1)',fill:'forwards'});
        await animation.finished;
        if(!disc.isConnected||!modal.open)return;
        feedback.textContent=(numbered?(index+1)+'. ':'')+pool.splice(index,1)[0].text;
        bar.value=++done;
        spin.hidden=true;
        board.querySelector('.legend')?.remove();
        complete(wheel);
      };
    }
    return wheel();
  }
  if(g.type===6){
    const targets=g.questions.map(q=>q.text);
    const other=shuffle(Array.from({length:g.limit+1},(_,i)=>String(i)).filter(t=>!targets.includes(t)));
    const field=shuffle([...targets,...other.slice(0,Math.max(12-total,total))]);
    board.innerHTML='<div class="targets">'+targets.map(t=>'<span>'+t+'</span>').join('')+'</div><div class="hunt">'+field.map((t,i)=>`<button style="--tilt:${i%5*4-8}deg;--tile:${palette[i%8]}">${t}</button>`).join('')+'</div>';
    board.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
      const i=targets.indexOf(btn.textContent);
      if(i<0){
        miss++;btn.disabled=true;btn.className='miss';
        feedback.textContent=T('Ro‘yxatga yana bir qarang.');
        return;
      }
      btn.disabled=true;btn.className='found';
      $('.targets').children[i].className='found';
      feedback.textContent=T('Topdingiz!');
      bar.value=++done;
      if(done===total){board.querySelectorAll('button').forEach(b=>b.disabled=true);complete()}
    });
    return;
  }
  const deck=shuffle(g.questions);
  function round(){
    const size=g.type===4?6:5;
    const batch=deck.splice(0,deck.length===size+1?size-1:size);
    let left=batch.length;
    function check(a,b){
      const ok=a.dataset.id===b.dataset.id;
      if(!ok){
        miss++;feedback.textContent=T('Yana urinib ko‘ring.');
        return false;
      }
      a.disabled=b.disabled=true;
      a.className=b.className='found';
      feedback.textContent=T('To‘g‘ri juftlik!');
      bar.value=++done;
      if(!--left)complete(round);
      return true;
    }
    if(g.type===4){
      const items=shuffle(batch.flatMap((q,id)=>[q.text,q.answer].map(text=>({text,id}))));
      board.className='memory';
      board.innerHTML=items.map((item,i)=>`<button aria-label="${i+1}${T("-karta\" data-id=\"")}${item.id}">?</button>`).join('');
      let first,locked=false;
      Array.from(board.children).forEach((btn,i)=>btn.onclick=()=>{
        if(locked||btn===first)return;
        btn.textContent=items[i].text;
        btn.removeAttribute('aria-label');
        btn.className='open';
        if(!first){first=btn;feedback.textContent='';return}
        if(check(first,btn)){first=null;return}
        locked=true;
        setTimeout(()=>{
          for(const b of [first,btn]){
            b.textContent='?';b.className='';
            b.setAttribute('aria-label',(Array.from(board.children).indexOf(b)+1)+T('-karta'));
          }
          first=null;locked=false;
        },1100);
      });
      return;
    }
    const order=shuffle(batch);
    board.className='drag';
    board.innerHTML=batch.map((q,i)=>`<button class="piece" data-id="${i}">${esc(q.text)}</button><button class="slot" data-id="${batch.indexOf(order[i])}">${esc(order[i].answer)}</button>`).join('');
    let picked;
    function select(btn){
      picked?.classList.remove('chosen');
      picked=btn;btn.classList.add('chosen');
      feedback.textContent=T('Endi mos joyni tanlang.');
    }
    function drop(slot){
      if(!picked||slot.disabled)return;
      if(check(picked,slot)){
        slot.textContent=picked.textContent+' → '+slot.textContent;
        picked.textContent='✓';
      }
      picked.classList.remove('chosen');picked=null;
    }
    board.querySelectorAll('.slot').forEach(b=>b.onclick=()=>drop(b));
    board.querySelectorAll('.piece').forEach(b=>{
      b.onclick=()=>select(b);
      b.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0)return;
        b.setPointerCapture(e.pointerId);
        let ghost,over;
        b.onpointermove=m=>{
          if(!b.hasPointerCapture(m.pointerId))return;
          if(!ghost){
            if(Math.hypot(m.clientX-e.clientX,m.clientY-e.clientY)<6)return;
            select(b);ghost=document.createElement('div');ghost.className='ghost';ghost.textContent=b.textContent;modal.append(ghost);
          }
          ghost.style.left=m.clientX+'px';ghost.style.top=m.clientY+'px';
          over?.classList.remove('chosen');
          over=document.elementFromPoint(m.clientX,m.clientY)?.closest('.slot:not(:disabled)');
          over?.classList.add('chosen');
        };
        b.onpointerup=b.onpointercancel=end=>{
          ghost?.remove();over?.classList.remove('chosen');
          if(ghost){
            b.onclick=null;setTimeout(()=>b.onclick=()=>select(b),0);
            if(over&&end.type==='pointerup')drop(over);
          }
          b.onpointermove=null;
        };
      };
    });
  }
  round();
}
