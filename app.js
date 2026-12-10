const $=s=>document.querySelector(s);
const defaultProducts=[
{id:1,name:{ky:"Сүт 1 л",ru:"Молоко 1 л",uz:"Сут 1 л"},price:75,category:"dairy",emoji:"🥛"},
{id:2,name:{ky:"Нан",ru:"Хлеб",uz:"Нон"},price:30,category:"food",emoji:"🍞"},
{id:3,name:{ky:"Жумуртка (10 даана)",ru:"Яйца (10 шт.)",uz:"Тухум (10 дона)"},price:110,category:"food",emoji:"🥚"},
{id:4,name:{ky:"Алма 1 кг",ru:"Яблоки 1 кг",uz:"Олма 1 кг"},price:90,category:"food",emoji:"🍎"},
{id:5,name:{ky:"Суу 1.5 л",ru:"Вода 1.5 л",uz:"Сув 1.5 л"},price:35,category:"drinks",emoji:"💧"},
{id:6,name:{ky:"Чай",ru:"Чай",uz:"Чой"},price:120,category:"drinks",emoji:"🍵"},
{id:7,name:{ky:"Май 1 л",ru:"Масло 1 л",uz:"Ёғ 1 л"},price:160,category:"food",emoji:"🫒"},
{id:8,name:{ky:"Самын",ru:"Мыло",uz:"Совун"},price:45,category:"household",emoji:"🧼"}
];
const dict={
ky:{navHome:"Башкы бет",navCatalog:"Бөлүмдөр",navFavorites:"Тандалгандар",navCart:"Себет",navOrders:"Заказ",admin:"Админ",fresh:"КҮНДӨЛҮК ЖАҢЫ ЖАНА САПАТТУУ",heroTitle:"Керектүү азыктын баары — бир жерде!",heroText:"Сүйүктүү товарларыңызды тандаңыз. Биз сизге жеткирип беребиз.",shopNow:"Азыр сатып алуу",deliveryBenefit:"Ыңгайлуу жеткирүү",deliverySub:"Эшигиңизге чейин",quality:"Сапаттуу товарлар",qualitySub:"Күн сайын тандалган",easyOrder:"Оңой заказ",easySub:"Бир нече кадамда",catalogLabel:"БИЗДИН ТОВАРЛАР",catalog:"Каталог",search:"Товар издөө...",footer:"Жакшы азык — жакшы күн!",yourCart:"Сиздин себетиңиз",total:"Жалпы сумма",checkout:"Заказ берүү",checkoutTitle:"Заказды тариздөө",fullName:"Атыңыз",phone:"Телефон",address:"Жеткирүү дареги",comment:"Кошумча маалымат",confirmOrder:"Заказды ырастоо",demoNote:"Буюртма серверда сақланади ва администраторга юборилади.",adminPanel:"Администратор панели",productsTab:"Товарлар",settingsTab:"Жөндөөлөр",ordersTab:"Заказдар",productName:"Товардын аты",price:"Баасы (сом)",category:"Категория",image:"Сүрөт URL (кааласаңыз)",saveProduct:"Товарды сактоо",variantsLabel:"Товар турлари (ҳар қаторда: ном | расм URL | нарх)",chooseVariant:"Турини танланг",freeFrom:"Канча сомдон баштап доставка бекер?",deliveryFee:"Доставка акысы (сом)",saveSettings:"Жөндөөнү сактоо",settingsNote:"Баштапкы чектер мисал катары коюлган. Өзүңүздүн бааңызды киргизиңиз.",all:"Баары",food:"Азык-түлүк",drinks:"Суусундуктар",dairy:"Сүт азыктары",household:"Үй-тиричилик",add:"Кошуу",empty:"Товар табылган жок",emptyCart:"Себет бош",freeDelivery:"Сизге доставка бекер!",needMore:"Дагы {n} сом кошсоңуз, доставка бекер болот.",deliveryCost:"Доставка: {n} сом",saved:"Сакталды",added:"Себетке кошулду",orderSuccess:"Заказыңыз серверде сакталды!",noOrders:"Азырынча заказ жок",edit:"Өзгөртүү",delete:"Өчүрүү"},
ru:{navHome:"Главная",navCatalog:"Разделы",navFavorites:"Избранное",navCart:"Корзина",navOrders:"Заказы",admin:"Админ",fresh:"СВЕЖИЕ И КАЧЕСТВЕННЫЕ ПРОДУКТЫ",heroTitle:"Всё необходимое — в одном месте!",heroText:"Выбирайте любимые товары. Мы доставим их вам.",shopNow:"Перейти к покупкам",deliveryBenefit:"Удобная доставка",deliverySub:"До вашей двери",quality:"Качественные товары",qualitySub:"Отбор каждый день",easyOrder:"Простой заказ",easySub:"Всего несколько шагов",catalogLabel:"НАШИ ТОВАРЫ",catalog:"Каталог",search:"Поиск товара...",footer:"Хорошие продукты — хороший день!",yourCart:"Ваша корзина",total:"Итого",checkout:"Оформить заказ",checkoutTitle:"Оформление заказа",fullName:"Ваше имя",phone:"Телефон",address:"Адрес доставки",comment:"Комментарий",confirmOrder:"Подтвердить заказ",demoNote:"Заказ сохраняется на сервере и отправляется администратору.",adminPanel:"Панель администратора",productsTab:"Товары",settingsTab:"Настройки",ordersTab:"Заказы",productName:"Название товара",price:"Цена (сом)",category:"Категория",image:"URL изображения (необязательно)",saveProduct:"Сохранить товар",variantsLabel:"Варианты товара (каждая строка: название | URL фото | цена)",chooseVariant:"Выберите вариант",freeFrom:"Бесплатная доставка от какой суммы?",deliveryFee:"Стоимость доставки (сом)",saveSettings:"Сохранить настройки",settingsNote:"Начальные значения указаны для примера. Установите свои суммы.",all:"Все",food:"Продукты",drinks:"Напитки",dairy:"Молочные продукты",household:"Для дома",add:"Добавить",empty:"Товары не найдены",emptyCart:"Корзина пуста",freeDelivery:"Для вас доставка бесплатна!",needMore:"Добавьте ещё {n} сом — доставка будет бесплатной.",deliveryCost:"Доставка: {n} сом",saved:"Сохранено",added:"Добавлено в корзину",orderSuccess:"Заказ сохранён на сервере!",noOrders:"Пока нет заказов",edit:"Изменить",delete:"Удалить"},
uz:{navHome:"Бош саҳифа",navCatalog:"Бўлимлар",navFavorites:"Севимли",navCart:"Сават",navOrders:"Буюртма",admin:"Админ",fresh:"HAR KUNI YANGI VA SIFATLI",heroTitle:"Kerakli mahsulotlarning barchasi — bir joyda!",heroText:"Sevimli mahsulotlaringizni tanlang. Biz yetkazib beramiz.",shopNow:"Xarid qilish",deliveryBenefit:"Qulay yetkazib berish",deliverySub:"Eshigingizgacha",quality:"Sifatli mahsulotlar",qualitySub:"Har kuni saralangan",easyOrder:"Oson buyurtma",easySub:"Bir necha qadamda",catalogLabel:"BIZNING MAHSULOTLAR",catalog:"Katalog",search:"Mahsulot qidirish...",footer:"Yaxshi mahsulot — yaxshi kun!",yourCart:"Savatingiz",total:"Jami",checkout:"Buyurtma berish",checkoutTitle:"Buyurtmani rasmiylashtirish",fullName:"Ismingiz",phone:"Telefon",address:"Yetkazib berish manzili",comment:"Qo‘shimcha izoh",confirmOrder:"Buyurtmani tasdiqlash",demoNote:"Buyurtma serverda saqlanadi va administratorga yuboriladi.",adminPanel:"Administrator paneli",productsTab:"Mahsulotlar",settingsTab:"Sozlamalar",ordersTab:"Buyurtmalar",productName:"Mahsulot nomi",price:"Narxi (som)",category:"Kategoriya",image:"Rasm URL (ixtiyoriy)",saveProduct:"Mahsulotni saqlash",variantsLabel:"Mahsulot turlari (har qatorda: nom | rasm URL | narx)",chooseVariant:"Turini tanlang",freeFrom:"Qancha so‘mdan boshlab yetkazish bepul?",deliveryFee:"Yetkazib berish narxi (som)",saveSettings:"Sozlamalarni saqlash",settingsNote:"Boshlang‘ich qiymatlar namuna uchun. O‘zingizga mos summalarni kiriting.",all:"Barchasi",food:"Oziq-ovqat",drinks:"Ichimliklar",dairy:"Sut mahsulotlari",household:"Uy-ro‘zg‘or",add:"Qo‘shish",empty:"Mahsulot topilmadi",emptyCart:"Savat bo‘sh",freeDelivery:"Siz uchun yetkazib berish bepul!",needMore:"Yana {n} som qo‘shsangiz, yetkazib berish bepul bo‘ladi.",deliveryCost:"Yetkazib berish: {n} som",saved:"Saqlandi",added:"Savatga qo‘shildi",orderSuccess:"Buyurtma serverda saqlandi!",noOrders:"Hozircha buyurtma yo‘q",edit:"O‘zgartirish",delete:"O‘chirish"}
};
let adminAuthenticated=false, couriers=[], primaryCourierId=null;
let favorites=JSON.parse(localStorage.elAzykFavorites||"[]"), showOnlyFavorites=false, showOnlyPromos=false;
let ratings=JSON.parse(localStorage.elAzykRatings||"{}");
let lang=localStorage.lang||"ky", products=JSON.parse(localStorage.products||"null")||defaultProducts, cart=JSON.parse(localStorage.cart||"{}"), orders=JSON.parse(localStorage.orders||"[]"), settings={freeFrom:3000,fee:150,newArrivalDays:2,newArrivalCount:3,newArrivalInterval:5,newArrivalSize:"large",...(JSON.parse(localStorage.settings||"null")||{})}, activeCat="all";
const t=k=>dict[lang][k]||k, money=n=>Math.round(n).toLocaleString("ru-RU")+" сом", pname=p=>typeof p.name==="object"?(p.name[lang]||p.name.ky):p.name;
function save(){localStorage.products=JSON.stringify(products);localStorage.cart=JSON.stringify(cart);localStorage.orders=JSON.stringify(orders);localStorage.settings=JSON.stringify(settings)}
async function saveProductsToServer(){const r=await fetch("/api/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({products})});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||`HTTP ${r.status}`);}
async function loadSharedProducts(){try{const r=await fetch("/api/products");const d=await r.json();if(!r.ok||!d.ok)throw new Error("Маҳсулотлар сервердан олинмади.");if(Array.isArray(d.products)&&d.products.length){products=d.products;localStorage.products=JSON.stringify(products);}const sr=await fetch("/api/settings");const sd=await sr.json();if(sr.ok&&sd.ok&&sd.settings){settings=sd.settings;localStorage.settings=JSON.stringify(settings);}renderProducts();renderCart();renderAdmin();renderAdBanner();}catch(e){console.error("Shared products:",e);}}

function applyLang(){document.documentElement.lang=lang;$("#language").value=lang;document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));renderCategories();renderProducts();renderCart();renderAdmin()}
function renderCategories(){let cats=["all","food","drinks","dairy","household"],icons={all:"▦",food:"🥬",drinks:"🥤",dairy:"🥛",household:"🧼"};$("#categories").innerHTML=cats.map(c=>`<button class="category ${activeCat===c?"active":""}" data-cat="${c}"><span class="category-icon">${icons[c]}</span>${t(c)}</button>`).join("");$("#categories").querySelectorAll("button").forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;renderCategories();renderProducts()})}
function productCard(p){const discount=Math.min(90,Math.max(0,Number(p.discount)||0)), price=Math.round(Number(p.price)*(100-discount)/100), rating=ratings[p.id]||0, hasVariants=Array.isArray(p.variants)&&p.variants.length>0;return `<article class="product"><div class="product-img">${p.image?`<img src="${escapeHtml(p.image)}" alt="${escapeHtml(pname(p))}">`:p.emoji||"🛍️"}<button class="fav-btn ${favorites.includes(String(p.id))?"selected":""}" data-fav="${p.id}" aria-label="Севимлига қўшиш">${favorites.includes(String(p.id))?"♥":"♡"}</button>${discount?`<span class="discount-badge">-${discount}%</span>`:""}</div><h3>${escapeHtml(pname(p))}</h3><div class="rating-row"><span>★ ${rating||"—"}</span><span class="muted-rating">Баҳо бериш:</span>${[1,2,3,4,5].map(n=>`<button class="rate-star ${rating>=n?"on":""}" style="border:0!important;background:transparent!important;box-shadow:none!important;padding:0 3px!important;margin:0!important;color:${rating>=n?'#f5a623':'#cfd8d3'}!important;font-size:22px!important;line-height:1!important;cursor:pointer!important;width:auto!important;height:auto!important;min-width:0!important;" data-rate="${p.id}" data-value="${n}">★</button>`).join("")}</div><div class="product-meta"><span class="price">${money(price)} ${discount?`<del>${money(p.price)}</del>`:""}</span><button class="add-btn" data-add="${p.id}">${hasVariants?t("chooseVariant"):"+ "+t("add")}</button></div></article>`}
function addCartItem(key){cart[key]=(cart[key]||0)+1;save();renderCart();toast(t("added"))}
function openVariantPicker(productId){const p=products.find(x=>String(x.id)===String(productId));if(!p)return;const variants=Array.isArray(p.variants)?p.variants:[];if(!variants.length){addCartItem(String(p.id));return;}$("#variantTitle").textContent=pname(p);$("#variantOptions").innerHTML=variants.map((v,i)=>{const label=typeof v.name==="object"?(v.name[lang]||v.name.ky):v.name||`Вариант ${i+1}`,price=Number(v.price)>0?Number(v.price):Number(p.price),key=`${p.id}::${v.id||i}`,photo=v.image||"";return `<button type="button" class="variant-option" data-variant-key="${escapeHtml(key)}"><span class="variant-photo">${photo?`<img src="${escapeHtml(photo)}" alt="${escapeHtml(label)}">`:`<span class="variant-emoji">${escapeHtml(p.emoji||"🥫")}</span>`}</span><span class="variant-info"><b>${escapeHtml(label)}</b><small>${money(price)}</small></span><span class="variant-select">+</span></button>`}).join("");$("#variantOptions").querySelectorAll("[data-variant-key]").forEach(b=>b.onclick=()=>{addCartItem(b.dataset.variantKey);close("variantOverlay")});showOverlay("variantOverlay")}
function renderProducts(){let q=$("#search").value.toLowerCase();let list=products.filter(p=>(activeCat==="all"||p.category===activeCat)&&pname(p).toLowerCase().includes(q)&&(!showOnlyFavorites||favorites.includes(String(p.id)))&&(!showOnlyPromos||Number(p.discount)>0));$("#products").innerHTML=list.length?list.map(productCard).join(""):`<div class="empty">${t("empty")}</div>`;$("#products").querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>openVariantPicker(b.dataset.add));$("#products").querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=String(b.dataset.fav);favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.elAzykFavorites=JSON.stringify(favorites);renderProducts();renderFavorites()});$("#products").querySelectorAll("[data-rate]").forEach(b=>b.onclick=()=>{ratings[b.dataset.rate]=Number(b.dataset.value);localStorage.elAzykRatings=JSON.stringify(ratings);renderProducts();renderFavorites()});renderFavorites();renderNewArrivals();}
function renderFavorites(){const box=$("#favorites");if(box)box.innerHTML=products.filter(p=>favorites.includes(String(p.id))).map(productCard).join("")||`<p class="empty">Ҳозирча севимли маҳсулот йўқ.</p>`;if(box){box.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{openVariantPicker(b.dataset.add)});box.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{favorites=favorites.filter(x=>x!==String(b.dataset.fav));localStorage.elAzykFavorites=JSON.stringify(favorites);renderProducts()});box.querySelectorAll("[data-rate]").forEach(b=>b.onclick=()=>{ratings[b.dataset.rate]=Number(b.dataset.value);localStorage.elAzykRatings=JSON.stringify(ratings);renderProducts()})}}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function cartDetails(key){const parts=String(key).split("::"),p=products.find(x=>String(x.id)===parts[0]);if(!p)return null;const v=parts.length>1?(p.variants||[]).find((x,i)=>String(x.id||i)===parts[1]):null;const basePrice=v&&Number(v.price)>0?Number(v.price):Number(p.price)||0,discount=Math.min(90,Math.max(0,Number(p.discount)||0));const rawName=v?(typeof v.name==="object"?(v.name[lang]||v.name.ky):v.name):pname(p);return {p,v,name:v?`${pname(p)} — ${rawName}`:pname(p),price:Math.round(basePrice*(100-discount)/100)}}
function subtotal(){return Object.entries(cart).reduce((s,[key,n])=>{const d=cartDetails(key);return s+(d?d.price*(Number(n)||0):0)},0)}
function delivery(){return subtotal()===0?0:(subtotal()>=settings.freeFrom?0:settings.fee)}
function renderCart(){let entries=Object.entries(cart).filter(([key,n])=>n>0&&cartDetails(key));const itemCount=entries.reduce((s,[,n])=>s+n,0);$("#cartCount").textContent=itemCount;const bottomCount=$("#bottomCartCount");if(bottomCount){bottomCount.textContent=itemCount;bottomCount.hidden=itemCount===0;}$("#cartItems").innerHTML=entries.length?entries.map(([key,n])=>{const d=cartDetails(key);return `<div class="cart-row"><div><strong>${escapeHtml(d.name)}</strong><small>${money(d.price)} × ${n}</small></div><div class="qty"><button data-dec="${escapeHtml(key)}">−</button><b>${n}</b><button data-inc="${escapeHtml(key)}">+</button></div></div>`}).join(""):`<p class="empty">${t("emptyCart")}</p>`;$("#cartItems").querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>changeQty(b.dataset.inc,1));$("#cartItems").querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>changeQty(b.dataset.dec,-1));$("#cartTotal").textContent=money(subtotal()+delivery());$("#checkoutTotal").textContent=money(subtotal()+delivery());let msg=subtotal()>=settings.freeFrom?t("freeDelivery"):t("needMore").replace("{n}",money(settings.freeFrom-subtotal()));if(subtotal()>0&&delivery()>0)msg+=" "+t("deliveryCost").replace("{n}",settings.fee);$("#deliveryMessage").textContent=subtotal()?msg:"";$("#checkoutOpen").disabled=!entries.length;renderCartSuggestions()}
function renderCartSuggestions(){const box=$("#cartSuggestions");if(!box)return;const inCart=new Set(Object.keys(cart).map(k=>String(k).split("::")[0]));const picks=products.filter(p=>!inCart.has(String(p.id))).slice(0,4);box.innerHTML=picks.length?`<h3>✨ Яна нимани қўшамиз?</h3><div class="suggestion-list">${picks.map(p=>`<article class="suggestion-card">${p.image?`<img src="${escapeHtml(p.image)}" alt="${escapeHtml(pname(p))}">`:`<span>${p.emoji||"🛍️"}</span>`}<div><b>${escapeHtml(pname(p))}</b><small>${money(p.price)}</small></div><button type="button" data-suggest-add="${escapeHtml(p.id)}" aria-label="Қўшиш">＋</button></article>`).join("")}</div>`:"";box.querySelectorAll("[data-suggest-add]").forEach(b=>b.onclick=()=>openVariantPicker(b.dataset.suggestAdd))}
function changeQty(key,d){cart[key]=(cart[key]||0)+d;if(cart[key]<=0)delete cart[key];save();renderCart()}
function showOverlay(id){$( "#"+id).classList.add("open")}function close(id){$("#"+id).classList.remove("open")}
function toast(s){let el=$("#toast");el.textContent=s;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}


