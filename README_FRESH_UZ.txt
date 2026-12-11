ЭЛ АЗЫК FRESH — СИНОВ ВЕРСИЯСИ

Муҳим: бу алоҳида синов архиви. Ҳозир ишлаб турган Render/GitHub сайтига ҳали юкланмаган.

Янги имкониятлар:
- Fresh оқ-яшил визуал услуби;
- маҳсулотга 0–90% чегирма киритиш ва акция фильтри;
- севимли маҳсулотлар (браузер localStorage'ида сақланади);
- маҳсулотларга 1–5 юлдузли баҳо (ҳозирча шу браузерда сақланади);
- буюртма рақами ва телефон билан буюртмани кузатиш;
- админда буюртма ҳолатини янгилаш: Қабул қилинди / Тайёрланмоқда / Курьерда / Етказилди;
- админда буюртмалар сони, умумий савдо ва ўртача буюртма статистикаси.

Мавжуд функциялар:
- Supabase маҳсулот/буюртма/созламалар ўқиш-сақлаш;
- админ кириши;
- маҳсулот расмларини Supabase Storage'га юклаш;
- буюртма юбориш ва Telegram хабарномаси;
- WhatsApp орқали буюртмани давом эттириш.

ЎРНАТИШДАН ОЛДИН:
1. Бу ZIP'ни алоҳида папкага чиқаринг.
2. package.json ва package-lock.json ни бирга сақланг.
3. Render'даги асосий сервисга ҳозирча юкламаслик керак.
4. Синов учун алоҳида Render сервис/branch ишлатинг. Унда мавжуд environment variables'ни хавфсиз тарзда қайта созлаш талаб этилади.
5. Тестда маҳсулот, нарх, расм, буюртма, Telegram, WhatsApp ва tracking текширилмагунча асосий сайтга ўтказманг.

ЧЕКЛОВЛАР:
- Севимлилар ва рейтинглар ҳозирча фақат шу браузер/қурилмада сақланади; барча мижозлар ўртасида умумий эмас.
- Савдо статистикаси мавжуд буюртмалардан ҳисобланади.
- Буюртма tracking шахсий маълумотни очмаслик учун буюртма ID ва телефон мос келганда фақат ҳолатни кўрсатади.
- Буюртма ҳолатини ўзгартириш админ сессиясини талаб қилади.

2026-12-10 MOBILE PRODUCT IMAGE UPDATE
- index.html, app.js, style.css ва server.js янгиланди.
- assets/ папкасида бош саҳифа учун grocery basket расми ҳамда қора нон/оддий нон расмлари бор.
- server.js /assets манзилидан расмларни кўрсатади.
- Нон вариантларига ўз расмини админ панелдан юкламасангиз ҳам, номига қараб мос расм автоматик чиқади.
- Админ панелда юкланган шахсий товар расми автоматик fallback расмдан устун туради.

YANGI YANGILANISH — 4 TIL
- Til tanlash menyusiga English qo‘shildi.
- Asosiy sahifa, katalog, savat, buyurtma formasi va admin panelining mavjud tarjima kalitlari uchun inglizcha matnlar qo‘shildi.
- Yangi standart mahsulotlarda inglizcha nomlar ham mavjud.
- Eski mahsulotlarda inglizcha nom bo‘lmasa, ruscha yoki qirg‘izcha nom ko‘rsatiladi; admin paneldan mahsulot nomini kiritish hozircha tanlangan tilda saqlanadi.
- Valyuta inglizcha interfeysda KGS ko‘rinishida chiqadi.

2026-12-10 ҚАЙТА ТЕКШИРИШ ВА ТЎЛОВ ҲОЛАТИ
- ZIP ичида /assets/ папкаси йўқ эди, аммо index.html ва app.js шу папкадаги расмларга мурожаат қилган.
- Бош саҳифа расми мавжуд /grocery-basket.png файлига ўтказилди.
- ZIP ичида мавжуд бўлмаган нон расмлари учун бузуқ /assets/... йўллари олиб ташланди; расм белгиланмаган маҳсулот эмодзи билан кўринади.
- Checkout'да нақд тўлов танлови қўшилди.
- Онлайн тўлов танлови банк API уланмагунча фаол эмас. Сервер ҳам онлайн тўлов сўровини рад этади; бу ҳақиқий тўлов қилинмаган ҳолда буюртмани тўланган деб белгилашнинг олдини олади.
- Текширув: node --check app.js, node --check server.js ва node --check courier.js муваффақиятли.
- Онлайн тўловни ишга тушириш учун MBANK, Элкарт ёки бошқа провайдер танланиши, бизнес/мерчант API шартномаси ва Render Environment Variables орқали махфий калитлар созланиши керак.


КУРЬЕР ИШ ЖАРАЁНИ (янгиланган):
- Админ буюртмага бўш курьерни бириктиради.
- Бириктирилганда курьер автоматик банд бўлади.
- Курьер буюртмани "Етказилди" деб белгилайди.
- Агар курьерда бошқа фаол буюртма қолмаса, у автоматик бўш ҳолатга қайтади.
- Курьер кабинети янги буюртмаларни ҳар 5 секундда текширади; овоз/браузер хабарномаси учун курьер саҳифасида рухсат бериш керак.

YANGI ADMIN BO'LIMI (2026-12-11):
- Admin panelda "🏪 Магазин" bo'limi qo'shildi.
- Ish vaqti, yopiq/ochiq holati, manzil va Google Maps havolasi alohida saqlanadi.
- Bir nechta do'kon rasmi serverga yuklanadi va mijozlarga ko'rsatiladi (12 tagacha).
- Do'kon videosi uchun YouTube yoki MP4 havolasi saqlanadi; mijozlar havola orqali ochadi.
- O'zgarishlar /api/settings orqali admin sessiyasi bilan saqlanadi.
