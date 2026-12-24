let language='bn';
const langBtn=document.getElementById('langBtn');
function setLanguage(next){language=next;document.documentElement.lang=next;document.querySelectorAll('[data-bn][data-en]').forEach(el=>{el.textContent=el.dataset[next]});document.querySelectorAll('[data-placeholder-bn]').forEach(el=>el.placeholder=el.dataset['placeholder'+(next==='bn'?'Bn':'En')]);}
langBtn.addEventListener('click',()=>setLanguage(language==='bn'?'en':'bn'));
document.getElementById('year').textContent=new Date().getFullYear();
let active='all';
function filterCards(){const q=document.getElementById('searchInput').value.trim().toLowerCase();document.querySelectorAll('.content-card').forEach(card=>{const matchesCategory=active==='all'||card.dataset.category===active;const matchesText=card.textContent.toLowerCase().includes(q);card.hidden=!(matchesCategory&&matchesText);});}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');active=btn.dataset.filter;filterCards();}));
document.getElementById('searchInput').addEventListener('input',filterCards);
if('serviceWorker' in navigator && location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
