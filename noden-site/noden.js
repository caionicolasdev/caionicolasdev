'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));

/* Menu */
const menu=$('#menu'), nav=$('#links');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  if(open) nav.querySelector('a').focus({preventScroll:true});
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')==='false');
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleMenu(false)});
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&e.target!==menu) toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleMenu(false);menu.focus()}
});
matchMedia('(max-width:960px)').addEventListener('change',()=>toggleMenu(false));

/* Seção atual no menu */
const anchors=all('#links a[href^="#"]');
function highlight(){
  const current=anchors.filter(a=>$(a.hash).getBoundingClientRect().top<=105).pop();
  anchors.forEach(a=>{
    if(a===current&&$(a.hash).getBoundingClientRect().bottom>105) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',highlight,{passive:true});highlight();

/* Demonstração da viagem */
const docs=all('.doc'),names=all('.pages span').map(s=>s.textContent),titles=docs.map(d=>d.querySelector('h2').textContent.trim()),edges=[[1,2,3,4],[0,3],[0,4],[0,1],[0,2]];
let openIndex=0;
function openDoc(n,from){
  openIndex=n;
  docs.forEach((d,i)=>d.hidden=i!==n);
  $('#current').textContent=names[n];
  $('#change').textContent='Exemplo aberto. '+names[n];
  $('#aiview').textContent=titles[n];
  all('[data-go][aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.go===n)));
  all('.related button').forEach((b,i)=>{const next=edges[n][i];b.dataset.go=next;b.textContent=names[next]});
  if(from&&from.closest('.graph,.related,.hint')){
    const head=docs[n].querySelector('h2');head.tabIndex=-1;head.focus({preventScroll:true});
    if(head.getBoundingClientRect().top<70) $('.editor').scrollIntoView({block:'start'});
  }
}
all('[data-go]').forEach(b=>b.onclick=()=>openDoc(+b.dataset.go,b));
const inputs=all('.values input'),brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const budgetOk=()=>!inputs.some(i=>!i.validity.valid||!i.value);
function total(){
  $('.values output').textContent=budgetOk()?brl(inputs.reduce((s,i)=>s+Number(i.value),0)):'Use inteiros de 0 a 99.999';
}
inputs.forEach(i=>i.oninput=total);
all('.reset').forEach(b=>b.onclick=()=>{
  all('.doc input').forEach(i=>{if(i.type==='checkbox')i.checked=i.defaultChecked;else i.value=i.defaultValue});
  total();openDoc(0,b);$('#change').textContent='Exemplo reiniciado.'
});

/* Imagens ampliadas */
const modal=$('dialog'),image=$('dialog img'),zoom=$('#zoom');
function size(big){modal.classList.toggle('zoomed',big);zoom.textContent=big?'Ajustar à tela':'Ampliar'}
all('.capture').forEach(b=>b.onclick=()=>{
  const original=b.querySelector('img');image.src=original.src;image.alt=original.alt;
  size(false);modal.showModal();$('dialog>div').scrollTo(0,0)
});
zoom.onclick=()=>size(!modal.classList.contains('zoomed'));
modal.onclick=e=>{if(e.target===modal)modal.close()};

/* Download indicado para o aparelho */
const ua=navigator.userAgent,os=/android/i.test(ua)?'android':/iphone|ipad|ipod/i.test(ua)||(/macintosh/i.test(ua)&&navigator.maxTouchPoints>1)?'ios':/windows/i.test(ua)?'windows':'web';
const pick=$('[data-os="'+os+'"]');
if(pick){pick.classList.add('recommended');pick.parentElement.prepend(pick)}
const smart=$('#smartdl'),labels={windows:['Baixar para Windows','https://caionicolasdev.github.io/noden/download/Noden.exe'],android:['Baixar para Android','https://caionicolasdev.github.io/noden/download/Noden.apk']};
if(labels[os]){smart.querySelector('span').textContent=labels[os][0];smart.href=labels[os][1];smart.setAttribute('download','')}
else if(os==='ios'){smart.querySelector('span').textContent='Instalar no iPhone';smart.href='#download'}
if(new URLSearchParams(location.search).get('d')==='celular'&&!location.hash)location.replace('#download');

/* Perfis */
const tabs=all('[role=tab]');
function selectTab(t,focus){
  tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on});
  if(focus)t.focus();
}
tabs.forEach((t,i)=>{
  t.onclick=()=>selectTab(t);
  t.onkeydown=e=>{
    const k={ArrowRight:1,ArrowLeft:-1,Home:-i,End:tabs.length-1-i}[e.key];
    if(k!==undefined){e.preventDefault();selectTab(tabs[(i+k+tabs.length)%tabs.length],true)}
  };
});

/* Simulação da IA: responde com base no exemplo da viagem */
const log=$('#log');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function tasks(){
  const d=docs[0],m=docs[3];
  const open=[...d.querySelectorAll('label'),...m.querySelectorAll('label')].filter(l=>!l.querySelector('input').checked);
  return open.map(l=>l.textContent.trim());
}
function answer(kind){
  const t=tasks(),sum=inputs.reduce((s,i)=>s+Number(i.value),0);
  if(kind==='resumo'){
    return {title:'Resumo da viagem à Patagônia',items:['Sete dias entre El Calafate e El Chaltén, de 12 a 18 de março','Roteiro do glaciar Perito Moreno às trilhas','Orçamento atual: '+(budgetOk()?brl(sum):'com um valor inválido'),t.length+(t.length===1?' pendência':' pendências')+' entre tarefas e mochila'],end:'Quer que eu crie uma subpágina para cada dia do roteiro?'};
  }
  if(kind==='falta'){
    return t.length?{title:'Ainda falta fazer',items:t,end:'Posso criar lembretes na agenda para cada uma.'}:{title:'Tudo pronto',items:['Todas as tarefas e itens da mochila estão marcados'],end:'Boa viagem!'};
  }
  if(kind==='custo'){
    if(!budgetOk())return {title:'Orçamento',items:['Um dos valores do orçamento está inválido. Use inteiros de 0 a 99.999.'],end:''};
    const [a,b,c]=inputs.map(i=>Number(i.value));
    return {title:'Total da viagem: '+brl(sum),items:['Passagens: '+brl(a),'Hospedagem: '+brl(b)+' ('+brl(b/7)+' por noite)','Passeios: '+brl(c),'Por dia: '+brl(sum/7)],end:'Quer que eu lance esses valores em Finanças?'};
  }
  return {title:'Nota fiscal lida',items:['Loja de Montanha Ltda.','Jaqueta impermeável · R$ 389,90','Garrafa de água · R$ 59,90','Total: R$ 449,80'],end:'Adicionei os itens ao estoque e o gasto em Finanças. (Exemplo fictício.)'};
}
function bubble(cls,text){const p=document.createElement('div');p.className=cls;p.textContent=text;log.append(p);return p}
let busy=false;
async function ask(btn){
  if(busy)return;busy=true;all('.asks button').forEach(b=>b.disabled=true);
  bubble('me',btn.textContent);
  const box=document.createElement('div');box.className='bot';box.setAttribute('aria-busy','true');
  box.innerHTML='<span class="dots"><i></i><i></i><i></i></span>';log.append(box);log.scrollTop=log.scrollHeight;
  await new Promise(r=>setTimeout(r,reduce?0:650));
  const a=answer(btn.dataset.ask);box.textContent='';
  const h=document.createElement('b');h.textContent=a.title;box.append(h);
  const ul=document.createElement('ul');box.append(ul);
  for(const it of a.items){const li=document.createElement('li');li.textContent=it;ul.append(li);if(!reduce){await new Promise(r=>setTimeout(r,140))}log.scrollTop=log.scrollHeight}
  if(a.end){const e=document.createElement('p');e.textContent=a.end;box.append(e)}
  box.removeAttribute('aria-busy');log.scrollTop=log.scrollHeight;
  all('.asks button').forEach(b=>b.disabled=false);busy=false;
}
all('[data-ask]').forEach(b=>b.onclick=()=>ask(b));
/* Mostra um exemplo quando o painel aparece pela primeira vez */
if('IntersectionObserver' in window){
  const seen=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){seen.disconnect();if(!log.querySelector('.me'))ask($('[data-ask="resumo"]'))}},{threshold:.5});
  seen.observe($('.chat'));
}

