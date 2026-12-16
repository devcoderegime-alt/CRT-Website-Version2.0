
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
const RT={"ubereats-clone/":"/products/foodregime-ubereats-clone","uber-clone/":"/products/cabregime-uber-clone","contact-us/":"/contact-us","about-us/":"/about-us","Portfolio/":"/portfolio"};const ext=u=>RT[u]||B+u;
const COL6=["#4285F4","#EA4335","#FBBC05","#34A853"],PI=["🍔","🚖","🛠️","💳","✈️","📣"],dl=(u,i,ic,t,d)=>`<a href="${u}" style="--i:${i};--c:${COL6[i%4]}"><span class="di">${ic}</span><span><b>${t}</b><small>${d}</small></span></a>`;h("legacy-ddS",S.map((s,i)=>dl(ext(s[3]),i,s[0],s[1],s[2])).join(""));
h("legacy-ddP",P.map((p,i)=>dl(ext(p[3]),i,PI[i],p[0],p[1])).join(""));
h("fS",S.map(s=>`<a href="${ext(s[3])}">${s[1]}</a>`).join(""));h("fP",P.map(p=>`<a href="${ext(p[3])}">${p[0]}</a>`).join(""));

const R3=["#4285F4","#EA4335","#FBBC05","#34A853"],FORM_ENDPOINT="";
const FQ=[["How long does it take to develop a custom software solution?","Timelines vary based on complexity. A simple web app may take 4–8 weeks, while enterprise-grade solutions can take 4–6 months. We'll provide a detailed timeline after our discovery call."],["Do you offer post-launch maintenance and support?","Yes, we offer flexible maintenance packages including bug fixes, performance monitoring, updates, and 24/7 support depending on your plan."],["What technologies does your team specialize in?","Our team is proficient in React, Node.js, Python, Flutter, AWS, and more. We select the best stack based on your project needs and scalability goals."],["How do we communicate during the project?","We use Slack, Jira, and weekly video calls to keep you informed. You'll have a dedicated project manager as your single point of contact throughout."],["Can I get a free consultation before committing?","Absolutely! We offer a free 30-minute discovery call to understand your requirements and provide an initial assessment — no strings attached."]];
{const qs=$("qs"),ms=$("msgs");let tm;qs.innerHTML=FQ.map((f,i)=>`<button class="ct-q" style="--c:${R3[i%4]}" data-i="${i}">${f[0]}</button>`).join("");
const ask=i=>{clearTimeout(tm);qs.querySelectorAll(".ct-q").forEach((b,k)=>b.classList.toggle("on",k==i));ms.innerHTML=`<div class="ct-b u">${FQ[i][0]}</div><div class="ct-b a t" id="ty"><i></i><i></i><i></i></div>`;
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;tm=setTimeout(()=>{const t=$("ty");if(t){t.className="ct-b a";t.textContent=FQ[i][1]}},rm?0:900)};
qs.querySelectorAll(".ct-q").forEach(b=>b.onclick=()=>ask(+b.dataset.i));ask(0)}
{const st=[...document.querySelectorAll(".ct-st")],pg=$("pg"),dots=[...pg.children],nx=$("nx"),sb=$("sb"),bk=$("bk"),cf=$("cf");let k=0;
const show=n=>{k=n;st.forEach((s,i)=>s.classList.toggle("on",i==n));pg.style.setProperty("--s",n);dots.forEach((d,i)=>{d.classList.toggle("on",i==n);d.classList.toggle("done",i<n)});bk.hidden=n==0;nx.hidden=n==2;sb.hidden=n!=2};
const bad=(el,b)=>{const f=el.closest(".ct-fd");f&&f.classList.toggle("err",b);return b};
const val=n=>{let bd=false;st[n].querySelectorAll("[required]").forEach(el=>{let b=!el.value.trim();if(el.type=="email"&&!b)b=!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());if(bad(el,b))bd=true});if(n==2){const c=$("ck");$("ckw").classList.toggle("err",!c.checked);if(!c.checked)bd=true}return!bd};
nx.onclick=()=>{if(val(k))show(k+1)};bk.onclick=()=>show(k-1);cf.querySelectorAll("input,select,textarea").forEach(e=>e.addEventListener("input",()=>{bad(e,false);$("ckw").classList.remove("err")}));
cf.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.tagName!="TEXTAREA"){e.preventDefault();k<2?nx.click():sb.click()}});
cf.addEventListener("submit",async e=>{e.preventDefault();if(!val(2))return;const d=Object.fromEntries(new FormData(cf).entries());let ok=false;
if(FORM_ENDPOINT){sb.disabled=true;try{const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});ok=r.ok}catch(_){}sb.disabled=false;if(!ok){alert("Sorry, we couldn't send your message. Please email sales@coderegimetechnologies.com or message us on WhatsApp.");return}}
else{const body=Object.entries(d).map(([a,b])=>a+": "+b).join("\n");location.href="mailto:sales@coderegimetechnologies.com?subject="+encodeURIComponent("Project enquiry – "+d.Service)+"&body="+encodeURIComponent(body);$("okh").textContent="Almost there!";$("okp").textContent="Your email app should have opened with your message ready – just press send. You can also reach us instantly on WhatsApp."}
cf.hidden=true;pg.hidden=true;document.querySelector(".ct-form .s").hidden=true;$("ok").classList.add("on")});show(0)}

if($("sub"))$("sub").onsubmit=e=>{e.preventDefault();const m=e.target.querySelector("input").value;location.href="mailto:sales@coderegimetechnologies.com?subject="+encodeURIComponent("Subscribe to updates")+"&body="+encodeURIComponent("Please subscribe this email address: "+m)};
// header / menu
const tg=$("legacy-tg"),rt=document.documentElement;
function setT(t){rt.setAttribute("data-theme",t);tg.textContent=t=="light"?"🌙":"☀️";tg.setAttribute("aria-label",t=="light"?"Switch to dark theme":"Switch to light theme");tg.setAttribute("aria-pressed",t=="light");try{localStorage.setItem("crt",t)}catch(e){}}
setT(rt.getAttribute("data-theme")||"dark");tg.onclick=()=>setT(rt.getAttribute("data-theme")=="light"?"dark":"light");
const hd=$("legacy-hd"),nv=$("legacy-nv"),bg=$("legacy-bg");
addEventListener("scroll",()=>hd.classList.toggle("s",scrollY>30),{passive:true});
bg.onclick=()=>{const o=nv.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.textContent=o?"✕":"☰"};
nv.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nv.classList.remove("open");bg.textContent="☰"}));
// reveal + count-up + steps line
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");
if(e.target.id=="stats")e.target.querySelectorAll("[data-n]").forEach(el=>{const n=+el.dataset.n,t=rm?1:1400,s=performance.now();
const f=now=>{const p=Math.min((now-s)/t,1);el.textContent=Math.round(n*p)+"+";p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)});
io.unobserve(e.target)}),{threshold:.2});
document.querySelectorAll(".rv,#steps").forEach(e=>io.observe(e));
