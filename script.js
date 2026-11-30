const data={
"Эспрессо":[["Эспрессо","Двойной, 36 мл","150 ₽"],["Americano","Эспрессо и горячая вода","190 ₽"],["Капучино","180 мл","250 ₽"],["Флэт уайт","Двойной эспрессо, 160 мл","280 ₽"]],
"Фильтр":[["Воронка","Сорт на выбор, 250 мл","320 ₽"],["Аэропресс","Сорт на выбор, 200 мл","320 ₽"],["Батч-брю","Заваренный утром, 300 мл","200 ₽"]],
"Холодное":[["Колд брю","Настаивается 14 часов","290 ₽"],["Бамбл","Эспрессо с апельсиновым соком","330 ₽"],["Айс-латте","Эспрессо, молоко, лёд","300 ₽"]],
"Выпечка":[["Круассан","Сливочный, с утренней выпечки","180 ₽"],["Банановый кекс","С грецким орехом","210 ₽"],["Чизкейк","Баскский, порция","320 ₽"]]};
const tabs=document.getElementById('tabs'),list=document.getElementById('list');
function show(k){
 [...tabs.children].forEach(b=>b.setAttribute('aria-selected',b.textContent===k));
 list.innerHTML=data[k].map(r=>`<li><div><b>${r[0]}</b><small>${r[1]}</small></div><span class="p">${r[2]}</span></li>`).join('');
}
Object.keys(data).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.setAttribute('role','tab');b.onclick=()=>show(k);tabs.appendChild(b)});
show('Эспрессо');
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();document.getElementById('ok').textContent='Готово, вы подписаны. Первое письмо придёт с новой партией.';e.target.reset()});

