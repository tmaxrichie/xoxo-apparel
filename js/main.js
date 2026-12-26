/* XOXO Apparel – shared data and helpers.
   BUILTIN_PRODUCTS is the starting catalogue. Once the database is connected, products, prices and
   shop settings are loaded from it instead (see loadCatalog below), and edited on admin.html. */
const BUILTIN_PRODUCTS = [
  {id:1,  name:"Monogram Heavy Hoodie", cat:"hoodies", price:38000, type:"hoodie", col:"#111", tag:"Hot", sized:true, rating:5,
   desc:"Heavyweight brushed fleece with a dropped shoulder and an embroidered XO mark on the chest."},
  {id:2,  name:"Essential Boxy Tee", cat:"tees", price:15000, type:"tee", col:"#f7f7f7", tag:"New", sized:true,
   desc:"Boxy cut, thick cotton jersey and a ribbed neck that keeps its shape wash after wash."},
  {id:3,  name:"Utility Cargo Pants", cat:"cargo", price:32000, was:38000, type:"pants", col:"#2b2b2b", tag:"Hot sale", sized:true, rating:4,
   desc:"Relaxed cargo with six pockets and an adjustable hem. Built for long days."},
  {id:4,  name:"XO Logo Cap", cat:"accessories", price:12000, type:"cap", col:"#111",
   desc:"Six-panel cotton cap with a curved brim and a tonal XO logo."},
  {id:5,  name:"Zip Hoodie", cat:"hoodies", price:40000, type:"hoodie", col:"#8a8a8a", tag:"Limited", sized:true,
   desc:"Full-zip hoodie in soft marl fleece, lined hood and metal zip pullers."},
  {id:6,  name:"Oversized Tee", cat:"tees", price:16000, type:"tee", col:"#151515", sized:true, rating:5,
   desc:"Oversized fit with extended sleeves and a small XO print on the back neck."},
  {id:7,  name:"Coach Jacket", cat:"outerwear", price:55000, type:"jacket", col:"#0d0d0d", tag:"Sold out", sized:true, out:true,
   desc:"Water-resistant shell with snap buttons, mesh lining and a large XO back print."},
  {id:8,  name:"Canvas Tote Bag", cat:"bags", price:10000, type:"tote", col:"#efefef",
   desc:"Heavy canvas tote with long handles and an inside pocket."},
  {id:9,  name:"Relaxed Sweatpants", cat:"sweatpants", price:28000, type:"sweat", col:"#2b2b2b", sized:true, rating:5,
   desc:"Loopback cotton sweatpants with a tapered leg, cuffed hem and deep pockets."},
  {id:10, name:"Weekender Duffel", cat:"bags", price:65000, type:"duffel", col:"#111", tag:"Limited",
   desc:"Roomy duffel with a shoe compartment, padded strap and an embossed XO patch."},
  {id:11, name:"XO Steel Bottle", cat:"accessories", price:9000, was:11000, type:"bottle", col:"#111", tag:"Sale",
   desc:"Double-wall steel bottle that keeps drinks cold for hours. 750 ml."},
  {id:12, name:"Relaxed Cargo Pants", cat:"cargo", price:32000, type:"pants", col:"#c9c2b5", tag:"Sold out", sized:true, out:true,
   desc:"A wider-leg take on our utility cargo, with toggle hems."},
  {id:13, name:"Starter Bundle", cat:"gifts", price:25000, was:27000, type:"box", col:"#111", tag:"Bundle",
   desc:"The Essential Boxy Tee and the XO Logo Cap, packed in an XO gift box."},
  {id:14, name:"Lounge Set Bundle", cat:"gifts", price:62000, was:66000, type:"box", col:"#8a8a8a", tag:"Bundle",
   desc:"Monogram Heavy Hoodie and Relaxed Sweatpants, packed in an XO gift box."},
  {id:15, name:"Travel Bundle", cat:"gifts", price:70000, type:"box", col:"#2b2b2b", tag:"Sold out", out:true,
   desc:"Weekender Duffel and XO Steel Bottle in one box."},
  {id:16, name:"Varsity XO Hoodie", cat:"hoodies", price:42000, type:"hoodie", col:"#111", tag:"New", sized:true,
   desc:"Heavy fleece hoodie with a stitched varsity XO patch, striped sleeves and a green-lined hood."},
  {id:17, name:"Brush Logo Tee", cat:"tees", price:18000, type:"tee", col:"#111", tag:"New", sized:true,
   desc:"Oversized cotton tee with a brush-stroke XO print on the chest and a painted hem detail."},
  {id:18, name:"Panel Tee", cat:"tees", price:18000, type:"tee", col:"#e9dec8", sized:true,
   desc:"Cream tee with forest green shoulder and side panels, striped sleeves and an XO chest logo."},
  {id:19, name:"Chest Stripe Polo", cat:"polos", price:22000, type:"tee", col:"#111", tag:"New", sized:true,
   desc:"Piqué polo with a cream and green chest stripe and tipped collar and cuffs."},
  {id:20, name:"Panel Polo", cat:"polos", price:22000, type:"tee", col:"#145A3A", tag:"Sold out", sized:true, out:true,
   desc:"Forest green polo with cream shoulder and side panels and a cream collar."},
  {id:21, name:"Stripe Joggers", cat:"sweatpants", price:30000, type:"sweat", col:"#111", sized:true,
   desc:"Fleece joggers with a cream and green leg panel, a cargo pocket and cuffed hems."},
  {id:22, name:"Side Stripe Joggers", cat:"sweatpants", price:30000, type:"sweat", col:"#e9dec8", sized:true,
   desc:"Cream fleece joggers with curved forest green side stripes and cuffed hems."},
  {id:23, name:"Piped Wide Cargo", cat:"cargo", price:35000, type:"pants", col:"#111", tag:"New", sized:true,
   desc:"Wide-leg cargo with strap pockets and white piping down both legs."},
  {id:24, name:"Tapered Cargo Pants", cat:"cargo", price:33000, type:"pants", col:"#5B6B3A", tag:"Sold out", sized:true, out:true,
   desc:"Olive cargo with strap pockets, knee panels and elastic cuffs for a tapered fit."},
  {id:25, name:"XO Trucker Cap", cat:"accessories", price:13000, type:"cap", col:"#e9dec8", tag:"Sold out", out:true,
   desc:"Cream and black trucker cap with a mesh back and an embroidered XO logo."},
  {id:26, name:"Stripe Logo Cap", cat:"accessories", price:13000, type:"cap", col:"#145A3A",
   desc:"Forest green cap with cream stripes, cream piping and an embroidered XO logo."},
  {id:27, name:"XO Sport Bottle", cat:"accessories", price:12000, type:"bottle", col:"#e9dec8", tag:"New",
   desc:"Insulated steel bottle with a wave print and a flip-top lid. 1 litre."},
  {id:28, name:"XO Backpack", cat:"bags", price:38000, type:"tote", col:"#e9dec8", tag:"New",
   desc:"Cream and green backpack with a front zip pocket, padded straps and mesh bottle pockets."},
  {id:29, name:"XO Gym Duffel", cat:"bags", price:45000, type:"duffel", col:"#111",
   desc:"Black gym duffel with cream and green panels, a front zip pocket and a padded strap."},
  {id:30, name:"Signature Gift Box", cat:"gifts", price:85000, type:"box", col:"#145A3A", tag:"Bundle",
   desc:"Forest green hoodie, cream tee, stripe cap, steel bottle and sunglasses with pouch, packed in an XO gift box with a card."},
  {id:31, name:"Lifestyle Gift Box", cat:"gifts", price:120000, type:"box", col:"#145A3A", tag:"Bundle",
   desc:"Cream tee, green joggers, headphones, towel, zip pouch and bottle, packed in an XO gift box with a card."},
  {id:32, name:"Tech and Style Gift Set", cat:"gifts", price:150000, type:"box", col:"#145A3A", tag:"Sold out", out:true,
   desc:"Stripe cap, headphones, smartwatch and bead bracelets, in an XO gift box."},
  {id:33, name:"Leather Essentials Set", cat:"gifts", price:55000, type:"box", col:"#111", tag:"Bundle",
   desc:"Leather belt, wallet, keyring and sunglasses, in an XO gift box."},
  {id:34, name:"Tonal Oversized Hoodie", cat:"hoodies", price:40000, type:"hoodie", col:"#111", tag:"New", sized:true,
   desc:"Washed black heavyweight hoodie with panelled sleeves, a dropped shoulder and a tonal XOXO mark."},
  {id:35, name:"Colour Block Hoodie", cat:"hoodies", price:42000, type:"hoodie", col:"#e9dec8", tag:"New", sized:true,
   desc:"Cream fleece hoodie with forest green raglan sleeves, hood and pocket, and an embroidered XO logo."},
  {id:36, name:"XO Court Sneaker", cat:"sneakers", price:45000, type:"box", col:"#111", tag:"New", sized:true, sizes:"shoe",
   desc:"Low-top leather court sneaker with an embroidered XO side panel, padded collar and a stitched rubber cupsole. Comes in an XO box."},
  {id:37, name:"Piped Cargo Pants", cat:"cargo", price:35000, type:"pants", col:"#2b2b2b", tag:"New", sized:true,
   desc:"Wide-leg cargo with contrast side piping, a zip utility pocket and an embroidered XO flap pocket."},
  {id:38, name:"Orbit Logo Hoodie", cat:"hoodies", price:40000, type:"hoodie", col:"#1E3FA8", tag:"New", sized:true,
   desc:"Royal blue oversized hoodie with an embroidered XOXO orbit logo and curved white sleeve piping."},
  {id:39, name:"Piped Script Hoodie", cat:"hoodies", price:40000, type:"hoodie", col:"#5a2e1a", sized:true,
   desc:"Chocolate brown fleece hoodie with cream piping, cream drawcords and an embroidered XOXO script logo."},
  {id:40, name:"Puff Logo Hoodie", cat:"hoodies", price:38000, type:"hoodie", col:"#e0558f", sized:true,
   desc:"Bright pink oversized hoodie with a raised cream XOXO Apparel puff-print logo."},
  {id:41, name:"Wave Logo Tee", cat:"tees", price:18000, type:"tee", col:"#9b7fd4", tag:"New", sized:true,
   desc:"Oversized tee with a bold XO logo, a sweeping wave print and striped sleeves."},
  {id:42, name:"Sport Panel Tee", cat:"tees", price:18000, type:"tee", col:"#1E3FA8", sized:true,
   desc:"Royal blue sports tee with curved white panels, a large XO print and a sleeve patch."},
  {id:43, name:"Shoulder Stripe Tee", cat:"tees", price:18000, type:"tee", col:"#6E1F2E", sized:true,
   desc:"Burgundy heavyweight tee with cream shoulder stripes and an XO Apparel chest print."},
  {id:44, name:"Sleeve Stripe Logo Tee", cat:"tees", price:18000, type:"tee", col:"#145A3A", sized:true,
   desc:"Forest green tee with a cream XO swoosh logo and a double-stripe sleeve."},
  {id:45, name:"Canvas Weekender Duffel", cat:"bags", price:42000, type:"duffel", col:"#6E1F2E", tag:"New",
   desc:"Burgundy canvas duffel with cream handles, a padded shoulder strap and an XOXO logo."},
  {id:46, name:"Canvas Messenger Bag", cat:"bags", price:30000, type:"tote", col:"#1F2A44",
   desc:"Navy canvas messenger with cream trim, buckle straps and an adjustable shoulder strap."},
  {id:47, name:"Canvas Backpack", cat:"bags", price:32000, type:"tote", col:"#d9a72b",
   desc:"Mustard canvas backpack with two front zip pockets, side pockets and padded straps."},
  {id:48, name:"Crossbody Sling", cat:"bags", price:18000, type:"tote", col:"#5B6B3A",
   desc:"Olive canvas sling bag with zip pockets and a wide adjustable strap."},
  {id:49, name:"Classic Tote", cat:"bags", price:20000, type:"tote", col:"#e9dec8",
   desc:"Cream canvas tote with forest green handles and base and an XOXO Apparel logo."},
  {id:50, name:"Utility Tote", cat:"bags", price:25000, type:"tote", col:"#6E1F2E",
   desc:"Burgundy canvas tote with two zip pockets, side pockets and a buckle strap."},
  {id:51, name:"Everyday Tote", cat:"bags", price:22000, type:"tote", col:"#1F2A44",
   desc:"Navy canvas tote with cream handles and a detachable shoulder strap."},
  {id:52, name:"Explorer Tote", cat:"bags", price:22000, type:"tote", col:"#d98a9a",
   desc:"Dusty pink canvas tote with bungee cord lacing on the front and side pockets."},
  {id:53, name:"Adventure Tote", cat:"bags", price:25000, type:"tote", col:"#5B6B3A",
   desc:"Olive canvas tote with cream piping and two buckle front pockets."}
];
const CATS = {hoodies:"Hoodies", sneakers:"Sneakers", tees:"T-shirts", polos:"Polo shirts", cargo:"Cargo pants", sweatpants:"Sweatpants", outerwear:"Outerwear", bags:"Bags", accessories:"Accessories", gifts:"Gift bundles"};
const SIZES = ["XS","S","M","L","XL","XXL","XXXL","4XL","5XL"];
const SHOE_SIZES = ["38","39","40","41","42","43","44","45","46"];
const sizesOf = p => p.sizes === "shoe" || p.shoe ? SHOE_SIZES : SIZES;

