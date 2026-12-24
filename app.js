const hadiths=[
{id:1,title:"নিয়তের গুরুত্ব",ar:"إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",bn:"নিশ্চয়ই 모든 কাজ নিয়তের ওপর নির্ভরশীল। প্রত্যেক ব্যক্তি তাই পাবে, যা সে নিয়ত করেছে।",ref:"সহিহ আল-বুখারি ১",url:"https://sunnah.com/bukhari:1"},
{id:2,title:"নিজের জন্য যা ভালোবাসে",ar:"لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",bn:"তোমাদের কেউ প্রকৃত মুমিন হতে পারবে না, যতক্ষণ না সে নিজের জন্য যা ভালোবাসে, তার ভাইয়ের জন্যও তা ভালোবাসে।",ref:"সহিহ আল-বুখারি ১৩; সহিহ মুসলিম ৪৫",url:"https://sunnah.com/bukhari:13"},
{id:3,title:"ভালো কথা বলা",ar:"مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",bn:"যে ব্যক্তি আল্লাহ ও শেষ দিনের প্রতি ঈমান রাখে, সে যেন ভালো কথা বলে অথবা নীরব থাকে।",ref:"সহিহ আল-বুখারি ৬০১৮; সহিহ মুসলিম ৪৭",url:"https://sunnah.com/bukhari:6018"}
];
const adhkar=[
{ar:"سُبْحَانَ اللَّهِ",name:"সুবহানাল্লাহ",meaning:"আল্লাহ পবিত্র ও সব ত্রুটি থেকে মুক্ত।"},
{ar:"الْحَمْدُ لِلَّهِ",name:"আলহামদুলিল্লাহ",meaning:"সমস্ত প্রশংসা আল্লাহর জন্য।"},
{ar:"اللَّهُ أَكْبَرُ",name:"আল্লাহু আকবার",meaning:"আল্লাহ সর্বশ্রেষ্ঠ।"},
{ar:"أَسْتَغْفِرُ اللَّهَ",name:"আস্তাগফিরুল্লাহ",meaning:"আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি।"},
{ar:"لَا إِلَٰهَ إِلَّا اللَّهُ",name:"লা ইলাহা ইল্লাল্লাহ",meaning:"আল্লাহ ছাড়া সত্য কোনো উপাস্য নেই।"},
{ar:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",name:"লা হাওলা ওয়ালা কুওয়াতা ইল্লা বিল্লাহ",meaning:"আল্লাহর সাহায্য ছাড়া পাপ থেকে বাঁচার এবং সৎকাজ করার কোনো শক্তি নেই।"},
{ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",name:"সুবহানাল্লাহি ওয়া বিহামদিহি",meaning:"আমি আল্লাহর পবিত্রতা ও প্রশংসা ঘোষণা করছি।"},
{ar:"سُبْحَانَ اللَّهِ الْعَظِيمِ",name:"সুবহানাল্লাহিল আযিম",meaning:"মহান আল্লাহ পবিত্র ও সব ত্রুটি থেকে মুক্ত।"},
{ar:"اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ",name:"আল্লাহুম্মা সাল্লি আলা মুহাম্মাদ",meaning:"হে আল্লাহ, মুহাম্মদ (সা.)-এর প্রতি রহমত বর্ষণ করুন।"},
{ar:"رَبِّ اغْفِرْ لِي",name:"রব্বিগফিরলি",meaning:"হে আমার রব, আমাকে ক্ষমা করুন।"}
];
const bn=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
let selected=0,count=Number(localStorage.getItem("sn-count")||0),saved=JSON.parse(localStorage.getItem("sn-saved")||"[]");
function renderHadith(filter=""){document.querySelector("#hadithList").innerHTML=hadiths.filter(h=>(h.title+h.bn+h.ref).includes(filter)).map(h=>`<article class="card"><button class="save" data-save="${h.id}">${saved.includes("h"+h.id)?"★ সংরক্ষিত":"☆ বুকমার্ক"}</button><h3>${h.title}</h3><p class="arabic" dir="rtl">${h.ar}</p><p><b>বাংলা অর্থ:</b> ${h.bn}</p><p class="ref">${h.ref} · <a href="${h.url}" target="_blank" rel="noopener">মূল রেফারেন্স</a></p></article>`).join("")||'<div class="empty">কোনো হাদিস পাওয়া যায়নি।</div>'}
function renderDhikr(){document.querySelector("#dhikrList").innerHTML=adhkar.map((d,i)=>`<article class="card dhikr-card ${i===selected?"selected":""}" data-d="${i}"><h3>${i+1}. ${d.name}</h3><p class="arabic" dir="rtl">${d.ar}</p><p><b>বাংলা উচ্চারণ:</b> ${d.name}</p><p><b>বাংলা অর্থ:</b> ${d.meaning}</p></article>`).join("");document.querySelector("#selectedDhikr").textContent="নির্বাচিত: "+adhkar[selected].name;document.querySelector("#count").textContent=bn(count)}
function renderSaved(){let items=saved.map(x=>x[0]==="h"?hadiths.find(h=>"h"+h.id===x):null).filter(Boolean);document.querySelector("#savedList").innerHTML=items.map(h=>`<article class="card"><h3>${h.title}</h3><p class="arabic" dir="rtl">${h.ar}</p><p>${h.bn}</p><p class="ref">${h.ref}</p></article>`).join("")||'<div class="empty">এখনো কোনো হাদিস বুকমার্ক করা হয়নি।</div>'}
function tab(id){document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===id));window.scrollTo(0,0)}
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>tab(b.dataset.tab));document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>tab(b.dataset.go));
document.querySelector("#hadithList").addEventListener("click",e=>{let id=e.target.dataset.save;if(!id)return;let key="h"+id;saved=saved.includes(key)?saved.filter(x=>x!==key):[...saved,key];localStorage.setItem("sn-saved",JSON.stringify(saved));renderHadith();renderSaved()});
document.querySelector("#searchHadith").oninput=e=>renderHadith(e.target.value.trim());
document.querySelector("#dhikrList").addEventListener("click",e=>{let c=e.target.closest("[data-d]");if(!c)return;selected=Number(c.dataset.d);renderDhikr()});
document.querySelector("#plus").onclick=()=>{count++;store()};document.querySelector("#minus").onclick=()=>{count=Math.max(0,count-1);store()};document.querySelector("#reset").onclick=()=>{count=0;store()};function store(){localStorage.setItem("sn-count",count);renderDhikr()}
renderHadith();renderDhikr();renderSaved();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));