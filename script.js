const foods = [
  {id:"kabuli",name:"Kabuli Pulao",category:"rice",price:280,tag:"House favourite",description:"Fragrant rice, sweet carrots, raisins and tender meat.",image:"images/kabuli-pulao.jpg"},
  {id:"uzbeki",name:"Uzbeki Pulao",category:"rice",price:320,tag:"Traditional",description:"Rich, slow-cooked rice with carrots and savoury spices.",image:"images/kabuli-pulao.jpg"},
  {id:"mantu",name:"Afghan Mantu",category:"dumplings",price:240,tag:"Guest favourite",description:"Steamed dumplings with seasoned filling, yoghurt and sauce.",image:"images/mantu.jpg"},
  {id:"ashak",name:"Ashak",category:"dumplings",price:220,tag:"Handmade",description:"Delicate leek dumplings with a bright, savoury topping.",image:"images/ashak.jpg"},
  {id:"bolani-potato",name:"Potato Bolani",category:"bolani",price:100,tag:"Crispy & golden",description:"Thin Afghan flatbread filled with potato and herbs.",image:"images/bolani.jpg"},
  {id:"bolani-gandana",name:"Gandana Bolani",category:"bolani",price:120,tag:"Vegetarian",description:"Pan-fried flatbread with a fragrant leek filling.",image:"images/gandana-bolani.jpg"},
  {id:"seekh",name:"Afghan Seekh Kebab",category:"grill",price:300,tag:"From the grill",description:"Juicy, seasoned kebabs served with fresh accompaniments.",image:"images/kebab.jpg"},
  {id:"chicken",name:"Charcoal Chicken",category:"grill",price:350,tag:"Smoky flavour",description:"Tender grilled chicken with Afghan-inspired spices.",image:"images/chicken.jpg"},
  {id:"salata",name:"Fresh Afghan Salad",category:"sides",price:90,tag:"Fresh daily",description:"Crisp cucumber, tomato, herbs and a squeeze of lemon.",image:"images/salad.jpg"},
  {id:"naan",name:"Fresh Afghan Naan",category:"sides",price:35,tag:"Oven fresh",description:"Soft, warm flatbread — made to go with your meal.",image:"images/naan.jpg"},
  {id:"doogh",name:"Homemade Doogh",category:"drinks",price:70,tag:"Cool & refreshing",description:"Traditional chilled yoghurt drink with a hint of mint.",image:"images/doogh.jpg"},
  {id:"cola",name:"Cold Coca-Cola",category:"drinks",price:50,tag:"Ice cold",description:"A chilled classic to enjoy alongside your favourite dish.",image:"images/cola.jpg"},
  {id:"water",name:"Bottled Water",category:"drinks",price:25,tag:"Stay refreshed",description:"Cold bottled water, served chilled.",image:"images/water.jpg"}
];
const categoryNames={rice:"Rice & Pulao",dumplings:"Mantu & Ashak",bolani:"Bolani",grill:"Afghan Grill",sides:"Sides",drinks:"Drinks & Doogh"};
const heroSlides=[
  {name:"Kabuli Pulao",image:"images/kabuli-pulao.jpg",alt:"A delicious rice dish"},
  {name:"Afghan Mantu",image:"images/mantu.jpg",alt:"Fresh dumplings ready to serve"},
  {name:"Golden Bolani",image:"images/bolani.jpg",alt:"Golden filled flatbread"},
  {name:"Afghan Grill",image:"images/kebab.jpg",alt:"Freshly grilled kebab"}
];
const basket={};
const grid=document.getElementById("foodGrid");
const tabs=document.getElementById("categoryTabs");
const search=document.getElementById("foodSearch");
const toast=document.getElementById("toast");
let activeCategory="all",toastTimer;
function money(n){return "AFN "+n.toLocaleString("en-US");}
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);}
function quantity(id){return basket[id]||0;}
function renderMenu(){
  const term=search.value.trim().toLowerCase();
  const visible=foods.filter(f=>(activeCategory==="all"||f.category===activeCategory)&&`${f.name} ${f.description} ${categoryNames[f.category]}`.toLowerCase().includes(term));
  grid.innerHTML=visible.map(f=>`<article class="food-card">
    <div class="food-image"><img src="${f.image}" alt="${f.name}" loading="lazy"><span class="food-tag">${f.tag}</span></div>
    <div class="food-card-content"><h3>${f.name}</h3><p>${f.description}</p>
    <div class="food-card-bottom"><div class="price">${money(f.price)} <small>/ serving</small></div>
    ${quantity(f.id)>0?`<div class="quantity-control"><button type="button" data-action="minus" data-id="${f.id}" aria-label="Remove one ${f.name}">−</button><strong>${quantity(f.id)}</strong><button type="button" data-action="plus" data-id="${f.id}" aria-label="Add one ${f.name}">+</button></div>`:`<button class="add-button" type="button" data-action="plus" data-id="${f.id}" aria-label="Add ${f.name} to basket">+</button>`}
    </div></div></article>`).join("");
  document.getElementById("resultCount").textContent=`${visible.length} delicious choice${visible.length===1?"":"s"}`;
  document.getElementById("emptyState").hidden=visible.length>0;
}
function changeQty(id,delta){
  const next=quantity(id)+delta;
  if(next<=0)delete basket[id];else basket[id]=Math.min(99,next);
  renderMenu();renderBasket();
}
function renderBasket(){
  const entries=foods.filter(f=>quantity(f.id)>0);
  const itemCount=entries.reduce((sum,f)=>sum+quantity(f.id),0);
  const subtotal=entries.reduce((sum,f)=>sum+f.price*quantity(f.id),0);
  const delivery=itemCount?60:0;
  document.getElementById("cartCount").textContent=itemCount;
  document.getElementById("basketItemCount").textContent=`${itemCount} item${itemCount===1?"":"s"}`;
  document.getElementById("subtotal").textContent=money(subtotal);
  document.getElementById("deliveryFee").textContent=money(delivery);
  document.getElementById("total").textContent=money(subtotal+delivery);
  const wrap=document.getElementById("basketItems");
  if(!entries.length){wrap.innerHTML=`<div class="basket-empty"><span>♡</span><strong>Your basket is waiting</strong><p>Add something delicious from the menu above.</p><a href="#menu">Browse the menu →</a></div>`;return;}
  wrap.innerHTML=entries.map(f=>`<div class="basket-row"><img src="${f.image}" alt="" loading="lazy"><div><h4>${f.name}</h4><small>${money(f.price)} each</small><div class="quantity-control"><button type="button" data-action="minus" data-id="${f.id}" aria-label="Remove one">−</button><strong>${quantity(f.id)}</strong><button type="button" data-action="plus" data-id="${f.id}" aria-label="Add one">+</button></div></div><span class="row-price">${money(f.price*quantity(f.id))}</span></div>`).join("");
}
document.addEventListener("click",e=>{
  const control=e.target.closest("[data-action]");
  if(control){changeQty(control.dataset.id,control.dataset.action==="plus"?1:-1);return;}
});
tabs.addEventListener("click",e=>{const btn=e.target.closest("[data-category]");if(!btn)return;activeCategory=btn.dataset.category;tabs.querySelectorAll(".category-tab").forEach(t=>t.classList.toggle("selected",t===btn));renderMenu();});
search.addEventListener("input",renderMenu);
document.getElementById("cartJump").addEventListener("click",()=>document.getElementById("checkout").scrollIntoView({behavior:"smooth"}));
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav");const open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>{document.getElementById("mainNav").classList.remove("open");document.getElementById("menuToggle").setAttribute("aria-expanded","false");}));
let slideIndex=0;
setInterval(()=>{slideIndex=(slideIndex+1)%heroSlides.length;const img=document.getElementById("heroFood");img.style.opacity="0";setTimeout(()=>{img.src=heroSlides[slideIndex].image;img.alt=heroSlides[slideIndex].alt;document.getElementById("heroFoodName").textContent=heroSlides[slideIndex].name;img.style.opacity="1";},220);},3800);
const form=document.getElementById("orderForm");
let trackingInterval=null;
form.addEventListener("submit",e=>{
  e.preventDefault();
  const entries=foods.filter(f=>quantity(f.id)>0);
  if(!entries.length){showToast("Your basket is empty — choose a dish first.");document.getElementById("menu").scrollIntoView({behavior:"smooth"});return;}
  if(!form.reportValidity())return;
  const orderId="HB-"+Math.random().toString(36).slice(2,7).toUpperCase();
  const address=document.getElementById("customerAddress").value.trim();
  document.getElementById("trackingCode").innerHTML=`ORDER NUMBER <strong>${orderId}</strong>`;
  document.getElementById("trackingAddress").textContent=address;
  document.getElementById("trackingTitle").textContent="Your order is confirmed!";
  document.getElementById("statusPill").textContent="Order placed";
  document.getElementById("etaValue").textContent="25–40 min";
  document.getElementById("etaNote").textContent="Demo estimate";
  document.getElementById("progressFill").style.width="0%";
  ["stepPreparing","stepOnWay","stepArrived"].forEach(id=>document.getElementById(id).classList.remove("active"));
  showToast(`Thanks, ${document.getElementById("customerName").value.trim()}! Demo order ${orderId} placed.`);
  document.getElementById("tracking").scrollIntoView({behavior:"smooth"});
  if(trackingInterval)clearInterval(trackingInterval);
  let stage=0;
  trackingInterval=setInterval(()=>{
    stage++;
    const fill=[0,33,66,100][stage]||100;
    document.getElementById("progressFill").style.width=fill+"%";
    if(stage>=1){document.getElementById("stepPreparing").classList.add("active");document.getElementById("statusPill").textContent="Preparing";document.getElementById("trackingTitle").textContent="The kitchen is preparing it";document.getElementById("etaValue").textContent="20–30 min";}
    if(stage>=2){document.getElementById("stepOnWay").classList.add("active");document.getElementById("statusPill").textContent="On the way";document.getElementById("trackingTitle").textContent="Your meal is on the way";document.getElementById("etaValue").textContent="10–15 min";}
    if(stage>=3){document.getElementById("stepArrived").classList.add("active");document.getElementById("statusPill").textContent="Demo delivered";document.getElementById("trackingTitle").textContent="Enjoy your meal!";document.getElementById("etaValue").textContent="Arrived";document.getElementById("etaNote").textContent="Demo complete";clearInterval(trackingInterval);}
  },5000);
  Object.keys(basket).forEach(k=>delete basket[k]);renderMenu();renderBasket();
});
renderMenu();renderBasket();