/* Colour options: four per product. The first colour is the one in the photo. */
const COLORS = {black:["Black","#151515"], cream:["Cream","#E9DEC8"], grey:["Heather grey","#B3B3B3"], forest:["Forest green","#145A3A"],
  blush:["Blush","#E3A6B3"], white:["White","#F5F5F3"], sage:["Sage","#A8C99A"], charcoal:["Charcoal","#3A3A3A"], khaki:["Khaki","#C6AA80"], olive:["Olive","#5B6B3A"], gold:["Gold","#C9A227"], red:["Red","#C62828"], royal:["Royal blue","#1E3FA8"], purple:["Lilac","#9B7FD4"], mustard:["Mustard","#D9A72B"],
  burgundy:["Burgundy","#6E1F2E"], navy:["Navy","#1F2A44"], pink:["Pink","#F2A7C3"], blue:["Sky blue","#9CCBEA"], brown:["Brown","#6B4A2E"]};
const PRODUCT_COLORS = {1:["black"], 2:["white"], 3:["charcoal"],
  4:["black"], 5:["grey"], 6:["black"], 7:["black"],
  8:["cream"], 9:["charcoal"], 10:["black"], 11:["black"],
  12:["khaki"], 13:["black"], 14:["grey"], 15:["black"],
  16:["black"], 17:["black"], 18:["cream"], 19:["black"], 20:["forest"], 21:["black"], 22:["cream"], 23:["black"], 24:["olive"],
  25:["cream"], 26:["forest"], 27:["cream","forest"], 28:["cream"], 29:["black"], 30:["forest"], 31:["cream"], 32:["forest"], 33:["black"], 34:["black"], 35:["cream"],
  36:["black","white","gold","pink","burgundy","royal"], 37:["charcoal","royal","red","grey","olive"], 38:["royal"], 39:["brown"], 40:["pink"], 41:["purple","mustard"], 42:["royal"], 43:["burgundy"], 44:["forest"],
  45:["burgundy"], 46:["navy"], 47:["mustard"], 48:["olive"], 49:["cream"], 50:["burgundy"], 51:["navy"], 52:["pink"], 53:["olive"]};
