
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
const I=[["🍔","Food",""],["💳","Fintech App Development","fintech-app-development/"],["🏥","Health Care",""],["✈️","Tourism",""],["🏛️","Politics",""],["💄","Beauty and Cosmetics",""],["🚚","Logistics",""],["🛠️","Home Services",""],["🎓","Education",""],["👗","Fashion",""],["🎬","Entertainment",""],["🛍️","E-Commerce",""],["📲","Super Apps",""]];
const h=(id,s)=>{const el=$(id);if(el)el.innerHTML=s};
const RT={"ubereats-clone/":"/products/foodregime-ubereats-clone","uber-clone/":"/products/cabregime-uber-clone","uber-for-handyman-app/":"/products/handymanregime-app","contact-us/":"/contact-us","about-us/":"/about-us","Portfolio/":"/portfolio","blog/":"/blog","careers/":"/careers"};const ext=u=>RT[u]||B+u;
h("fS",S.map(s=>`<a href="${ext(s[3])}">${s[1]}</a>`).join(""));h("fP",P.map(p=>`<a href="${ext(p[3])}">${p[0]}</a>`).join(""));
const DC=["#4285F4","#EA4335","#FBBC05","#34A853"];
const WHY=[["🧑‍💻","Core Expertise","Our team has talented developers with years of experience designing web applications."],["🧩","Custom Solutions","Our developers have years of experience designing web applications tailored to your business."],["🤝","Trustworthiness","As a leading web app development company, we bring transparency and accuracy, with no hidden costs."],["🛡️","Reliability","Our designs grow in step with your success. We launch on time and prioritize on-time support."]];
h("why",WHY.map((w,i)=>`<article class="card svc rv" style="--c:${DC[i%4]}"><div class="ic">${w[0]}</div><h3>${w[1]}</h3><p>${w[2]}</p></article>`).join(""));
const ST=[["Collecting Overall Ideas","We gather plans and requirements for your business."],["Crafted Design","We craft a vision and usage for your web app that matches your brand, down to every detail."],["Development Process","Our developers build a secure, robust, high-performance web app."],["Test Nets","We test quality and fix errors, bugs and issues, so the launch is error-free."],["Final Launch","We check operations and set your target audience for launch."],["Tech Support","We secure post-launch protocols and provide on-time technical support."]];
h("psteps",ST.map((d,i)=>`<button type="button" class="st ${i?"":"on"}" data-i="${i}"><i>0${i+1}</i><h3>${d[0]}</h3></button>`).join(""));
const sd=i=>{h("sd",`<h3>Step 0${i+1} – ${ST[i][0]}</h3><p>${ST[i][1]}</p>`);document.querySelectorAll(".st").forEach((s,j)=>s.classList.toggle("on",i==j))};sd(0);
document.querySelectorAll(".st").forEach(s=>s.onclick=()=>sd(+s.dataset.i));
const APPS=[["🛒","E-Commerce Platforms","Dynamic e-commerce web apps with scalable shopping models, multiple secure payment methods and user-friendly interfaces."],["🏭","ERP Software Solutions","ERP systems that run overall operations and manage day-to-day tasks in one place."],["🤝","CRM Software Solutions","CRM systems that improve customer interactions and keep your data precise and efficient."],["✍️","Content Management (CMS)","CMS software to manage and modify digital content, with tools for multiple users in one integrated environment."],["🌐","Web Portals Software","Web portals that make the web more effective and information-rich."],["📈","Analytics Dashboards","Real-time dashboards and reporting that turn business data into decisions."]];
h("apps",APPS.map((a,i)=>`<article class="card svc rv" style="--c:${DC[i%4]}"><div class="ic">${a[0]}</div><h3>${a[1]}</h3><p>${a[2]}</p><a class="more" href="${B}web-app-development/">Explore More →</a></article>`).join(""));
const IND=[["🏥","Healthcare Sector","Secure, efficient web apps for patient management, telemedicine and healthcare administration."],["💳","Fintech","Long-term insurance software solutions for insurance services."],["🛍️","Retail","Exciting, transactional e-commerce experiences that convert more customers and money."],["🏢","Asset Management","One app with an overall user experience, built for large-scale enterprising companies."],["🚚","Logistics Software","Web apps for supply chain goods, automated invoice generation and billing systems."],["🎓","Education","Learning portals and management systems for institutions and training providers."]];
h("ind",IND.map((x,i)=>`<article class="card ind rv" style="--c:${DC[i%4]}"><div class="ic">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p><a class="more" href="${B}Portfolio/">Explore Solutions →</a></article>`).join(""));
h("pf",[["📊","Real-time Metrics","Live operational data for faster decisions."],["🤖","AI-Driven Moves","Automation that increases efficiency and profit."],["📈","Engagement & Loyalty","Endless user experiences that keep customers coming back."],["♾️","Scalable Growth","Grow without costly infrastructure."]].map((x,i)=>`<div class="card rv" style="--c:${DC[i%4]};padding:22px"><div class="ic" style="width:48px;height:48px;border-radius:14px;display:grid;place-items:center;font-size:22px;margin-bottom:12px;background:color-mix(in srgb,var(--c) 20%,transparent);border:1px solid var(--c)">${x[0]}</div><h3 style="font-size:17px;margin-bottom:6px">${x[1]}</h3><p style="margin:0;font-size:14px">${x[2]}</p></div>`).join(""));
const FQ=[["What is the overall cost of creating a web application?","We focus on delivering the utmost quality rather than cost, so pricing is negotiable and depends on your requirements."],["How many days does it take to develop a web application?","Timelines vary from a few weeks to a few months, depending on the scope of your project."],["Do you provide support after launch?","Yes. Our team provides technical support whenever you need it."],["Do you develop web apps for startups?","Yes. Our team is proficient in developing web app services for startups."]];
h("faq",FQ.map((f,i)=>`<div class="card acc"><button type="button" aria-expanded="false">${f[0]}<em>+</em></button><div class="pn"><div><p>${f[1]}</p></div></div></div>`).join(""));
document.querySelectorAll(".acc>button").forEach(b=>b.onclick=()=>{const c=b.parentNode,o=c.classList.toggle("open");b.setAttribute("aria-expanded",o)});
let rev=0;const kv=$("kv"),tgt=128430;const cnt=setInterval(()=>{rev+=Math.ceil((tgt-rev)/12);kv.textContent="$"+rev.toLocaleString("en-US");if(tgt-rev<2){kv.textContent="$"+tgt.toLocaleString("en-US");clearInterval(cnt)}},120);
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
h("stats",[[15,"+","Years of Experience","🏆"],[1200,"+","Successful Deployments","🚀"],[200,"+","Happy Clients","🌍"],[99,"%","On-Time Support","🛟"]].map(s=>`<div><span class="ic">${s[3]}</span><span><strong data-n="${s[0]}" data-s="${s[1]}">0${s[1]}</strong>${s[2]}</span></div>`).join(""));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");
if(e.target.id=="stats")e.target.querySelectorAll("[data-n]").forEach(el=>{const n=+el.dataset.n,s0=performance.now(),t=rm?1:1300;const f=now=>{const p=Math.min((now-s0)/t,1);el.textContent=Math.round(n*p)+el.dataset.s;p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)});io.unobserve(e.target)}),{threshold:.15});
document.querySelectorAll(".rv,#psteps").forEach(e=>io.observe(e));

const tg=$("legacy-tg"),rt=document.documentElement;
function setT(t){rt.setAttribute("data-theme",t);tg.textContent=t=="light"?"🌙":"☀️";tg.setAttribute("aria-label",t=="light"?"Switch to dark theme":"Switch to light theme");tg.setAttribute("aria-pressed",t=="light");try{localStorage.setItem("crt",t)}catch(e){}}
setT(rt.getAttribute("data-theme")||"dark");tg.onclick=()=>setT(rt.getAttribute("data-theme")=="light"?"dark":"light");
const hd=$("legacy-hd"),nv=$("legacy-nv"),bg=$("legacy-bg");
addEventListener("scroll",()=>hd.classList.toggle("s",scrollY>30),{passive:true});
bg.onclick=()=>{const o=nv.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.textContent=o?"✕":"☰"};
nv.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nv.classList.remove("open");bg.textContent="☰"}));
$("sub").onsubmit=e=>{e.preventDefault();const m=e.target.querySelector("input").value;location.href="mailto:sales@coderegimetechnologies.com?subject="+encodeURIComponent("Subscribe to updates")+"&body="+encodeURIComponent("Please subscribe this email address: "+m)};
