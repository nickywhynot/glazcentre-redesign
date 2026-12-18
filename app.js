'use strict';
const q=(sel)=>document.querySelector(sel);
const $$=(sel)=>[...document.querySelectorAll(sel)];
const ext='https://tumen.glazcentre.ru/';
const closeMenus=(except=null)=>{for(const t of $$('button[aria-controls]')){if(t===except)continue;const p=document.getElementById(t.getAttribute('aria-controls'));if(p)p.hidden=true;t.setAttribute('aria-expanded','false');}q('#mobile-trigger').setAttribute('aria-label','Открыть меню');};
for(const t of $$('button[aria-controls]'))t.addEventListener('click',()=>{const p=document.getElementById(t.getAttribute('aria-controls')),open=p.hidden;closeMenus(t);p.hidden=!open;t.setAttribute('aria-expanded',String(open));if(t.id==='mobile-trigger')t.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');});
document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenus();else if(e.target.closest('.dropdown a,.mobile-nav a'))closeMenus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=q('button[aria-controls][aria-expanded="true"]');if(active){closeMenus();active.focus();}}});
q('#vision').addEventListener('click',e=>{const on=document.documentElement.classList.toggle('contrast');e.currentTarget.setAttribute('aria-pressed',String(on));e.currentTarget.setAttribute('aria-label',on?'Выключить высокую контрастность':'Включить высокую контрастность');});
const slides=[
['Микрохирургия глаза в Тюмени','Видеть мир','во всех деталях','Диагностика, лазерная коррекция зрения и лечение катаракты в «ГлазЦентре».','Записаться на приём',ext+'online-zapis/'],
['Направления клиники','Зрение','в фокусе','Диагностика и лечение зрения: направления для взрослых и детей.','К направлениям','#services'],
['Команда клиники','Наши','специалисты','Рефракционные, лазерные, катарактальные хирурги и детские офтальмологи.','Посмотреть врачей','#doctors']
];
let n=0;for(const btn of $$('[data-step]'))btn.addEventListener('click',()=>{n=(n+Number(btn.dataset.step)+slides.length)%slides.length;const [k,h,s,intro,cta,url]=slides[n];q('.hero').dataset.slide=n;q('#kicker').textContent=k;q('#headline').textContent=h;q('#subheadline').textContent=s;q('#intro').textContent=intro;q('#hero-cta span').textContent=cta;q('#hero-cta').setAttribute('href',url);if(url.startsWith('#'))q('#hero-cta').removeAttribute('target');else q('#hero-cta').target='_blank';q('.slide-current').textContent=String(n+1).padStart(2,'0');q('.hero-copy').classList.remove('switching');void q('.hero-copy').offsetWidth;q('.hero-copy').classList.add('switching');});
const panels={
callback:['Связаться с клиникой','Это демонстрационный сайт. Здесь мы не принимаем заявки и не собираем медицинские данные. Позвоните в клинику или перейдите к записи на её официальном сайте.',[['Перейти к официальной записи',ext+'online-zapis/'],['Позвонить: +7 (3452) 66-66-03','tel:+73452666603']]],
insurance:['ОМС и ДМС','Условия оказания помощи и порядок обращения опубликованы на официальном сайте клиники.',[['Информация по ОМС',ext+'oms/'],['Информация по ДМС',ext+'dms/']]],
concept:['О концепте','Независимый демонстрационный редизайн. Это не официальный сайт клиники. Все сведения о врачах, услугах и записи уточняйте в «ГлазЦентре». На этой странице нет форм, аналитики или хранения данных пациентов.',[['Официальный сайт клиники',ext]]]
};
const dialog=q('#dialog');
for(const trigger of $$('[data-modal]'))trigger.addEventListener('click',()=>{const [title,txt,links]=panels[trigger.dataset.modal];closeMenus();q('#dialog-title').textContent=title;q('.dialog-text').textContent=txt;const dest=q('.dialog-links');dest.replaceChildren();for(const [title,href] of links){const a=document.createElement('a');a.textContent=title;a.href=href;if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer';}dest.append(a);}dialog.showModal();});
q('.dismiss').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});