/* Photo for a colour: the first colour is the original photo, the others live in img/c/ */
function colorSrc(p, key){ const c = (p.colors||[]).find(c => c.key === key); return c && c.img ? c.img : p.img; }
const colorInfo = k => COLORS[k] || [k ? k[0].toUpperCase()+k.slice(1) : "Colour", "#cccccc"];
function photoIn(p, key){ return `<img src="${esc(colorSrc(p,key))}" alt="${esc(p.name)}${key?` in ${colorInfo(key)[0].toLowerCase()}`:""}"${p.id===15?' class="fit"':""}>`; }
/* Units in stock for each colour (stage 2 reads these from the database) */
function colorsOf(p){
  return (p.colors && p.colors.length ? p.colors : [{key:"black"}]).map(c => {
    const stock = p.out || c.out ? 0 : (c.stock ?? 12);
    return {key:c.key, name:colorInfo(c.key)[0], hex:colorInfo(c.key)[1], stock};
  });
}
function stockText(n){ return n===0 ? "Sold out" : n<=5 ? `Only ${n} left` : "In stock"; }
function swatches(p, sel){
  return `<div class="swatches" role="radiogroup" aria-label="Colour">${colorsOf(p).map(c=>`<button type="button" role="radio" aria-checked="${c.key===sel}" class="sw${c.key===sel?" on":""}${c.stock?"":" none"}" data-c="${c.key}" title="${c.name}${c.stock?"":" (sold out)"}" aria-label="${c.name}${c.stock?"":", sold out"}"><span style="background:${c.hex}"></span></button>`).join("")}</div>`;
}

