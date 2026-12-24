const hadiths=[
{ar:"إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",bn:"নিশ্চয়ই 모든 কাজ নিয়তের ওপর নির্ভরশীল। আর প্রত্যেক ব্যক্তি তাই পাবে, যা সে নিয়ত করেছে।",ref:"সহিহ আল-বুখারি, ১",url:"https://sunnah.com/bukhari:1"},
{ar:"لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",bn:"তোমাদের কেউ প্রকৃত মুমিন হতে পারবে না, যতক্ষণ না সে নিজের জন্য যা ভালোবাসে, তার ভাইয়ের জন্যও তা ভালোবাসে।",ref:"সহিহ আল-বুখারি, ১৩",url:"https://sunnah.com/bukhari:13"},
{ar:"مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",bn:"যে ব্যক্তি আল্লাহ ও আখিরাতের প্রতি ঈমান রাখে, সে যেন ভালো কথা বলে অথবা চুপ থাকে।",ref:"সহিহ আল-বুখারি, ৬০১৮",url:"https://sunnah.com/bukhari:6018"}
];
const list=document.getElementById('hadithList');
function render(q=''){list.innerHTML='';hadiths.filter(h=>(h.bn+h.ref).toLowerCase().includes(q.toLowerCase())).forEach(h=>{const a=document.createElement('article');a.className='item';a.innerHTML=`<div class="arabic" dir="rtl">${h.ar}</div><p>${h.bn}</p><div class="ref">${h.ref} · <a href="${h.url}" target="_blank" rel="noopener">মূল সূত্র দেখুন</a></div>`;list.appendChild(a)})}
render();document.getElementById('search').addEventListener('input',e=>render(e.target.value));
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tabs button,.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById(b.dataset.tab).classList.add('active')}));
let n=0;const count=document.getElementById('count');const bn=x=>String(x).replace(/[0-9]/g,d=>'০১২৩৪৫৬৭৮৯'[d]);document.getElementById('plus').onclick=()=>{count.textContent=bn(++n)};document.getElementById('reset').onclick=()=>{n=0;count.textContent='০'};