/* Preços */
function renderPrices(data){
  const days=Number(data.trial_days);
  if(data.trial_days!=null&&Number.isInteger(days)&&days>=0&&days<=365)
    $('#trial').textContent=days>0?'Contas novas têm '+days+(days===1?' dia':' dias')+' de teste grátis.':'Consulte as opções de sincronização na sua conta.';
  const prices=$('#prices'),rows=[],isPrice=v=>v!=null&&String(v).trim()!==''&&isFinite(+v)&&+v>=0;
  const valid=!data.promo_until||Date.parse(data.promo_until)>Date.now();
  let promo=false;
  for(const [key,title] of [['month','Mensal'],['year','Anual'],['life','Pagamento único']]){
    const base=data['price_'+key],sale=data['promo_'+key];
    if(!isPrice(base))continue;
    const row=document.createElement('div'),price=document.createElement('b');
    row.className='price';row.textContent=title;
    if(valid&&isPrice(sale)&&+sale<+base){
      const s=document.createElement('s');s.textContent=brl(+base);price.append(s,brl(+sale));promo=true;
    }else price.textContent=brl(+base);
    row.append(price);rows.push(row)
  }
  if(promo){
    const label=document.createElement('p');label.className='promo';
    label.textContent=(data.promo_label||'Promoção')+(data.promo_until?' até '+new Date(data.promo_until).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}):'');
    rows.unshift(label);
  }
  if(rows.length)prices.replaceChildren(...rows);
  else if(typeof data.price==='string'&&data.price.trim()){
    const legacy=document.createElement('p');legacy.textContent=data.price;prices.prepend(legacy);
  }
}
async function settings(){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
  try{
    const r=await fetch('https://yuqrkfoqapvbvmpplsfq.supabase.co/rest/v1/noden_settings?select=*&id=eq.1',{headers:{apikey:'sb_publishable_0UFmeWMV774BRi3AGGJzMw_GDebmH-2'},signal:ctrl.signal});
    if(r.ok){const [data]=await r.json();if(data)renderPrices(data)}
  }catch{/* A seção continua disponível sem conexão. */}
  finally{clearTimeout(timer)}
}
settings();