function parseVariants(text){return String(text||"").split(/\r?\n/).map(line=>line.trim()).filter(Boolean).map((line,i)=>{const [name,image,price]=line.split("|").map(x=>x.trim());return {id:String(i+1),name,image:image||"",price:Number(price)||0};}).filter(v=>v.name)}
function addVariantEditorRow(variant={}){
 const box=$("#variantEditor");if(!box)return;
 const row=document.createElement("div");row.className="variant-edit-row";
 row.innerHTML=`<div class="variant-edit-fields"><label>Тур номи<input class="variant-name" maxlength="100" placeholder="Масалан: Қора нон" value="${escapeHtml(typeof variant.name==="object"?(variant.name[lang]||variant.name.ky||""):variant.name||"")}"></label><label>Нархи (сом)<input class="variant-price" type="number" min="0" step="1" placeholder="Асосий нарх" value="${Number(variant.price)||""}"></label></div><label class="variant-file-label">Тур расмини компьютердан танланг<input class="variant-file" type="file" accept="image/png,image/jpeg,image/webp"></label><label>Ёки расм URL<input class="variant-url" placeholder="https://..." value="${escapeHtml(variant.image||"")}"></label><div class="variant-edit-bottom"><div class="variant-edit-preview">${variant.image?`<img src="${escapeHtml(variant.image)}" alt="Тур расми">`:`<span>Расм танланмаган</span>`}</div><button type="button" class="delete variant-remove">Турни ўчириш</button></div>`;
 box.appendChild(row);
 const file=row.querySelector(".variant-file"),preview=row.querySelector(".variant-edit-preview"),url=row.querySelector(".variant-url");
 file.onchange=()=>{const f=file.files[0];if(!f)return;if(!["image/png","image/jpeg","image/webp"].includes(f.type)||f.size>5*1024*1024){toast("PNG, JPG ёки WEBP расм 5 MB дан кичик бўлиши керак.");file.value="";return;}const reader=new FileReader();reader.onload=()=>preview.innerHTML=`<img src="${reader.result}" alt="Тур расми">`;reader.readAsDataURL(f);};
 url.oninput=()=>{if(!file.files[0])preview.innerHTML=url.value.trim()?`<img src="${escapeHtml(url.value.trim())}" alt="Тур расми">`:`<span>Расм танланмаган</span>`;};
 row.querySelector(".variant-remove").onclick=()=>row.remove();
}
function renderVariantEditor(variants=[]){const box=$("#variantEditor");if(!box)return;box.innerHTML="";(variants||[]).forEach(v=>addVariantEditorRow(v));}
async function uploadImageFile(file,label="Расм"){
 if(!file)return "";
 if(!["image/png","image/jpeg","image/webp"].includes(file.type))throw new Error("PNG, JPG ёки WEBP расм танланг.");
 if(file.size>5*1024*1024)throw new Error("Расм 5 MB дан кичик бўлиши керак.");
 const dataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error("Расмни ўқиб бўлмади."));reader.readAsDataURL(file);});
 const response=await fetch("/api/upload-image",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dataUrl})});const result=await response.json();if(!response.ok||!result.ok)throw new Error(result.error||`${label} юкланмади`);return result.imageUrl;
}
let newArrivalIndex=0, newArrivalTimer=null;
function getFreshArrivals(){
 const days=Math.min(3,Math.max(1,Number(settings.newArrivalDays)||2));
 const cutoff=Date.now()-days*24*60*60*1000;
 return products.filter(p=>p.createdAt && Number.isFinite(new Date(p.createdAt).getTime()) && new Date(p.createdAt).getTime()>=cutoff)
   .sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
}
function renderNewArrivals(){
 const box=$("#newArrivals");if(!box)return;
 const fresh=getFreshArrivals();
 if(!fresh.length){box.className="new-arrivals-list";box.innerHTML=`<div class="new-arrivals-empty">Янги товарлар ҳозирча йўқ. Янги товар қўшилганда шу ерда кўринади.</div>`;return;}
 const count=Math.min(fresh.length,Math.max(3,Math.min(10,Number(settings.newArrivalCount)||3)));
 newArrivalIndex=newArrivalIndex%fresh.length;
 const shown=Array.from({length:count},(_,i)=>fresh[(newArrivalIndex+i)%fresh.length]);
 box.className=`new-arrivals-list ${settings.newArrivalSize==="normal"?"size-normal":"size-large"}`;
 box.innerHTML=shown.map(p=>`<article class="new-arrival-card" data-arrival-card="${escapeHtml(p.id)}">${p.image?`<img src="${escapeHtml(p.image)}" alt="${escapeHtml(pname(p))}">`:`<span class="new-arrival-emoji">${p.emoji||"🛍️"}</span>`}<div><span class="eyebrow">ЭЛ АЗЫК · NEW</span><h3>${escapeHtml(pname(p))}</h3><b>${money(p.price)}</b></div><button type="button" class="primary-btn" data-new-arrival="${escapeHtml(p.id)}">${t("add")}</button></article>`).join("");
 box.querySelectorAll("[data-new-arrival]").forEach(btn=>btn.addEventListener("click",()=>openVariantPicker(btn.dataset.newArrival)));
}
function restartNewArrivalTimer(){
 if(newArrivalTimer)clearInterval(newArrivalTimer);
 const seconds=Math.min(15,Math.max(3,Number(settings.newArrivalInterval)||5));
 newArrivalTimer=setInterval(()=>{const fresh=getFreshArrivals();if(fresh.length>1){newArrivalIndex=(newArrivalIndex+1)%fresh.length;renderNewArrivals();}},seconds*1000);
}
restartNewArrivalTimer();