const naira = n => "₦" + n.toLocaleString("en-NG");
const byId = id => PRODUCTS.find(p => p.id === +id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = s => document.querySelector(s);

/* Drawn product pictures (placeholders until real photos arrive). back=true draws the hover view. */
function art(type, col, back, ground){
  const dark = ["#111","#151515","#0d0d0d","#2b2b2b"].includes(col);
  const mark = dark ? "#fff" : "#111";
  const T = (x,y,s,t) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="900" fill="${mark}" font-family="Archivo,sans-serif">${t}</text>`;
  const logo = back ? T(100,140,26,"XO XO") : T(100,128,18,"XO");
  const shapes = {
    tee:`<path d="M62 58 86 46q14 16 28 0l24 12 32 32-20 20-12-10v110H62V100l-12 10-20-20z" fill="${col}"/>${logo}`,
    hoodie:`<path d="M72 60q28-44 56 0l24 6 22 96-22 6-14-52v104H62V116l-14 52-22-6 22-96z" fill="${col}"/><path d="M84 62q16 22 32 0" stroke="${mark}" stroke-opacity=".35" fill="none" stroke-width="3"/>${back?"":`<rect x="74" y="160" width="52" height="26" rx="4" fill="${mark}" fill-opacity=".12"/>`}${logo}`,
    pants:`<path d="M66 36h68l12 182h-36l-10-118-10 118H54z" fill="${col}"/><rect x="${back?62:58}" y="120" width="22" height="30" fill="${mark}" fill-opacity=".15"/><rect x="${back?116:120}" y="120" width="22" height="30" fill="${mark}" fill-opacity=".15"/><rect x="66" y="36" width="68" height="10" fill="${mark}" fill-opacity=".2"/>`,
    sweat:`<path d="M66 36h68l8 160-6 18h-26l-4-18-6-96-6 96-4 18H64l-6-18z" fill="${col}"/><rect x="66" y="36" width="68" height="12" fill="${mark}" fill-opacity=".2"/><rect x="62" y="196" width="28" height="18" fill="${mark}" fill-opacity=".15"/><rect x="110" y="196" width="28" height="18" fill="${mark}" fill-opacity=".15"/>`,
    cap:`<path d="M48 150q0-74 56-74t56 74z" fill="${col}"/><path d="M118 144l66 10-4 12-66-10z" fill="${col}"/>${back?`<rect x="92" y="138" width="24" height="10" fill="${mark}" fill-opacity=".4"/>`:T(102,128,20,"XO")}`,
    jacket:`<path d="M66 54l34-10 34 10 22 10 20 120-22 4-16-80v106H62V108l-16 80-22-4 20-120z" fill="${col}"/>${back?logo:`<path d="M100 48v166" stroke="${mark}" stroke-opacity=".4" stroke-width="2"/>${[80,110,140,170].map(y=>`<circle cx="100" cy="${y}" r="3" fill="${mark}" fill-opacity=".6"/>`).join("")}`}`,
    tote:`<path d="M76 70q0-44 24-44t24 44" stroke="${dark?col:"#222"}" stroke-width="7" fill="none"/><rect x="50" y="70" width="100" height="130" fill="${col}" stroke="#d0d0d0"/>${back?T(100,146,16,"XO"):T(100,146,22,"XO XO")}`,
    duffel:`<path d="M70 110q30-50 60 0" stroke="${col}" stroke-width="8" fill="none"/><rect x="34" y="104" width="132" height="76" rx="34" fill="${col}"/><path d="M50 116h100" stroke="${mark}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 4"/><rect x="86" y="134" width="28" height="18" fill="${mark}" fill-opacity="${back?.15:.35}"/>`,
    bottle:`<rect x="86" y="34" width="28" height="22" rx="4" fill="${col}"/><rect x="74" y="56" width="52" height="160" rx="18" fill="${col}"/>${back?"":`<text x="100" y="140" text-anchor="middle" font-size="16" font-weight="900" fill="${mark}" font-family="Archivo,sans-serif" transform="rotate(-90 100 136)">XO XO</text>`}`,
    box:`<rect x="40" y="96" width="120" height="104" fill="${col}"/><rect x="34" y="80" width="132" height="24" fill="${col}"/><rect x="94" y="80" width="12" height="120" fill="${mark}" fill-opacity=".5"/><path d="M100 80q-30-34-34-6 2 8 34 6 32 2 34-6-4-28-34 6" fill="none" stroke="${mark}" stroke-opacity=".7" stroke-width="4"/>${back?"":T(100,160,16,"XO")}`
  };
  return `<svg viewBox="0 0 200 240" role="img" aria-label="${type}"${back?' class="b"':""}><rect width="200" height="240" fill="${ground||(back?"#e3e3e3":"#efefef")}"/>${shapes[type]}</svg>`;
}

