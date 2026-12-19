CURER_ARS V7 — KURIER DASTURI

V7 da bajarilgan o'zgarishlar:
1. V6 dizayni saqlandi, mobil pastki menyu uchun xavfsiz pastki joy qo'shildi.
2. Pastki menyudagi Xarita, Daromad, Statistika va Profil bo'limlari endi alohida sahifa ko'rinishida ochiladi.
3. Buyurtma holati oqimi tuzatildi: yangi buyurtmada avval «Qabul qilish» (Курьерда), keyin «Yetkazildi».
4. «Yo'lda» filtri serverdagi «Курьерда» holatini ham taniydi.
5. 2 daqiqalik vibratsiya yangi buyurtma aniqlanganda ishga tushadi; «Титрашни тўхтатиш» tugmasi uni darhol to'xtatadi.
6. Service worker kesh versiyasi yangilandi.

O'RNATISH / YANGILASH:
- ZIP ichidagi el-azyk-fresh-test-main papkasini oching.
- Ichidagi barcha fayl va papkalarni GitHub repository rootiga yuklab, eski fayllar ustidan almashtiring.
- Commit qiling va Render deploy tugashini kuting.
- Telefonda Chrome orqali https://SIZNING-DOMEN/courier/?v=7 sahifasini oching.
- Eski bosh ekran yorlig'i/kesh qolsa, Chrome sayt sozlamalaridan cache/site data ni tozalab, sahifani qayta oching va yangi yorliq yarating.

TEKSHIRUV:
- courier.js va server.js uchun node --check bajarildi.
- Bu ZIP lokal kod darajasida tekshirildi; Render serverida real qurilma bilan sinovdan o'tkazilmagan.
- Push хабарномалар серверда VAPID калитлари тўғри созланган бўлса ишлайди. Веб саҳифа ёпиқ пайтда овоз/вибрация браузер ва Android чекловларига боғлиқ; push хабарнома орқали алоҳида notification келади.
- Даромад бўлимида курьерга тегишли ҳақ фақат сервердаги delivery майдонидан ҳисобланади. Бу майдон курьер ҳақини англатмаса, ҳақиқий маош учун алоҳида тариф қоидаси керак бўлади.