function renderAdBanner(){
 const box=$("#adBanner");if(!box)return;
 const enabled=settings.adEnabled!==false;
 const title=String(settings.adTitle||"Акциялар ва янги таклифлар").trim();
 const text=String(settings.adText||"Чегирмали маҳсулотларни шу ердан топинг.").trim();
 const image=String(settings.adImage||"").trim();
 const button=String(settings.adButton||"Ҳозир харид қилиш").trim();
 const link=String(settings.adLink||"#catalog").trim();
 if(!enabled||(!title&&!text&&!image)){box.hidden=true;box.innerHTML="";return;}
 const safeLink=/^(https?:\/\/|#)/i.test(link)?link:"#catalog";
 box.hidden=false;
 if(image){
   box.innerHTML=`<a class="ad-banner-full-link" href="${escapeHtml(safeLink)}" ${safeLink.startsWith("http")?'target="_blank" rel="noopener noreferrer"':''} aria-label="${escapeHtml(title||"ЭЛ АЗЫК рекламаси")}"><img class="ad-banner-full-image" src="${escapeHtml(image)}" alt="${escapeHtml(title||"ЭЛ АЗЫК рекламаси")}"></a>`;
 }else{
   box.innerHTML=`<div class="ad-banner-content"><div class="ad-banner-copy"><span class="eyebrow">ЭЛ АЗЫК · РЕКЛАМА</span><h2>${escapeHtml(title)}</h2>${text?`<p>${escapeHtml(text)}</p>`:""}${button?`<a class="primary-btn" href="${escapeHtml(safeLink)}" ${safeLink.startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}>${escapeHtml(button)}</a>`:""}</div></div>`;
 }
}

function showImagePreview(src){const box=$("#imagePreview");if(!box)return;box.innerHTML=src?`<img src="${escapeHtml(src)}" alt="Товар расми" style="max-width:150px;max-height:110px;object-fit:contain;border-radius:10px;border:1px solid #dce8df;padding:4px">`:"Расм танланмаган";}
$("#adImageFile").onchange=e=>{const file=e.target.files[0];if(!file)return;if(!["image/png","image/jpeg","image/webp"].includes(file.type)){toast("PNG, JPG ёки WEBP расм танланг.");e.target.value="";return;}if(file.size>5*1024*1024){toast("Реклама расми 5 MB дан кичик бўлиши керак.");e.target.value="";return;}const reader=new FileReader();reader.onload=()=>{$("#adImagePreview").innerHTML=`<img src="${reader.result}" alt="Реклама расми" style="max-width:180px;max-height:100px;object-fit:contain">`;};reader.readAsDataURL(file);};
$("#productForm").elements.imageFile.onchange=e=>{const file=e.target.files[0];if(!file){showImagePreview($("#productForm").elements.image.value);return;}if(!["image/png","image/jpeg","image/webp"].includes(file.type)){toast("PNG, JPG ёки WEBP расм танланг.");e.target.value="";return;}if(file.size>5*1024*1024){toast("Расм 5 MB дан кичик бўлиши керак.");e.target.value="";return;}const reader=new FileReader();reader.onload=()=>showImagePreview(reader.result);reader.readAsDataURL(file);};
$("#addVariantRow").onclick=()=>addVariantEditorRow();

$("#language").onchange=e=>{lang=e.target.value;localStorage.lang=lang;applyLang()};$("#search").oninput=renderProducts;$("#cartOpen").onclick=()=>showOverlay("cartOverlay");
document.querySelectorAll("[data-mobile-nav]").forEach(button=>button.addEventListener("click",()=>{
  const action=button.dataset.mobileNav;
  document.querySelectorAll("[data-mobile-nav]").forEach(item=>item.classList.toggle("active",item===button));
  if(action==="home"){window.scrollTo({top:0,behavior:"smooth"});}
  if(action==="catalog")$("#catalog").scrollIntoView({behavior:"smooth",block:"start"});
  if(action==="favorites")$("#favoritesSection").scrollIntoView({behavior:"smooth",block:"start"});
  if(action==="cart")showOverlay("cartOverlay");
  if(action==="orders")$("#trackPanel").scrollIntoView({behavior:"smooth",block:"center"});
}));
$("#showFavorites").onclick=()=>{showOnlyFavorites=true;showOnlyPromos=false;renderProducts();$("#catalog").scrollIntoView({behavior:"smooth"})};$("#showPromos").onclick=()=>{showOnlyPromos=true;showOnlyFavorites=false;renderProducts();$("#catalog").scrollIntoView({behavior:"smooth"})};$("#showAllProducts").onclick=()=>{showOnlyFavorites=false;showOnlyPromos=false;activeCat="all";renderCategories();renderProducts();$("#catalog").scrollIntoView({behavior:"smooth"})};
$("#trackForm").onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));const box=$("#trackResult");box.textContent="Текширилмоқда...";try{const r=await fetch("/api/order-status?orderId="+encodeURIComponent(f.orderId)+"&phone="+encodeURIComponent(f.phone));const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||"Буюртма топилмади");box.innerHTML=`<div class="track-result"><b>Буюртма ${escapeHtml(d.orderId)}</b><p>Ҳолати: <strong>${escapeHtml(d.status)}</strong></p><small>${escapeHtml(d.createdAt||"")}</small></div>`}catch(err){box.textContent=err.message}};async function openAdmin(){
  try{
    const check=await fetch("/api/admin/session");
    const state=await check.json();
    adminAuthenticated=!!state.ok;
  }catch(_e){adminAuthenticated=false;}
  if(!adminAuthenticated){
    const password=window.prompt("Администратор паролини киритинг:");
    if(password===null)return;
    try{
      const response=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password})});
      const result=await response.json();
      if(!response.ok||!result.ok){toast(result.error||"Кириш амалга ошмади.");return;}
      adminAuthenticated=true;
    }catch(err){toast("Серверга уланишда хатолик: "+err.message);return;}
  }
  try {
    const pr=await fetch("/api/products");
    const pd=await pr.json();
    if(pr.ok && pd.ok && Array.isArray(pd.products) && pd.products.length===0) await saveProductsToServer();
  } catch(err) { console.error("Initial product sync:",err); }
  renderAdmin();showOverlay("adminOverlay");
}
$("#adminOpen").onclick=openAdmin;
$("#adminLogout").onclick=async()=>{
  try{await fetch("/api/admin/logout",{method:"POST"});}catch(_e){}
  adminAuthenticated=false;close("adminOverlay");toast("Админ панелидан чиқдингиз.");
};document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>close(b.dataset.close));document.querySelectorAll(".overlay").forEach(o=>o.addEventListener("click",e=>{if(e.target===o)close(o.id)}));$("#checkoutOpen").onclick=()=>{if(subtotal()){close("cartOverlay");renderCart();showOverlay("checkoutOverlay")}};
const locationBtn=$("#getLocationBtn");
if(locationBtn)locationBtn.onclick=()=>{const status=$("#locationStatus"),form=$("#checkoutForm");if(!navigator.geolocation){status.textContent="Бу қурилма геолокацияни қўлламайди. Манзилни қўлда киритинг.";return;}locationBtn.disabled=true;status.textContent="Жойлашув аниқланмоқда...";navigator.geolocation.getCurrentPosition(pos=>{form.elements.locationLat.value=pos.coords.latitude;form.elements.locationLng.value=pos.coords.longitude;form.elements.locationAccuracy.value=Math.round(pos.coords.accuracy||0);status.textContent=`Жойлашув олинди ✓ Аниқлик: тахминан ${Math.round(pos.coords.accuracy||0)} м. Харитада курьер кўради.`;locationBtn.disabled=false;},err=>{status.textContent=err.code===1?"Жойлашувга рухсат берилмади. Браузерда рухсат беринг ёки манзилни қўлда киритинг.":"Жойлашувни аниқлаб бўлмади. Манзилни қўлда киритинг.";locationBtn.disabled=false;},{enableHighAccuracy:true,timeout:12000,maximumAge:60000});};
$("#checkoutForm").onsubmit=async e=>{
  e.preventDefault();
  const submitButton=e.submitter || $("#checkoutForm").querySelector('button[type="submit"]');
  if(submitButton && submitButton.disabled) return;
  if(submitButton){submitButton.disabled=true;submitButton.textContent="Юборилмоқда...";}
  toast("Буюртма юборилмоқда...");
  if(!Object.keys(cart).length){toast(t("emptyCart"));if(submitButton){submitButton.disabled=false;submitButton.textContent=t("confirmOrder");}return;}
  const data=Object.fromEntries(new FormData(e.target));
  const orderItems=Object.entries(cart).map(([key,n])=>{const d=cartDetails(key);return d?{name:d.name,variant:d.v?(typeof d.v.name==="object"?(d.v.name[lang]||d.v.name.ky):d.v.name):"",qty:Number(n)||0,price:d.price}:null;}).filter(x=>x&&x.qty>0);
  const itemsSubtotal=orderItems.reduce((sum,item)=>sum+(Number(item.price)||0)*(Number(item.qty)||0),0);
  const orderDelivery=itemsSubtotal===0?0:(itemsSubtotal>=Number(settings.freeFrom||0)?0:Number(settings.fee)||0);
  const lat=Number(data.locationLat),lng=Number(data.locationLng);const hasGeo=data.locationLat!==""&&data.locationLng!==""&&Number.isFinite(lat)&&Number.isFinite(lng)&&Math.abs(lat)<=90&&Math.abs(lng)<=180;
  const order={date:new Date().toLocaleString(),...data,locationLat:hasGeo?lat:null,locationLng:hasGeo?lng:null,locationAccuracy:data.locationAccuracy?Number(data.locationAccuracy):null,items:orderItems,subtotal:itemsSubtotal,total:itemsSubtotal+orderDelivery,delivery:orderDelivery,currency:"KGS"};
  if(!order.name||!order.phone||!order.address||!order.items.length){toast("Исм, телефон ва манзилни тўлдиринг.");if(submitButton){submitButton.disabled=false;submitButton.textContent=t("confirmOrder");}return;}
  const waWindow=window.open("about:blank","_blank");
  let result={};
  try{
    const controller = new AbortController();
    const requestTimer = setTimeout(() => controller.abort(), 20000);
    let r;
    try {
      r = await fetch("/api/order", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(order),
        signal: controller.signal
      });
    } finally {
      clearTimeout(requestTimer);
    }
    try{result=await r.json();}catch(_e){}
    if(!r.ok||result.ok===false)throw new Error(result.error||`HTTP ${r.status}`);
  }catch(err){
    if(waWindow)waWindow.close();
    console.error("Order submit error:",err);
    const message = err.name === "AbortError"
      ? "Сервер 20 сония ичида жавоб бермади. CMD натижасини текширинг."
      : (err.message || "серверга уланмади");
    toast("ХАТО: " + message);
    if(submitButton){submitButton.disabled=false;submitButton.textContent=t("confirmOrder");}
    return;
  }
  order.id=result.orderId||"";orders.unshift(order);cart={};save();renderCart();e.target.reset();const trackForm=$("#trackForm");if(trackForm){trackForm.elements.orderId.value=order.id;trackForm.elements.phone.value=order.phone;}close("checkoutOverlay");
  if(result.telegramSent===false){
    console.error("Telegram delivery failed:",result.warning||"Unknown Telegram error");
    toast("Буюртма сақланди, лекин Telegramга бормади: "+(result.warning||"хатолик"));
  }else{
    toast(t("orderSuccess") + (result.orderId ? " №" + result.orderId : ""));
  }
  const lines=order.items.map(i=>`${i.name} × ${i.qty} — ${i.price*i.qty} сом`).join("\\n");
  const msg=`ЭЛ АЗЫК заказ\\nАты: ${order.name}\\nТелефон: ${order.phone}\\nДарек: ${order.address}\\n${lines}\\nЖеткирүү: ${order.delivery} сом\\nЖалпы: ${order.total} сом`;
  if(waWindow)waWindow.location.href="https://wa.me/996220936251?text="+encodeURIComponent(msg);
  if(submitButton){submitButton.disabled=false;submitButton.textContent=t("confirmOrder");}
};
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".tab-content").forEach(x=>x.classList.add("hidden"));$("#tab-"+b.dataset.tab).classList.remove("hidden");renderAdmin()});
async function loadCouriers(){
  const r=await fetch("/api/admin/couriers");const d=await r.json();
  if(!r.ok||!d.ok)throw new Error(d.error||"Курьерлар юкланмади");
  couriers=d.couriers||[];primaryCourierId=d.primaryCourierId||null;
  const list=$("#courierList");
  if(list)list.innerHTML=couriers.length?couriers.map(c=>`<div class="admin-item"><span><b>${escapeHtml(c.name)}</b> ${c.id===primaryCourierId?"<strong>· АСОСИЙ КУРЬЕР</strong>":""}<br>${escapeHtml(c.phone||"")} · ${c.active?(c.available===false?"Банд":"Бўш"):"Ўчирилган"}</span><span>${c.active&&c.id!==primaryCourierId?`<button type="button" class="edit" data-courier-primary="${escapeHtml(c.id)}">Асосий қилиш</button>`:""} <button type="button" class="edit" data-courier-toggle="${escapeHtml(c.id)}" data-active="${c.active?"1":"0"}">${c.active?"Ўчириш":"Ёқиш"}</button></span></div>`).join(""):`<p class="fine-print">Ҳали курьер қўшилмаган.</p>`;
  list?.querySelectorAll("[data-courier-primary]").forEach(b=>b.onclick=async()=>{try{const rr=await fetch("/api/admin/couriers/"+encodeURIComponent(b.dataset.courierPrimary),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({primary:true})});const dd=await rr.json();if(!rr.ok||!dd.ok)throw new Error(dd.error||"Сақланмади");await loadCouriers();toast("Асосий курьер танланди. Янги заказлар унга автоматик боради.")}catch(e){toast(e.message)}});
  list?.querySelectorAll("[data-courier-toggle]").forEach(b=>b.onclick=async()=>{try{const active=b.dataset.active!=="1";const rr=await fetch("/api/admin/couriers/"+encodeURIComponent(b.dataset.courierToggle),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({active})});const dd=await rr.json();if(!rr.ok||!dd.ok)throw new Error(dd.error||"Сақланмади");await loadCouriers();toast("Курьер ҳолати сақланди")}catch(e){toast(e.message)}});
}
async function loadServerOrders(){try{await loadCouriers();const r=await fetch("/api/orders");const d=await r.json();if(r.ok&&d.ok&&Array.isArray(d.orders)){orders=d.orders;localStorage.orders=JSON.stringify(orders);const box=$("#ordersList");if(box)box.innerHTML=orders.length?orders.map(o=>`<div class="order-card"><b>${escapeHtml(o.name)}</b> · ${escapeHtml(o.phone)}<br>${escapeHtml(o.address)}<br>${(o.items||[]).map(i=>escapeHtml(i.name)+" × "+i.qty).join(", ")}<br><b>${money(o.total)}</b> · ${o.date||o.createdAt||""}<br><small>${escapeHtml(o.id||"")}</small><div class="order-status-edit"><select data-status-id="${escapeHtml(o.id||"")}"><option value="Қабул қилинди" ${(o.status||"Қабул қилинди")==="Қабул қилинди"?"selected":""}>Қабул қилинди</option><option value="Тайёрланмоқда" ${o.status==="Тайёрланмоқда"?"selected":""}>Тайёрланмоқда</option><option value="Курьерда" ${o.status==="Курьерда"?"selected":""}>Курьерда</option><option value="Етказилди" ${o.status==="Етказилди"?"selected":""}>Етказилди</option></select></div></div>`).join(""):`<p class="fine-print">${t("noOrders")}</p>`;box?.querySelectorAll("[data-status-id]").forEach(sel=>sel.onchange=async()=>{try{const r=await fetch("/api/order-status",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({orderId:sel.dataset.statusId,status:sel.value})});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||"Сақланмади");toast("Буюртма ҳолати сақланди")}catch(err){toast(err.message)}});
      box?.querySelectorAll(".order-card").forEach(card=>{const status=card.querySelector("[data-status-id]");if(!status)return;const orderId=status.dataset.statusId;const row=document.createElement("div");row.className="courier-assign-row";const select=document.createElement("select");select.setAttribute("aria-label","Курьер танланг");select.innerHTML='<option value="">Курьер танланг</option>'+couriers.filter(c=>c.active&&c.available!==false).map(c=>`<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join("");const current=orders.find(o=>String(o.id)===String(orderId));if(current?.courierId)select.value=current.courierId;const btn=document.createElement("button");btn.type="button";btn.className="edit";btn.textContent="Курьерни бириктириш";btn.onclick=async()=>{if(!select.value){toast("Аввал курьерни танланг.");return;}try{const rr=await fetch("/api/admin/assign-courier",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({orderId,courierId:select.value})});const dd=await rr.json();if(!rr.ok||!dd.ok)throw new Error(dd.error||"Бириктирилмади");toast("Курьер буюртмага бириктирилди");await loadServerOrders()}catch(e){toast(e.message)}};row.append(select,btn);const assigned=document.createElement("small");assigned.textContent=current?.courierName?("Бириктирилган: "+current.courierName):"Курьер бириктирилмаган";row.append(assigned);card.append(row)});const stats=$("#salesStats");if(stats){const total=orders.reduce((a,o)=>a+Number(o.total||0),0),count=orders.length;stats.innerHTML=`<div class="stat-card"><small>Буюртмалар</small><b>${count}</b></div><div class="stat-card"><small>Умумий савдо</small><b>${money(total)}</b></div><div class="stat-card"><small>Ўртача буюртма</small><b>${money(count?Math.round(total/count):0)}</b></div>`;}}}catch(e){console.error("Orders load:",e)}}
function renderAdmin(){let list=$("#adminProductList");if(!list||!adminAuthenticated)return;loadServerOrders();const stats=$("#salesStats");if(stats){const count=orders.length,total=orders.reduce((a,o)=>a+Number(o.total||0),0),avg=count?Math.round(total/count):0;stats.innerHTML=`<div class="stat-card"><small>Буюртмалар</small><b>${count}</b></div><div class="stat-card"><small>Умумий савдо</small><b>${money(total)}</b></div><div class="stat-card"><small>Ўртача буюртма</small><b>${money(avg)}</b></div>`;}list.innerHTML=products.map(p=>`<div class="admin-item"><span><b>${escapeHtml(pname(p))}</b><br>${money(p.price)}${p.variants?.length?` · ${p.variants.length} тур`:""}</span><span><button class="edit" data-edit="${p.id}">${t("edit")}</button><button class="delete" data-delete="${p.id}">${t("delete")}</button></span></div>`).join("");list.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{let p=products.find(x=>x.id==b.dataset.edit),f=$("#productForm");f.elements.id.value=p.id;f.elements.name.value=pname(p);f.elements.price.value=p.price;f.elements.discount.value=p.discount||0;f.elements.category.value=p.category;f.elements.image.value=p.image||"";f.elements.variants.value="";renderVariantEditor(p.variants||[]);f.elements.imageFile.value="";showImagePreview(p.image||"");f.scrollIntoView({behavior:"smooth"})});list.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{products=products.filter(p=>p.id!=b.dataset.delete);delete cart[b.dataset.delete];save();saveProductsToServer().catch(err=>toast("Серверга сақланмади: "+err.message));renderProducts();renderCart();renderAdmin()});$("#freeDelivery").value=settings.freeFrom;$("#deliveryFee").value=settings.fee;$("#newArrivalDays").value=settings.newArrivalDays||2;$("#newArrivalCount").value=settings.newArrivalCount||3;$("#newArrivalInterval").value=settings.newArrivalInterval||5;$("#newArrivalSize").value=settings.newArrivalSize||"large";$("#adEnabled").checked=settings.adEnabled!==false;$("#adTitle").value=settings.adTitle||"Акциялар ва янги таклифлар";$("#adText").value=settings.adText||"Чегирмали маҳсулотларни шу ердан топинг.";$("#adImage").value=settings.adImage||"";$("#adButton").value=settings.adButton||"Ҳозир харид қилиш";$("#adLink").value=settings.adLink||"#catalog";$("#adImageFile").value="";$("#ordersList").innerHTML=orders.length?orders.map(o=>`<div class="order-card"><b>${escapeHtml(o.name)}</b> · ${escapeHtml(o.phone)}<br>${escapeHtml(o.address)}<br>${o.items.map(i=>escapeHtml(i.name)+" × "+i.qty).join(", ")}<br><b>${money(o.total)}</b> · ${o.date}</div>`).join(""):`<p class="fine-print">${t("noOrders")}</p>`}
$("#productForm").onsubmit=async e=>{
  e.preventDefault();const f=e.target,id=f.elements.id.value,old=products.find(x=>x.id==id);let imageUrl=f.elements.image.value.trim();const file=f.elements.imageFile.files[0];
  try{
    if(file){toast("Товар расми серверга юкланмоқда...");imageUrl=await uploadImageFile(file,"Товар расми");}
    const variantRows=[...$("#variantEditor").querySelectorAll(".variant-edit-row")];const variants=[];
    for(let i=0;i<variantRows.length;i++){
      const row=variantRows[i],name=row.querySelector(".variant-name").value.trim(),price=Number(row.querySelector(".variant-price").value)||0,variantFile=row.querySelector(".variant-file").files[0];let variantImage=row.querySelector(".variant-url").value.trim();
      if(!name)continue;
      if(variantFile){toast(`Товар тури расми юкланмоқда (${i+1}/${variantRows.length})...`);variantImage=await uploadImageFile(variantFile,"Товар тури расми");}
      variants.push({id:String(i+1),name,image:variantImage,price});
    }
    let p={id:id?Number(id):Date.now(),name:old?old.name:{ky:f.elements.name.value,ru:f.elements.name.value,uz:f.elements.name.value},price:Number(f.elements.price.value),discount:Math.min(90,Math.max(0,Number(f.elements.discount.value)||0)),category:f.elements.category.value,image:imageUrl,variants,createdAt:old?(old.createdAt||""):new Date().toISOString(),emoji:old?.emoji||"🛍️"};
    if(old){if(typeof p.name==="object")p.name[lang]=f.elements.name.value;else p.name=f.elements.name.value;products=products.map(x=>x.id==p.id?p:x);}else{p.name={ky:f.elements.name.value,ru:f.elements.name.value,uz:f.elements.name.value};products.push(p);}
    save();await saveProductsToServer();f.reset();f.elements.id.value="";renderVariantEditor([]);showImagePreview("");renderProducts();renderAdmin();toast(t("saved"));
  }catch(err){toast("Сақлашда хатолик: "+err.message);}
};
$("#saveSettings").onclick=async()=>{const adFile=$("#adImageFile").files[0];if(adFile){try{toast("Реклама расми юкланмоқда...");const dataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error("Расмни ўқиб бўлмади."));reader.readAsDataURL(adFile);});const response=await fetch("/api/upload-image",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dataUrl})});const result=await response.json();if(!response.ok||!result.ok)throw new Error(result.error||`HTTP ${response.status}`);$("#adImage").value=result.imageUrl;}catch(err){toast("Реклама расми юкланмади: "+err.message);return;}}settings.freeFrom=Math.max(0,Number($("#freeDelivery").value)||0);settings.fee=Math.max(0,Number($("#deliveryFee").value)||0);settings.newArrivalDays=Number($("#newArrivalDays").value)||2;settings.newArrivalCount=Number($("#newArrivalCount").value)||3;settings.newArrivalInterval=Number($("#newArrivalInterval").value)||5;settings.newArrivalSize=$("#newArrivalSize").value==="normal"?"normal":"large";settings.adEnabled=$("#adEnabled").checked;settings.adTitle=$("#adTitle").value.trim().slice(0,120);settings.adText=$("#adText").value.trim().slice(0,300);settings.adImage=$("#adImage").value.trim().slice(0,2000);settings.adButton=$("#adButton").value.trim().slice(0,50);settings.adLink=$("#adLink").value.trim().slice(0,500);save();try{const r=await fetch("/api/settings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings})});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||`HTTP ${r.status}`);renderCart();renderNewArrivals();renderAdBanner();restartNewArrivalTimer();toast(t("saved"));}catch(err){toast("Созламалар серверга сақланмади: "+err.message);}};
const courierForm=$("#courierForm");if(courierForm)courierForm.onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;try{const data=Object.fromEntries(new FormData(e.target));const r=await fetch("/api/admin/couriers",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||"Курьер қўшилмади");e.target.reset();await loadCouriers();toast("Курьер қўшилди")}catch(err){toast(err.message)}finally{b.disabled=false}};
applyLang();
renderAdBanner();
loadSharedProducts();
