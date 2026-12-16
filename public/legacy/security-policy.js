
const B="https://www.coderegimetechnologies.com/";
const $=i=>document.getElementById(i)||document.createElement("div");
const S=[["🛒","AI eCommerce Development","AI-powered eCommerce websites and apps built to sell smarter.","ai-ecommerce-website-development-services/"],
["🧩","Clone Script Development","Ready-to-launch, fully customisable platforms with full source code.","clone-script-development-services/"],
["⛓️","Blockchain Development","Blockchain solutions that give you protection, without delay.","blockchain-development-services/"],
["📱","Mobile App Development","High-standard mobile apps for all platforms.","mobile-app-development/"],
["🍎","iOS App Development","Apps built for the Apple ecosystem.","ios-app-development/"],
["🐦","Flutter Development","Cross-platform apps from a single Flutter codebase.","flutter-app-development/"],
["🤖","Android App Development","Robust apps built for the Android platform.","android-app-development/"],
["🌐","Web App Development","Responsive, well-secured and robust web applications.","web-app-development/"],
["🏢","Enterprise App Development","Scalable enterprise apps for complex workflows.","enterprise-app-development/"]];
const P=[["FoodRegime","Food delivery platform with real-time tracking.","Complete ecosystem for customers, restaurants & delivery partners.","ubereats-clone/"],
["CabRegime","Taxi booking platform with secure payments.","Real-time ride tracking and driver management system.","uber-clone/"],
["HandymanRegime","On-demand home services platform.","Book verified professionals with multi-service support.","uber-for-handyman-app/"],
["Fintech App","Fintech app development.","Digital finance apps built securely for your business.","fintech-app-development/"],
["Flight Booking App","Flight booking app development.","Search and book flights with a streamlined app experience.","flight-booking-app/"],
["AI Social Media Management","AI social media management app.","Custom AI-driven app to manage your social media.","custom-ai-social-media-management-app-development/"]];
const h=(id,s)=>{const el=$(id);if(el)el.innerHTML=s};
const RT={"ubereats-clone/":"/products/foodregime-ubereats-clone","uber-clone/":"/products/cabregime-uber-clone","contact-us/":"/contact-us","about-us/":"/about-us","Portfolio/":"/portfolio","blog/":"/blog"};const ext=u=>RT[u]||B+u;
const COL6=["#4285F4","#EA4335","#FBBC05","#34A853"],PI=["🍔","🚖","🛠️","💳","✈️","📣"],dl=(u,i,ic,t,d)=>`<a href="${u}" style="--i:${i};--c:${COL6[i%4]}"><span class="di">${ic}</span><span><b>${t}</b><small>${d}</small></span></a>`;h("legacy-ddS",S.map((s,i)=>dl(ext(s[3]),i,s[0],s[1],s[2])).join(""));
h("legacy-ddP",P.map((p,i)=>dl(ext(p[3]),i,PI[i],p[0],p[1])).join(""));
h("fS",S.map(s=>`<a href="${ext(s[3])}">${s[1]}</a>`).join(""));h("fP",P.map(p=>`<a href="${ext(p[3])}">${p[0]}</a>`).join(""));
if($("sub"))$("sub").onsubmit=e=>{e.preventDefault();const m=e.target.querySelector("input").value;location.href="mailto:sales@coderegimetechnologies.com?subject="+encodeURIComponent("Subscribe to updates")+"&body="+encodeURIComponent("Please subscribe this email address: "+m)};
const tg=$("legacy-tg"),rt=document.documentElement;
function setT(t){rt.setAttribute("data-theme",t);tg.textContent=t=="light"?"🌙":"☀️";tg.setAttribute("aria-label",t=="light"?"Switch to dark theme":"Switch to light theme");tg.setAttribute("aria-pressed",t=="light");try{localStorage.setItem("crt",t)}catch(e){}}
setT(rt.getAttribute("data-theme")||"dark");tg.onclick=()=>setT(rt.getAttribute("data-theme")=="light"?"dark":"light");
const hd=$("legacy-hd"),nv=$("legacy-nv"),bg=$("legacy-bg");
addEventListener("scroll",()=>hd.classList.toggle("s",scrollY>30),{passive:true});
bg.onclick=()=>{const o=nv.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.textContent=o?"✕":"☰"};
nv.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nv.classList.remove("open");bg.textContent="☰"}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){tl.forEach(a=>a.classList.toggle("on",a.hash=="#"+e.target.id))}}),{rootMargin:"-20% 0px -70% 0px"});
const tl=[...document.querySelectorAll(".pv-toc a")];document.querySelectorAll(".pv-c").forEach(s=>io.observe(s));

$("cf").onsubmit=e=>{e.preventDefault();const g=i=>$(i).value;$("st").textContent="Opening your email app…";location.href="mailto:sales@coderegimetechnologies.com?subject="+encodeURIComponent("Support enquiry from "+g("n"))+"&body="+encodeURIComponent(g("m")+"\n\n"+g("n")+"\n"+g("e")+(g("p")?"\n"+g("p"):""))};