/* Product photos: img/p<id>.jpg (front) and img/p<id>b.jpg (hover). Products without a hover photo skip the swap. */
const NO_HOVER = Array.from({length:60},(_,i)=>i+1).filter(i=>i>15||i===5||i===10); const _unused = [5,10,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35];

/* Turn a built-in product into the same shape the database uses */
function fromBuiltin(p){
  const keys = PRODUCT_COLORS[p.id] || ["black"], img = `img/p${p.id}.jpg`;
  return { ...p, img, hover: NO_HOVER.includes(p.id) ? null : `img/p${p.id}b.jpg`,
    colors: keys.map((k,i) => { let st = p.out ? 0 : [18,7,3,12,0][(i+p.id)%5]; if(i===0 && st===0) st = 9;
      return { key:k, img: i ? `img/c/p${p.id}-${k}.jpg` : img, out: st===0 }; }) };
}
function fromDb(r){
  return { id:+r.id, name:r.name, cat:r.cat, price:r.price, was:r.was||null, tag:r.tag||"", desc:r.description||"",
    sized:r.sized, sizes:r.shoe ? "shoe" : null, out:r.sold_out, hidden:r.hidden, img:r.img, hover:r.hover||null,
    colors:(r.colors && r.colors.length ? r.colors : [{key:"black", img:r.img}]), type:"tee", col:"#111" };
}
let PRODUCTS = BUILTIN_PRODUCTS.map(fromBuiltin);

/* Shop settings (changed on admin.html → Settings) */
const SETTINGS = { whatsapp:"2347015225623", whatsappDisplay:"0701 522 5623", feeBenin:3000, feeOther:5000, announcement:"" };

