"use strict";

/* =========================================================
   CAFE HOUSE — ONLAYN DO'KON
   Katalog, savat, sevimlilar, promokod, buyurtma va tarix.
   Barcha ma'lumotlar brauzerning localStorage xotirasida.
   ========================================================= */

/* ---------- 1. Mahsulotlar ---------- */
const PRODUCTS = [
    // BURGERLAR
    { id: "burger", name: "Classic Burger", category: "Burgerlar", emoji: "🍔", description: "Mol go'shti, cheddar pishloq, yangi sabzavotlar va maxsus sous.", price: 35000, rating: 4.8, reviews: 214, badge: "Ommabop", popular: true, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58bd?auto=format&fit=crop&w=600&q=80" },
    { id: "double-burger", name: "Double Burger", category: "Burgerlar", emoji: "🍔", description: "Ikki qavat go'sht, ikki qavat pishloq — rosa to'yimli.", price: 48000, oldPrice: 55000, rating: 4.7, reviews: 132, popular: true, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=600&q=80" },
    { id: "chicken-burger", name: "Chicken Burger", category: "Burgerlar", emoji: "🍔", description: "Qarsildoq tovuq filesi, salat bargi va sarimsoqli sous.", price: 32000, rating: 4.6, reviews: 98, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80" },
    { id: "fries", name: "Fri kartoshka", category: "Burgerlar", emoji: "🍟", description: "Oltin rang, qarsildoq fri kartoshka. Ketchup bilan.", price: 18000, rating: 4.5, reviews: 176, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80" },

    // PITSALAR
    { id: "pizza", name: "Margherita Pizza", category: "Pitsalar", emoji: "🍕", description: "Mozzarella, pomidor sousi va rayhon — klassika.", price: 55000, rating: 4.6, reviews: 88, image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=600&q=80" },
    { id: "pepperoni", name: "Pepperoni Pizza", category: "Pitsalar", emoji: "🍕", description: "Achchiqroq pepperoni kolbasa va cho'ziluvchan pishloq.", price: 65000, rating: 4.9, reviews: 241, badge: "Ommabop", popular: true, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80" },
    { id: "four-cheese", name: "4 Cheese Pizza", category: "Pitsalar", emoji: "🧀", description: "Mozzarella, cheddar, parmezan va dor blu pishloqlari.", price: 72000, oldPrice: 80000, rating: 4.7, reviews: 76, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80" },
    { id: "chicken-pizza", name: "Chicken Pizza", category: "Pitsalar", emoji: "🍕", description: "Tovuq go'shti, qo'ziqorin va qaymoqli sous.", price: 68000, rating: 4.5, reviews: 64, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" },
    { id: "mix-pizza", name: "Mix Pizza", category: "Pitsalar", emoji: "🍕", description: "Go'sht, kolbasa, qo'ziqorin, zaytun va bulg'or qalampiri.", price: 75000, rating: 4.6, reviews: 41, badge: "Yangi", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80" },
    { id: "meat-pizza", name: "Meat Pizza", category: "Pitsalar", emoji: "🍕", description: "Uch xil go'sht va barbekyu sousi bilan to'yimli pizza.", price: 78000, rating: 4.8, reviews: 93, popular: true, image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80" },

    // TAOMLAR
    { id: "wings", name: "Chicken Wings", category: "Taomlar", emoji: "🍗", description: "Achchiq-shirin sousdagi tovuq qanotchalari (8 dona).", price: 38000, rating: 4.7, reviews: 118, popular: true, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80" },
    { id: "sandwich", name: "Club Sandwich", category: "Taomlar", emoji: "🥪", description: "Tovuq, bekon, pomidor va salat bargi bilan uch qavatli.", price: 30000, rating: 4.4, reviews: 57, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80" },
    { id: "pasta", name: "Alfredo Pasta", category: "Taomlar", emoji: "🍝", description: "Qaymoqli alfredo sousi, tovuq va parmezan.", price: 42000, rating: 4.6, reviews: 72, image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80" },
    { id: "salad", name: "Caesar Salat", category: "Taomlar", emoji: "🥗", description: "Tovuq, aysberg salat, krutonlar va Sezar sousi.", price: 32000, rating: 4.5, reviews: 83, image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=600&q=80" },

    // ISSIQ ICHIMLIKLAR
    { id: "espresso", name: "Espresso", category: "Issiq ichimliklar", emoji: "☕", description: "Quyuq, xushbo'y va tetiklashtiruvchi qahva.", price: 15000, rating: 4.7, reviews: 102, image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=600&q=80" },
    { id: "coffee", name: "Cappuccino", category: "Issiq ichimliklar", emoji: "☕", description: "Espresso va mayin sut ko'pigi.", price: 25000, rating: 4.9, reviews: 265, badge: "Ommabop", popular: true, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80" },
    { id: "latte", name: "Latte", category: "Issiq ichimliklar", emoji: "☕", description: "Ko'proq sutli, yumshoq ta'mli qahva.", price: 24000, rating: 4.6, reviews: 147, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" },
    { id: "hot-chocolate", name: "Hot Chocolate", category: "Issiq ichimliklar", emoji: "🍫", description: "Quyuq issiq shokolad, ustida marshmallow.", price: 23000, rating: 4.5, reviews: 61, image: "https://images.unsplash.com/photo-1542990253-0b8be9e109f0?auto=format&fit=crop&w=600&q=80" },

    // SOVUQ ICHIMLIKLAR
    { id: "ice-latte", name: "Ice Latte", category: "Sovuq ichimliklar", emoji: "🧋", description: "Muz, espresso va sovuq sut.", price: 25000, rating: 4.7, reviews: 129, popular: true, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" },
    { id: "smoothie", name: "Strawberry Smoothie", category: "Sovuq ichimliklar", emoji: "🍓", description: "Qulupnay, banan va yogurtdan salqin smuzi.", price: 28000, oldPrice: 32000, rating: 4.6, reviews: 54, image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=600&q=80" },
    { id: "orange-juice", name: "Apelsin sharbati", category: "Sovuq ichimliklar", emoji: "🍊", description: "Yangi siqilgan tabiiy apelsin sharbati.", price: 20000, rating: 4.5, reviews: 47, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80" },
    { id: "lemonade", name: "Limonad", category: "Sovuq ichimliklar", emoji: "🍋", description: "Limon, yalpiz va muz bilan uy limonadi.", price: 18000, rating: 4.4, reviews: 39, image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=600&q=80" },
    { id: "milkshake", name: "Milkshake", category: "Sovuq ichimliklar", emoji: "🥤", description: "Vanilli muzqaymoqli quyuq sutli kokteyl.", price: 27000, rating: 4.6, reviews: 66, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80" },
    { id: "ice-tea", name: "Ice Tea", category: "Sovuq ichimliklar", emoji: "🧊", description: "Shaftolili muzli choy.", price: 16000, rating: 4.3, reviews: 22, badge: "Yangi", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80" },

    // SHIRINLIKLAR
    { id: "cake", name: "Cheesecake", category: "Shirinliklar", emoji: "🍰", description: "Nyu-York uslubidagi mayin cheesecake.", price: 30000, oldPrice: 35000, rating: 4.9, reviews: 188, badge: "Ommabop", popular: true, image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80" },
    { id: "chocolate-cake", name: "Chocolate Cake", category: "Shirinliklar", emoji: "🍫", description: "Uch qavatli shokoladli tort bo'lagi.", price: 25000, rating: 4.7, reviews: 95, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80" }
];

const CATEGORIES = [
    { name: "Burgerlar", icon: "🍔" },
    { name: "Pitsalar", icon: "🍕" },
    { name: "Taomlar", icon: "🍽️" },
    { name: "Issiq ichimliklar", icon: "☕" },
    { name: "Sovuq ichimliklar", icon: "🥤" },
    { name: "Shirinliklar", icon: "🍰" }
];

/* ---------- 2. Do'kon sozlamalari ---------- */
const SHOP = {
    deliveryFee: 15000,          // yetkazib berish narxi
    freeDeliveryFrom: 150000,    // shu summadan bepul
    minOrder: 30000              // minimal buyurtma
};

const PROMO_CODES = {
    CAFE10: { percent: 10, min: 0, text: "10% chegirma" },
    YANGI20: { percent: 20, min: 100000, text: "100 000 so'mdan oshsa 20% chegirma" }
};

const KEYS = {
    cart: "cafeHouseCart",
    fav: "cafeHouseFav",
    orders: "cafeHouseOrders",
    customer: "cafeHouseCustomer",
    promo: "cafeHousePromo"
};

const PAYMENT_LABELS = {
    cash: "Naqd pul",
    card: "Karta orqali (Click / Payme)",
    "upon-delivery": "Yetkazilganda to'lash"
};

/* ---------- 3. Yordamchi funksiyalar ---------- */
function money(number) {
    const n = Math.round(Number(number) || 0);
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

function readData(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

function saveData(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Ma'lumotni saqlashda xato:", error);
    }
}

function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[ch]);
}

function findProduct(id) {
    return PRODUCTS.find(p => p.id === id);
}

function discountPercent(product) {
    return product.oldPrice
        ? Math.round((1 - product.price / product.oldPrice) * 100)
        : 0;
}

function productImage(product, className = "") {
    return `<img src="${product.image}" alt="${esc(product.name)}" class="${className}"
        loading="lazy" data-emoji="${product.emoji}">`;
}

// Rasm yuklanmasa — emoji ko'rsatamiz
document.addEventListener("error", event => {
    const img = event.target;
    if (img.tagName !== "IMG" || !img.dataset.emoji) return;
    const box = document.createElement("div");
    box.className = "img-fallback " + img.className;
    box.textContent = img.dataset.emoji;
    img.replaceWith(box);
}, true);

function toast(message) {
    let box = document.getElementById("toast-box");
    if (!box) {
        box = document.createElement("div");
        box.id = "toast-box";
        box.className = "toast-box";
        box.setAttribute("role", "status");
        document.body.appendChild(box);
    }
    const item = document.createElement("div");
    item.className = "toast";
    item.textContent = message;
    box.appendChild(item);
    setTimeout(() => item.classList.add("hide"), 2200);
    setTimeout(() => item.remove(), 2600);
}

/* ---------- 4. Savat ---------- */
function getCart() {
    return readData(KEYS.cart, [])
        .filter(item => findProduct(item.id) && Number(item.qty) > 0)
        .map(item => ({ id: item.id, qty: Number(item.qty) }));
}

function saveCart(cart) {
    saveData(KEYS.cart, cart);
    refreshUI();
}

function cartQty(id) {
    const item = getCart().find(x => x.id === id);
    return item ? item.qty : 0;
}

function cartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(id, qty = 1) {
    const product = findProduct(id);
    if (!product) return;
    const cart = getCart();
    const item = cart.find(x => x.id === id);
    if (item) item.qty = Math.min(99, item.qty + qty);
    else cart.push({ id, qty });
    saveCart(cart);
    toast(`${product.emoji} ${product.name} savatga qo'shildi`);
}

function setQty(id, qty) {
    let cart = getCart();
    const item = cart.find(x => x.id === id);
    if (item) item.qty = Math.min(99, qty);
    else if (qty > 0) cart.push({ id, qty });
    cart = cart.filter(x => x.qty > 0);
    saveCart(cart);
}

function removeFromCart(id) {
    saveCart(getCart().filter(x => x.id !== id));
}

function cartLines() {
    return getCart().map(item => {
        const product = findProduct(item.id);
        return { product, qty: item.qty, sum: product.price * item.qty };
    });
}

/* ---------- 5. Promokod va hisob-kitob ---------- */
function getPromo() {
    return readData(KEYS.promo, null);
}

function calcTotals(delivery = "delivery") {
    const subtotal = cartLines().reduce((sum, line) => sum + line.sum, 0);
    const code = getPromo();
    const promo = code ? PROMO_CODES[code] : null;
    const promoActive = Boolean(promo && subtotal >= promo.min);
    const discount = promoActive ? Math.round(subtotal * promo.percent / 100) : 0;
    const afterDiscount = subtotal - discount;

    let deliveryFee = 0;
    if (delivery !== "pickup" && subtotal > 0 && afterDiscount < SHOP.freeDeliveryFrom) {
        deliveryFee = SHOP.deliveryFee;
    }

    return {
        subtotal,
        discount,
        promoCode: promoActive ? code : null,
        deliveryFee,
        total: afterDiscount + deliveryFee
    };
}

function applyPromo(rawCode) {
    const code = String(rawCode || "").trim().toUpperCase();
    const promo = PROMO_CODES[code];
    if (!promo) {
        toast("❌ Bunday promokod topilmadi");
        return false;
    }
    saveData(KEYS.promo, code);
    const { subtotal } = calcTotals();
    if (subtotal < promo.min) {
        toast(`Promokod saqlandi: ${money(promo.min)} dan oshganda ishlaydi`);
    } else {
        toast(`🎉 ${code}: ${promo.text}`);
    }
    refreshUI();
    return true;
}

/* ---------- 6. Sevimlilar ---------- */
function getFav() {
    return readData(KEYS.fav, []).filter(id => findProduct(id));
}

function isFav(id) {
    return getFav().includes(id);
}

function toggleFav(id) {
    const product = findProduct(id);
    if (!product) return;
    let fav = getFav();
    if (fav.includes(id)) {
        fav = fav.filter(x => x !== id);
        toast("Sevimlilardan olib tashlandi");
    } else {
        fav.push(id);
        toast(`❤️ ${product.name} sevimlilarga qo'shildi`);
    }
    saveData(KEYS.fav, fav);
    refreshUI();
}

/* ---------- 7. Mahsulot kartochkasi ---------- */
function buyControl(product, size = "") {
    const qty = cartQty(product.id);
    if (qty > 0) {
        return `
            <div class="stepper ${size}">
                <button type="button" data-action="dec" data-id="${product.id}" aria-label="Kamaytirish">−</button>
                <span>${qty}</span>
                <button type="button" data-action="inc" data-id="${product.id}" aria-label="Ko'paytirish">+</button>
            </div>`;
    }
    return `<button type="button" class="btn btn-primary ${size}" data-action="add" data-id="${product.id}">🛒 Savatga</button>`;
}

function priceBlock(product) {
    return `
        <div class="price">
            <span>${money(product.price)}</span>
            ${product.oldPrice ? `<s>${money(product.oldPrice)}</s>` : ""}
        </div>`;
}

function productCard(product) {
    const off = discountPercent(product);
    const fav = isFav(product.id);
    return `
        <article class="product-card">
            <div class="product-media" data-action="open" data-id="${product.id}">
                ${productImage(product)}
                <div class="badges">
                    ${off ? `<span class="badge badge-sale">−${off}%</span>` : ""}
                    ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
                </div>
            </div>
            <button type="button" class="fav-btn ${fav ? "active" : ""}" data-action="fav"
                data-id="${product.id}" aria-label="Sevimlilarga qo'shish" aria-pressed="${fav}">
                ${fav ? "♥" : "♡"}
            </button>
            <div class="product-body">
                <span class="product-cat">${product.category}</span>
                <h3><button type="button" class="link-title" data-action="open" data-id="${product.id}">${product.name}</button></h3>
                <p class="product-desc">${product.description}</p>
                <div class="rating">★ ${product.rating.toFixed(1)} <span>(${product.reviews})</span></div>
                <div class="product-foot">
                    ${priceBlock(product)}
                    ${buyControl(product)}
                </div>
            </div>
        </article>`;
}

/* ---------- 8. Bosh sahifa ---------- */
function renderHome() {
    const tiles = document.getElementById("category-tiles");
    if (tiles) {
        tiles.innerHTML = CATEGORIES.map(cat => {
            const count = PRODUCTS.filter(p => p.category === cat.name).length;
            return `
                <a class="category-tile" href="menu.html?cat=${encodeURIComponent(cat.name)}">
                    <span class="tile-icon">${cat.icon}</span>
                    <b>${cat.name}</b>
                    <small>${count} ta mahsulot</small>
                </a>`;
        }).join("");
    }

    const popular = document.getElementById("popular-grid");
    if (popular) {
        popular.innerHTML = PRODUCTS.filter(p => p.popular).slice(0, 8).map(productCard).join("");
    }

    const sale = document.getElementById("sale-grid");
    if (sale) {
        sale.innerHTML = PRODUCTS.filter(p => p.oldPrice).map(productCard).join("");
    }
}

/* ---------- 9. Katalog ---------- */
const catalog = { cat: "Hammasi", q: "", sort: "popular", sale: false, fav: false };

function initCatalog() {
    if (!document.getElementById("catalog-grid")) return;

    const params = new URLSearchParams(location.search);
    const cat = params.get("cat");
    catalog.cat = CATEGORIES.some(c => c.name === cat) ? cat : "Hammasi";
    catalog.q = params.get("q") || "";
    catalog.sort = params.get("sort") || "popular";
    catalog.sale = params.get("sale") === "1";
    catalog.fav = params.get("fav") === "1";

    const search = document.getElementById("catalog-search");
    const headerSearch = document.getElementById("header-search");
    const sort = document.getElementById("catalog-sort");
    const sale = document.getElementById("filter-sale");
    const fav = document.getElementById("filter-fav");

    [search, headerSearch].forEach(input => {
        if (!input) return;
        input.value = catalog.q;
        input.addEventListener("input", () => {
            catalog.q = input.value;
            [search, headerSearch].forEach(other => {
                if (other && other !== input) other.value = input.value;
            });
            syncCatalog();
        });
    });

    const headerForm = headerSearch && headerSearch.form;
    if (headerForm) headerForm.addEventListener("submit", e => e.preventDefault());

    if (sort) {
        sort.value = catalog.sort;
        sort.addEventListener("change", () => { catalog.sort = sort.value; syncCatalog(); });
    }
    if (sale) {
        sale.checked = catalog.sale;
        sale.addEventListener("change", () => { catalog.sale = sale.checked; syncCatalog(); });
    }
    if (fav) {
        fav.checked = catalog.fav;
        fav.addEventListener("change", () => { catalog.fav = fav.checked; syncCatalog(); });
    }
}

function syncCatalog() {
    const params = new URLSearchParams();
    if (catalog.cat !== "Hammasi") params.set("cat", catalog.cat);
    if (catalog.q.trim()) params.set("q", catalog.q.trim());
    if (catalog.sort !== "popular") params.set("sort", catalog.sort);
    if (catalog.sale) params.set("sale", "1");
    if (catalog.fav) params.set("fav", "1");
    const query = params.toString();
    history.replaceState(null, "", query ? `?${query}` : location.pathname);
    renderCatalog();
}

function filteredProducts() {
    const q = catalog.q.trim().toLowerCase();
    const fav = getFav();

    const list = PRODUCTS.filter(p =>
        (catalog.cat === "Hammasi" || p.category === catalog.cat) &&
        (!catalog.sale || p.oldPrice) &&
        (!catalog.fav || fav.includes(p.id)) &&
        (!q || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q))
    );

    const sorters = {
        popular: (a, b) => b.reviews - a.reviews,
        cheap: (a, b) => a.price - b.price,
        expensive: (a, b) => b.price - a.price,
        rating: (a, b) => b.rating - a.rating,
        name: (a, b) => a.name.localeCompare(b.name)
    };
    return list.sort(sorters[catalog.sort] || sorters.popular);
}

function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const chips = document.getElementById("category-chips");
    if (chips) {
        const all = [{ name: "Hammasi", icon: "🍽️" }, ...CATEGORIES];
        chips.innerHTML = all.map(cat => {
            const count = cat.name === "Hammasi"
                ? PRODUCTS.length
                : PRODUCTS.filter(p => p.category === cat.name).length;
            return `
                <button type="button" class="chip ${catalog.cat === cat.name ? "active" : ""}"
                    data-action="cat" data-cat="${cat.name}" aria-pressed="${catalog.cat === cat.name}">
                    ${cat.icon} ${cat.name} <small>${count}</small>
                </button>`;
        }).join("");
    }

    const title = document.getElementById("catalog-title");
    if (title) {
        title.textContent = catalog.fav ? "❤️ Sevimlilar"
            : catalog.cat === "Hammasi" ? "Barcha mahsulotlar" : catalog.cat;
    }

    const list = filteredProducts();
    const count = document.getElementById("result-count");
    if (count) count.textContent = `${list.length} ta mahsulot topildi`;

    if (list.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <span>${catalog.fav ? "💔" : "🔍"}</span>
                <h3>${catalog.fav ? "Sevimlilar ro'yxati bo'sh" : "Hech narsa topilmadi"}</h3>
                <p>${catalog.fav ? "Mahsulotdagi ♡ belgisini bosib, sevimlilarga qo'shing." : "Boshqa so'z bilan qidirib ko'ring yoki filtrlarni tozalang."}</p>
                <button type="button" class="btn btn-outline" data-action="reset-filters">Filtrlarni tozalash</button>
            </div>`;
        return;
    }
    grid.innerHTML = list.map(productCard).join("");
}

function resetFilters() {
    Object.assign(catalog, { cat: "Hammasi", q: "", sort: "popular", sale: false, fav: false });
    ["catalog-search", "header-search"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
    const sort = document.getElementById("catalog-sort");
    if (sort) sort.value = "popular";
    ["filter-sale", "filter-fav"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.checked = false;
    });
    syncCatalog();
}

/* ---------- 10. Mahsulot oynasi (modal) ---------- */
let modalId = null;

function openProduct(id) {
    if (!findProduct(id)) return;
    modalId = id;
    renderModal();
    document.body.classList.add("no-scroll");
}

function closeModal() {
    modalId = null;
    const modal = document.getElementById("product-modal");
    if (modal) modal.remove();
    document.body.classList.remove("no-scroll");
}

function renderModal() {
    if (!modalId) return;
    const p = findProduct(modalId);
    let overlay = document.getElementById("product-modal");
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "product-modal";
        overlay.className = "overlay";
        document.body.appendChild(overlay);
    }
    const off = discountPercent(p);
    const similar = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 3);

    overlay.innerHTML = `
        <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">
            <button type="button" class="icon-btn modal-close" data-action="close-modal" aria-label="Yopish">✕</button>
            <div class="modal-media">
                ${productImage(p)}
                ${off ? `<span class="badge badge-sale">−${off}%</span>` : ""}
            </div>
            <div class="modal-body">
                <span class="product-cat">${p.category}</span>
                <h2>${p.emoji} ${p.name}</h2>
                <div class="rating">★ ${p.rating.toFixed(1)} <span>(${p.reviews} ta baho)</span></div>
                <p>${p.description}</p>
                ${priceBlock(p)}
                <div class="modal-actions">
                    ${buyControl(p, "lg")}
                    <button type="button" class="btn btn-outline" data-action="fav" data-id="${p.id}">
                        ${isFav(p.id) ? "♥ Sevimlida" : "♡ Sevimlilarga"}
                    </button>
                </div>
                ${cartQty(p.id) ? `<button type="button" class="link-btn" data-action="open-cart">Savatni ko'rish →</button>` : ""}
                ${similar.length ? `
                    <h4>O'xshash mahsulotlar</h4>
                    <div class="similar">
                        ${similar.map(s => `
                            <button type="button" class="similar-item" data-action="open" data-id="${s.id}">
                                ${productImage(s)}
                                <span>${s.name}</span>
                                <b>${money(s.price)}</b>
                            </button>`).join("")}
                    </div>` : ""}
            </div>
        </div>`;
}

/* ---------- 11. Savat paneli ---------- */
function ensureDrawer() {
    if (document.getElementById("cart-drawer")) return;
    const drawer = document.createElement("aside");
    drawer.id = "cart-drawer";
    drawer.className = "drawer";
    drawer.setAttribute("aria-label", "Savat");
    document.body.appendChild(drawer);

    const backdrop = document.createElement("div");
    backdrop.className = "backdrop";
    backdrop.dataset.action = "close-cart";
    document.body.appendChild(backdrop);
}

function openCart() {
    closeModal();
    ensureDrawer();
    renderDrawer();
    document.body.classList.add("cart-open", "no-scroll");
}

function closeCart() {
    document.body.classList.remove("cart-open", "no-scroll");
}

function emptyCartHtml() {
    return `
        <div class="empty-state small">
            <span>🛒</span>
            <h3>Savat hozircha bo'sh</h3>
            <p>Katalogdan sevimli taomingizni tanlang.</p>
            <a href="menu.html" class="btn btn-primary">Katalogga o'tish</a>
        </div>`;
}

function cartLineHtml(line) {
    const p = line.product;
    return `
        <div class="cart-line">
            ${productImage(p, "line-img")}
            <div class="line-info">
                <b>${p.name}</b>
                <span class="muted">${money(p.price)}</span>
                ${buyControl(p, "sm")}
            </div>
            <div class="line-right">
                <b>${money(line.sum)}</b>
                <button type="button" class="link-btn danger" data-action="remove" data-id="${p.id}">O'chirish</button>
            </div>
        </div>`;
}

function freeDeliveryBar(totals) {
    const amount = totals.subtotal - totals.discount;
    const left = SHOP.freeDeliveryFrom - amount;
    const percent = Math.min(100, (amount / SHOP.freeDeliveryFrom) * 100);
    return `
        <div class="free-bar">
            <p>${left > 0
                ? `Bepul yetkazib berish uchun yana <b>${money(left)}</b>`
                : "🎉 Yetkazib berish bepul!"}</p>
            <div class="bar"><span style="width:${percent}%"></span></div>
        </div>`;
}

function renderDrawer() {
    const drawer = document.getElementById("cart-drawer");
    if (!drawer) return;
    const lines = cartLines();
    const totals = calcTotals();

    drawer.innerHTML = `
        <div class="drawer-head">
            <h3>🛒 Savat <small>(${cartCount()})</small></h3>
            <button type="button" class="icon-btn" data-action="close-cart" aria-label="Yopish">✕</button>
        </div>
        <div class="drawer-items">
            ${lines.length ? lines.map(cartLineHtml).join("") : emptyCartHtml()}
        </div>
        ${lines.length ? `
            <div class="drawer-foot">
                ${freeDeliveryBar(totals)}
                ${totals.discount ? `<div class="sum-row"><span>Chegirma (${totals.promoCode})</span><b class="green">−${money(totals.discount)}</b></div>` : ""}
                <div class="sum-row big"><span>Jami:</span><b>${money(totals.subtotal - totals.discount)}</b></div>
                <a href="order.html" class="btn btn-primary btn-block">Buyurtmani rasmiylashtirish →</a>
                <button type="button" class="btn btn-ghost btn-block" data-action="close-cart">Xaridni davom ettirish</button>
            </div>` : ""}`;
}

/* ---------- 12. Buyurtma (checkout) sahifasi ---------- */
function initCheckout() {
    const form = document.getElementById("order-form");
    if (!form) return;

    const customer = readData(KEYS.customer, {});
    ["name", "phone", "address", "note"].forEach(field => {
        if (form.elements[field]) form.elements[field].value = customer[field] || "";
    });

    form.addEventListener("change", event => {
        if (event.target.name !== "delivery") return;
        updateAddressField();
        renderCheckout();
    });
    form.elements.phone.addEventListener("input", () => form.elements.phone.setCustomValidity(""));
    form.addEventListener("submit", submitOrder);

    const promoForm = document.getElementById("promo-form");
    if (promoForm) {
        promoForm.addEventListener("submit", event => {
            event.preventDefault();
            if (applyPromo(promoForm.elements.code.value)) promoForm.reset();
        });
    }
    updateAddressField();
}

function updateAddressField() {
    const form = document.getElementById("order-form");
    if (!form) return;
    const pickup = form.elements.delivery.value === "pickup";
    const wrap = document.getElementById("address-field");
    if (wrap) wrap.hidden = pickup;
    form.elements.address.required = !pickup;
}

function renderCheckout() {
    const box = document.getElementById("checkout-items");
    if (!box) return;
    const form = document.getElementById("order-form");
    const delivery = form ? form.elements.delivery.value : "delivery";
    const lines = cartLines();
    const totals = calcTotals(delivery);

    box.innerHTML = lines.length ? lines.map(cartLineHtml).join("") : emptyCartHtml();

    const summary = document.getElementById("order-summary");
    if (summary) {
        const code = getPromo();
        const promo = code ? PROMO_CODES[code] : null;
        summary.innerHTML = `
            <div class="sum-row"><span>Mahsulotlar (${cartCount()} ta)</span><b>${money(totals.subtotal)}</b></div>
            ${code ? `
                <div class="sum-row">
                    <span>Promokod <b class="tag">${code}</b>
                        <button type="button" class="link-btn danger" data-action="remove-promo">bekor qilish</button>
                    </span>
                    <b class="green">${totals.discount ? "−" + money(totals.discount) : "—"}</b>
                </div>
                ${!totals.discount && promo ? `<p class="hint">Bu promokod ${money(promo.min)} dan oshganda ishlaydi.</p>` : ""}
            ` : ""}
            <div class="sum-row"><span>Yetkazib berish</span><b>${delivery === "pickup" ? "Olib ketish" : totals.deliveryFee ? money(totals.deliveryFee) : "Bepul"}</b></div>
            <div class="sum-row big"><span>Jami to'lov</span><b>${money(totals.total)}</b></div>
            ${delivery !== "pickup" && lines.length ? freeDeliveryBar(totals) : ""}
            ${lines.length && totals.subtotal < SHOP.minOrder ? `<p class="hint warn">Minimal buyurtma: ${money(SHOP.minOrder)}</p>` : ""}`;
    }

    const submit = document.getElementById("submit-order");
    if (submit) submit.disabled = lines.length === 0 || totals.subtotal < SHOP.minOrder;
}

function submitOrder(event) {
    event.preventDefault();
    const form = event.target;
    const lines = cartLines();

    if (!lines.length) {
        toast("Avval katalogdan mahsulot tanlang");
        return;
    }

    const delivery = form.elements.delivery.value;
    const totals = calcTotals(delivery);
    if (totals.subtotal < SHOP.minOrder) {
        toast(`Minimal buyurtma: ${money(SHOP.minOrder)}`);
        return;
    }

    const phone = form.elements.phone;
    const digits = phone.value.replace(/\D/g, "");
    phone.setCustomValidity(digits.length >= 9 && digits.length <= 12
        ? "" : "Telefon raqamini to'g'ri kiriting, masalan: +998 90 123 45 67");
    if (!form.reportValidity()) return;

    const customer = {
        name: form.elements.name.value.trim(),
        phone: phone.value.trim(),
        address: delivery === "pickup" ? "" : form.elements.address.value.trim(),
        note: form.elements.note.value.trim()
    };

    const order = {
        id: "CH-" + String(Date.now()).slice(-6),
        createdAt: Date.now(),
        customer,
        delivery,
        time: form.elements.time.selectedOptions[0].textContent.trim(),
        payment: form.elements.payment.value,
        items: lines.map(line => ({
            id: line.product.id,
            name: line.product.name,
            emoji: line.product.emoji,
            price: line.product.price,
            qty: line.qty
        })),
        ...totals
    };

    const orders = readData(KEYS.orders, []);
    orders.unshift(order);
    saveData(KEYS.orders, orders);
    const savedCustomer = readData(KEYS.customer, {});
    saveData(KEYS.customer, {
        ...savedCustomer,
        ...customer,
        address: customer.address || savedCustomer.address || ""
    });
    saveData(KEYS.cart, []);
    saveData(KEYS.promo, null);

    document.getElementById("checkout-layout").hidden = true;
    const confirmation = document.getElementById("confirmation");
    confirmation.hidden = false;
    confirmation.innerHTML = `
        <div class="success-icon">✅</div>
        <h2>Rahmat, ${esc(customer.name)}! Buyurtmangiz qabul qilindi</h2>
        <p class="muted">Buyurtma raqami: <b class="tag">${order.id}</b></p>
        <div class="confirm-grid">
            <div><span>Telefon</span><b>${esc(customer.phone)}</b></div>
            <div><span>Olish usuli</span><b>${delivery === "pickup" ? "Kafedan olib ketish" : esc(customer.address)}</b></div>
            <div><span>Vaqt</span><b>${esc(order.time)}</b></div>
            <div><span>To'lov</span><b>${PAYMENT_LABELS[order.payment]}</b></div>
        </div>
        <ul class="confirm-items">
            ${order.items.map(i => `<li><span>${i.emoji} ${esc(i.name)} × ${i.qty}</span><b>${money(i.price * i.qty)}</b></li>`).join("")}
        </ul>
        <div class="sum-row big"><span>Jami to'lov</span><b>${money(order.total)}</b></div>
        <div class="confirm-actions">
            <a href="orders.html" class="btn btn-primary">📦 Buyurtmani kuzatish</a>
            <a href="menu.html" class="btn btn-outline">Xaridni davom ettirish</a>
        </div>`;

    refreshUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- 13. Buyurtmalarim sahifasi ---------- */
const STATUSES = [
    { after: 0, text: "Qabul qilindi", icon: "📝" },
    { after: 2, text: "Tayyorlanmoqda", icon: "👨‍🍳" },
    { after: 15, text: "Yo'lda", icon: "🚚" },
    { after: 40, text: "Yetkazildi", icon: "✅" }
];

function normalizeOrder(order) {
    // Eski versiyadagi buyurtmalarni ham qo'llab-quvvatlaymiz
    const createdAt = order.createdAt || order.number || Date.now();
    return {
        ...order,
        createdAt,
        id: order.id || "CH-" + String(createdAt).slice(-6),
        delivery: order.delivery || "delivery",
        items: (order.items || []).map(item => ({
            ...item,
            id: item.id || (PRODUCTS.find(p => p.name === item.name) || {}).id,
            emoji: item.emoji || (PRODUCTS.find(p => p.name === item.name) || {}).emoji || "🍽️"
        }))
    };
}

function statusIndex(order) {
    const minutes = (Date.now() - order.createdAt) / 60000;
    let index = 0;
    STATUSES.forEach((status, i) => { if (minutes >= status.after) index = i; });
    return index;
}

function renderOrders() {
    const box = document.getElementById("orders-list");
    if (!box) return;
    const orders = readData(KEYS.orders, []).map(normalizeOrder);
    const clearBtn = document.getElementById("clear-orders");
    if (clearBtn) clearBtn.hidden = orders.length === 0;

    if (!orders.length) {
        box.innerHTML = `
            <div class="empty-state">
                <span>📦</span>
                <h3>Hali buyurtma bermagansiz</h3>
                <p>Birinchi buyurtmangizni bering — u shu yerda ko'rinadi.</p>
                <a href="menu.html" class="btn btn-primary">Katalogga o'tish</a>
            </div>`;
        return;
    }

    box.innerHTML = orders.map(order => {
        const current = statusIndex(order);
        const steps = STATUSES.map((s, i) => {
            const text = order.delivery === "pickup" && i === 2 ? "Olib ketishga tayyor" : s.text;
            return `<li class="${i <= current ? "done" : ""} ${i === current ? "current" : ""}"><span>${s.icon}</span>${text}</li>`;
        }).join("");
        return `
            <article class="order-card">
                <header>
                    <div>
                        <b class="tag">${esc(order.id)}</b>
                        <span class="muted">${new Date(order.createdAt).toLocaleString("uz-UZ")}</span>
                    </div>
                    <b class="order-total">${money(order.total)}</b>
                </header>
                <ol class="status-steps">${steps}</ol>
                <ul class="order-items">
                    ${order.items.map(i => `<li>${i.emoji} ${esc(i.name)} × ${i.qty}</li>`).join("")}
                </ul>
                <footer>
                    <span class="muted">${order.delivery === "pickup" ? "🏪 Olib ketish" : "🚚 " + esc(order.customer?.address || "")}</span>
                    <button type="button" class="btn btn-outline sm" data-action="reorder" data-order="${esc(order.id)}">🔁 Qayta buyurtma</button>
                </footer>
            </article>`;
    }).join("");
}

function reorder(orderId) {
    const order = readData(KEYS.orders, []).map(normalizeOrder).find(o => o.id === orderId);
    if (!order) return;
    const cart = getCart();
    order.items.forEach(item => {
        if (!findProduct(item.id)) return;
        const existing = cart.find(x => x.id === item.id);
        if (existing) existing.qty = Math.min(99, existing.qty + item.qty);
        else cart.push({ id: item.id, qty: item.qty });
    });
    saveCart(cart);
    toast("🔁 Mahsulotlar savatga qo'shildi");
    openCart();
}

/* ---------- 14. Umumiy UI ---------- */
function updateBadges() {
    const count = cartCount();
    document.querySelectorAll("[data-cart-count]").forEach(el => {
        el.textContent = count;
        el.hidden = count === 0;
    });
    const fav = getFav().length;
    document.querySelectorAll("[data-fav-count]").forEach(el => {
        el.textContent = fav;
        el.hidden = fav === 0;
    });
}

function markActiveNav() {
    const page = document.body.dataset.page;
    document.querySelectorAll("[data-nav]").forEach(link => {
        if (link.dataset.nav === page) link.setAttribute("aria-current", "page");
    });
}

function refreshUI() {
    updateBadges();
    renderHome();
    renderCatalog();
    renderDrawer();
    renderCheckout();
    renderModal();
}

document.addEventListener("click", event => {
    if (event.target.id === "product-modal") {
        closeModal();
        return;
    }
    const el = event.target.closest("[data-action]");
    if (!el) return;
    const id = el.dataset.id;

    switch (el.dataset.action) {
        case "add": addToCart(id); break;
        case "inc": setQty(id, cartQty(id) + 1); break;
        case "dec": setQty(id, cartQty(id) - 1); break;
        case "remove": removeFromCart(id); break;
        case "fav": toggleFav(id); break;
        case "open": openProduct(id); break;
        case "close-modal": closeModal(); break;
        case "open-cart": openCart(); break;
        case "close-cart": closeCart(); break;
        case "toggle-nav": document.body.classList.toggle("nav-open"); break;
        case "cat": catalog.cat = el.dataset.cat; syncCatalog(); break;
        case "reset-filters": resetFilters(); break;
        case "remove-promo": saveData(KEYS.promo, null); refreshUI(); break;
        case "reorder": reorder(el.dataset.order); break;
        case "clear-orders":
            if (confirm("Buyurtmalar tarixini o'chirasizmi?")) {
                saveData(KEYS.orders, []);
                renderOrders();
            }
            break;
    }
});

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    closeModal();
    closeCart();
});

// app.js yuklanishidan oldin buzilgan rasmlarni ham almashtiramiz
function fixBrokenImages() {
    document.querySelectorAll("img[data-emoji]").forEach(img => {
        if (img.complete && img.naturalWidth === 0) {
            img.dispatchEvent(new Event("error"));
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    fixBrokenImages();
    ensureDrawer();
    markActiveNav();
    initCatalog();
    initCheckout();
    refreshUI();
    renderOrders();
    setInterval(renderOrders, 30000);
});
