const menuBtn=document.getElementById("menuBtn"),nav=document.getElementById("nav");
menuBtn?.addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();

const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

const heroShots=[
"assets/nextgen/dashboard.webp",
"assets/nextgen/reports.webp",
"assets/nextgen/sales.webp",
"assets/nextgen/print-themes.webp"
];
const heroShot=document.getElementById("heroShot");let heroIndex=0;
if(heroShot&&!reduceMotion){setInterval(()=>{heroIndex=(heroIndex+1)%heroShots.length;heroShot.style.opacity=".12";setTimeout(()=>{heroShot.src=heroShots[heroIndex];heroShot.style.opacity="1"},220)},4300)}

const shots=[
{title:"Dashboard",src:"assets/nextgen/dashboard.webp",caption:"Live sales, purchase, stock and performance analytics."},
{title:"Sign In",src:"assets/nextgen/login.webp",caption:"Premium secure sign-in with offline-first positioning."},
{title:"Sales Entry",src:"assets/nextgen/sales.webp",caption:"Modern GST billing with customer, payment and tax details."},
{title:"Reports",src:"assets/nextgen/reports.webp",caption:"GST, ledgers, trial balance, P&L, stock and more."},
{title:"Print Themes",src:"assets/nextgen/print-themes.webp",caption:"Multiple professional invoice layouts with visual previews."},
{title:"Audit Log",src:"assets/nextgen/audit.webp",caption:"Searchable security and activity history."}
];
const image=document.getElementById("showcaseImage"),title=document.getElementById("shotTitle"),caption=document.getElementById("shotCaption");
document.querySelectorAll(".shot-btn").forEach(btn=>btn.addEventListener("click",()=>{const i=Number(btn.dataset.index);document.querySelectorAll(".shot-btn").forEach(b=>b.classList.remove("active"));btn.classList.add("active");image.style.opacity=".12";setTimeout(()=>{image.src=shots[i].src;title.textContent=shots[i].title;caption.textContent=shots[i].caption;image.style.opacity="1"},160)}));

const copy=document.getElementById("copySha"),toast=document.getElementById("toast");
copy?.addEventListener("click",async()=>{const value=document.getElementById("shaValue").textContent.trim();try{await navigator.clipboard.writeText(value);toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1600)}catch{copy.textContent="Select & copy"}});

const film=document.querySelector(".film-frame video");
if(film&&!reduceMotion){const filmIO=new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting?film.play().catch(()=>{}):film.pause()),{threshold:.12});filmIO.observe(film)}
