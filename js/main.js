const REVIEWS={rating:null,count:null,url:'',items:[]}; // items: [{texto:'',autor:''}]
const WHATSAPP=''; // ex.: '351910360108' — só se o restaurante usar WhatsApp
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* cabeçalho e navegação */
const hd=$('#top'),bg=$('.burger'),ln=$('#links');
const solid=()=>hd.classList.toggle('solid',scrollY>40||ln.classList.contains('open'));
addEventListener('scroll',solid,{passive:true});solid();
bg.onclick=()=>{bg.setAttribute('aria-expanded',ln.classList.toggle('open'));solid()};
ln.onclick=e=>{if(e.target.closest('a')){ln.classList.remove('open');bg.setAttribute('aria-expanded','false');solid()}};
/* entrada ao scroll */
if('IntersectionObserver' in window&&!RM){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(x=>io.observe(x))}else $$('.rv').forEach(x=>x.classList.add('in'));
/* slideshow */
const sl=$$('#slides img');let si=0,paused=RM,tm;
const show=n=>{sl[si].classList.remove('on');si=(n+sl.length)%sl.length;sl[si].classList.add('on')};
const run=()=>{clearInterval(tm);if(!paused)tm=setInterval(()=>show(si+1),5500)};
run();
/* carta: separadores e ligações diretas (#tapas, #cozinha, #sobremesas...) */
const tabs=$$('.tabs [role=tab]'),panels=$$('.panel');
function sel(id,f){const t=tabs.find(x=>x.dataset.id===id)||tabs[0];tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});panels.forEach(p=>p.hidden=p.id!=='painel-'+t.dataset.id);const tb=$('.tabs');tb.scrollTo({left:t.offsetLeft-(tb.clientWidth-t.offsetWidth)/2,behavior:RM?'auto':'smooth'});if(f)t.focus({preventScroll:true})}
tabs.forEach((t,i)=>{t.onclick=()=>{sel(t.dataset.id);history.replaceState(null,'','#'+t.dataset.id)};t.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();sel(tabs[(i+d+tabs.length)%tabs.length].dataset.id,true)}}});
const hash=()=>{const id=location.hash.slice(1);if(tabs.some(x=>x.dataset.id===id)){sel(id);$('#carta').scrollIntoView({behavior:RM?'auto':'smooth'})}};
addEventListener('hashchange',hash);sel('entradas');if(location.hash)hash();
/* lightbox */
const lb=$('#lb'),gi=$$('.gi img');let li=0;
const open=n=>{li=(n+gi.length)%gi.length;const i=gi[li];$('img',lb).src=i.src;$('img',lb).alt=i.alt;$('#lbc').textContent=i.dataset.cap};
gi.forEach((i,n)=>i.parentElement.onclick=()=>{open(n);lb.showModal()});
$('.lb-x').onclick=()=>lb.close();$('.lb-p').onclick=()=>open(li-1);$('.lb-n').onclick=()=>open(li+1);
lb.onclick=e=>{if(e.target===lb||e.target.classList.contains('lb-in'))lb.close()};
lb.onkeydown=e=>{if(e.key==='ArrowLeft')open(li-1);if(e.key==='ArrowRight')open(li+1)};
/* aberto agora (Europe/Lisbon) */
const D=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'],SL=[[720,900],[1110,1350]];
const hm=m=>Math.floor(m/60)+'h'+String(m%60).padStart(2,'0');
function status(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),n=+p.hour*60+ +p.minute;let t,on=false;
const cur=wd!==3&&SL.find(s=>n>=s[0]&&n<s[1]);
if(cur){on=true;t='Aberto agora · até às '+hm(cur[1])}else{for(let d=0;d<8;d++){const day=(wd+d)%7;if(day===3)continue;const s=SL.find(s=>d>0||s[0]>n);if(s){t='Encerrado · abre '+(d===0?'hoje':d===1?'amanhã':'na '+D[day]).replace('na domingo','ao domingo')+' às '+hm(s[0]);break}}}
$$('[data-status]').forEach(e=>e.innerHTML='<i class="dot'+(on?' on':'')+'"></i>'+t)}
status();setInterval(status,60000);
/* avaliações (só mostra dados reais) */
(()=>{const R=REVIEWS,has=R.rating||R.items.length,sc=$('#score'),q=$('#quotes');
if(has){$('#nav-rev').hidden=false;if(R.rating)sc.innerHTML='<b>'+R.rating+'</b><div class="stars" aria-hidden="true">'+'★'.repeat(Math.round(R.rating))+'</div><p>'+(R.count?R.count+' avaliações no Google':'Avaliações no Google')+'</p>';
if(R.url)sc.innerHTML+='<a class="btn ghost sm" href="'+R.url+'" target="_blank" rel="noopener">Ver mais no Google</a>';
q.innerHTML=R.items.map(i=>'<blockquote>“'+i.texto+'”<cite>'+i.autor+'</cite></blockquote>').join('')}
else q.innerHTML='<p class="empty">Esta secção está preparada para mostrar a classificação no Google e testemunhos reais de clientes, com o nome de cada autor e uma ligação para ler mais avaliações.</p>'})();
/* WhatsApp (opcional) */
if(WHATSAPP){const w=$('#wa');w.href='https://wa.me/'+WHATSAPP;w.hidden=false}
/* mapa só a pedido (privacidade) */
const loadMap=()=>{$('#map').innerHTML='<iframe title="Mapa do Google com a localização do Comer e Amar, em Paredes" src="https://maps.google.com/maps?q=Rua%20Vitorino%20Le%C3%A3o%20Ramos%2067%2C%204580%20Paredes&z=16&output=embed" referrerpolicy="no-referrer-when-downgrade"></iframe>'};
$('#loadmap').onclick=loadMap;
/* cookies: o mapa só carrega automaticamente com consentimento */
const ck=$('#ck');let ch=null;try{ch=localStorage.getItem('cea-cookies')}catch(e){}
const decide=v=>{try{localStorage.setItem('cea-cookies',v)}catch(e){}ck.hidden=true;if(v==='yes')loadMap()};
$('#ck-yes').onclick=()=>decide('yes');$('#ck-no').onclick=()=>decide('no');
$('#ck-open').onclick=e=>{e.preventDefault();ck.hidden=false;$('#ck-yes').focus()};
if(ch==='yes')loadMap();else if(!ch)ck.hidden=false;