/* Load products and settings from the database. Falls back to the last saved copy, then to the built-in list. */
const CATALOG_CACHE = "xoxo-catalog-v1";
function dbReady(){ return typeof SUPABASE_URL !== "undefined" && SUPABASE_URL && SUPABASE_ANON_KEY; }
function applyCatalog(d){
  if(d && d.products && d.products.length) PRODUCTS = d.products.filter(r => !r.hidden).map(fromDb);
  if(d && d.settings) Object.assign(SETTINGS, d.settings);
}
async function loadCatalog(){
  const h = { apikey:SUPABASE_ANON_KEY }, ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
  try{
    const [pr, st] = await Promise.all([
      fetch(`${SUPABASE_URL}/rest/v1/products?select=*&order=sort.asc,id.asc`, { headers:h, signal:ctl.signal }),
      fetch(`${SUPABASE_URL}/rest/v1/settings?select=value&key=eq.site`, { headers:h, signal:ctl.signal }) ]);
    if(!pr.ok) throw new Error("products " + pr.status);
    const d = { products: await pr.json(), settings: st.ok ? ((await st.json())[0]||{}).value : null };
    applyCatalog(d); try{ localStorage.setItem(CATALOG_CACHE, JSON.stringify(d)); }catch(e){}
  }catch(e){ try{ applyCatalog(JSON.parse(localStorage.getItem(CATALOG_CACHE))); }catch(_){} }
  finally{ clearTimeout(t); }
}
/* Pages run their code through onReady, so it uses the latest products and prices */
function onReady(fn){
  if(!dbReady()) return fn();
  document.documentElement.classList.add("loading");
  loadCatalog().then(() => { document.documentElement.classList.remove("loading"); fn(); });
}
function photo(p, back){
  const fit = p.id===15 ? ' fit' : '';
  return `<img src="${esc(back ? p.hover : p.img)}" alt="${esc(p.name)}${back?" (another view)":""}" class="${back?"b":""}${fit}">`;
}
function priceHtml(p){
  return p.was ? `<p class="price on-sale"><s>${naira(p.was)}</s><span>${naira(p.price)}</span></p>` : `<p class="price">${naira(p.price)}</p>`;
}
function badge(p){
  if(!p.tag) return "";
  const cls = p.out ? "out" : /sale/i.test(p.tag) ? "sale" : "";
  return `<span class="badge ${cls}">${p.tag}</span>`;
}
const HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
function card(p){
  const href = `product.html#p${p.id}`;
  return `<div class="card">
    <div class="pic">${badge(p)}<button class="heart" data-wish="${p.id}" aria-label="Save ${esc(p.name)}">${HEART}</button><a href="${href}" aria-label="${esc(p.name)}">${photo(p)}${p.hover?photo(p,true):""}</a>
      <button class="qv" data-qv="${p.id}">Quick view</button></div>
    <h3><a href="${href}">${esc(p.name)}</a></h3>
    ${priceHtml(p)}
    ${colorsOf(p).length>1?`<div class="dots" aria-label="Colours">${colorsOf(p).map(c=>`<button type="button" data-cc="${p.id}:${c.key}" title="${c.name}" aria-label="Show ${c.name}" style="background:${c.hex}"></button>`).join("")}</div>`:""}
  </div>`;
}

/* Cart, kept in this browser only (stage 2 moves it to the database) */
let memCart = [];
const Cart = {
  get(){ try{ return JSON.parse(localStorage.getItem("xoxo-cart")) || memCart; }catch(e){ return memCart; } },
  set(items){ memCart = items; try{ localStorage.setItem("xoxo-cart", JSON.stringify(items)); }catch(e){} updateCount(); drawDrawer(); },
  add(id, size, qty, color){
    const items = Cart.get();
    const line = items.find(i => i.id === id && i.size === size && i.color === color);
    if(line) line.qty += qty; else items.push({id, size, qty, color});
    Cart.set(items);
  },
  count(){ return Cart.get().reduce((s,i)=>s+i.qty,0); },
  total(){ return Cart.get().reduce((s,i)=>s+(byId(i.id)?byId(i.id).price*i.qty:0),0); }
};
function updateCount(){ document.querySelectorAll(".count").forEach(el => el.textContent = Cart.count()); }

function toast(msg){
  let t = $(".toast");
  if(!t){ t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove("show"), 2600);
}

