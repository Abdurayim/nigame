'use strict';
let playStarted;
const validWord=s=>/^[\p{L}‘’ʻʼ']{2,20}$/u.test(s)&&lettersOf(s).length>1;
const lettersOf=s=>s.toLowerCase().match(/[og][‘’ʻʼ']|./gu);
function practice(g){
  const qs=shuffle(g.questions);
  let i=0,score=0;
  function step(){
    if(i===qs.length){
      show(T('O‘yin yakunlandi'),`<div class="stage"><img width="160" src="star.svg" alt=""><div class="result">${score} / ${i}</div>
      <h3>${g.type===7?T('Eslab qolgan kartalar'):T('To‘g‘ri javoblar')}</h3>
      <p>${esc(g.reflection)}${T("</p><div class=\"actions\"><button class=\"primary\" id=\"again\">Qayta o‘ynash</button><button class=\"soft\" id=\"exit\">O‘yinlarga qaytish</button></div></div>")}`,true);
      $('#again').onclick=()=>start(g);
      $('#exit').onclick=()=>modal.close();
      return resultButton(g,score,i-score);
    }
    const q=qs[i];
    show(g.title,`<progress value="${i}" max="${qs.length}"></progress>
      <div class="stage"><b>${i+1} / ${qs.length}</b><p>${instructions[g.type]}</p>
      <h3>${esc(q.text)}</h3><form id="attempt"></form><div class="feedback" role="status"></div>
      <button class="primary" hidden id="forward">${i+1===qs.length?T('Natijalar'):T('Davom etish')}</button></div>`,true);
    const form=$('#attempt');
    function answer(ok){
      if(ok)score++;
      $('progress').value=++i;
      form.querySelectorAll('button,input').forEach(b=>b.disabled=true);
      $('.feedback').textContent=ok?T('Barakalla!'):T('Javob: ')+q.answer;
      $('#forward').hidden=false;
      $('#forward').onclick=step;
      $('#forward').focus();
    }
    if(g.type===7){
      form.innerHTML=T('<button type="button" class="primary">Kartani ag‘darish</button>');
      form.firstChild.onclick=()=>{
        form.innerHTML='<h3>'+esc(q.answer)+T('</h3><div class="actions"><button type="button" class="soft">Takrorlayman</button><button type="button" class="primary">Bildim</button></div>');
        form.querySelector('.soft').onclick=()=>answer(false);
        form.querySelector('.primary').onclick=()=>answer(true);
      };
    }else{
      form.innerHTML=T('<label class="field">Javob<input required maxlength="150" autocomplete="off"></label><div class="tiles"></div><button class="primary">Tekshirish</button>');
      const field=form.querySelector('input');
      if(g.type===8||g.type===10){
        field.readOnly=true;
        const stack=[],tiles=$('.tiles');
        const separator=g.type===10?' ':'';
        const letters=shuffle(separator?q.answer.split(/\s+/):lettersOf(q.answer));
        if(letters.join(separator).toLowerCase()===q.answer.toLowerCase())letters.push(letters.shift());
        tiles.innerHTML=letters.map(t=>'<button type="button" class="soft">'+esc(t)+'</button>').join('')+T('<button type="button" class="soft" aria-label="Oxirgi harfni o‘chirish">⌫</button>');
        Array.from(tiles.children).forEach(b=>b.onclick=()=>{
          if(b===tiles.lastChild){const last=stack.pop();if(last)last.disabled=false}
          else{stack.push(b);b.disabled=true}
          field.value=stack.map(el=>el.textContent).join(separator);
        });
      }else field.focus();
      form.onsubmit=e=>{
        e.preventDefault();
        const clean=s=>s.toLowerCase().trim().replace(/\s+/g,' ').replace(/[‘’ʻʼ]/g,"'");
        if(!field.value.trim()){$('.feedback').textContent=L('Avval javobni kiriting.','Enter an answer first.','Сначала введи ответ.');return}
        answer(clean(field.value)===clean(q.answer));
      };
    }
  }
  step();
}

// URL fragments contain a portable snapshot. Never execute imported data.
const site=/^https?:$/.test(location.protocol)?location.href.split(/[?#]/)[0]:'';
const encodeBytes=bytes=>btoa(Array.from(bytes,x=>String.fromCharCode(x)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
async function pack(data){
  const plain=new TextEncoder().encode(JSON.stringify(data));
  if(window.CompressionStream){
    const zipped=await new Response(new Blob([plain]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer();
    if(zipped.byteLength<plain.length)return 'z'+encodeBytes(new Uint8Array(zipped));
  }
  return 'u'+encodeBytes(plain);
}
async function unpack(s){
  if(!/^[zu][\w-]+$/.test(s)||s.length>1500000)throw Error();
  let bytes=Uint8Array.from(atob(s.slice(1).replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
  if(s[0]==='z'){
    const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
    const chunks=[];let length=0;
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      length+=value.length;
      if(length>1500000){reader.cancel();throw Error()}
      chunks.push(value);
    }
    bytes=await new Blob(chunks).arrayBuffer();
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}
function ensure(ok){if(!ok)throw Error('Invalid data')}
function str(s,max=150){ensure(typeof s==='string'&&s.length<=max);return s}
function snapshot(g){
  return [g.title,g.type,g.grade,g.subject,g.reflection||'',g.task||'',g.limit||20,
    g.questions.map(q=>[q.text,q.answer,...(g.type===0?q.options:[])])];
}
function restore(data){
  const [title,type,grade,subject,reflection,task,limit,rows]=data;
  ensure(str(title,70).trim()&&Number.isInteger(type)&&formats[type]&&grades.includes(grade)&&subjects.includes(subject));
  ensure(Number.isInteger(limit)&&limit>=5&&limit<=999&&Array.isArray(rows)&&rows.length>0&&rows.length<=500);
  if(type===3)ensure(rows.length>=2&&rows.length<=24);
  if(type===6)ensure(rows.length<=20&&new Set(rows.map(r=>r[0])).size===rows.length);
  const questions=rows.map(([text,answer,...options])=>{
    ensure(str(text).trim());
    if(type===6)ensure(/^(0|[1-9]\d{0,2})$/.test(text)&&+text<=limit);
    if(type===6||type===3)return {text};
    ensure(str(answer).trim());
    if(type===0)ensure(options.length>=2&&options.length<=4&&options.every(v=>str(v).trim())&&options.includes(answer));
    if(type===2)ensure(truth.includes(answer));
    if(type===10)ensure(validSequence(answer));
    if(type===8)ensure(validWord(answer));
    return {text,answer,options:type===0?options:type===2?truth:[answer]};
  });
  return {title,type,grade,subject,reflection:str(reflection,200),task:str(task,160),limit,questions};
}
function download(name,data){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
let qrReady;
async function qr(link,box){
  if(link.length>2200)return;
  try{
    if(!window.qrcode){
      qrReady??=new Promise((resolve,reject)=>{
        const script=document.createElement('script');script.src='qr.js';
        script.onload=resolve;script.onerror=reject;document.head.append(script);
      });
      await qrReady;
    }
    const code=qrcode(0,'L');code.addData(link);code.make();
    const size=code.getModuleCount(),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
    canvas.width=canvas.height=6*(size+8);
    ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#171329';
    for(let r=0;r<size;r++)for(let c=0;c<size;c++)if(code.isDark(r,c))ctx.fillRect((c+4)*6,(r+4)*6,6,6);
    canvas.setAttribute('aria-label',L('QR kod','QR code','QR-код'));
    const a=document.createElement('a');a.href=canvas.toDataURL();a.download='niGame-QR.png';a.textContent=T('QR kodni yuklash');
    box.append(canvas,a);
  }catch{box.textContent=T('QR kod yaratilmadi. Havolani nusxalang.')}
}
function outputLink(link,container){
  container.innerHTML=T('<div class="qrBox"></div><input readonly aria-label="Ulashish uchun"><div class="actions"><button class="primary copyLink">Nusxalash</button></div>');
  const input=container.querySelector('input');input.value=link;
  container.querySelector('.copyLink').onclick=async e=>{
    const b=e.currentTarget;
    input.select();
    try{await navigator.clipboard.writeText(link);b.textContent=T('Nusxalandi!')}
    catch{b.textContent=document.execCommand('copy')?T('Nusxalandi!'):'Ctrl/Cmd + C'}
  };
  if(navigator.share&&site){
    const send=document.createElement('button');send.className='soft';send.textContent=T('Yuborish');
    send.onclick=()=>navigator.share({url:link}).catch(()=>{});
    container.querySelector('.actions').append(send);
  }
  qr(link,container.querySelector('.qrBox'));
}
async function shareGame(g){
  show(T('O‘yinni ulashish'),'<h3 class="shareTitle">'+esc(g.title)+T('</h3><div id="shareLink"></div><p id="note"></p><div class="actions"><button class="soft" id="fileGame">O‘yin faylini yuklash</button></div>'));
  const area=$('#shareLink'),data=snapshot(g);
  $('#fileGame').onclick=()=>download('niGame.json',JSON.stringify(data));
  const link=await gameAddress(g);
  if(!area.isConnected)return;
  if(link.length<=8000)outputLink(link,area);
  $('#note').textContent=!publishedBase()?T('Bu mahalliy nusxa. Sayt internetga joylangach havola va QR kod ishlaydi. Hozir o‘yin faylini yuboring yoki qisqa kodni «O‘yinni ochish»ga kiriting.'):link.length>8000?T('O‘yin havola uchun juda katta. Faylni yuboring.'):(link.length>2200?T('QR kod uchun matn juda uzun. '):'')+T('O‘quvchiga havola yoki faylni yuboring. Natija avtomatik kelmaydi. O‘quvchi yakunda uni sizga yuboradi.');
}

function resultButton(g,score,errors){
  const seconds=Math.round((Date.now()-playStarted)/1000);
  const b=document.createElement('button');b.className='primary';b.id='returnScore';b.textContent=T('Natijani ulashish');
  $('#exit').parentNode.prepend(b);
  b.onclick=()=>{
    show(T('Natijani ulashish'),`${T("<p>O‘qituvchingizga natijani o‘zingiz yuboring. Taxallus ishlating. Havolani olgan har kim natijani ko‘ra oladi.</p>\n      <form id=\"student\"><label class=\"field\">Taxallus yoki o‘quvchi kodi<input maxlength=\"32\" required placeholder=\"Masalan, Lola7\"></label>\n      <button class=\"primary\">Natija yaratish</button></form><div id=\"returnLink\"></div>")}`);
    $('#student').onsubmit=async e=>{
      e.preventDefault();
      const name=$('#student input').value.trim(),area=$('#returnLink');
      if(!name){$('#student input').focus();area.textContent=L('Taxallus kiriting.','Enter a nickname.','Введите псевдоним.');return;}
      const result=[name,g.title,g.type,score,g.questions.length,errors,seconds,Date.now()];
      const token='#r='+await pack(result);
      outputLink(publishedBase()+token,area);
      area.insertAdjacentHTML('beforeend',T('<p>Havola yoki kodni o‘qituvchingizga yuboring. U «Natijalar» bo‘limida ochiladi.</p><button id="localResult" class="soft">Shu qurilmada saqlash</button>'));
      area.querySelector('#localResult').onclick=()=>reports(result);
    };
  };
}
function validateResult(r){
  ensure(Array.isArray(r)&&r.length===8&&str(r[0],32).trim()&&str(r[1],70).trim());
  ensure(r.slice(2).every(n=>Number.isSafeInteger(n)&&n>=0)&&formats[r[2]]&&r[3]<=r[4]&&r[4]>0&&r[4]<=500&&r[7]<8640000000000000);
  return r;
}
function summary([name,title,type,score,count,errors,seconds,time]){
  const label=type===3?T('Aylantirishlar'):type===7?T('Mustaqil baho'):[1,4,5,6].includes(type)?T('Bajarildi'):T('To‘g‘ri javoblar');
  return `<article class="report"><b>${esc(name)} · ${esc(title)}</b><br>${formats[type]} · ${new Date(time).toLocaleString(T('uz-UZ'))}<p>${label}: ${score} / ${count} ${[1,4,5,6].includes(type)?T(' · Xatolar: ')+errors:''} · ${seconds}${T(" soniya</p></article>")}`;
}
function reports(pending){
  const list=library.reports||[];
  const exists=pending&&list.some(r=>JSON.stringify(r)===JSON.stringify(pending));
  show(T('Natijalar'),`${T("<p>O‘quvchilar yuborgan natijalar faqat shu brauzerda saqlanadi. Ular mustaqil tekshirilmagan.</p>\n    ")}${pending?summary(pending)+(exists?T('<p>Bu natija saqlangan.</p>'):T('<button class="primary" id="accept">Natijani saqlash</button>')):''}${T("\n    <form id=\"lookup\"><label class=\"field\">Natija havolasi yoki kodi<input required placeholder=\"#r=…\"></label><button class=\"soft\">Ko‘rish</button><p role=\"alert\"></p></form>\n    <h3>Saqlangan natijalar (")}${list.length})</h3>
    ${list.map((r,i)=>summary(r)+'<button class="removeResult" data-index="'+i+T('">O‘chirish</button>')).join('')}`);
  if($('#accept'))$('#accept').onclick=()=>{
    library.reports=[pending,...list];save(T('Natija saqlandi'));reports();
  };
  modal.querySelectorAll('.removeResult').forEach(b=>b.onclick=()=>{
    if(confirm(T('Natijani o‘chirasizmi?'))){list.splice(+b.dataset.index,1);save(T('O‘chirildi'));reports()}
  });
  $('#lookup').onsubmit=async e=>{
    e.preventDefault();
    try{reports(validateResult(await unpack($('#lookup input').value.trim().split('#r=').pop())))}
    catch{$('#lookup p').textContent=T('Natija kodi noto‘g‘ri.')}
  };
}
$('#reports').onclick=()=>reports();
async function openToken(token){
  if(/^lab\d+$/.test(token)){
    const game=games.find(g=>g.id===token);ensure(game);return preview(game);
  }
  preview(restore(await unpack(token)));
}
$('#loadGame').onclick=()=>{
  show(T('O‘yinni ochish'),`${T("<form id=\"load\"><label class=\"field\">O‘yin havolasi yoki kodi<input placeholder=\"#g=…\" required></label>\n  <button class=\"primary\">Ochish</button></form><label class=\"field\">Yoki niGame faylini tanlang<input id=\"sourceFile\" type=\"file\" accept=\".json\"></label>\n  <p>O‘yinni saqlash uchun «Nusxani tahrirlash»ni bosing.</p><p id=\"loadError\" role=\"alert\"></p>")}`);
  const fail=()=>$('#loadError').textContent=T('Fayl yoki kod noto‘g‘ri.');
  $('#load').onsubmit=e=>{e.preventDefault();openToken($('#load input').value.trim().split('#g=').pop()).catch(fail)};
  $('#sourceFile').onchange=async e=>{
    const file=e.target.files[0];if(!file)return;
    try{ensure(file.size<1500000);preview(restore(JSON.parse(await file.text())))}catch{fail()}
  };
};
async function fromLink(){
  const hash=location.hash;
  if(!/^#[gr]=/.test(hash))return;
  try{
    if(hash.startsWith('#g='))await openToken(hash.slice(3));
    else reports(validateResult(await unpack(hash.slice(3))));
  }catch{show(T('Havola ochilmadi'),T('<p>To‘liq havolani tekshiring yoki yangilangan brauzerda oching.</p>'))}
}
window.addEventListener('hashchange',fromLink);
fromLink();

function drawTheme(){
  const dark=document.documentElement.dataset.theme==='dark';
  const button=$('#theme');
  button.title=dark?T('Yorug‘ rejim'):T('Tungi rejim');
  button.setAttribute('aria-label',button.title);
  button.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">'+
    (dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>':'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>')+'</svg>';
}
$('#theme').onclick=()=>{
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('nigame.theme',root.dataset.theme)}catch{}
  drawTheme();
};
drawTheme();
function publishedBase(){
  if(site)return site;
  try{return localStorage.getItem('nigame.base')||localStorage.getItem('nimage.base')||''}catch{return ''}
}
async function gameAddress(g){
  const base=publishedBase();
  return (base?base+'?lang='+lang:'')+'#g='+(games.includes(g)?g.id:await pack(snapshot(g)));
}
async function templateLink(g){
  const panel=document.createElement('section');
  panel.className='direct';
  modal.append(panel);
  const link=await gameAddress(g);
  if(!panel.isConnected)return;
  if(link.length>8000){
    panel.textContent=T('O‘yin juda katta. «Ulashish» orqali faylni yuklang.');
    return;
  }
  const offline=!publishedBase();
  panel.innerHTML=`<div class="directInfo"><label for="templateURL">${offline?T('Shablon kodi'):T('Shablon havolasi')}</label>
    <div class="copyRow"><input id="templateURL" readonly><button class="primary" id="copyTemplate">${icon('copy')}${T(" Nusxalash</button></div>\n    <small>")}${offline?T('QR kodda shablon kodi bor. Uni «O‘yinni ochish»ga kiriting.'):link.length>2200?T('QR kod uchun havola juda uzun. Uni nusxalab yuboring.'):T('Kamerani QR kodga qarating yoki havolani yuboring.')}</small>
    ${!site?T('<details><summary>Sayt manzilini sozlash</summary><form><input aria-label="Sayt manzili" placeholder="https://…" type="url" required><button class="soft">Saqlash</button></form></details>'):''}</div>
    <div class="qrBox"></div>`;
  const input=panel.querySelector('#templateURL');
  input.value=link;
  panel.querySelector('#copyTemplate').onclick=async e=>{
    const btn=e.currentTarget;
    input.select();
    try{await navigator.clipboard.writeText(link);btn.textContent=T('Nusxalandi!')}
    catch{btn.textContent=document.execCommand('copy')?T('Nusxalandi!'):'Ctrl/Cmd + C'}
  };
  if(!site){
    const form=panel.querySelector('form');
    form.firstChild.value=publishedBase();
    form.onsubmit=e=>{
      e.preventDefault();
      const url=new URL(form.firstChild.value);
      if(!/^https?:$/.test(url.protocol)||url.username||url.password){panel.querySelector('small').textContent=L('Sayt manzili https:// bilan boshlansin.','Enter an address starting with https://','Введите адрес, начинающийся с https://');return form.firstChild.focus()}
      try{localStorage.setItem('nigame.base',url.origin+url.pathname);preview(g)}
      catch{panel.querySelector('small').textContent=T('Brauzer manzilni saqlay olmadi.')}
    };
  }
  if(link.length<=2200)qr(link,panel.querySelector('.qrBox'));
}