const P=[
{id:'ethiopia-guji',name:'Эфиопия Гуджи',tag:'Светлая обжарка',c1:'#e8a33d',c2:'#2f5d50',ab:'ET',short:'Персик, жасмин, чёрный чай',price:{250:890,1000:3200},
lead:'Яркий и чистый кофе с цветочным ароматом. В чашке сладкий персик, жасмин и лёгкая чайная терпкость в послевкусии.',
facts:[['Регион','Гуджи, Эфиопия'],['Высота','2 000–2 200 м'],['Обработка','Натуральная'],['Сорт','Heirloom'],['Обжарка','Светлая'],['Урожай','2026']],
brew:'Воронка: 15 г кофе на 250 мл воды, 93 °C, 3 минуты. Аэропресс: 14 г на 200 мл, 2 минуты.',
story:[['О регионе','Гуджи расположен на юге Эфиопии, на высоте больше двух километров. Прохладные ночи замедляют созревание ягод, поэтому зерно набирает больше сахаров.'],['Как делают кофе','Ягоды сушат целиком на приподнятых столах 3–4 недели и регулярно переворачивают. От такой обработки появляются фруктовые ноты.'],['Как мы обжариваем','Жарим на небольшой скорости, чтобы сохранить цветочный аромат. Обжарка занимает около 9 минут, после этого зерно отдыхает 4 дня.']]},
{id:'colombia-huila',name:'Колумбия Уила',tag:'Средняя обжарка',c1:'#c96b2b',c2:'#8a3b3b',ab:'CO',short:'Карамель, красное яблоко, молочный шоколад',price:{250:760,1000:2700},
lead:'Сбалансированный и сладкий кофе на каждый день. Подходит для воронки, френч-пресса и молочных напитков.',
facts:[['Регион','Уила, Колумбия'],['Высота','1 700–1 900 м'],['Обработка','Мытая'],['Сорт','Кастильо, Колумбия'],['Обжарка','Средняя'],['Урожай','2026']],
brew:'Френч-пресс: 18 г на 300 мл, 94 °C, 4 минуты. Воронка: 15 г на 250 мл, 3 минуты.',
story:[['О регионе','Уила находится на юге Колумбии, между двумя хребтами Анд. Здесь работают небольшие семейные фермы по 2–5 гектаров.'],['Как делают кофе','Ягоды очищают в день сбора, ферментируют 18 часов и промывают чистой водой. Затем зерно сушат на солнце.'],['Как мы обжариваем','Делаем обжарку чуть глубже, чтобы выявить карамельную сладость и сохранить мягкую кислинку яблока.']]},
{id:'brazil-cerrado',name:'Бразилия Серрадо',tag:'Темнее средней',c1:'#7a4a2b',c2:'#3a281f',ab:'BR',short:'Орех, какао, цедра',price:{250:690,1000:2400},
lead:'Плотный кофе с низкой кислотностью. Это основа нашего эспрессо, он хорошо держит молоко.',
facts:[['Регион','Серрадо-Минейро, Бразилия'],['Высота','1 100–1 200 м'],['Обработка','Натуральная'],['Сорт','Мундо Ново'],['Обжарка','Темнее средней'],['Урожай','2026']],
brew:'Эспрессо: 18 г на входе, 36 г на выходе за 28 секунд. Гейзер: средний помол.',
story:[['О регионе','Серрадо — плоская саванна с ровным климатом и чёткой сушкой. Ягоды здесь убирают техникой, что делает кофе доступнее.'],['Как делают кофе','После натуральной сушки зерно отлёживается и проходит сортировку по размеру и цвету.'],['Как мы обжариваем','Ведём обжарку дольше остальных, до начала второго треска. Получаются орех и какао без горечи.']]}
];
const B=[
{id:'blog-kaldi-goats',t:'Козы, которые «открыли» кофе',d:'Ноябрь 2026',s:'Легенда об эфиопском пастухе Калди',c1:'#e8a33d',c2:'#2f5d50',x:['По легенде, пастух Калди заметил, что его козы после ягод одного куста не спят и скачут всю ночь.','Он рассказал об этом монаху, тот заварил ягоды и тоже почувствовал бодрость. Историки считают эту историю красивой сказкой, но родина кофе действительно Эфиопия.','Поэтому эфиопский лот для нас особенный: он ближе всего к истокам.']},
{id:'blog-coffee-cherry',t:'Кофе — это косточка вишни',d:'Ноябрь 2026',s:'Что на самом деле лежит в пачке',c1:'#c96b2b',c2:'#8a3b3b',x:['Кофейное зерно — это семя плода кофейного дерева. Плод красный, сладковатый и похож на вишню, поэтому его так и называют: кофейная вишня.','Обычно внутри два семени, они лежат плоскими сторонами друг к другу. Иногда созревает только одно, круглое, его называют пиберри.','Мякоть тоже идёт в дело: из неё делают каскару, напиток вроде чая с кислинкой.']},
{id:'blog-espresso-caffeine',t:'В чашке фильтра кофеина больше, чем в эспрессо',d:'Ноябрь 2026',s:'Крепкий не значит «больше кофеина»',c1:'#7a4a2b',c2:'#3a281f',x:['В порции эспрессо 30–40 мл обычно около 60–80 мг кофеина. В большой чашке фильтра на 250 мл его чаще всего 90–120 мг.','Эспрессо концентрированнее, но мы пьём его гораздо меньше. Всё зависит от рецепта и сорта, так что цифры примерные.']},
{id:'blog-first-crack',t:'Зерно трещит, как попкорн',d:'Ноябрь 2026',s:'Что слышит обжарщик в барабане',c1:'#e8a33d',c2:'#7a4a2b',x:['Когда температура зерна доходит примерно до 195–205 °C, оно с хрустом растрескивается. Это называют первым треском.','Зерно при этом увеличивается в объёме, а за всю обжарку теряет около 15% веса: уходит вода. Обжарщик ориентируется на звук, запах и цвет.','Светлую обжарку обычно останавливают сразу после первого треска, тёмную ведут дальше.']},
{id:'blog-arabica-robusta',t:'Арабика и робуста: в чём разница',d:'Ноябрь 2026',s:'Два вида, из которых делают почти весь кофе',c1:'#2f5d50',c2:'#3a281f',x:['Арабика даёт около 60% мирового урожая. У неё сложный вкус с кислинкой и сладостью, но она капризна и растёт высоко в горах.','Робуста выносливее и содержит почти вдвое больше кофеина. Вкус у неё плотный, с ореховой горчинкой, часто её добавляют в итальянский эспрессо.','В нашей обжарке только арабика.']}
];
function blogList(){return `<div class='crumb'><a href='#'>Главная</a> / Блог</div><h1 style='font-size:40px'>Блог Жаровни</h1><p class='sub'>Короткие истории о кофе, которые приятно читать с чашкой в руках.</p><div class='grid'>${B.map(b=>`<a class='bag' href='#${b.id}'>${art(b,'beans')}<h3 style='font-size:18px'>${b.t}</h3><p>${b.s}</p><span class='price'>${b.d}</span></a>`).join('')}</div>`}
function post(b){const o=B.filter(x=>x!==b).slice(0,2).map(x=>`<a class='bag' href='#${x.id}'><h3 style='font-size:18px'>${x.t}</h3><p>${x.s}</p></a>`).join('');return `<div class='crumb'><a href='#blog'>Блог</a> / ${b.t}</div><article class='post story'><h1 style='font-size:clamp(28px,5vw,44px)'>${b.t}</h1><p class='meta'>${b.d}</p>${art(b,'beans')}${b.x.map(t=>`<p>${t}</p>`).join('')}<p><a class='btn' href='#beans'>Попробовать наше зерно</a></p></article><div class='more'><h2 style='font-size:24px'>Читайте также</h2><div class='grid' style='margin-top:16px'>${o}</div></div>`}
const G=n=>n.toLocaleString('ru-RU').replace(/\u00a0/g,' ')+' ₽';
function art(p,k){
 let b='';
 if(k==='bag'){b=`<rect width="240" height="280" fill="${p.c1}" opacity=".28"/><path d="M60 50h120l12 200a10 10 0 0 1-10 10H58a10 10 0 0 1-10-10z" fill="${p.c2}"/><path d="M60 50h120l2 24H58z" fill="#000" opacity=".25"/><circle cx="120" cy="155" r="44" fill="${p.c1}"/><text x="120" y="166" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="700" font-size="30" fill="#2a1b15">${p.ab}</text><text x="120" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" fill="#f3efe6">250 г</text>`}
 else if(k==='beans'){b=`<rect width="240" height="280" fill="${p.c2}"/>`;for(let i=0;i<34;i++){b+=`<g transform="translate(${(i*53)%210+15} ${(i*89)%250+15}) rotate(${(i*47)%180})"><ellipse rx="18" ry="11" fill="#3a281f" stroke="${p.c1}" stroke-opacity=".5"/><path d="M-15 0q15-7 30 0" fill="none" stroke="${p.c1}" stroke-opacity=".7" stroke-width="2"/></g>`}}
 else{b=`<rect width="240" height="280" fill="${p.c1}" opacity=".28"/><g fill="none" stroke="${p.c1}" stroke-width="5" stroke-linecap="round"><path d="M95 70c-12-14 12-22 0-38"/><path d="M125 70c-12-14 12-22 0-38"/><path d="M155 70c-12-14 12-22 0-38"/></g><path d="M55 100h130v50a52 52 0 0 1-52 52h-26a52 52 0 0 1-52-52z" fill="${p.c2}"/><path d="M185 114h10a22 22 0 0 1 0 44h-14" fill="none" stroke="${p.c2}" stroke-width="12"/><ellipse cx="120" cy="100" rx="65" ry="10" fill="#2a1b15"/><ellipse cx="120" cy="220" rx="88" ry="9" fill="#000" opacity=".18"/>`}
 return `<svg viewBox="0 0 240 280" role="img" aria-label="${p.name}">${b}</svg>`;
}
let cart={};try{cart=JSON.parse(localStorage.getItem('cart')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('cart',JSON.stringify(cart))}catch(e){}document.getElementById('cc').textContent=Object.values(cart).reduce((a,b)=>a+b,0)};
const lines=()=>Object.entries(cart).map(([k,q])=>{const [id,s]=k.split('|');const p=P.find(x=>x.id===id);return{k,p,s,q,sum:p.price[s]*q}});
const total=()=>lines().reduce((a,l)=>a+l.sum,0);
const delivery=()=>total()>=2000?0:250;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function card(p){return `<a class="bag" href="#${p.id}">${art(p,'bag')}<h3>${p.name}</h3><p class="o">${p.tag}</p><p>${p.short}</p><span class="price">от ${G(p.price[250])}</span></a>`}
document.querySelector('.beans .grid').innerHTML=P.map(card).join('');
const view=document.getElementById('view'),homeEls=document.querySelectorAll('main,#beans,#visit');
function product(p){
 const others=P.filter(x=>x!==p).map(card).join('');
 return `<div class="crumb"><a href="#beans">Зерно</a> / ${p.name}</div><div class="pd"><div><div class="main" id="mainimg">${art(p,'bag')}</div><div class="thumbs">${['bag','beans','cup'].map((k,i)=>`<button data-k="${k}" aria-label="Фото ${i+1}" ${i===0?'aria-current="true"':''}>${art(p,k)}</button>`).join('')}</div></div>
<div><h1 style="font-size:clamp(30px,5vw,48px)">${p.name}</h1><p class="o" style="color:var(--green);font-weight:700;margin:0 0 12px">${p.tag}</p><p class="lead" style="margin-bottom:0">${p.lead}</p>
<dl class="facts">${p.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
<div class="sizes" role="radiogroup" aria-label="Вес">${[250,1000].map((s,i)=>`<label><input type="radio" name="sz" value="${s}" ${i===0?'checked':''}>${s===1000?'1 кг':'250 г'}<small>${G(p.price[s])}</small></label>`).join('')}</div>
<button class="btn" id="add" style="border:0;cursor:pointer;font:inherit;font-weight:700">Добавить в корзину</button><span id="added" role="status" style="margin-left:12px;color:var(--green);font-weight:700"></span>
<p style="color:var(--muted);font-size:15px;margin-top:20px">Доставка 250 ₽, бесплатно от 2 000 ₽. Самовывоз из кофейни бесплатно. Помол выберем на кассе при получении.</p></div></div>
<div class="story"><h3>Как заваривать</h3><p>${p.brew}</p>${p.story.map(s=>`<h3>${s[0]}</h3><p>${s[1]}</p>`).join('')}</div>
<div class="more"><h2 style="font-size:26px;margin-top:40px">Другие сорта</h2><div class="grid" style="margin-top:20px">${others}</div></div>`;
}
function cartView(){
 const L=lines();
 if(!L.length)return `<div class="crumb"><a href="#">Главная</a> / Корзина</div><h1 style="font-size:40px">Корзина</h1><p class="empty">Пока здесь пусто. <a href="#beans">Выбрать зерно</a></p>`;
 return `<div class="crumb"><a href="#">Главная</a> / Корзина</div><h1 style="font-size:40px">Корзина</h1>${L.map(l=>`<div class="row">${art(l.p,'bag')}<div class="t"><b>${l.p.name}</b><small>${l.s==1000?'1 кг':'250 г'}, ${G(l.p.price[l.s])}</small></div><div class="qty"><button data-d="-1" data-k="${l.k}" aria-label="Меньше">−</button><b>${l.q}</b><button data-d="1" data-k="${l.k}" aria-label="Больше">+</button></div><b style="min-width:90px;text-align:right">${G(l.sum)}</b></div>`).join('')}
<div class="sum"><div><span>Товары</span><span>${G(total())}</span></div><div><span>Доставка</span><span>${delivery()?G(delivery()):'бесплатно'}</span></div><div class="tot"><span>Итого</span><span>${G(total()+delivery())}</span></div><a class="btn" href="#checkout" style="text-align:center;margin-top:16px;display:block">Оформить заказ</a></div>`;
}
function checkout(){
 if(!lines().length){location.hash='cart';return ''}
 return `<div class="crumb"><a href="#cart">Корзина</a> / Оформление</div><h1 style="font-size:40px">Оформление заказа</h1><div class="co"><form id="order"><input name="n" placeholder="Имя" aria-label="Имя" required><input name="t" type="tel" placeholder="Телефон" aria-label="Телефон" required><fieldset><legend>Получение</legend><label><input type="radio" name="d" value="c" checked>Курьер (250 ₽, бесплатно от 2 000 ₽)</label><label><input type="radio" name="d" value="s">Самовывоз, ул. Школьная, 7</label></fieldset><input name="a" id="addr" placeholder="Адрес доставки" aria-label="Адрес доставки" required><fieldset><legend>Оплата</legend><label><input type="radio" name="p" checked>При получении, картой или наличными</label></fieldset><button class="btn" style="border:0;cursor:pointer;font:inherit;font-weight:700">Подтвердить заказ</button></form>
<div><h2 style="font-size:22px">Ваш заказ</h2>${lines().map(l=>`<div class="row"><div class="t">${l.p.name}<small>${l.s==1000?'1 кг':'250 г'} × ${l.q}</small></div><b>${G(l.sum)}</b></div>`).join('')}<div class="sum" style="margin-left:0"><div class="tot" id="ctot"><span>Итого</span><span>${G(total()+delivery())}</span></div></div></div></div>`;
}
function route(){
 const h=location.hash.slice(1),p=P.find(x=>x.id===h);let html=null;
 if(p)html=product(p);else if(h==='blog')html=blogList();else if(B.some(x=>x.id===h))html=post(B.find(x=>x.id===h));else if(h==='cart')html=cartView();else if(h==='checkout')html=checkout();else if(h==='done')html=`<div class="done"><h1 style="font-size:36px">Спасибо за заказ</h1><p class="lead" id="dmsg">${window.lastMsg||'Мы свяжемся с вами в течение часа.'}</p><a class="btn" href="#">На главную</a></div>`;
 homeEls.forEach(e=>e.hidden=html!==null);view.hidden=html===null;
 if(html!==null){view.innerHTML=html;window.scrollTo(0,0);bind(p)}
 else if(h){const el=document.getElementById(h);if(el)el.scrollIntoView()}
 save();
}
function bind(p){
 view.querySelectorAll('.thumbs button').forEach(b=>b.onclick=()=>{document.getElementById('mainimg').innerHTML=art(p,b.dataset.k);view.querySelectorAll('.thumbs button').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','true')});
 const add=document.getElementById('add');
 if(add)add.onclick=()=>{const s=view.querySelector('[name=sz]:checked').value,k=p.id+'|'+s;cart[k]=(cart[k]||0)+1;save();document.getElementById('added').textContent='Добавлено. Перейти в корзину можно справа вверху.'};
 view.querySelectorAll('.qty button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;cart[k]+=+b.dataset.d;if(cart[k]<=0)delete cart[k];save();route()});
 const f=document.getElementById('order');
 if(f){f.querySelectorAll('[name=d]').forEach(r=>r.onchange=()=>{const s=f.d.value==='s',a=document.getElementById('addr');a.hidden=s;a.required=!s;document.getElementById('ctot').lastElementChild.textContent=G(total()+(s?0:delivery()))});
 f.onsubmit=e=>{e.preventDefault();const n=esc(f.n.value),num=Math.floor(1000+Math.random()*9000);try{const c=window.SITE_CONFIG;if(c.chatApi)fetch(c.chatApi.replace(/\/$/,'')+'/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.n.value,phone:f.t.value,delivery:f.d.value==='s'?'Самовывоз':'Курьер: '+f.a.value,total:total()+(f.d.value==='s'?0:delivery()),items:lines().map(l=>l.p.name+' '+(l.s==1000?'1 кг':'250 г')+' × '+l.q)})})}catch(e){}
cart={};save();window.lastMsg=`${n}, ваш заказ № ${num} принят. Мы позвоним вам в течение часа, чтобы подтвердить детали.`;location.hash='done'}}
}
addEventListener('hashchange',route);route();
/* карта */
(()=>{const c=window.SITE_CONFIG,q=encodeURIComponent(c.address),ll=c.lon+'%2C'+c.lat;document.getElementById('visit').insertAdjacentHTML('beforeend',`<div class='mapbox'><h2 style='font-size:28px'>Мы на карте</h2><p class='sub'>${c.mapNote}</p><iframe title='Карта: кофейня Жаровня' src='https://yandex.ru/map-widget/v1/?ll=${ll}&z=16&l=map&pt=${c.lon},${c.lat},pm2rdm' width='100%' height='380' style='border:0;border-radius:20px;display:block' loading='lazy' allowfullscreen></iframe><div class='acts'><a class='btn' href='https://yandex.ru/maps/?rtext=~${c.lat},${c.lon}&rtt=auto' target='_blank' rel='noopener'>Построить маршрут</a><a class='btn alt' href='https://yandex.ru/maps/?text=${q}' target='_blank' rel='noopener'>Открыть в Яндекс Картах</a></div></div>`)})();
/* падающие зёрна */
(()=>{const rm=matchMedia('(prefers-reduced-motion:reduce)');if(rm.matches)return;const cv=document.getElementById('fall'),cx=cv.getContext('2d');let W,H;const N=38,bs=[];
for(let i=0;i<N;i++)bs.push({x:Math.random(),y:Math.random()*900,s:9+Math.random()*17,v:.5+Math.random()*1.1,r:Math.random()*6,rv:(Math.random()-.5)*.8,sw:.4+Math.random()*.8,ph:Math.random()*6});
function size(){const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0)}size();addEventListener('resize',size);
function frame(){const t=performance.now()/1000,sy=scrollY,home=!document.querySelector('main').hidden;cx.clearRect(0,0,W,H);
const f=Math.max(0,1-sy/(H*1.1));if(home&&f>0){const dark=matchMedia('(prefers-color-scheme:dark)').matches&&document.documentElement.dataset.theme!=='light';
for(const b of bs){const y=((b.y+sy*b.v*.9+t*16*b.v)%(H+80))-40,x=b.x*W+Math.sin(t*b.sw+b.ph)*20;cx.save();cx.translate(x,y);cx.rotate(b.r+sy*.004*b.v+t*b.rv);cx.globalAlpha=.5*f;
cx.fillStyle=dark?'#8a5d40':'#4a2f22';cx.beginPath();cx.ellipse(0,0,b.s,b.s*.62,0,0,7);cx.fill();cx.strokeStyle=dark?'#1a120e':'#e8a33d';cx.lineWidth=Math.max(1.5,b.s/9);cx.beginPath();cx.moveTo(-b.s*.85,0);cx.quadraticCurveTo(0,-b.s*.35,b.s*.85,0);cx.stroke();cx.restore()}}
requestAnimationFrame(frame)}frame()})();
/* чат поддержки */
(()=>{const $=id=>document.getElementById(id),body=$('chb'),API=(window.SITE_CONFIG.chatApi||'').replace(/\/$/,''),FALL='Чат сейчас недоступен. Позвоните нам: +7 (900) 000-00-00.';
let log=[],last=0,sid='',timer=null;
try{sid=localStorage.getItem('sid')||'';log=JSON.parse(localStorage.getItem('chatlog')||'[]');last=+localStorage.getItem('chatlast')||0}catch(e){}
if(!sid){sid=Math.random().toString(36).slice(2,10)+Date.now().toString(36);try{localStorage.setItem('sid',sid)}catch(e){}}
const store=()=>{try{localStorage.setItem('chatlog',JSON.stringify(log.slice(-100)));localStorage.setItem('chatlast',last)}catch(e){}};
function draw(){body.innerHTML='';if(!log.length){const p=document.createElement('p');p.className='cnote';p.textContent='Здравствуйте! Напишите вопрос про заказ, зерно или доставку.';body.appendChild(p)}log.forEach(m=>{const d=document.createElement('div');d.className='m'+(m.me?' me':'');d.textContent=m.text;body.appendChild(d)});body.scrollTop=body.scrollHeight}
async function poll(){try{const r=await fetch(API+'/poll?sid='+encodeURIComponent(sid)+'&after='+last);const j=await r.json();if(j.replies&&j.replies.length){j.replies.forEach(x=>{log.push({text:x.text});last=Math.max(last,x.id)});store();draw()}}catch(e){}}
$('chatBtn').onclick=()=>{const p=$('chatPanel'),o=p.hidden;p.hidden=!o;$('chatBtn').setAttribute('aria-expanded',o);clearInterval(timer);if(!o)return;if(!API){body.innerHTML='';const n=document.createElement('p');n.className='cnote';n.textContent=FALL;body.appendChild(n);$('chf').hidden=true;return}$('chf').hidden=false;draw();poll();timer=setInterval(poll,4000)};
$('chx').onclick=()=>{$('chatPanel').hidden=true;clearInterval(timer);$('chatBtn').setAttribute('aria-expanded',false)};
$('chf').onsubmit=async e=>{e.preventDefault();const t=$('chi').value.trim();if(!t||!API)return;$('chi').value='';log.push({text:t,me:true});store();draw();try{const r=await fetch(API+'/message',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sid,text:t})});if(!r.ok)throw 0}catch(err){log.push({text:'Не удалось отправить. '+FALL});draw()}}})();