/* Overlays: cart drawer and quick view */
function openLayer(el){ $(".scrim").classList.add("open"); el.classList.add("open"); }
function closeLayers(){ document.querySelectorAll(".scrim,.drawer,.modal").forEach(e=>e.classList.remove("open")); }
function drawDrawer(){
  const box = $(".drawer .items"); if(!box) return;
  const items = Cart.get().filter(i=>byId(i.id));
  box.innerHTML = items.length ? items.map((i,n)=>{ const p = byId(i.id); return `<div class="dline">
      <div class="pic">${photoIn(p,i.color)}</div>
      <div><b>${esc(p.name)}</b><p>${i.color&&COLORS[i.color]?`${COLORS[i.color][0]} · `:""}${i.size?`Size ${i.size} · `:""}Qty ${i.qty}</p><p style="color:var(--ink);font-weight:600">${naira(p.price*i.qty)}</p>
      <button class="link" style="background:none;border:0;padding:6px 0;cursor:pointer;color:var(--mute);text-decoration:underline" data-rm="${n}">Remove</button></div>
    </div>`; }).join("") : `<p style="padding:40px 0;text-align:center;color:var(--mute)">Your cart is empty.</p>`;
  $(".drawer .sub").textContent = naira(Cart.total());
}
function quickView(id){
  const p = byId(id); let size = null; const cs = colorsOf(p); let color = (cs.find(c=>c.stock)||cs[0]).key;
  const m = $(".modal");
  function draw(){
    const c = cs.find(x=>x.key===color);
    m.querySelector(".body").innerHTML = `<div class="pic">${photoIn(p,color)}</div>
    <div><h2 style="font-size:30px">${esc(p.name)}</h2>${priceHtml(p).replace("price","price\" style=\"font-size:20px")}
      <p style="color:#444">${esc(p.desc)}</p>
      <div class="opt">Colour: <b>${c.name}</b> <span class="stock${c.stock?"":" out"}">${stockText(c.stock)}</span></div>${swatches(p,color)}
      ${p.sized?`<div class="opt">Size</div><div class="sizes">${sizesOf(p).map(s=>`<button data-s="${s}" class="${s===size?"on":""}">${s}</button>`).join("")}</div>`:""}
      <div class="err" role="alert"></div>
      <button class="btn" id="qvAdd" ${c.stock?"":"disabled"}>${c.stock?"Add to cart":"Sold out"}</button>
      <p><a class="link" href="product.html#p${p.id}">View full details</a></p></div>`;
    m.querySelectorAll(".sw").forEach(b => b.onclick = () => { color = b.dataset.c; draw(); });
    m.querySelectorAll(".sizes button").forEach(b => b.onclick = () => { size = b.dataset.s; draw(); });
    $("#qvAdd").onclick = () => {
      if(p.sized && !size){ m.querySelector(".err").textContent = "Please choose a size."; return; }
      Cart.add(p.id, size, 1, color); closeLayers(); openLayer($(".drawer"));
    };
  }
  draw(); openLayer(m);
}

