/* ===== EDIT THESE: leave empty until you have the real details ===== */
const C={phone:"",whatsapp:"",instagram:"",facebook:"",address:"Court View Restaurant, MI Bora Rd, near SP Office, opposite Sivasagar, Sivasagar, Assam 785640",hours:"",mapsLink:"https://maps.app.goo.gl/k5N32iS6SpQccUf79",mapsEmbed:"https://maps.google.com/maps?q=Court+View+Restaurant,+MI+Bora+Rd,+Sivasagar,+Assam+785640&output=embed"};
/* =================================================================== */
const $=s=>document.querySelector(s),M={
"Starters":[["Chicken Manchow Soup",195],["Chicken Sweet Corn Soup",150],["Chicken Lemon Coriander Soup",150],["Chicken Tikka",349],["Chicken Malai Tikka",349],["Chilly Chicken",295],["Hot Garlic Chicken",295],["Schezwan Chicken",295],["Pepper Garlic (name partly hidden on printed menu)",295],["Drums of Heaven Dry",295],["Local Chicken Dry",295],["Chilly Fish (Dry/Gravy)",349]],
"Main Course":[["Chicken Curry",330],["Murgh Rezala",385],["Murgh Do-Pyaza",349],["Murgh Kadhai",349],["Butter Chicken Masala",495],["Mutton Rogan Josh",495],["Local Fish Curry",295]],
"Rice & Noodles":[["Murgh Biriyani",395],["Mutton Biriyani",450],["Egg Fried Rice",169],["Chicken Fried Rice",229],["Korean Fried Rice",269],["Schezwan Egg Fried Rice",219],["Schezwan Chicken Fried Rice",395],["Chicken Hakka Noodles",250]],
"Rolls & Momos":[["Chicken Roll",195],["Egg Roll",160],["Chicken Momo",180]],
"Dessert":[["Gulab Jamun",60],["Choice of Ice Cream",110]],
"Beverages":[["Assorted Soft Beverage",40],["Masala Cold Drink",60],["Milk Tea / Black Tea","25 / 20"],["Milk Coffee",35],["Black Coffee",30],["Fresh Lime Soda",60]]};
const P={"Rice & Noodles":[["i-noodle","Noodles plate"],["i-rice","Fried rice bowl"]]};
const tabs=$("#tabs");let cur="Starters";
function show(k){cur=k;[...tabs.children].forEach(b=>b.setAttribute("aria-selected",b.textContent===k));
$("#pics").innerHTML=P[k]?'<div class="pics">'+P[k].map(p=>`<div class="ph" role="img" aria-label="${p[1]}" style="background-image:var(--${p[0]})"></div>`).join("")+"</div>":"";
$("#items").innerHTML=M[k].map(i=>`<div class="it"><b>${i[0]}</b><span>₹${i[1]}</span></div>`).join("")}
Object.keys(M).forEach(k=>{const b=document.createElement("button");b.textContent=k;b.setAttribute("role","tab");b.onclick=()=>show(k);tabs.appendChild(b)});show(cur);
const G=[["i-chairs","Entrance seating with orange armchairs","t2"],["i-hall","Dining hall","t1"],["i-noodle","Noodles with egg and mint",""],["i-rice","Fried rice bowl",""],["i-view","Window table overlooking trees","t1"]];
$("#gal").innerHTML=G.map(g=>`<button class="${g[2]}" aria-label="View: ${g[1]}" data-v="${g[0]}"><i style="background-image:var(--${g[0]})"></i></button>`).join("");
const lb=$("#lb");document.querySelectorAll("#gal button").forEach(b=>b.onclick=()=>{lb.querySelector("div").style.backgroundImage=`var(--${b.dataset.v})`;lb.classList.add("on")});
lb.onclick=()=>lb.classList.remove("on");addEventListener("keydown",e=>e.key==="Escape"&&lb.classList.remove("on"));
const d=C.phone.replace(/\D/g,""),w=(C.whatsapp||C.phone).replace(/\D/g,"");
const wa=w?"https://wa.me/"+w+"?text="+encodeURIComponent("Hello The Court View, I would like to book a table."):"";
if(wa)$("#bk").href=wa,$("#bk").target="_blank";
if(C.address)$("#addr").textContent=C.address;
const q=C.mapsLink||(C.address?"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("The Court View "+C.address):"");
if(q)$("#dir").href=q;
if(C.mapsEmbed)$("#map").innerHTML=`<iframe src="${C.mapsEmbed}" loading="lazy" title="The Court View on Google Maps"></iframe>`;
const card=(l,v,h)=>h?`<a href="${h}" ${h.startsWith("http")?'target="_blank" rel="noopener"':""}><small>${l}</small><b>${v}</b></a>`:`<div><small>${l}</small><b>${v}</b></div>`;
$("#cg").innerHTML=card("Phone",C.phone||"Add phone number",d?"tel:+"+d:"")+card("WhatsApp",w?"Message us":"Add WhatsApp number",wa)+card("Instagram",C.instagram?"Follow us":"Add Instagram link",C.instagram)+(C.facebook?card("Facebook","Follow us",C.facebook):"")+(C.hours?card("Opening hours",C.hours,""):"");
$("#fa").textContent=C.address||"Address: add here";
$("#fs").innerHTML=[C.phone&&`<a href="tel:+${d}">${C.phone}</a>`,C.instagram&&`<a href="${C.instagram}">Instagram</a>`,C.facebook&&`<a href="${C.facebook}">Facebook</a>`].filter(Boolean).join(" · ")||"Phone and social links: add here";
$("#yr").textContent=new Date().getFullYear();
const mt=$("#mt"),nl=$("#nl");mt.onclick=()=>{const o=nl.classList.toggle("on");mt.setAttribute("aria-expanded",o)};nl.onclick=e=>e.target.closest("a")&&(nl.classList.remove("on"),mt.setAttribute("aria-expanded",false));