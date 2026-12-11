# ☕ Cafe House — onlayn do'kon

Kafe uchun onlayn do'kon: katalog, savat, promokod, buyurtma berish va buyurtmalarni kuzatish. Sof HTML, CSS va JavaScript — server yoki baza kerak emas.

**Jonli sayt:** https://quvonchbek-1.github.io/cafe/

## Imkoniyatlar
- **Katalog** — 26 ta mahsulot, 6 ta kategoriya, qidiruv, saralash (narx, reyting, nom), chegirma va sevimlilar filtri
- **Mahsulot oynasi** — batafsil ma'lumot, reyting, o'xshash mahsulotlar
- **Savat paneli** — har bir sahifada yon tomondan ochiladi, sonini o'zgartirish
- **Sevimlilar** — ♡ belgisi bilan saqlanadi
- **Promokodlar** — `CAFE10` (10%), `YANGI20` (100 000 so'mdan oshsa 20%)
- **Yetkazib berish** — 15 000 so'm, 150 000 so'mdan oshsa bepul; olib ketish ham mumkin
- **Buyurtma** — ism, telefon (tekshiriladi), manzil, vaqt, to'lov usuli
- **Buyurtmalarim** — buyurtma holati (qabul qilindi → tayyorlanmoqda → yo'lda → yetkazildi), qayta buyurtma
- Telefon va kompyuterga moslashgan dizayn

## Fayllar
| Fayl | Vazifasi |
|---|---|
| `index.html` | Bosh sahifa |
| `menu.html` | Katalog |
| `order.html` | Buyurtmani rasmiylashtirish |
| `orders.html` | Buyurtmalarim |
| `app.js` | Do'kon logikasi (mahsulotlar ro'yxati, savat, buyurtma) |
| `style.css` | Dizayn |

Mahsulot qo'shish yoki narxni o'zgartirish uchun `app.js` boshidagi `PRODUCTS` ro'yxatini tahrirlang. Yetkazib berish narxi va promokodlar `SHOP` va `PROMO_CODES` da.

> Eslatma: buyurtmalar hozircha mijozning brauzerida saqlanadi. Haqiqiy buyurtmalarni qabul qilish uchun backend (masalan, Telegram bot) ulash kerak.

Muallif: Quvonchbek Turayev