/* Header, footer and overlays shared by every page */
function shell(active){
  const groups = [
    ["Apparel", ["hoodies","tees","polos","cargo","sweatpants","outerwear"]],
    ["Bags and shoes", ["bags","sneakers"]], ["Accessories", ["accessories"]], ["Gifting", ["gifts"]]
  ];
  const top = $("#top");
  document.body.insertAdjacentHTML("beforeend", `<a class="wa-float" href="https://wa.me/${SETTINGS.whatsapp}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>`);
  top.insertAdjacentHTML("beforebegin", `<div class="announce">${SETTINGS.announcement ? esc(SETTINGS.announcement) : `Delivery: ${naira(SETTINGS.feeBenin)} in Benin City<span>|</span>${naira(SETTINGS.feeOther)} outside Benin City`}</div>`);
  top.innerHTML = `<div class="wrap bar">
    <div class="burger-cell"><button class="burger" id="burger" aria-label="Menu">☰</button></div>
    <a class="logo" href="index.html"><b>XOXO</b><small>APPAREL</small></a>
    <nav class="menu" id="menu">
      <a href="index.html" class="${active==="Home"?"on":""}">Home</a>
      <button id="shopBtn" aria-expanded="false" class="${active==="Shop"?"on":""}">Shop ▾</button>
      <a href="index.html#collections">Collections</a>
      <a href="about.html" class="${active==="About"?"on":""}">About</a>
    </nav>
    <div class="icons">
      <a href="shop.html" aria-label="Search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></a>
      <a href="cart.html" aria-label="Account"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></svg></a>
      <a href="shop.html" aria-label="Wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></a>
      <button id="cartBtn" aria-label="Open cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span class="count">0</span></button>
    </div>
  </div>
  <div class="mega" id="mega"><div class="wrap">
    ${groups.map(([g,ks])=>`<div><h4>${g}</h4>${ks.map(k=>`<a href="shop.html#${k}">${CATS[k]}</a>`).join("")}</div>`).join("")}
    <div><h4>Everything</h4><a href="shop.html">Shop all</a><a href="shop.html#sale">On sale</a></div>
  </div></div>`;
  $("#foot").className = "site";
  $("#foot").insertAdjacentHTML("beforebegin", `<div class="rainbow-line"></div>`);
  $("#foot").innerHTML = `<div class="wrap">
    <div class="fsec ftop"><div><a class="logo" href="index.html"><b>XOXO</b><small>APPAREL</small></a><p style="margin:0">Unisex streetwear for everyday life.</p></div>
      <div><h4>Follow us</h4>
      <div class="socials"><a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a><a href="#" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a><a href="#" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a></div></div></div>
    <div class="fsec fcols">
      <div><h4>Company</h4><a href="about.html">About us</a><a href="index.html#gifting">Corporate gifting</a><a href="index.html#reviews">Customer reviews</a><a href="index.html#join">Newsletter</a><a href="faq.html">FAQs</a></div>
      <div><h4>Help and support</h4><a href="faq.html#contact">Contact us</a><a href="faq.html">FAQs</a><a href="faq.html#sizing">Size guide</a><a href="faq.html#delivery">Delivery</a><a href="faq.html#returns">Returns and exchanges</a></div>
      <div><h4>Information</h4><a href="terms.html">Terms and conditions</a><a href="privacy.html">Privacy policy</a><a href="cart.html">Your cart</a><a href="shop.html">Shop all</a></div>
      <div id="contact"><h4>Contact</h4><p>Mon–Sat, 9am–6pm<br>WhatsApp: <a href="https://wa.me/${SETTINGS.whatsapp}" target="_blank" rel="noopener">${esc(SETTINGS.whatsappDisplay)}</a><br>hello@xoxoapparel.com</p></div>
    </div>
    <div class="fsec"><h4>We accept</h4>
      <div class="pay">
        <span aria-label="Visa"><i class="fa-brands fa-cc-visa" style="color:#1a1f71"></i></span>
        <span aria-label="Mastercard"><i class="fa-brands fa-cc-mastercard" style="color:#eb001b"></i></span>
        <span style="color:#00425f">Verve</span>
        <span aria-label="American Express"><i class="fa-brands fa-cc-amex" style="color:#2e77bc"></i></span>
        <span aria-label="Apple Pay"><i class="fa-brands fa-cc-apple-pay" style="color:#000"></i></span>
        <span aria-label="Google Pay"><i class="fa-brands fa-google-pay" style="color:#5f6368"></i></span>
        <span aria-label="PayPal"><i class="fa-brands fa-cc-paypal" style="color:#003087"></i></span>
        <span style="color:#145A3A">Bank transfer</span>
        <span style="color:#2e6b3a">USSD</span>
      </div></div>
    <div class="fbase"><p>© ${new Date().getFullYear()} XOXO Apparel</p><p><i class="fa-solid fa-truck-fast"></i> Delivery: ${naira(SETTINGS.feeBenin)} within Benin City · ${naira(SETTINGS.feeOther)} outside Benin City</p></div>
  </div>`;
  document.body.insertAdjacentHTML("beforeend", `<div class="scrim"></div>
    <aside class="drawer" aria-label="Cart"><header><h3 style="font-size:22px">Your cart</h3><button class="x" aria-label="Close">×</button></header>
      <div class="items"></div>
      <footer><div class="row"><span>Subtotal</span><span class="sub">₦0</span></div>
        <a class="btn" href="cart.html">View cart</a><button class="btn ghost" id="drawerCheckout">Checkout</button></footer></aside>
    <div class="modal" role="dialog" aria-label="Quick view"><header><b>Quick view</b><button class="x" aria-label="Close">×</button></header><div class="body"></div></div>`);

  $("#shopBtn").onclick = () => { const o = $("#mega").classList.toggle("open"); $("#shopBtn").setAttribute("aria-expanded", o); };
  $("#burger").onclick = () => $("#menu").classList.toggle("open");
  $("#cartBtn").onclick = () => openLayer($(".drawer"));
  $("#drawerCheckout").onclick = () => { location.href = "cart.html#checkout"; };
  document.addEventListener("click", e => {
    if(e.target.matches(".scrim,.x")) closeLayers();
    const wl = e.target.closest("[data-wish]");
    if(wl){ e.preventDefault(); wl.classList.toggle("on"); toast(wl.classList.contains("on") ? "Saved to your wishlist" : "Removed from your wishlist"); return; }
    const cc = e.target.closest("[data-cc]");
    if(cc){ const [id,key] = cc.dataset.cc.split(":"); const img = cc.closest(".card").querySelector(".pic img:not(.b)"); if(img) img.src = colorSrc(byId(id), key);
      cc.parentNode.querySelectorAll("button").forEach(b=>b.classList.toggle("on", b===cc)); }
    const qv = e.target.closest("[data-qv]");
    if(qv) quickView(+qv.dataset.qv);
    const rm = e.target.closest("[data-rm]");
    if(rm){ const items = Cart.get().filter(i=>byId(i.id)); items.splice(+rm.dataset.rm,1); Cart.set(items); }
    if(!e.target.closest("#mega,#shopBtn")) { $("#mega").classList.remove("open"); }
  });
  document.addEventListener("keydown", e => { if(e.key === "Escape") closeLayers(); });
  if(document.body.classList.contains("home")){
    const ann = $(".announce"), hdr = $("#top");
    const fix = () => { const h = ann ? ann.offsetHeight : 0; document.documentElement.style.setProperty("--annH", h+"px");
      hdr.classList.toggle("solid", window.scrollY > h + 10 || $("#menu").classList.contains("open")); hdr.style.top = window.scrollY > h ? "0px" : (h - window.scrollY)+"px"; };
    window.addEventListener("scroll", fix, {passive:true}); window.addEventListener("resize", fix); $("#burger").addEventListener("click", fix); fix();
  }
  updateCount(); drawDrawer();
}
