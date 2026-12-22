const data={Starters:[["Smoked mackerel pâté","Sourdough, pickled cucumber",8],["Charred leeks","Brown butter, hazelnut",7],["Rock oysters","Three, shallot vinegar",9],["Crab on toast","Brown crab mayo, chive",11]],
Mains:[["Whole grilled bream","Seaweed butter, lemon",22],["Mussels in cider","Bacon, fries",17],["Fire-roast squash","Barley, sage, goat’s cheese",15],["Hake and chips","Cider batter, tartare",18],["Lamb rump","Charred greens, anchovy",24]],
Puddings:[["Burnt honey tart","Clotted cream",8],["Chocolate pot","Sea salt shortbread",7],["Local cheeses","Oatcakes, chutney",10]],
Drinks:[["House white","175ml glass",7],["Harbour pale ale","Pint",6],["Apple and mint cooler","Alcohol free",4]]};
const tabs=document.querySelector(".tabs"),menu=document.getElementById("menu");
function show(k){menu.innerHTML=data[k].map(([n,d,p])=>`<li><span><b>${n}</b>${d}</span><span>£${p}</span></li>`).join("");[...tabs.children].forEach(b=>b.setAttribute("aria-pressed",b.textContent===k))}
if(menu){Object.keys(data).forEach(k=>{const b=document.createElement("button");b.textContent=k;b.onclick=()=>show(k);tabs.append(b)});
show("Starters");}
const form=document.querySelector("form");
if(form)form.onsubmit=e=>{e.preventDefault();document.getElementById("msg").textContent="Thanks! This is a demo, so no booking has been sent."};

const mb=document.getElementById("mb"),drop=document.getElementById("drop");
function toggle(open){drop.classList.toggle("open",open);mb.setAttribute("aria-expanded",open);mb.textContent=open?"✕ Close":"☰ Menu"}
mb.onclick=()=>toggle(!drop.classList.contains("open"));
document.addEventListener("keydown",e=>{if(e.key==="Escape")toggle(false)});
document.addEventListener("click",e=>{if(!e.target.closest("nav"))toggle(false)});
