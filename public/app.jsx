/* ══════════════════════════════════════════════════════════════════
   NYELVI SZÓTÁR — magyar / angol
   Új nyelvhez: másold a blokkot és fordítsd le a kulcsokat.
   ══════════════════════════════════════════════════════════════════ */

const I18N = {
  hu: {
    /* --- navigáció --- */
    nav_home: 'Főoldal',
    nav_how: 'Hogyan működik',
    nav_upload: 'Töltsd fel a gyűrűt',
    nav_inspiration: 'Inspiráció',
    nav_orders: 'Rendeléseim',
    nav_account: 'Fiókom',
    nav_admin: 'Admin',
    nav_about: 'Rólunk',
    nav_contact: 'Kapcsolat',
    nav_login: 'Belépés',
    nav_logout: 'Kijelentkezés',

    /* --- hero --- */
    brand_sub: 'COSTUM RING WEBSHOP',
    brand_tagline: 'Your vision. Our craftsmanship.',
    hero_eyebrow: 'EGYEDI GYŰRŰK KÉSZÍTÉSE',
    hero_title_1: 'Egyedi gyűrűk',
    hero_title_2: 'pont, ahogy elképzelted.',
    hero_sub: 'Küldj egy képet, vagy írd körbe az álomgyűrűt — mi megalkotjuk. Kézzel készítve, magyar ötvösműhelyben, a te történetedre szabva.',
    hero_cta: 'Töltsd fel a gyűrűt',
    hero_cta2: 'Hogyan működik?',
    hero_trust_1: 'Ötvösi visszajelzés 48 órán belül',
    hero_trust_2: 'Fizetés csak elfogadás után',
    hero_trust_3: 'Gyártási idő a végleges ajánlatban',

    /* --- lépések --- */
    how_eyebrow: 'NÉGY LÉPÉS',
    how_title: 'Ennyi az egész',
    step1_t: 'Töltsd fel a képet',
    step1_d: 'Screenshot Pinterestről, Instagramról, vagy egy fotó — bármi, amin látszik az álomgyűrű. JPG vagy PNG.',
    step2_t: 'Megvárod az elfogadást',
    step2_d: '48 órán belül e-mailben visszajelzünk, hány munkanapon belül készül el az ékszered.',
    step3_t: 'Fizetsz',
    step3_d: 'Az e-mailben kapott linken jóváhagyod az ajánlatot, majd 2 munkanapon belül banki átutalással fizetsz.',
    step4_t: 'Megvárod az elkészítést',
    step4_d: 'Kézzel készítjük el, a végleges ajánlatban vállalt határidővel. A gyártás a fizetés beérkezése és az ötvösi ellenőrzés után indulhat. A szállítás részleteit egyeztetjük veled; rendelésedet az e-mailben kapott privát linken követheted.',

    /* --- feltöltés --- */
    up_eyebrow: 'AZ ÁLOMGYŰRŰ',
    up_title: 'Töltsd fel a képet',
    up_sub: 'Mutasd meg, milyen gyűrűre vágyik. A többit ránk bízhatod.',
    up_drop: 'Húzd ide a képet, vagy kattints a tallózáshoz',
    up_formats: 'JPG, PNG vagy WebP · max. {mb} MB · legfeljebb {n} kép',
    up_selected: 'kiválasztott kép',
    up_remove: 'Eltávolítás',
    up_details: 'Részletek (opcionális)',
    up_metal: 'Nemesfém',
    up_metal_ph: 'pl. fehérarany, sárgaarany, rozéarany',
    up_size: 'Gyűrűméret',
    up_size_ph: 'pl. 54 vagy US 7 — ha tudod',
    up_budget: 'Elképzelt keret',
    up_budget_ph: 'pl. 300 000 – 500 000 Ft',
    up_deadline: 'Mikorra kellene?',
    up_deadline_ph: 'pl. 2026. szeptember',
    up_engraving: 'Gravírozás',
    up_engraving_ph: 'pl. A & L · 2026.06.14',
    up_note: 'Bármi, amit tudnunk kell',
    up_note_ph: 'Írd le, ha van bármi fontos a gyűrűvel kapcsolatban…',
    up_contact: 'Kapcsolattartás',
    up_name: 'Neved',
    up_email: 'E-mail cím',
    up_phone: 'Telefonszám',
    up_terms: 'Elfogadom az Általános Szerződési Feltételeket és az Adatkezelési tájékoztatót.',
    up_submit: 'Ajánlatkérés elküldése',
    up_sending: 'Küldés…',
    up_login_needed: 'A feltöltéshez lépj be — így fogod látni az árajánlatot és tudsz fizetni.',
    up_login_btn: 'Belépés vagy regisztráció',
    up_custom_note: 'A gyűrű kifejezetten a te kérésedre, egyedi paraméterekkel készül, ezért a 45/2014. (II. 26.) Korm. rendelet 29. § (1) c) pontja alapján a 14 napos elállási jog nem illet meg. Fizetni csak az árajánlat elfogadásakor kell — addig bármikor visszaléphetsz.',

    /* --- siker --- */
    ok_title: 'Megkaptuk!',
    ok_sub: 'Rendelésedet rögzítettük. A visszaigazolást a {email} címre küldjük. 48 órán belül egy második e-mailben jelezzük az ötvös által vállalt elkészítési időt.',
    ok_ref: 'Azonosító',
    ok_next: 'A rendelés már megjelent a Rendeléseim menüpontban. Jóváhagyás után ott látod a munkanaptartományt, a végösszeget és az átutalási adatokat.',
    ok_orders: 'Rendeléseim',
    ok_another: 'Másik gyűrű feltöltése',

    /* --- rendelések --- */
    ord_eyebrow: 'A FIÓKOD',
    ord_title: 'Rendeléseim',
    ord_empty: 'Még nem töltöttél fel gyűrűt.',
    ord_empty_cta: 'Töltsd fel az elsőt',
    ord_ref: 'Azonosító',
    ord_submitted: 'Beküldve',
    ord_price: 'Ár',
    ord_waiting: 'Árajánlatra vár',
    ord_waiting_d: '48 órán belül e-mailben visszajelzünk az elkészítési időről. Az ötvös visszaigazolását követően itt jelenik meg a Jóváhagyva állapot és a vállalt munkanaptartomány.',
    ord_approved_d: 'Jóváhagyva. Az ötvös visszaigazolta az elkészítési időt. A végleges összesítő elfogadása után banki átutalással rendezheted a rendelést.',
    ord_rejected_d: 'Sajnos ezt a gyűrűt nem tudjuk elkészíteni.',
    ord_paid_d: 'A fizetés megérkezett. A megrendelés elfogadásáról külön visszaigazolást küldünk.',
    ord_production_d: 'Gyártás alatt, a végleges ajánlatban egyeztetett határidővel.',
    ord_completed_d: 'Elkészült! Hamarosan keresünk a részletekkel.',
    ord_pay: 'Fizetés most',
    ord_paying: 'Átirányítás…',
    ord_note: 'Ötvös megjegyzése',
    ord_photos: 'Feltöltött képek',
    ord_vat: 'Ebből ÁFA',

    /* --- státuszok --- */
    st_submitted: 'Elbírálás alatt',
    st_approved: 'Jóváhagyva · átutalás',
    st_rejected: 'Elutasítva',
    st_paid: 'Kifizetve',
    st_in_production: 'Gyártás alatt',
    st_completed: 'Elkészült',
    st_canceled: 'Visszavonva',

    /* --- belépés --- */
    au_login_t: 'Belépés',
    au_register_t: 'Fiók létrehozása',
    au_login_sub: 'Lépj be, hogy lásd az árajánlatot és fizetni tudj.',
    au_register_sub: 'Pár másodperc, és követheted a rendelésed.',
    au_email: 'E-mail cím',
    au_password: 'Jelszó',
    au_name: 'Neved',
    au_phone: 'Telefonszám (opcionális)',
    au_login_btn: 'Belépés',
    au_register_btn: 'Regisztráció',
    au_no_account: 'Még nincs fiókod?',
    au_have_account: 'Van már fiókod?',
    au_register_link: 'Regisztrálj',
    au_login_link: 'Jelentkezz be',
    au_or: 'VAGY',
    au_pw_hint: 'legalább 8 karakter',

    /* --- inspiráció --- */
    ins_eyebrow: 'INSPIRÁCIÓ',
    ins_title: 'Nem tudod, mit szeretne?',
    ins_sub: 'Böngéssz a Pinteresten, mentsd le, ami tetszik neki — aztán töltsd fel ide.',
    ins_open: 'Megnyitás a Pinteresten',
    ins_tip_t: 'Kis trükk',
    ins_tip_d: 'Nézd meg a Pinterest-tábláit. Nagy eséllyel már el is mentette azt a gyűrűt, amiről álmodik.',
    ins_board: 'Ötlettábláink',

    /* --- admin --- */
    ad_title: 'Admin — beérkezett kérések',
    ad_all: 'Összes',
    ad_search: 'Keresés azonosítóra, névre, e-mailre…',
    ad_revenue: 'Kifizetett bevétel',
    ad_customer: 'Ügyfél',
    ad_setprice: 'Ár megadása',
    ad_price_ph: 'pl. 250000',
    ad_note_ph: 'Megjegyzés az ügyfélnek (opcionális)',
    ad_approve: 'Elfogad',
    ad_reject: 'Elutasítás',
    ad_toproduction: 'Gyártásba',
    ad_complete: 'Elkészült',
    ad_empty: 'Nincs megjeleníthető kérés.',
    ad_view_cards: 'Kártyák',
    ad_view_table: 'Táblázat',
    ad_export_csv: 'CSV (Excel)',
    ad_export_xls: 'Excel (.xls)',
    ad_count: 'Összes kérés',
    ad_paidcount: 'Kifizetett',
    ad_pending: 'Elbírálásra vár',
    ad_avg: 'Átlagos érték',
    th_id: 'Azonosító',
    th_date: 'Mikor',
    th_customer: 'Ki rendelt',
    th_what: 'Mit',
    th_status: 'Státusz',
    th_price: 'Ár',
    th_paid: 'Fizetve',
    ad_details: 'Részletek',
    ad_history: 'Előzmények',
    ad_approved_ok: 'Jóváhagyva — az ügyfél már fizethet.',

    /* --- fizetés visszatérés --- */
    pr_checking: 'Fizetés ellenőrzése…',
    pr_paid_t: 'Sikeres fizetés!',
    pr_paid_d: 'Köszönjük, fizetésed beérkezett. A megrendelés elfogadásáról külön értesítünk.',
    pr_failed_t: 'A fizetés sikertelen',
    pr_canceled_t: 'A fizetést megszakítottad',
    pr_pending_t: 'A fizetés feldolgozás alatt',
    pr_retry: 'Fizetés újraindítása',
    pr_orders: 'Rendeléseim',

    /* --- általános --- */
    g_back: 'Vissza',
    g_close: 'Bezárás',
    g_save: 'Mentés',
    g_saved: 'Mentve',
    g_loading: 'Betöltés',
    g_required: 'kötelező',
    footer_rights: 'Minden jog fenntartva',
    footer_secure: 'Fizetés banki átutalással',

    /* --- rólunk / kapcsolat --- */
    ab_title: 'Rólunk',
    ab_lead: 'Egy gyűrű, ami annyira egyedi, mint a történetetek. Te elképzeled — mi megalkotjuk.',
    ab_1_t: 'Kézműves',
    ab_1_d: 'Minden gyűrűt magyar ötvösmester készít el, egyesével, a beküldött kép alapján.',
    ab_2_t: 'Őszinte árazás',
    ab_2_d: 'Egyedi árajánlatot adunk minden képre. Nincs rejtett költség, és semmi nem kötelez.',
    ab_3_t: 'Etikus kövek',
    ab_3_d: 'Kizárólag IGI tanúsítványos, laborban növesztett gyémántokkal dolgozunk.',
    ab_4_t: 'Titoktartás',
    ab_4_d: 'A feltöltött képeket csak az ötvösünk látja. Sosem tesszük közzé.',
    ct_title: 'Kapcsolat',
    ct_salon: 'Szalon',
    ct_hours: 'H–P 10:00–18:00 · Szo 10:00–14:00',

    /* --- jogi oldalak --- */
    lg_terms: 'ÁSZF',
    lg_terms_long: 'Általános Szerződési Feltételek',
    lg_privacy: 'Adatkezelés',
    lg_privacy_long: 'Adatkezelési tájékoztató',
    lg_impressum: 'Impresszum',
    lg_refund: 'Elállás',
    lg_refund_long: 'Elállási tájékoztató',
    lg_cookies: 'Cookie tájékoztató',
    lg_legal: 'Jogi információk',
    lg_tax: 'Adószám',
    lg_effective: 'Hatályos',
    lg_missing: 'KITÖLTENDŐ',
    lg_toc: 'Tartalom',
    lg_print: 'Nyomtatás / PDF',
    lg_unavailable: 'A tartalom nem tölthető be. Frissítsd az oldalt.',

    /* --- cookie sáv --- */
    ck_title: 'Sütiket használunk',
    ck_text: 'A működéshez szükséges sütiket mindig használjuk. A fizetési méréshez (Barion Pixel) csak a hozzájárulásoddal.',
    ck_accept: 'Elfogadom',
    ck_reject: 'Csak a szükségeseket',
    ck_more: 'Részletek',
    ck_settings: 'Cookie beállítások',
    ck_saved: 'A beállítást elmentettük.',

    /* --- 404 --- */
    nf_code: 'HIBA 404',
    nf_title: 'Ez az oldal nem található',
    nf_sub: 'Lehet, hogy elírtad a címet, vagy az oldal időközben megszűnt.',
    nf_home: 'Vissza a főoldalra',
    nf_upload: 'Töltsd fel a gyűrűt',

    /* --- hibaüzenetek --- */
    e_AUTH_REQUIRED: 'Bejelentkezés szükséges.',
    e_ADMIN_REQUIRED: 'Adminisztrátori jogosultság szükséges.',
    e_INVALID_CREDENTIALS: 'Hibás azonosító vagy jelszó.',
    e_INVALID_EMAIL: 'Érvénytelen e-mail cím.',
    e_PASSWORD_TOO_SHORT: 'A jelszónak legalább 8 karakternek kell lennie.',
    e_EMAIL_TAKEN: 'Ezzel az e-mail címmel már létezik fiók.',
    e_TOO_MANY_ATTEMPTS: 'Túl sok próbálkozás. Várj egy percet.',
    e_NO_PHOTO: 'Legalább egy képet fel kell töltened.',
    e_FILE_TOO_LARGE: 'A kép túl nagy.',
    e_TOO_MANY_FILES: 'Túl sok képet választottál.',
    e_UNSUPPORTED_FILE_TYPE: 'Csak JPG, PNG vagy WebP tölthető fel.',
    e_UPLOAD_FAILED: 'A feltöltés nem sikerült.',
    e_FINAL_OFFER_REQUIRED: 'A végleges ajánlat minden mezőjét ki kell tölteni.',
    e_APPROVAL_REQUIRED: 'A végleges terv, ár és nyilatkozatok jóváhagyása szükséges.',
    e_OFFER_CHANGED: 'Az ajánlat megváltozott. Frissítsd és ellenőrizd újra.',
    e_OFFER_EXPIRED: 'Az ajánlat lejárt; kérj friss ajánlatot.',
    e_ADDRESS_REQUIRED: 'Add meg a teljes számlázási és szállítási címet.',
    e_FULFILMENT_REVIEW_REQUIRED: 'A teljesítés előtti ellenőrzés és szerződés-elfogadás szükséges.',
    e_PAYMENT_IN_PROGRESS: 'Folyamatban lévő fizetés mellett az ajánlat nem módosítható.',
    e_TERMS_REQUIRED: 'Az ÁSZF elfogadása kötelező.',
    e_PHOTO_DESIGN_REQUIRED: 'A jóváhagyás előtt töltsd fel a forgatható 3D tervet is.',
    e_VISUAL_REQUIRED: 'Jóváhagyás előtt töltsd fel a látványtervet.',
    e_VISUAL_NOT_APPLICABLE: 'Ehhez a rendeléshez nem tölthető fel látványterv.',
    e_NAME_REQUIRED: 'A név megadása kötelező.',
    e_NOT_FOUND: 'Nem található.',
    e_FORBIDDEN: 'Nincs jogosultság.',
    e_NOT_PAYABLE: 'Ez a kérés jelenleg nem fizethető.',
    e_ALREADY_PAID: 'Ez már ki van fizetve.',
    e_NO_PRICE: 'Még nincs ár megadva.',
    e_INVALID_PRICE: 'Érvénytelen ár.',
    e_INVALID_DESIGN: 'Érvénytelen gyűrűterv. Nyisd meg újra a tervezőt és küldd be ismét.',
    e_INVALID_DESIGN_GEOMETRY: 'A terv geometriai javítást igényel. Módosítsd a kőméreteket vagy a foglalatot, és próbáld újra.',
    e_PAYMENT_START_FAILED: 'A fizetés indítása sikertelen.',
    e_GOOGLE_NOT_CONFIGURED: 'A Google belépés nincs beállítva.',
    e_SERVER_ERROR: 'Szerverhiba.',
    e_ADMIN_CANNOT_ORDER: 'Admin fiókkal nem lehet rendelést leadni.'
  },

  en: {
    nav_home: 'Home',
    nav_how: 'How it works',
    nav_upload: 'Upload the ring',
    nav_inspiration: 'Inspiration',
    nav_orders: 'My orders',
    nav_account: 'My account',
    nav_admin: 'Admin',
    nav_about: 'About',
    nav_contact: 'Contact',
    nav_login: 'Sign in',
    nav_logout: 'Sign out',

    brand_sub: 'COSTUM RING WEBSHOP',
    brand_tagline: 'Your vision. Our craftsmanship.',
    hero_eyebrow: 'CUSTOM RINGS, MADE TO ORDER',
    hero_title_1: 'Custom rings,',
    hero_title_2: 'designed around your vision.',
    hero_sub: 'Send us a photo or describe your dream ring — we bring it to life. Handcrafted in a Hungarian goldsmith workshop, as unique as your story.',
    hero_cta: 'Upload the ring',
    hero_cta2: 'How it works',
    hero_trust_1: 'Goldsmith confirmation within 48 hours',
    hero_trust_2: 'Pay only after approval',
    hero_trust_3: 'Production time confirmed in your final offer',

    how_eyebrow: 'FOUR STEPS',
    how_title: 'That is all it takes',
    step1_t: 'Upload the photo',
    step1_d: 'A screenshot from Pinterest or Instagram, or a photo — anything that shows the dream ring. JPG or PNG.',
    step2_t: 'Wait for approval',
    step2_d: 'Within 48 hours we email you the confirmed production time in working days.',
    step3_t: 'Pay',
    step3_d: 'After approval, pay by bank transfer using the details under My orders.',
    step4_t: 'Wait for the making',
    step4_d: 'We craft it by hand within the agreed production time. Follow progress in your account.',

    up_eyebrow: 'THE DREAM RING',
    up_title: 'Upload the photo',
    up_sub: 'Show us the ring she longs for. Leave the rest to us.',
    up_drop: 'Drag a photo here, or click to browse',
    up_formats: 'JPG, PNG or WebP · max {mb} MB · up to {n} photos',
    up_selected: 'photo selected',
    up_remove: 'Remove',
    up_details: 'Details (optional)',
    up_metal: 'Metal',
    up_metal_ph: 'e.g. white gold, yellow gold, rose gold',
    up_size: 'Ring size',
    up_size_ph: 'e.g. 54 or US 7 — if you know it',
    up_budget: 'Budget in mind',
    up_budget_ph: 'e.g. 800 – 1400 EUR',
    up_deadline: 'When do you need it?',
    up_deadline_ph: 'e.g. September 2026',
    up_engraving: 'Engraving',
    up_engraving_ph: 'e.g. A & L · 14.06.2026',
    up_note: 'Anything we should know',
    up_note_ph: 'Tell us anything important about the ring…',
    up_contact: 'Contact details',
    up_name: 'Your name',
    up_email: 'Email address',
    up_phone: 'Phone number',
    up_terms: 'I accept the Terms and Conditions and the Privacy Policy.',
    up_submit: 'Send quote request',
    up_sending: 'Sending…',
    up_login_needed: 'Sign in to upload — this is where you will see the quote and pay.',
    up_login_btn: 'Sign in or register',
    up_custom_note: 'The ring is made specifically to your request with individual parameters, therefore the 14-day right of withdrawal does not apply under Section 29(1)(c) of Government Decree 45/2014 (II. 26.). You only pay when you accept the quote — until then you can step back at any time.',

    ok_title: 'We got it!',
    ok_sub: 'Your order is saved. We will send confirmation to {email} and a second email within 48 hours with the production schedule.',
    ok_ref: 'Reference',
    ok_next: 'Your order is listed under My orders. After approval you will see the working-day range, final total and bank details.',
    ok_orders: 'My orders',
    ok_another: 'Upload another ring',

    ord_eyebrow: 'YOUR ACCOUNT',
    ord_title: 'My orders',
    ord_empty: 'You have not uploaded a ring yet.',
    ord_empty_cta: 'Upload your first one',
    ord_ref: 'Reference',
    ord_submitted: 'Submitted',
    ord_price: 'Price',
    ord_waiting: 'Awaiting quote',
    ord_waiting_d: 'Within 48 hours we will email the production schedule. My orders will show Approved once the goldsmith confirms it.',
    ord_approved_d: 'Approved. Your production schedule is confirmed. Review your final summary, then pay by bank transfer.',
    ord_rejected_d: 'Unfortunately we cannot craft this particular ring.',
    ord_paid_d: 'Payment received. Acceptance of your order is confirmed separately.',
    ord_production_d: 'In production, according to the schedule in your final offer.',
    ord_completed_d: 'Finished! We will be in touch with the details.',
    ord_pay: 'Pay now',
    ord_paying: 'Redirecting…',
    ord_note: 'Goldsmith’s note',
    ord_photos: 'Uploaded photos',
    ord_vat: 'incl. VAT',

    st_submitted: 'Under review',
    st_approved: 'Approved · bank transfer',
    st_rejected: 'Declined',
    st_paid: 'Paid',
    st_in_production: 'In production',
    st_completed: 'Completed',
    st_canceled: 'Cancelled',

    au_login_t: 'Sign in',
    au_register_t: 'Create an account',
    au_login_sub: 'Sign in to see your quote and pay.',
    au_register_sub: 'A few seconds, and you can track your order.',
    au_email: 'Email address',
    au_password: 'Password',
    au_name: 'Your name',
    au_phone: 'Phone number (optional)',
    au_login_btn: 'Sign in',
    au_register_btn: 'Register',
    au_no_account: 'No account yet?',
    au_have_account: 'Already have an account?',
    au_register_link: 'Register',
    au_login_link: 'Sign in',
    au_or: 'OR',
    au_pw_hint: 'at least 8 characters',

    ins_eyebrow: 'INSPIRATION',
    ins_title: 'Not sure what she wants?',
    ins_sub: 'Browse Pinterest, save what looks like her — then upload it here.',
    ins_open: 'Open on Pinterest',
    ins_tip_t: 'A little trick',
    ins_tip_d: 'Check her Pinterest boards. Chances are she has already saved the ring she dreams about.',
    ins_board: 'Our idea boards',

    ad_title: 'Admin — incoming requests',
    ad_all: 'All',
    ad_search: 'Search by reference, name or email…',
    ad_revenue: 'Paid revenue',
    ad_customer: 'Customer',
    ad_setprice: 'Set price',
    ad_price_ph: 'e.g. 250000',
    ad_note_ph: 'Note to the customer (optional)',
    ad_approve: 'Approve and set price',
    ad_reject: 'Decline',
    ad_toproduction: 'To production',
    ad_complete: 'Mark completed',
    ad_empty: 'No requests to show.',
    ad_view_cards: 'Cards',
    ad_view_table: 'Table',
    ad_export_csv: 'CSV (Excel)',
    ad_export_xls: 'Excel (.xls)',
    ad_count: 'Total requests',
    ad_paidcount: 'Paid',
    ad_pending: 'Awaiting review',
    ad_avg: 'Average value',
    th_id: 'Reference',
    th_date: 'When',
    th_customer: 'Who ordered',
    th_what: 'What',
    th_status: 'Status',
    th_price: 'Price',
    th_paid: 'Paid at',
    ad_details: 'Details',
    ad_history: 'History',
    ad_approved_ok: 'Approved — the customer can pay now.',

    pr_checking: 'Verifying payment…',
    pr_paid_t: 'Payment successful!',
    pr_paid_d: 'Thank you, your payment was received. We will confirm acceptance of your order separately.',
    pr_failed_t: 'Payment failed',
    pr_canceled_t: 'You cancelled the payment',
    pr_pending_t: 'Payment is being processed',
    pr_retry: 'Restart payment',
    pr_orders: 'My orders',

    g_back: 'Back',
    g_close: 'Close',
    g_save: 'Save',
    g_saved: 'Saved',
    g_loading: 'Loading',
    g_required: 'required',
    footer_rights: 'All rights reserved',
    footer_secure: 'Payment by bank transfer',

    ab_title: 'About us',
    ab_lead: 'A ring as unique as your story. Your vision, our craftsmanship.',
    ab_1_t: 'Handcrafted',
    ab_1_d: 'Every ring is made one at a time by a Hungarian master goldsmith, from the photo you send.',
    ab_2_t: 'Honest pricing',
    ab_2_d: 'We quote each photo individually. No hidden costs, and no obligation.',
    ab_3_t: 'Ethical stones',
    ab_3_d: 'We work exclusively with IGI-certified lab-grown diamonds.',
    ab_4_t: 'Discretion',
    ab_4_d: 'Only our goldsmith sees your uploaded photos. We never publish them.',
    ct_title: 'Contact',
    ct_salon: 'Salon',
    ct_hours: 'Mon–Fri 10:00–18:00 · Sat 10:00–14:00',

    lg_terms: 'Terms',
    lg_terms_long: 'Terms and Conditions',
    lg_privacy: 'Privacy',
    lg_privacy_long: 'Privacy Policy',
    lg_impressum: 'Legal notice',
    lg_refund: 'Withdrawal',
    lg_refund_long: 'Withdrawal information',
    lg_cookies: 'Cookie Policy',
    lg_legal: 'Legal',
    lg_tax: 'Tax number',
    lg_effective: 'Effective from',
    lg_missing: 'TO BE COMPLETED',
    lg_toc: 'Contents',
    lg_print: 'Print / PDF',
    lg_unavailable: 'Content could not be loaded. Please refresh the page.',

    ck_title: 'We use cookies',
    ck_text: 'Strictly necessary cookies are always used. Payment measurement (Barion Pixel) only with your consent.',
    ck_accept: 'Accept',
    ck_reject: 'Necessary only',
    ck_more: 'Details',
    ck_settings: 'Cookie settings',
    ck_saved: 'Your choice has been saved.',

    nf_code: 'ERROR 404',
    nf_title: 'This page could not be found',
    nf_sub: 'The address may be mistyped, or the page no longer exists.',
    nf_home: 'Back to home',
    nf_upload: 'Upload the ring',

    e_AUTH_REQUIRED: 'Please sign in.',
    e_ADMIN_REQUIRED: 'Administrator access required.',
    e_INVALID_CREDENTIALS: 'Incorrect username or password.',
    e_INVALID_EMAIL: 'Invalid email address.',
    e_PASSWORD_TOO_SHORT: 'Password must be at least 8 characters.',
    e_EMAIL_TAKEN: 'An account with this email already exists.',
    e_TOO_MANY_ATTEMPTS: 'Too many attempts. Please wait a minute.',
    e_NO_PHOTO: 'Please upload at least one photo.',
    e_FILE_TOO_LARGE: 'The photo is too large.',
    e_TOO_MANY_FILES: 'Too many photos selected.',
    e_UNSUPPORTED_FILE_TYPE: 'Only JPG, PNG or WebP can be uploaded.',
    e_UPLOAD_FAILED: 'Upload failed.',
    e_FINAL_OFFER_REQUIRED: "Complete every field of the final offer.",
    e_APPROVAL_REQUIRED: "Approve the final design, price and declarations.",
    e_OFFER_CHANGED: "The offer has changed. Refresh and review it again.",
    e_OFFER_EXPIRED: "The offer has expired. Request a fresh offer.",
    e_ADDRESS_REQUIRED: "Enter the complete billing and delivery addresses.",
    e_FULFILMENT_REVIEW_REQUIRED: "Pre-fulfilment review and contract acceptance are required.",
    e_PAYMENT_IN_PROGRESS: "The offer cannot change while payment is in progress.",
    e_TERMS_REQUIRED: 'You must accept the Terms and Conditions.',
    e_VISUAL_REQUIRED: 'Upload the visual design before approval.',
    e_VISUAL_NOT_APPLICABLE: 'A visual design cannot be uploaded for this order.',
    e_NAME_REQUIRED: 'Your name is required.',
    e_NOT_FOUND: 'Not found.',
    e_FORBIDDEN: 'Access denied.',
    e_NOT_PAYABLE: 'This request is not payable yet.',
    e_ALREADY_PAID: 'This has already been paid.',
    e_NO_PRICE: 'No price has been set yet.',
    e_INVALID_PRICE: 'Invalid price.',
    e_INVALID_DESIGN: 'Invalid ring design. Reopen the designer and submit again.',
    e_INVALID_DESIGN_GEOMETRY: "The design needs geometry corrections. Change the stone dimensions or setting and try again.",
    e_PAYMENT_START_FAILED: 'Could not start the payment.',
    e_GOOGLE_NOT_CONFIGURED: 'Google sign-in is not configured.',
    e_SERVER_ERROR: 'Server error.',
    e_ADMIN_CANNOT_ORDER: 'Admin accounts cannot place orders.'
  }
};
/* ══════════════════════════════════════════════════════════════════
   BRIGHTAL — costum ring webshop · frontend
   ──────────────────────────────────────────────────────────────────
   FORRÁSFÁJL. Módosítás után:  npm run build
   ══════════════════════════════════════════════════════════════════ */

I18N.de = Object.fromEntries(Object.entries(I18N.en).map(([key, value]) => [key, BRIGHTAL_DE[value] ?? value]));

const { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } = React;

/* ═══════════ SEGÉDEK ═══════════ */

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

async function api(path, opts = {}) {
  const isForm = opts.body instanceof FormData;
  const res = await fetch('/api' + path, {
    credentials: 'same-origin',
    method: opts.method || 'GET',
    headers: isForm ? undefined : { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    body: isForm ? opts.body : (opts.body ? JSON.stringify(opts.body) : undefined)
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = { error: 'SERVER_ERROR' }; }
  if (!res.ok) {
    const err = new Error((data && data.error) || 'SERVER_ERROR');
    err.code = (data && data.error) || 'SERVER_ERROR';
    err.detail = data && data.detail;
    throw err;
  }
  return data;
}

let CUR = { code: 'HUF', symbol: 'Ft', decimals: 0 };
function money(v) {
  if (v === null || v === undefined || isNaN(v)) return '—';
  try {
    return new Intl.NumberFormat(LANG === 'de' ? ("de-DE") : (LANG === 'en' ? 'en-GB' : 'hu-HU'), {
      style: 'currency', currency: CUR.code,
      minimumFractionDigits: CUR.decimals, maximumFractionDigits: CUR.decimals
    }).format(v);
  } catch (e) {
    return new Intl.NumberFormat('hu-HU').format(v) + ' ' + CUR.symbol;
  }
}

let LANG = 'hu';
const customerText = text => BRIGHTAL_CUSTOMER[text]?.[LANG] ?? text;
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36);

const fmtDate = iso => {
  if (!iso) return '—';
  try { return new Date(iso).toLocaleString(LANG === 'de' ? ("de-DE") : (LANG === 'en' ? 'en-GB' : 'hu-HU'), { dateStyle: 'medium', timeStyle: 'short' }); }
  catch (e) { return iso; }
};

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { if (el) el.classList.add('is-visible'); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/* ═══════════ ÚTVONALAK ═══════════ */

const ROUTES = [
  ['guest-order', /^\/order\/BRG-[A-Z0-9-]+\/?$/, () => location.pathname],
  ['diamonds', /^\/diamonds\/?$/, () => '/diamonds'],
  ['builder', /^\/ring-builder\/?$/, () => '/ring-builder'],
  ['home', /^\/$/, () => '/'],
  ['how', /^\/(hogyan|how)\/?$/, () => (LANG === 'en' ? '/how' : '/hogyan')],
  ['designerQuote', /^\/(gyuruterv-ajanlat|design-quote)\/?$/, () => (LANG === 'en' ? '/design-quote' : '/gyuruterv-ajanlat')],
  ['upload', /^\/(feltoltes|upload)\/?$/, () => (LANG === 'en' ? '/upload' : '/feltoltes')],
  ['inspiration', /^\/(inspiracio|inspiration)\/?$/, () => (LANG === 'en' ? '/inspiration' : '/inspiracio')],
  ['orders', /^\/(rendeleseim|orders)\/?$/, () => (LANG === 'en' ? '/orders' : '/rendeleseim')],
  ['account', /^\/(fiok|account)\/?$/, () => (LANG === 'en' ? '/account' : '/fiok')],
  ['about', /^\/(rolunk|about)\/?$/, () => (LANG === 'en' ? '/about' : '/rolunk')],
  ['contact', /^\/(kapcsolat|contact)\/?$/, () => (LANG === 'en' ? '/contact' : '/kapcsolat')],
  ['admin', /^\/admin\/?$/, () => '/admin'],
  ['payment-return', /^\/payment-return\/?$/, () => '/payment-return'],
  /* jogi oldalak */
  ['ordering', /^\/(rendeles-menete|ordering)\/?$/, () => (LANG === 'en' ? '/ordering' : '/rendeles-menete')],
  ['terms', /^\/(aszf|terms)\/?$/, () => (LANG === 'en' ? '/terms' : '/aszf')],
  ['privacy', /^\/(adatkezeles|privacy)\/?$/, () => (LANG === 'en' ? '/privacy' : '/adatkezeles')],
  ['impressum', /^\/(impresszum|impressum)\/?$/, () => (LANG === 'en' ? '/impressum' : '/impresszum')],
  ['refund', /^\/(elallas|refund)\/?$/, () => (LANG === 'en' ? '/refund' : '/elallas')],
  ['cookies', /^\/(cookie|cookies)\/?$/, () => (LANG === 'en' ? '/cookies' : '/cookie')],
  ['notfound', /^\/404\/?$/, () => '/404']
];

function parseLocation() {
  for (const [page, re] of ROUTES) if (location.pathname.match(re)) return page;
  return 'notfound';
}
const pathFor = page => {
  const r = ROUTES.find(x => x[0] === page);
  return r ? r[2]() : '/';
};

/* ═══════════ GLOBÁLIS ÁLLAPOT ═══════════ */

const Ctx = createContext(null);
const useA = () => useContext(Ctx);

function Prov({ children }) {
  const [page, setPage] = useState(parseLocation());
  const [lang, setLangState] = useState(() => (['hu','en','de'].includes(store.get('ssy_lang', null)) ? store.get('ssy_lang', null) : 'hu'));
  const [config, setConfig] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [authModal, setAuthModal] = useState(null);
  /* süti-hozzájárulás: null = még nem döntött, 'all' | 'necessary' */
  const [consent, setConsentState] = useState(() => {
    const saved = store.get('ssy_consent', null);
    if (!saved || !saved.value) return null;
    /* 12 hónap után újra rákérdezünk */
    if (saved.at && Date.now() - saved.at > 365 * 24 * 3600 * 1000) return null;
    return saved.value;
  });

  LANG = lang;

  useEffect(() => {
    Promise.all([api('/config').catch(() => null), api('/auth/me').catch(() => ({ user: null }))])
      .then(([cf, me]) => {
        if (cf) {
          CUR = cf.currency;
          setConfig(cf);
          // Hungarian is the default; an explicit saved language choice is preserved.
        }
        setUser(me ? me.user : null);
        setLoading(false);
      });
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = useCallback(l => { if (!['hu','en','de'].includes(l)) return; setLangState(l); LANG = l; store.set('ssy_lang', l); }, []);

  /* fordító függvény, {kulcs} helyettesítéssel */
  const t = useCallback((key, vars) => {
    const dict = I18N[lang] || I18N.hu;
    let s = dict[key] !== undefined ? dict[key] : (I18N.hu[key] !== undefined ? I18N.hu[key] : key);
    if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }, [lang]);

  /* hibakód → olvasható üzenet */
  const te = useCallback(code => {
    const dict = I18N[lang] || I18N.hu;
    return dict['e_' + code] || dict.e_SERVER_ERROR || code;
  }, [lang]);

  const navigate = useCallback(p => {
    const url = pathFor(p);
    if (location.pathname !== url) history.pushState({ page: p }, '', url);
    setPage(p);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const onPop = () => setPage(parseLocation());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const toast = useCallback((msg, kind) => {
    const id = uid();
    setToasts(x => [...x, { id, msg, kind }]);
    setTimeout(() => setToasts(x => x.filter(y => y.id !== id)), 4500);
  }, []);

  const logout = useCallback(async () => {
    try { await api('/auth/logout', { method: 'POST' }); } catch (e) {}
    setUser(null);
    navigate('home');
  }, [navigate]);

  const isAdmin = !!(user && user.role === 'admin');

  /* ---------- süti-hozzájárulás ---------- */
  const setConsent = useCallback(v => {
    setConsentState(v);
    store.set('ssy_consent', { value: v, at: Date.now() });
    if(v!=='all'&&window.__barionPixelLoaded) window.location.reload();
  }, []);

  /* A Barion Pixel CSAK marketing-hozzájárulás után töltődik be.
     Ha a szerveren PIXEL_REQUIRES_CONSENT=false, akkor azonnal. */
  useEffect(() => {
    if (!config || !config.barion || !config.barion.pixelId) return;
    if (consent !== 'all') return;
    if (window.__barionPixelLoaded) return;
    window.__barionPixelLoaded = true;

    /* hivatalos Barion Pixel betöltő, tömörítve */
    window.barion_pixel_id = config.barion.pixelId;
    window.bp = window.bp || function () { (window.bp.q = window.bp.q || []).push(arguments); };
    window.bp.l = Date.now();
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://pixel.barion.com/bp.js';
    document.head.appendChild(s);
    window.bp('init', 'addBarionPixelId', config.barion.pixelId);
  }, [config, consent]);

  /* ══════════════════════════════════════════════════════════════
     MÉLYSÉG — a háttérrétegek finom parallaxisa
     A kép NEM nagyítódik és nem homályosodik: a térérzet kizárólag
     abból jön, hogy a két réteg eltérő ütemben mozdul el az egérrel
     és a görgetéssel. Így a háttér végig pixelre éles marad.
     ══════════════════════════════════════════════════════════════ */
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fine = !window.matchMedia || window.matchMedia('(pointer: fine)').matches;
    let raf = 0;
    let tx = 0, ty = 0;          // cél
    let cx = 0, cy = 0;          // aktuális (simított)
    let scrollTarget = 0, scrollCur = 0;

    const schedule = () => { if (!raf) raf = requestAnimationFrame(tick); };

    function tick() {
      raf = 0;
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      scrollCur += (scrollTarget - scrollCur) * 0.10;

      /* a görgetés-eltolás korlátozva, hogy hosszú oldalon se ússzon el */
      const scrollShift = Math.min(56, scrollCur * 0.035);

      root.style.setProperty('--pax-x', (-cx * 16).toFixed(2) + 'px');
      root.style.setProperty('--pax-y', (-cy * 11 - scrollShift).toFixed(2) + 'px');

      if (Math.abs(tx - cx) > 0.0008 || Math.abs(ty - cy) > 0.0008 || Math.abs(scrollTarget - scrollCur) > 0.4) schedule();
    }

    const onMove = e => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      schedule();
    };
    const onScroll = () => { scrollTarget = window.scrollY; schedule(); };

    if (fine) window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    schedule();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <Ctx.Provider value={{
    page, navigate, lang, setLang, t, te, config, user, setUser, isAdmin,
    loading, toast, toasts, authModal, setAuthModal, logout,
    consent, setConsent
  }}>{children}</Ctx.Provider>;
}

/* ═══════════ IKONOK ═══════════ */

const Ico = {
  upload: ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>,
  user: ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
  close: ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
  check: ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>,
  clock: ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
  lock: ({ s = 14 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>,
  ring: ({ s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="12" cy="15" r="6" /><path d="M9 6.5 12 2l3 4.5-3 3.2z" /></svg>,
  mail: ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>,
  hammer: ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="m15 12-8.5 8.5a2.1 2.1 0 1 1-3-3L12 9" /><path d="M17.6 6.4 14 2.8l-3 3 3.6 3.6z" /><path d="m21.2 10-3.6-3.6-3 3L18.2 13z" /></svg>,
  card: ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>,
  pin: ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 4.2 2.6 7.8 6.3 9.3-.1-.8-.2-2 0-2.9l1.2-5.1s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.8 1.5 1.8 1.8 0 3.1-2.3 3.1-5 0-2.1-1.4-3.6-3.9-3.6-2.9 0-4.6 2.1-4.6 4.3 0 .9.3 1.5.7 2 .2.2.2.3.1.5l-.2.8c-.1.3-.3.4-.5.2-1.2-.5-1.8-2-1.8-3.6 0-2.7 2.3-5.9 6.8-5.9 3.6 0 6 2.6 6 5.4 0 3.7-2.1 6.5-5.1 6.5-1 0-2-.6-2.4-1.2l-.6 2.5c-.2.8-.7 1.7-1.1 2.3.9.3 1.8.4 2.8.4 5.5 0 10-4.5 10-10S17.5 2 12 2z" /></svg>,
  camera: ({ s = 22 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>,
  gem: ({ s = 24 }) => <svg width={s} height={s} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round"><path d="M12 40 L30 14 L50 34 L70 14 L88 40 L50 88 Z" /><path d="M12 40 H88" /><path d="M30 14 L38 40 M70 14 L62 40" /><path d="M38 40 L50 88 M62 40 L50 88" /></svg>,
  download: ({ s = 15 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
  table: ({ s = 15 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="16" rx="2" /><line x1="3" y1="10" x2="21" y2="10" /><line x1="9" y1="10" x2="9" y2="20" /></svg>,
  cards: ({ s = 15 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="14" width="18" height="7" rx="2" /></svg>,
  globe: ({ s = 15 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
};

/* ═══════════ APRÓ KOMPONENSEK ═══════════ */

const Spinner = ({ dark, size = 20 }) =>
  <span className={'spinner' + (dark ? ' dark' : '')} style={{ width: size, height: size }} />;

function Toasts() {
  const { toasts } = useA();
  if (!toasts.length) return null;
  return <div className="toast-wrap">
    {toasts.map(x => <div key={x.id} className={'toast' + (x.kind === 'err' ? ' err' : '')}>
      <span style={{ color: x.kind === 'err' ? '#E8A08C' : 'var(--gold)', display: 'flex', flexShrink: 0 }}>
        {x.kind === 'err' ? <Ico.close s={15} /> : <Ico.check s={15} />}
      </span>
      <span>{x.msg}</span>
    </div>)}
  </div>;
}

const Section = ({ children, style, className }) => {
  const ref = useReveal();
  return <section ref={ref} className={'reveal ' + (className || '')} style={style}>{children}</section>;
};

const Field = ({ label, error, hint, children }) => <div className="field">
  {label && <label className="label">{label}</label>}
  {children}
  {hint && !error && <div className="hint">{hint}</div>}
  {error && <div className="err-msg">{error}</div>}
</div>;

/* státuszjelvény */
function StatusBadge({ status }) {
  const { t } = useA();
  const colors = {
    submitted: ['#8A7B4E', 'rgba(217,179,130,.14)'],
    approved: ['#4E7A56', 'rgba(94,140,102,.15)'],
    rejected: ['#9C5A4E', 'rgba(156,90,78,.13)'],
    paid: ['#3F6B7A', 'rgba(63,107,122,.14)'],
    in_production: ['#7A5E3F', 'rgba(122,94,63,.14)'],
    completed: ['#4E7A56', 'rgba(94,140,102,.15)'],
    canceled: ['#7A7A7A', 'rgba(120,120,120,.12)']
  };
  const [c, bg] = colors[status] || colors.canceled;
  return <span className="badge-status" style={{ color: c, background: bg }}>{t('st_' + status)}</span>;
}
/* ═══════════ MÁRKAJEL ═══════════ */
/* A Facebook-oldal logója: vonalrajzos gyémánt + ritkított BRIGHTAL felirat. */
function BrandLockup({ size = 26, sub = true }) {
  const { t } = useA();
  return <>
    <span className="brand-gem" style={{ width: size, height: size }}><Ico.gem s={size} /></span>
    <span className="brand-text">
      <span className="brand-mark">BRIGHTAL</span>
      {sub && <span className="brand-sub">{t('brand_sub')}</span>}
    </span>
  </>;
}

/* ═══════════ NAVIGÁCIÓ ═══════════ */

function Nav() {
  const { page, navigate, lang, setLang, t, user, isAdmin, setAuthModal, logout } = useA();
  const [sc, setSc] = useState(false);
  const [mob, setMob] = useState(false);

  useEffect(() => {
    const h = () => setSc(window.scrollY > 30);
    h(); window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  useEffect(() => { setMob(false); }, [page]);
  useEffect(() => {
    if (!mob) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = e => { if (e.key === 'Escape') setMob(false); };
    const desktop = window.matchMedia('(min-width:1201px)');
    const closeOnDesktop = e => { if (e.matches) setMob(false); };
    window.addEventListener('keydown', closeOnEscape);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [mob]);

  const items = [['builder',LANG === 'de' ? ("RINGDESIGNER") : (lang==='en'?'RING DESIGNER':'GYŰRŰTERVEZŐ')], ['upload',LANG === 'de' ? ("FOTO HOCHLADEN") : (lang==='en'?'PHOTO UPLOAD':'KÉPFELTÖLTÉS')], ['how',LANG === 'de' ? ("SO FUNKTIONIERT ES") : (lang==='en'?'HOW IT WORKS':'HOGYAN MŰKÖDIK?')], ['about',LANG === 'de' ? ("ÜBER UNS") : (lang==='en'?'ABOUT':'RÓLUNK')], ['inspiration',LANG === 'de' ? ("INSPIRATION") : (lang==='en'?'INSPIRATION':'INSPIRÁCIÓ')]];

  const LangSwitch = ({ block }) => <div className={'lang-switch' + (block ? ' block' : '')}>
    <Ico.globe s={13} />
    {['hu', 'en', 'de'].map(l => <button key={l} className={lang === l ? 'on' : ''}
      onClick={() => setLang(l)} aria-label={{hu:'Magyar',en:'English',de:'Deutsch'}[l]}>{l.toUpperCase()}</button>)}
  </div>;

  return <>
    <nav className={'nav' + (sc || mob || page !== 'home' ? ' scrolled' : '')}>
      <div className="nav-inner">
        <button className="brand" aria-label={LANG === 'de' ? ("BRIGHTAL – Startseite") : (lang==='en'?'BRIGHTAL — Home':'BRIGHTAL — Főoldal')} onClick={() => navigate('home')}>
          <img className="nav-logo" src="/brightal-logo.png" alt="Brightal" width="676" height="200" />
        </button>

        <div className="nav-links">
          {items.filter(([id]) => id !== 'how').map(([id, label]) =>
            <button key={id} className={'nav-link' + (id === 'builder' ? ' nav-designer' : '') + (page === id ? ' active' : '')} onClick={() => { setMob(false); navigate(id); }}>{id === 'builder' && <Ico.gem s={16}/>} {label}</button>)}

        </div>

        <div className="nav-actions">
          <button className={"nav-link nav-how" + (page === "how" ? " active" : "")} onClick={() => navigate("how")}>{LANG === 'de' ? ("SO FUNKTIONIERT ES") : (lang === "en" ? "HOW IT WORKS" : "HOGYAN MŰKÖDIK?")}</button>
          <div className="nav-language"><LangSwitch /></div>
          {isAdmin ? <div className="user-chip" tabIndex={0} aria-label={t('nav_account')}>
            {user.picture
              ? <img src={user.picture} alt="" referrerPolicy="no-referrer" />
              : <span className="avatar">{(user.name || '?')[0].toUpperCase()}</span>}
            <div className="user-menu">
              <div className="user-menu-head">
                <strong>{user.name}</strong>
                <span>{user.email}</span>
              </div>
                          {isAdmin && <button onClick={() => navigate('admin')}>{t('nav_admin')}</button>}
              <button onClick={logout}>{t('nav_logout')}</button>
            </div>
          </div> : null}
          <button className="burger" aria-label={LANG === 'de' ? ("Menü") : (lang==='en'?'Menu':'Menü')} aria-expanded={mob} aria-controls="mobile-navigation" onClick={() => setMob(m => !m)}>
            <span style={mob ? { transform: 'rotate(45deg) translate(3px,4px)' } : null} />
            <span style={mob ? { opacity: 0 } : null} />
            <span style={mob ? { transform: 'rotate(-45deg) translate(3px,-4px)' } : null} />
          </button>
        </div>
      </div>
    </nav>

    {mob && <div id="mobile-navigation" className="mobile-menu">
      {[...items,...(isAdmin?[['admin',t('nav_admin')]]:[])].map(([id, label]) => <button key={id} className={id === 'builder' ? 'nav-designer' : undefined} onClick={() => { setMob(false); navigate(id); }}>{id === 'builder' && <Ico.gem s={16}/>} {label}</button>)}
      <div style={{ marginTop: 22, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        {!isAdmin && <button className="btn btn-gold btn-sm" onClick={() => navigate('upload')}>{t('nav_upload')}</button>}
        {isAdmin
          ? <button className="btn btn-ghost btn-sm" onClick={logout}>{t('nav_logout')}</button>
          : null}
        <LangSwitch block />
      </div>
    </div>}
  </>;
}

/* ═══════════ LÁBLÉC ═══════════ */

function Footer() {
  const { t, navigate, config, isAdmin, setConsent, lang, setLang } = useA();
  const shop = (config && config.shop) || {};
  const company = (config && config.company) || {};
  return <footer className="footer">
    <div className="footer-grid">
      <div>
        <div className="brand" style={{ marginBottom: 4 }}><BrandLockup size={24} /></div>
        <p style={{ marginTop: 14, maxWidth: 300, lineHeight: 1.8 }}>
          {t('hero_sub').split('.')[0]}.
        </p>
        <p style={{ marginTop: 16, fontSize: 12 }}>{shop.address}</p>
        <p style={{ fontSize: 12 }}>{shop.email}</p>
      </div>
      <div>
        <h4>{t('nav_how')}</h4>
        <button onClick={() => navigate('how')}>{t('nav_how')}</button>
        <button onClick={() => navigate('builder')}>{LANG === 'de' ? ("Ringdesigner") : (lang === 'en' ? 'Ring designer' : 'Gyűrűtervező')}</button>
        {!isAdmin && <button onClick={() => navigate('upload')}>{t('nav_upload')}</button>}
        <button onClick={() => navigate('inspiration')}>{t('nav_inspiration')}</button>
      </div>
      <div>
        <h4>{LANG === 'de' ? ("Kontakt") : (lang==='en'?'Contact':'Kapcsolat')}</h4>
        <button onClick={() => navigate('about')}>{t('nav_about')}</button>
        <button onClick={() => navigate('contact')}>{t('nav_contact')}</button>
      </div>
      <div>
        <h4>{t('lg_legal')}</h4>
        <button onClick={() => navigate('terms')}>{t('lg_terms')}</button>
        <button onClick={() => navigate('ordering')}>{LANG === 'de' ? ("Bestellablauf") : (LANG === 'en' ? 'How ordering works' : 'A rendelés menete')}</button>
        <button onClick={() => navigate('privacy')}>{t('lg_privacy')}</button>
        <button onClick={() => navigate('refund')}>{t('lg_refund')}</button>
        <button onClick={() => navigate('impressum')}>{t('lg_impressum')}</button>
        <button onClick={() => navigate('cookies')}>{t('lg_cookies')}</button>
        <button onClick={() => setConsent(null)}>{t('ck_settings')}</button>
      </div>
    </div>
    {company.name && <div className="footer-company">
      {company.name}
      {company.address ? ' · ' + company.address : ''}
      {company.taxNumber ? ` · ${t('lg_tax')}: ${company.taxNumber}` : ''}
    </div>}
    <div className="footer-bottom">
      <div className="lang-switch">{['hu','en','de'].map(l=><button key={l} className={lang===l?'on':''} onClick={()=>setLang(l)} aria-label={{hu:'Magyar',en:'English',de:'Deutsch'}[l]}>{l.toUpperCase()}</button>)}</div>
      <span>© {new Date().getFullYear()} BRIGHTAL — {t('footer_rights')}</span>
      <div className="pay-badges"><span className="pay-badge">{LANG === 'de' ? ("BANKÜBERWEISUNG") : (LANG==='en'?'BANK TRANSFER':'BANKI ÁTUTALÁS')}</span><span className="pay-badge">OTP Bank Nyrt.</span></div>
    </div>
  </footer>;
}

/* ═══════════ GOOGLE GOMB ═══════════ */

function GoogleButton({ onDone, onError }) {
  const { config, lang } = useA();
  const ref = useRef(null);
  const enabled = config && config.google && config.google.enabled;

  useEffect(() => {
    if (!enabled || !ref.current) return;
    let dead = false;
    const render = () => {
      if (dead || !window.google || !ref.current) return;
      try {
        window.google.accounts.id.initialize({
          client_id: config.google.clientId,
          callback: async resp => {
            try {
              const d = await api('/auth/google', { method: 'POST', body: { credential: resp.credential } });
              onDone(d.user);
            } catch (e) { onError(e.code || e.message); }
          }
        });
        window.google.accounts.id.renderButton(ref.current, {
          theme: 'outline', size: 'large', width: 300, text: 'continue_with', locale: lang
        });
      } catch (e) { /* csendes */ }
    };
    if (window.google && window.google.accounts) { render(); return () => { dead = true; }; }
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true; s.defer = true; s.onload = render;
    document.head.appendChild(s);
    return () => { dead = true; };
  }, [enabled, lang]);

  if (!enabled) return null;
  return <div ref={ref} style={{ display: 'flex', justifyContent: 'center', minHeight: 44, marginBottom: 4 }} />;
}

/* ═══════════ BELÉPÉS / REGISZTRÁCIÓ ═══════════ */

function AuthModal() {
 const {authModal,setAuthModal,setUser,navigate}=useA();
 const [f,setF]=useState({email:'',password:''}),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 if(!authModal)return null;
 const submit=async e=>{e.preventDefault();setBusy(true);setError('');try{const d=await api('/auth/login',{method:'POST',body:f});setUser(d.user);setAuthModal(null);navigate('admin');}catch{setError('Hibás adminazonosító vagy jelszó.');}finally{setBusy(false);}};
 return <div className="modal-back"><form className="modal" onSubmit={submit}><h2 className="h-display">Admin belépés</h2><label className="field">Adminazonosító<input className="input" autoComplete="username" required value={f.email} onChange={e=>setF({...f,email:e.target.value})}/></label><label className="field">Jelszó<input className="input" type="password" autoComplete="current-password" required value={f.password} onChange={e=>setF({...f,password:e.target.value})}/></label>{error&&<p role="alert">{error}</p>}<button className="btn btn-dark" disabled={busy}>Admin belépés</button><button type="button" className="btn btn-ghost" onClick={()=>setAuthModal(null)}>Bezárás</button></form></div>;
}
function GuestAccessHelp(){return <div className="page"><div className="wrap-n"><h1 className="h-display">{customerText("Rendelés megtekintése")}</h1><p>{customerText("A rendelésedet az e-mailben kapott egyedi hivatkozással nyithatod meg. Vásárlói fiók és regisztráció nem szükséges.")}</p><OrderContact/></div><Footer/></div>;}
/* ═══════════ FŐOLDAL ═══════════ */

function StepCard({ n, icon, title, desc }) {
  return <div className="step-card">
    <div className="step-num">{n}</div>
    <span className="step-icon">{icon}</span>
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>;
}

function Steps() {
  const { t, config } = useA();
  const days = (config && config.shop && config.shop.productionDays) || [10, 14];
  return <div className="steps-grid">
    <StepCard n="1" icon={<Ico.camera s={22} />} title={t('step1_t')} desc={t('step1_d')} />
    <StepCard n="2" icon={<Ico.clock s={22} />} title={t('step2_t')} desc={t('step2_d')} />
    <StepCard n="3" icon={<Ico.card s={22} />} title={t('step3_t')} desc={t('step3_d')} />
    <StepCard n="4" icon={<Ico.hammer s={22} />} title={t('step4_t')}
      desc={t('step4_d').replace('10–14', days[0] + '–' + days[1])} />
  </div>;
}

/* Főoldal: a két rendelési út (gyűrűtervező / képfeltöltés) lépésről lépésre, váltható nézetben. */
function HomeSteps() {
  const { navigate, lang } = useA();
  const hu = lang === 'hu';
  const final = LANG === 'de' ? (["Fertigung abwarten", "Wir fertigen deinen Ring von Hand innerhalb der im endgültigen Angebot angegebenen Zeit. Die Fertigung kann nach Zahlungseingang und Prüfung durch den Goldschmied beginnen. Die Lieferdetails stimmen wir mit dir ab. Über den privaten Link aus unserer E-Mail kannst du deine Bestellung verfolgen."]) : (hu
    ? ['Megvárod az elkészítést', 'A fizetés beérkezése és az ötvösi ellenőrzés után kézzel készítjük el a gyűrűdet, az ajánlatban vállalt határidővel. A szállítás részleteiről tájékoztatunk; rendelésedet az e-mailben kapott privát linken követheted.']
    : ['Wait for the making', 'We craft it by hand within the production time in your final offer. Production can start after payment arrives and goldsmith review is complete. We confirm delivery details with you; follow your order on the private link from our email.']);
  const paths = {
    designer: {
      label: LANG === 'de' ? ("Ringdesigner") : (hu ? 'Gyűrűtervező' : 'Ring designer'),
      lead: LANG === 'de' ? ("Gestalte deinen eigenen Ring in 3D – wir fertigen ihn für dich.") : (hu ? 'Megtervezed a saját gyűrűdet 3D-ben, mi pedig elkészítjük.' : 'Design your own ring in 3D and we craft it for you.'),
      cta: LANG === 'de' ? ("Meinen Ring gestalten") : (hu ? 'Megtervezem a gyűrűmet' : 'Design my ring'), to: 'builder',
      steps: [
        [<Ico.ring s={22} />, LANG === 'de' ? ("Gestalte deinen Ring") : (hu ? 'Megtervezed a gyűrűt' : 'Design your ring'), LANG === 'de' ? ("Wähle aus 45 Grundformen und bestimme Schritt für Schritt Stein, Metall und Details. Betrachte deinen Entwurf in 3D aus jedem Winkel und sende ihn mit deinen Kontaktdaten – ohne Registrierung.") : (hu ? 'A gyűrűtervezőben 45 alapformából indulsz, és lépésről lépésre kiválasztod a követ, a nemesfémet és a részleteket. A tervedet 3D-ben, minden szögből megnézheted, majd az elérhetőségeddel elküldöd — regisztráció nélkül.' : 'Start from 45 base shapes and choose the stone, metal and details step by step. View your design in 3D from every angle, then send it with your contact details — no registration needed.')],
        [<Ico.clock s={22} />, LANG === 'de' ? ("Wir prüfen deinen Entwurf") : (hu ? 'Jóváhagyjuk a terved' : 'We approve your design'), LANG === 'de' ? ("Du erhältst sofort eine Bestätigung per E-Mail. Wir melden uns innerhalb von 48 Stunden, prüfen deinen Entwurf und klären bei Bedarf Fragen. Nach unserer Freigabe erhältst du eine zweite E-Mail mit Entwurf, genauem Preis und Fertigungszeit.") : (hu ? 'Azonnal kapsz egy visszaigazoló e-mailt. 48 órán belül visszajelzünk. Átnézzük a tervedet, és ha szükséges, egyeztetünk veled. Jóváhagyásunk után egy második e-mailben megkapod a látványtervet, a pontos árat és az elkészítési időt.' : 'You get a confirmation email right away. We respond within 48 hours, review your design and contact you if needed. After our approval, a second email includes your visual design, exact price and production time.')],
        [<Ico.check s={22} />, LANG === 'de' ? ("Freigeben und bestellen") : (hu ? 'Jóváhagyod és megrendeled' : 'Approve and order'), LANG === 'de' ? ("Über den privaten Link aus unserer E-Mail prüfst du deinen Entwurf, akzeptierst das Angebot und gibst deine Lieferdaten an. Überweise den Betrag innerhalb von 2 Arbeitstagen mit deiner Bestellnummer als Verwendungszweck.") : (hu ? 'Az e-mailben kapott privát linken még egyszer megnézed a terved, elfogadod az ajánlatot, és megadod a szállítási adataidat. A vételárat 2 munkanapon belül banki átutalással rendezed, a közleménybe a rendelésazonosítót írva.' : 'On the private link from our email you review your design, accept the offer and enter your delivery details. You settle the price by bank transfer within 2 working days, using your order number as the reference.')],
        [<Ico.hammer s={22} />, final[0], final[1]]
      ]
    },
    upload: {
      label: LANG === 'de' ? ("Foto hochladen") : (hu ? 'Képfeltöltés' : 'Photo upload'),
      lead: LANG === 'de' ? ("Hast du ein Bild deines Traumrings? Lade es hoch und wir erstellen daraus einen Entwurf.") : (hu ? 'Van egy kép az álomgyűrűdről? Töltsd fel, és látványtervet készítünk belőle.' : 'Have a picture of your dream ring? Upload it and we create a visual design from it.'),
      cta: LANG === 'de' ? ("Mein Foto hochladen") : (hu ? 'Feltöltöm a képet' : 'Upload my photo'), to: 'upload',
      steps: [
        [<Ico.camera s={22} />, LANG === 'de' ? ("Foto hochladen") : (hu ? 'Feltöltöd a képet' : 'Upload the photo'), LANG === 'de' ? ("Ein Screenshot von Pinterest oder Instagram oder ein Foto deines Traumrings. Ergänze deine Wünsche und Kontaktdaten – ohne Registrierung.") : (hu ? 'Screenshot Pinterestről, Instagramról, vagy egy fotó — bármi, amin látszik az álomgyűrű. Megadod a kívánságaidat és az elérhetőségedet — regisztráció nélkül.' : 'A screenshot from Pinterest or Instagram, or a photo — anything that shows the dream ring. Add your wishes and contact details — no registration needed.')],
        [<Ico.clock s={22} />, LANG === 'de' ? ("Wir erstellen deinen Entwurf") : (hu ? 'Elkészítjük a látványtervet' : 'We create your visual design'), LANG === 'de' ? ("Du erhältst sofort eine Bestätigung per E-Mail. Wir melden uns innerhalb von 48 Stunden und besprechen die Details. Wir erstellen und prüfen deinen Entwurf. Anschließend erhältst du eine zweite E-Mail mit dem Link, dem genauen Preis und der Fertigungszeit.") : (hu ? 'Azonnal kapsz egy visszaigazoló e-mailt. 48 órán belül visszajelzünk, és egyeztetjük a részleteket. Elkészítjük és ellenőrizzük a látványtervet. Ezután egy második e-mailben elküldjük a látványterv linkjét, a pontos árat és az elkészítési időt.' : 'You get a confirmation email right away. We respond within 48 hours and discuss the details. We prepare and review your visual design, then send a second email with its link, the exact price and production time.')],
        [<Ico.check s={22} />, LANG === 'de' ? ("Freigeben und bestellen") : (hu ? 'Jóváhagyod és megrendeled' : 'Approve and order'), LANG === 'de' ? ("Über den privaten Link aus unserer E-Mail prüfst du den Entwurf, akzeptierst das Angebot und gibst deine Lieferdaten an. Überweise den Betrag innerhalb von 2 Arbeitstagen mit deiner Bestellnummer als Verwendungszweck.") : (hu ? 'Az e-mailben kapott privát linken megnézed a látványtervet, elfogadod az ajánlatot, és megadod a szállítási adataidat. A vételárat 2 munkanapon belül banki átutalással rendezed, a közleménybe a rendelésazonosítót írva.' : 'On the private link from our email you review the visual design, accept the offer and enter your delivery details. You settle the price by bank transfer within 2 working days, using your order number as the reference.')],
        [<Ico.hammer s={22} />, final[0], final[1]]
      ]
    }
  };
  return <div className="home-paths">
    <p className="home-paths-intro">{LANG === 'de' ? ("Zwei Wege zu deinem Ring, persönlich begleitet. Wähle, was zu dir passt.") : (hu ? 'Két lehetőség, ugyanaz a személyes segítség. Válaszd ki, hogyan szeretnél elindulni!' : 'Two ways to start, with personal help along the way. Choose what suits you.')}</p>
    <p className="home-paths-intro">{LANG === 'de' ? ("Kein Konto nötig. Eine Angebotsanfrage ist keine Bestellung und verpflichtet nicht zur Zahlung.") : (hu ? 'Nem kell regisztrálnod. Az ajánlatkérés még nem rendelés, és nem jár fizetéssel.' : 'No account needed. Requesting a quote is not an order and requires no payment.')}</p>
    {Object.entries(paths).map(([key, p]) => <section className="how-path" key={key} aria-labelledby={'how-' + key}>
      <h2 className="h-display" id={'how-' + key}>{p.label}</h2>
      <p className="home-paths-lead">{p.lead}</p>
      <div className="steps-grid">
        {p.steps.map(([icon, title, desc], i) => <StepCard key={key + i} n={String(i + 1)} icon={icon} title={title} desc={desc} />)}
      </div>
      <div className="home-paths-cta"><button className="btn btn-gold" onClick={() => navigate(p.to)}>{p.cta}</button></div>
    </section>)}
  </div>;
}

function HomePage() {
  const { t, navigate, isAdmin, lang } = useA();
  return <div>
    <section className="hero">
      <div className="hero-glow a" /><div className="hero-glow b" />
      <div className="hero-inner">
        <h1 className="fade-in d1 h-display hero-title">
          {LANG === 'de' ? ("Zeitlose Schönheit,") : (lang==='en'?'Timeless beauty,':'Időtlen szépség,')}<br />{LANG === 'de' ? ("für jeden Moment.") : (lang==='en'?'for every moment.':'minden pillanatra.')}
        </h1>
        <div className="fade-in d1 rule" aria-hidden="true" />
        <p className="fade-in d2 hero-sub">{LANG === 'de' ? (<>Feine Details, hochwertige Materialien,<br /> im Zeichen zeitloser Eleganz.</>) : (lang==='en'?<>Fine details, premium materials,<br /> in the spirit of timeless elegance.</>:<>Finom részletek, prémium anyagok,<br /> az időtlen elegancia jegyében.</>)}</p>
        <div className="fade-in d3 hero-cta">
          <button className="btn btn-dark btn-lg" onClick={() => navigate('builder')}>{LANG === 'de' ? ("Kollektion entdecken") : (lang==='en'?'Explore the collection':'Kollekció felfedezése')}</button>
          <button className="btn btn-outline btn-lg" onClick={() => navigate('builder')}>
            {LANG === 'de' ? ("Neue Kollektion") : (lang==='en'?'New collection':'Új kollekció')}
          </button>
        </div>
      </div>
    </section>

    <Section style={{ padding: '0 40px 90px' }}>
      <div className="wrap center-head">
        <p className="eyebrow">{t('how_eyebrow')}</p>
        <h2 className="h-display sec-title">{t('how_title')}</h2>
        <div className="rule" />
      </div>
      <div className="wrap"><HomeSteps /></div>
    </Section>

    <Section className="quote-band">
      <div className="wrap">
        <Ico.ring s={30} />
        <h2 className="h-display">{t('ab_lead')}</h2>
        {!isAdmin && <button className="btn btn-gold" onClick={() => navigate('upload')}>{t('hero_cta')}</button>}
      </div>
    </Section>

    <Footer />
  </div>;
}

/* ═══════════ HOGYAN MŰKÖDIK ═══════════ */

function HowPage() {
  const { lang, navigate } = useA();
  const hu = lang === 'hu';
  const faq = LANG === 'de' ? ([
    ["Welche Möglichkeit passt zu mir?", "Lade ein Foto hoch, wenn du ein Vorbild hast. Im Ringdesigner kannst du Form, Stein und Details selbst auswählen. Für einen dort gestalteten Ring musst du kein separates Foto hochladen."],
    ["Brauche ich ein Konto?", "Nein. Gib deine Kontaktdaten an und prüfe deine E-Mail-Adresse sorgfältig. Dorthin senden wir die Bestätigung und den privaten Angebotslink. Bewahre den Link sicher auf und teile ihn nicht."],
    ["Was passiert nach der Angebotsanfrage?", "Eine automatische E-Mail bestätigt den Eingang. Sie ist noch kein endgültiges Angebot. Wir prüfen die Details und senden nach unserer Freigabe eine weitere E-Mail mit Entwurf, Preis und Fertigungszeit."],
    ["Kann ich den Entwurf ansehen und Änderungen anfragen?", "Ja. Über den privaten Link in der zweiten E-Mail kannst du den Entwurf öffnen und die 3D-Ansicht drehen oder vergrößern. Frage Änderungen auf dieser Seite an, bevor du das Angebot annimmst."],
    ["Wann und wie bezahle ich?", "Nach Annahme des endgültigen Angebots und Eingabe deiner Lieferdaten. Auf der Bestellseite stehen der genaue Betrag, die Bankverbindung und der Verwendungszweck. Bitte überweise innerhalb von 2 Arbeitstagen."],
    ["Wann erhalte ich meinen Ring?", "Die Fertigungszeit steht im endgültigen Angebot. Die Fertigung beginnt nach Zahlungseingang; die Lieferdetails stimmen wir mit dir ab."],
    ["Keine E-Mail erhalten oder Hilfe nötig?", "Prüfe auch deinen Spam- und Werbeordner. Falls du die E-Mail nicht findest oder Hilfe benötigst, schreibe an die Adresse auf unserer Kontaktseite."]
  ]) : (hu ? [
    ['Melyik lehetőséget válasszam?', 'Ha egy képen láttad meg az álomgyűrűdet, válaszd a képfeltöltést. Ha te szeretnéd összeállítani a formát, a követ és a részleteket, használd a gyűrűtervezőt. A tervezőben készített gyűrűhöz nem kell külön képet feltöltened.'],
    ['Kell regisztrálnom?', 'Nem. Az ajánlatkérésnél add meg az elérhetőségedet, különösen a pontos e-mail-címedet. Ide érkezik a visszaigazolás és később az ajánlat privát linkje. A linket őrizd meg, és ne oszd meg másokkal.'],
    ['Mi történik az ajánlatkérés után?', 'Először automatikus e-mail igazolja, hogy megkaptuk a kérésedet. Ez még nem végleges ajánlat. Mi átnézzük a részleteket, és jóváhagyásunk után külön e-mailben küldjük el a látványtervet, az árat és a határidőt.'],
    ['Megnézhetem és módosíthatom a látványtervet?', 'Igen. A második e-mail privát linkjén megnyithatod a látványtervet, a 3D nézetet pedig forgathatod és nagyíthatod. Ha változtatnál, kérj módosítást az oldalon, mielőtt elfogadod az ajánlatot.'],
    ['Mikor és hogyan fizetek?', 'Csak a végleges ajánlat elfogadása és a szállítási adatok megadása után. A rendelési oldalon megtalálod a pontos összeget, a bankszámlaszámot és a közleménybe írandó rendelésazonosítót. Az átutalást 2 munkanapon belül kérjük.'],
    ['Mikor kapom meg a gyűrűmet?', 'Az elkészítési időt a végleges ajánlatban adjuk meg. A gyártás a fizetés beérkezése és az ötvösi ellenőrzés után indulhat; a szállítás részleteiről is tájékoztatunk.'],
    ['Nem érkezett meg az e-mail, vagy segítség kell?', 'Nézd meg a Spam és a Promóciók mappát is. Ha nem találod a levelet, vagy elakadtál, írj nekünk a Kapcsolat oldalon megadott e-mail-címre.']
  ] : [
    ['Which option should I choose?', 'Upload a photo if you have a reference picture. Use the ring designer to choose the shape, stone and details yourself. A ring made in the designer needs no separate photo upload.'],
    ['Do I need an account?', 'No. Enter your contact details and check your email address carefully. Your confirmation and private offer link arrive there. Keep the link safe and do not share it.'],
    ['What happens after I request a quote?', 'An automatic email confirms receipt. This is not your final offer. We review the details and, after our approval, send another email with the visual design, price and production time.'],
    ['Can I view the design and request changes?', 'Yes. Open the private link in your second email to view the design and rotate or zoom the 3D view. Request changes on that page before accepting the offer.'],
    ['When and how do I pay?', 'After accepting the final offer and entering delivery details. Your order page shows the exact amount, bank account and order reference. Please make the bank transfer within 2 working days.'],
    ['When will my ring arrive?', 'Your final offer specifies production time. Production starts after payment arrives, and we confirm delivery details with you.'],
    ['Missing an email or need help?', 'Check your Spam and Promotions folders. If you still cannot find the email or need help, use the email address on our Contact page.']
  ]);
  return <div className="page">
    <div className="page-head">
      <p className="eyebrow-gold">{LANG === 'de' ? ("VON DER IDEE ZU DEINEM RING") : (hu ? 'AZ ÖTLETTŐL A SAJÁT GYŰRŰDIG' : 'FROM IDEA TO YOUR OWN RING')}</p>
      <h1 className="h-display page-title">{LANG === 'de' ? ("So funktioniert es") : (hu ? 'Hogyan működik?' : 'How it works')}</h1>
      <div className="rule" />
    </div>
    <div className="wrap" style={{ paddingBottom: 50 }}><HomeSteps /></div>
    <Section style={{ padding: '20px 24px 80px' }}>
      <div className="wrap-n">
        <h2 className="h-display" style={{ fontSize: 27, marginBottom: 22 }}>{LANG === 'de' ? ("Häufige Fragen") : (hu ? 'Gyakori kérdések' : 'Frequently asked questions')}</h2>
        {faq.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
        <div className="home-paths-cta"><button className="btn btn-outline" onClick={() => navigate('contact')}>{LANG === 'de' ? ("Hilfe erhalten") : (hu ? 'Segítséget kérek' : 'Get help')}</button></div>
      </div>
    </Section>
    <Footer />
  </div>;
}

/* ═══════════ INSPIRÁCIÓ (Pinterest) ═══════════ */

const PIN_SEARCHES = {
  hu: [
    ['Klasszikus szoliter', 'szoliter eljegyzési gyűrű'],
    ['Ovális gyémánt', 'ovális eljegyzési gyűrű'],
    ['Vintage stílus', 'vintage eljegyzési gyűrű'],
    ['Rozéarany', 'rozéarany eljegyzési gyűrű'],
    ['Smaragdcsiszolás', 'smaragd csiszolású gyűrű'],
    ['Haló foglalat', 'haló eljegyzési gyűrű'],
    ['Minimalista', 'minimalista eljegyzési gyűrű'],
    ['Csepp forma', 'csepp alakú eljegyzési gyűrű'],
    ['Háromköves', 'háromköves eljegyzési gyűrű']
  ],
  en: [
    ['Classic solitaire', 'solitaire engagement ring'],
    ['Oval diamond', 'oval engagement ring'],
    ['Vintage style', 'vintage engagement ring'],
    ['Rose gold', 'rose gold engagement ring'],
    ['Emerald cut', 'emerald cut engagement ring'],
    ['Halo setting', 'halo engagement ring'],
    ['Minimalist', 'minimalist engagement ring'],
    ['Pear shape', 'pear shaped engagement ring'],
    ['Three stone', 'three stone engagement ring']
  ]
};

function InspirationPage() {
  const { t, lang, navigate, config, isAdmin } = useA();
  const list = PIN_SEARCHES[lang] || PIN_SEARCHES.hu;
  const board = config && config.pinterest
    ? (lang === 'en' ? config.pinterest.boardEn : config.pinterest.boardHu) : null;
  const boardRef = useRef(null);

  /* Pinterest beágyazó szkript — csak ha van megadva tábla */
  useEffect(() => {
    if (!board || !boardRef.current) return;
    const s = document.createElement('script');
    s.src = 'https://assets.pinterest.com/js/pinit.js';
    s.async = true; s.defer = true;
    document.body.appendChild(s);
    return () => { try { document.body.removeChild(s); } catch (e) {} };
  }, [board]);

  const pinUrl = q => 'https://www.pinterest.com/search/pins/?q=' + encodeURIComponent(q);

  return <div className="page">
    <div className="page-head">
      <p className="eyebrow-gold">{t('ins_eyebrow')}</p>
      <h1 className="h-display page-title">{t('ins_title')}</h1>
      <div className="rule" />
      <p className="page-lead">{t('ins_sub')}</p>
    </div>

    <div className="wrap" style={{ paddingBottom: 40 }}>
      <div className="tip-card">
        <span className="pin-badge"><Ico.pin s={15} /></span>
        <div>
          <strong>{t('ins_tip_t')}</strong>
          <p>{t('ins_tip_d')}</p>
        </div>
      </div>

      <div className="pin-grid">
        {list.map(([label, q]) => <a key={q} className="pin-card" href={pinUrl(q)} target="_blank" rel="noopener noreferrer">
          <span className="pin-ico"><Ico.pin s={16} /></span>
          <div>
            <strong>{label}</strong>
            <em>{t('ins_open')} ↗</em>
          </div>
        </a>)}
      </div>

      {board && <div style={{ marginTop: 50 }}>
        <h2 className="h-display" style={{ fontSize: 25, marginBottom: 18 }}>{t('ins_board')}</h2>
        <div ref={boardRef}>
          <a data-pin-do="embedBoard" data-pin-board-width="100%" data-pin-scale-height="380"
            data-pin-scale-width="80" href={board}>{t('ins_board')}</a>
        </div>
      </div>}

      {!isAdmin && <div style={{ textAlign: 'center', marginTop: 50 }}>
        <button className="btn btn-gold btn-lg" onClick={() => navigate('upload')}>
          <Ico.upload s={16} /> {t('hero_cta')}
        </button>
      </div>}
    </div>
    <Footer />
  </div>;
}

/* ═══════════ RÓLUNK ═══════════ */

function AboutPage() {
  const { t } = useA();
  return <div className="page">
    <div className="page-head">
      <p className="eyebrow-gold">{t('ab_title')}</p>
      <h1 className="h-display page-title" style={{ maxWidth: 760, margin: '14px auto 0' }}>{t('ab_lead')}</h1>
      <div className="rule" />
    </div>
    <Section>
      <div className="wrap-n value-grid">
        {[1, 2, 3, 4].map(i => <div key={i}>
          <h3 className="h-display">{t('ab_' + i + '_t')}</h3>
          <p>{t('ab_' + i + '_d')}</p>
        </div>)}
      </div>
    </Section>
    <Footer />
  </div>;
}

/* ═══════════ KAPCSOLAT ═══════════ */

function ContactPage() {
  const { t, config } = useA();
  const shop = (config && config.shop) || {};
  return <div className="page">
    <div className="page-head">
      <p className="eyebrow-gold">{t('ct_title')}</p>
      <h1 className="h-display page-title">{t('ct_title')}</h1>
      <div className="rule" />
    </div>
    <div className="wrap-n contact-grid" style={{ paddingBottom: 70 }}>
      <div className="panel soft-green">
        <h3 className="h-display">{t('ct_salon')}</h3>
        <p>{shop.address}<br />{t('ct_hours')}</p>
      </div>
      <div className="panel soft-gold">
        <h3 className="h-display"><Ico.mail s={16} /> E-mail</h3>
        <p>{shop.email}<br />{shop.phone}</p>
      </div>
    </div>
    <Footer />
  </div>;
}
/* ═══════════ JOGI OLDALAK ═══════════ */
/* A tartalom a public/legal.js fájlból jön (window.LEGAL), a
   {{company.name}} típusú jelölőket a /api/config adataiból töltjük ki. */

/** Egy jelölő feloldása: 'company.name' → a config megfelelő mezője. */
function resolveToken(token, config) {
  const parts = String(token).split('.');
  let v = config;
  for (const p of parts) {
    if (v === null || v === undefined) return null;
    v = v[p];
  }
  if (Array.isArray(v)) return v.join('–');          // productionDays: [10,14]
  if (typeof v === 'number') return String(v);
  return v ? String(v) : null;
}

/** Szöveg → React csomópontok: jelölők kitöltése, e-mail/URL linkelése. */
function legalText(str, config, t, keyBase) {
  const out = [];
  let k = 0;
  const pieces = String(str).split(/(\{\{[a-zA-Z0-9_.]+\}\})/g);

  for (const piece of pieces) {
    if (!piece) continue;
    const m = piece.match(/^\{\{([a-zA-Z0-9_.]+)\}\}$/);
    if (m) {
      const val = resolveToken(m[1], config);
      if (val) out.push(<span key={`${keyBase}-v${k++}`} className="legal-val">{val}</span>);
      else out.push(<mark key={`${keyBase}-m${k++}`} className="legal-missing" title={m[1]}>[{t('lg_missing')}: {m[1]}]</mark>);
      continue;
    }
    /* e-mail címek és linkek kattinthatóvá tétele */
    const sub = piece.split(/(https?:\/\/[^\s,;)]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g);
    for (const s of sub) {
      if (!s) continue;
      if (/^https?:\/\//.test(s)) {
        out.push(<a key={`${keyBase}-a${k++}`} href={s} target="_blank" rel="noopener noreferrer" className="legal-link">{s}</a>);
      } else if (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(s)) {
        out.push(<a key={`${keyBase}-e${k++}`} href={'mailto:' + s} className="legal-link">{s}</a>);
      } else {
        out.push(<React.Fragment key={`${keyBase}-t${k++}`}>{s}</React.Fragment>);
      }
    }
  }
  return out;
}

/** Egy tartalmi blokk kirajzolása (bekezdés / lista / táblázat / kiemelés). */
function LegalBlock({ block, config, t, id }) {
  if (typeof block === 'string') {
    return <p className="legal-p">{legalText(block, config, t, id)}</p>;
  }
  if (Array.isArray(block)) {
    return <ul className="legal-list">
      {block.map((li, i) => <li key={i}>{legalText(li, config, t, `${id}-${i}`)}</li>)}
    </ul>;
  }
  if (block && block.note) {
    return <div className="legal-note">{legalText(block.note, config, t, id)}</div>;
  }
  if (block && block.t) {
    return <div className="legal-table-wrap">
      <table className="legal-table"><tbody>
        {block.t.map((row, i) => <tr key={i}>
          <th>{row[0]}</th>
          <td>{legalText(row[1], config, t, `${id}-${i}`)}</td>
        </tr>)}
      </tbody></table>
    </div>;
  }
  return null;
}

function LegalPage({ doc }) {
  const { t, lang, config, navigate } = useA();
  const data = (window.LEGAL && window.LEGAL[lang] && window.LEGAL[lang][doc])
    || (window.LEGAL && window.LEGAL.hu && window.LEGAL.hu[doc])
    || null;

  useEffect(() => {
    if (data) document.title = `${data.title} — BRIGHTAL`;
    return () => { document.title = 'BRIGHTAL — costum ring webshop'; };
  }, [data, lang]);

  if (!data) return <div className="page">
    <div className="page-head">
      <h1 className="h-display page-title">{t('lg_unavailable')}</h1>
      <div className="btn-row"><button className="btn btn-outline" onClick={() => navigate('home')}>{t('nf_home')}</button></div>
    </div>
    <Footer />
  </div>;

  const effective = (config && config.company && config.company.legalEffectiveFrom) || null;

  return <div className="page legal-page">
    <div className="page-head">
      <p className="eyebrow-gold">{t('lg_legal')}</p>
      <h1 className="h-display page-title">{data.title}</h1>
      <div className="rule" />
      <p className="page-lead">{data.lead}</p>
      {effective && <p className="legal-effective">{t('lg_effective')}: {effective}</p>}
    </div>

    <div className="wrap-n legal-body">
      {/* tartalomjegyzék */}
      <nav className="legal-toc">
        <h4>{t('lg_toc')}</h4>
        <ol>
          {data.sections.map((s, i) =>
            <li key={i}><a href={'#sec-' + i}>{s.h}</a></li>)}
        </ol>
      </nav>

      {data.sections.map((s, i) => <section key={i} id={'sec-' + i} className="legal-section">
        <h2 className="h-display">{s.h}</h2>
        {s.b.map((block, j) =>
          <LegalBlock key={j} block={block} config={config} t={t} id={`${i}-${j}`} />)}
      </section>)}

      <div className="legal-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => window.print()}>{t('lg_print')}</button>
        <LegalNav current={doc} />
      </div>
    </div>
    <Footer />
  </div>;
}

/** Átlépés a többi jogi oldalra. */
function LegalNav({ current }) {
  const { t, navigate } = useA();
  const docs = [
    ['terms', 'lg_terms_long'], ['privacy', 'lg_privacy_long'],
    ['impressum', 'lg_impressum'], ['refund', 'lg_refund_long'], ['cookies', 'lg_cookies']
  ];
  return <div className="legal-nav">
    {docs.filter(d => d[0] !== current).map(d =>
      <button key={d[0]} className="btn btn-ghost btn-sm" onClick={() => navigate(d[0])}>{t(d[1])}</button>)}
  </div>;
}

/* ═══════════ 404 ═══════════ */

function NotFoundPage() {
  const { t, navigate, isAdmin } = useA();
  return <div className="page">
    <div className="notfound">
      <span className="nf-gem"><Ico.gem s={52} /></span>
      <p className="eyebrow-gold" style={{ marginTop: 26 }}>{t('nf_code')}</p>
      <h1 className="h-display page-title">{t('nf_title')}</h1>
      <div className="rule" />
      <p className="page-lead">{t('nf_sub')}</p>
      <div className="btn-row">
        <button className="btn btn-dark btn-lg" onClick={() => navigate('home')}>{t('nf_home')}</button>
        {!isAdmin && <button className="btn btn-outline btn-lg" onClick={() => navigate('upload')}>{t('nf_upload')}</button>}
      </div>
    </div>
    <Footer />
  </div>;
}

/* ═══════════ COOKIE SÁV ═══════════ */

function CookieBanner() {
  const { t, consent, setConsent, navigate, toast, config } = useA();
  if (consent) return null;
  /* Ha nincs Pixel beállítva, nincs mit engedélyezni — de a
     tájékoztatás akkor is kötelező, ezért a sáv megjelenik. */
  const hasPixel = !!(config && config.barion && config.barion.pixelId);

  const choose = v => {
    setConsent(v);
    /* Ha a Pixel már betöltött, azt szkripttel nem lehet visszavonni —
       a hozzájárulás visszavonásakor ezért újratöltjük az oldalt. */
    if (v === 'necessary' && window.__barionPixelLoaded) { location.reload(); return; }
    toast(t('ck_saved'));
  };

  return <div className="cookie-bar" role="dialog" aria-live="polite" aria-label={t('ck_title')}>
    <div className="cookie-inner">
      <div className="cookie-text">
        <strong>{t('ck_title')}</strong>
        <p>{t('ck_text')}</p>
      </div>
      <div className="cookie-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('cookies')}>{t('ck_more')}</button>
        <button className="btn btn-ghost btn-sm" onClick={() => choose('necessary')}>{t('ck_reject')}</button>
        <button className="btn btn-gold btn-sm" onClick={() => choose(hasPixel ? 'all' : 'necessary')}>{t('ck_accept')}</button>
      </div>
    </div>
  </div>;
}

/* ═══════════ FELTÖLTÉS ═══════════ */

function readRingDraft() {
  if (window.brightalRingDraft) return window.brightalRingDraft;
  try {
    const d = JSON.parse(sessionStorage.getItem('brightal-quote-v1') || 'null');
    if (d && typeof d.preview === 'string' && d.preview.startsWith('data:image/png;base64,') && d.preview.length < 8000000 && d.design && typeof d.note === 'string') {
      d.file = new File([Uint8Array.from(atob(d.preview.split(',')[1]), c => c.charCodeAt(0))], 'brightal-ring-design.png', { type: 'image/png' });
      window.brightalRingDraft = d;
      return d;
    }
  } catch (e) {}
  return null;
}

function UploadPage() { return <EnquiryForm key="photo"/>; }
function DesignerQuotePage() { return <EnquiryForm key="design" designer/>; }
function EnquiryForm({designer = false}) {
  const [draft] = useState(() => designer ? readRingDraft() : null);
  const { t, te, user, setAuthModal, config, toast, navigate, lang, isAdmin } = useA();
  const [files, setFiles] = useState(() => draft ? [draft.file] : []);
  const [previews, setPreviews] = useState(() => draft ? [URL.createObjectURL(draft.file)] : []);
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const [errors, setErrors] = useState({});
  const inputRef = useRef(null);

  const [f, setF] = useState({
    name: '', email: '', phone: '',
    metal: draft?.metal || '', ringSize: draft?.design.size || '', budget: '', deadline: '', engraving: draft?.design.engraving || '', note: draft?.note || '',
    acceptTerms: false
  });

  const up = (config && config.upload) || { maxMb: 8, maxFiles: 4, allowed: [] };

  useEffect(() => {
    if (!user) return;
    setF(p => ({ ...p, name: p.name || user.name || '', email: p.email || user.email || '', phone: p.phone || user.phone || '' }));
  }, [user]);

  /* előnézetek felszabadítása */
  useEffect(() => () => previews.forEach(u => URL.revokeObjectURL(u)), [previews]);

  const addFiles = list => {
    const incoming = Array.from(list || []);
    const ok = [];
    for (const file of incoming) {
      if (!up.allowed.includes(file.type)) { toast(te('UNSUPPORTED_FILE_TYPE'), 'err'); continue; }
      if (file.size > up.maxMb * 1024 * 1024) { toast(te('FILE_TOO_LARGE'), 'err'); continue; }
      ok.push(file);
    }
    const merged = [...files, ...ok].slice(0, up.maxFiles);
    setFiles(merged);
    previews.forEach(u => URL.revokeObjectURL(u));
    setPreviews(merged.map(x => URL.createObjectURL(x)));
    setErrors(e => ({ ...e, photos: null }));
  };

  const removeFile = i => {
    const merged = files.filter((_, j) => j !== i);
    setFiles(merged);
    previews.forEach(u => URL.revokeObjectURL(u));
    setPreviews(merged.map(x => URL.createObjectURL(x)));
  };

  const set = (k, v) => { setF(p => ({ ...p, [k]: v })); setErrors(e => ({ ...e, [k]: null })); };

  const validate = () => {
    const e = {};
    if (!files.length) e.photos = te('NO_PHOTO');
    if (!/^[+()\d\s-]{7,40}$/.test(f.phone)) e.phone = customerText("Adj meg érvényes telefonszámot.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = te('INVALID_EMAIL');
    if (!f.acceptTerms) e.acceptTerms = te('TERMS_REQUIRED');
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = async () => {
    if (!validate()) return;
    setBusy(true);
    try {
      const fd = new FormData();
      files.forEach(file => fd.append('photos', file));
      Object.entries(f).forEach(([k, v]) => fd.append(k, typeof v === 'boolean' ? String(v) : v));
      fd.append('lang', lang);
      if (draft) fd.append('ringDesign', JSON.stringify({version:3, design:draft.design, name:draft.name || ''}));
      const d = await api('/requests', { method: 'POST', body: fd });
      setDone(d.request);
      if (designer) { window.brightalRingDraft = null; try { sessionStorage.removeItem('brightal-quote-v1'); } catch (e) {} }
      setFiles([]); setPreviews([]);
      window.scrollTo(0, 0);
    } catch (e) { toast(te(e.code), 'err'); }
    setBusy(false);
  };

  /* --- admin nem rendelhet --- */
  if (isAdmin) return <div className="page">
    <div className="wrap-s" style={{ textAlign: 'center', padding: '40px 0 80px' }}>
      <p className="lead-sm">{te('ADMIN_CANNOT_ORDER')}</p>
      <button className="btn btn-dark" onClick={() => navigate('admin')}>{t('nav_admin')}</button>
    </div>
    <Footer />
  </div>;

  /* --- siker --- */
  if (done) {
    return <div className="page">
      <div className="wrap-s" style={{ paddingBottom: 70 }}>
        <div className="panel success-panel">
          <div className="success-ring"><Ico.check s={26} /></div>
          <h1 className="h-display" style={{ fontSize: 30, marginBottom: 12 }}>{t('ok_title')}</h1>
          <p className="lead-sm">{LANG === 'de' ? (`Deine Angebotsanfrage wurde gespeichert. Bestätigung an: ${f.email}. Wir melden uns innerhalb von 48 Stunden.`) : (lang==='en' ? `Your quote request has been saved. Confirmation email: ${f.email}. We will respond within 48 hours.` : `Az ajánlatkérésedet rögzítettük. Visszaigazolás címzettje: ${f.email}. 48 órán belül visszajelzünk.`)}</p>
          <div className="ref-box">
            <span>{t('ok_ref')}</span>
            <strong>{done.requestNumber}</strong>
          </div>
          <p className="lead-sm">{customerText("Ez még nem megrendelés, most nem kell fizetned. Az első e-mail a kérés beérkezését igazolja. Ellenőrzésünk és az esetleges egyeztetés után a második e-mailben küldjük a látványtervet, a végleges árat és a határidőt. A privát linken átnézheted az ajánlatot, módosítást kérhetsz vagy megrendelheted a gyűrűt.")}</p>
          <p>{customerText("Nézd meg a Spam és a Promóciók mappát is. Ha elírtad az e-mail-címedet, vagy nem találod a levelet, keress minket az alábbi elérhetőségen, és add meg az azonosítót. Ne küldd be újra ugyanazt a kérést.")}</p><OrderContact/>
          <div className="btn-row">
            <button className="btn btn-ghost" onClick={() => { if (designer) { navigate('builder'); return; } setDone(null); setF(p => ({ ...p, note: '', engraving: '' })); }}>
              {t('ok_another')}
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>;
  }

  if (designer && !draft) return <div className="page"><div className="wrap-n"><h1 className="h-display">{customerText("Először tervezd meg a gyűrűdet")}</h1><p>{customerText("Az ajánlatkéréshez a gyűrűtervező utolsó lépéséből érkezhetsz ide.")}</p><button className="btn btn-dark" onClick={()=>navigate('builder')}>{customerText("Gyűrűtervező megnyitása")}</button></div><Footer/></div>;
  /* --- űrlap --- */
  return <div className="page">
    <div className="page-head">
      <p className="eyebrow-gold">{designer ? customerText("BRIGHTAL · GYŰRŰTERVEZŐ") : t('up_eyebrow')}</p>
      <h1 className="h-display page-title">{designer ? (LANG === 'de' ? ("Angebot für deinen Ringentwurf") : (lang==='en'?'Quote for your ring design':'Ajánlatkérés a saját gyűrűtervedre')) : t('up_title')}</h1>
      <div className="rule" />
      <p className="page-lead">{designer ? (LANG === 'de' ? ("Dein Entwurf wird automatisch angehängt. Gib deine Kontaktdaten ein, um ein persönliches Angebot anzufragen.") : (lang==='en'?'Your design is attached automatically. Enter your contact details to request a personal quote.':'A megtervezett gyűrűdet automatikusan csatoljuk. Add meg az elérhetőségeidet, és személyre szabott ajánlatot küldünk.')) : t('up_sub')}</p>
    </div>

    <div className="wrap-n" style={{ paddingBottom: 80 }}>
      <aside className="note-box"><h2>{LANG === 'de' ? ("Du fragst ein Angebot an") : (lang==='en'?'You are requesting a quote':'Most csak ajánlatot kérsz')}</h2><p>{LANG === 'de' ? ("Jetzt sind weder Registrierung noch Zahlung nötig. Wir bestätigen den Eingang per E-Mail und senden den geprüften Entwurf und das endgültige Angebot gesondert. Vor der Bestellung kannst du Änderungen anfragen. Bezahlt wird per Überweisung nach Annahme des Angebots.") : (lang==='en'?'No registration or payment is needed now. We confirm receipt by email, then send the reviewed design and final offer separately. You can request changes before ordering. Payment is by bank transfer after you accept the offer.':'Nem kell regisztrálnod, és most nincs fizetési kötelezettséged. E-mailben visszaigazoljuk a kérést, majd ellenőrzésünk után külön küldjük a látványtervet és a végleges ajánlatot. Megrendelés előtt módosítást is kérhetsz. Fizetni az elfogadott ajánlat alapján, banki átutalással lehet.')}</p><p>{LANG === 'de' ? ("Mit * markierte Felder sind Pflichtfelder. Prüfe deine E-Mail-Adresse: Dorthin senden wir alle Informationen und deinen privaten Bestelllink.") : (lang==='en'?'Fields marked * are required. Check your email carefully: all updates and your private order link go there.':'A *-gal jelölt mezők kötelezők. Ellenőrizd az e-mail-címedet: ide érkezik minden visszajelzés és a rendelés privát linkje.')}</p></aside>
      {designer && draft && <div className="panel form-panel"><h2 className="h-display">{draft.name || customerText("Saját gyűrűterved")}</h2><img src={draft.preview} alt={customerText("Saját gyűrűterv")} style={{width:'100%',maxHeight:420,objectFit:'contain'}}/><button type="button" className="btn btn-outline" onClick={()=>navigate('builder')}>Terv szerkesztése</button></div>}
      {!designer && <>
      {/* dropzone */}
      <div className={'dropzone' + (drag ? ' over' : '') + (errors.photos ? ' err' : '')}
        onDragOver={e => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={e => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current && inputRef.current.click()}>
        <span className="drop-ico"><Ico.upload s={26} /></span>
        <p className="drop-main">{t('up_drop')}</p>
        <p className="drop-sub">{t('up_formats', { mb: up.maxMb, n: up.maxFiles })}</p>
        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden
          onChange={e => { addFiles(e.target.files); e.target.value = ''; }} />
      </div>
      {errors.photos && <div className="err-msg" style={{ marginTop: -10, marginBottom: 14 }}>{errors.photos}</div>}

      {!!previews.length && <div className="thumb-grid">
        {previews.map((src, i) => <div className="thumb-item" key={i}>
          <img src={src} alt="" />
          <button onClick={e => { e.stopPropagation(); removeFile(i); }} aria-label={t('up_remove')}><Ico.close s={13} /></button>
        </div>)}
        <div className="thumb-count">{files.length} / {up.maxFiles} {t('up_selected')}</div>
      </div>}

      </>}
      {/* részletek */}
      <div className="panel form-panel">
        <h3 className="h-display">{t('up_details')}</h3>
        {draft && <p className="hint">{LANG === 'de' ? ("Metall, Größe und Gravur werden aus deinem gespeicherten Entwurf übernommen. Ändere sie bei Bedarf vor dem Absenden im Designer.") : (lang === 'en' ? 'Metal, size and engraving come from your saved design. Change them in the designer before submitting.' : 'A fém, a méret és a gravírozás a tervedből származik. Módosításukhoz térj vissza a gyűrűtervezőbe.')} <button type="button" className="btn btn-ghost btn-sm" onClick={()=>navigate('builder')}>{LANG === 'de' ? ("Entwurf bearbeiten") : (lang === 'en' ? 'Edit design' : 'Terv szerkesztése')}</button></p>}
        <div className="grid-2-gap">
          <Field label={t('up_metal')}>
            <input className="input" readOnly={!!draft} value={f.metal} onChange={e => set('metal', e.target.value)} placeholder={t('up_metal_ph')} />
          </Field>
          <Field label={t('up_size')}>
            <input className="input" readOnly={!!draft} value={f.ringSize} onChange={e => set('ringSize', e.target.value)} placeholder={t('up_size_ph')} />
          </Field>
          <Field label={t('up_budget')}>
            <input className="input" value={f.budget} onChange={e => set('budget', e.target.value)} placeholder={t('up_budget_ph')} />
          </Field>
          <Field label={t('up_deadline')}>
            <input className="input" value={f.deadline} onChange={e => set('deadline', e.target.value)} placeholder={t('up_deadline_ph')} />
          </Field>
        </div>
        <Field label={t('up_engraving')}>
          <input className="input" maxLength={40} readOnly={!!draft} value={f.engraving} onChange={e => set('engraving', e.target.value)} placeholder={t('up_engraving_ph')} />
        </Field>
        <Field label={t('up_note')}>
          <textarea className="textarea" rows={3} maxLength={1000} value={f.note}
            onChange={e => set('note', e.target.value)} placeholder={t('up_note_ph')} />
        </Field>
      </div>

      {/* kapcsolat */}
      <div className="panel form-panel">
        <h3 className="h-display">{t('up_contact')}</h3>
        <div className="grid-2-gap">
          <Field label={t('up_name') + customerText(" (nem kötelező)")} error={errors.name}>
            <input className={'input' + (errors.name ? ' err' : '')} value={f.name} onChange={e => set('name', e.target.value)} />
          </Field>
          <Field label={t('up_phone') + ' *'} error={errors.phone}>
            <input type="tel" className="input" value={f.phone} onChange={e => set('phone', e.target.value)} />
          </Field>
        </div>
        <Field label={t('up_email') + ' *'} error={errors.email}>
          <input className={'input' + (errors.email ? ' err' : '')} type="email" value={f.email} onChange={e => set('email', e.target.value)} />
        </Field>

        <label className="checkline">
          <input type="checkbox" checked={f.acceptTerms} onChange={e => set('acceptTerms', e.target.checked)} />
          <span>
            {customerText("Megismertem az adatkezelési tájékoztatót. Az igény elküldése nem végleges megrendelés. *")}
            {' '}
            <a className="legal-link" onClick={e => { e.preventDefault(); navigate('terms'); }} href={pathFor('terms')}>{t('lg_terms_long')}</a>
            {' · '}
            <a className="legal-link" onClick={e => { e.preventDefault(); navigate('privacy'); }} href={pathFor('privacy')}>{t('lg_privacy_long')}</a>
            {' · '}
            <a className="legal-link" onClick={e => { e.preventDefault(); navigate('refund'); }} href={pathFor('refund')}>{t('lg_refund_long')}</a>
          </span>
        </label>
        {/* Az elállási jog kizárására a jogszabály kifejezett tájékoztatást ír elő. */}
        <p className="legal-inline-note">{customerText("A végleges látványtervet, árat és ÁSZF-et az ajánlat megérkezése után külön hagyod jóvá.")}</p>
        {errors.acceptTerms && <div className="err-msg">{errors.acceptTerms}</div>}

        <button className="btn btn-gold btn-block btn-lg" style={{ marginTop: 18 }} disabled={busy} onClick={submit}>
          {busy ? <><Spinner size={15} /> {t('up_sending')}</> : <><Ico.upload s={15} /> {designer ? (LANG === 'de' ? ("Angebot anfragen") : (lang==='en'?'Send quote request':'Ajánlatkérés elküldése')) : t('up_submit')}</>}
        </button>
        <p className="fine-print"><Ico.lock s={11} /> {t('ab_4_d')}</p>
      </div>
    </div>
    <Footer />
  </div>;
}

/* ═══════════ RENDELÉSEIM ═══════════ */

function BankTransfer({req}) {
  const {lang,toast}=useA(); const bank=req.bankTransfer;
  const copy=async(value)=>{try{await navigator.clipboard.writeText(String(value));toast(LANG === 'de' ? ("Kopiert.") : (lang==='en'?'Copied.':'Másolva.'));}catch{toast(LANG === 'de' ? ("Markiere und kopiere den Wert manuell.") : (lang==='en'?'Select and copy the value manually.':'Jelöld ki és másold ki kézzel az adatot.'),'err');}};
  if(!bank)return null;
  return <section className="bank-transfer note-box"><h3>{LANG === 'de' ? ("Banküberweisung") : (lang==='en'?'Bank transfer':'Banki átutalás')}</h3><dl className="kv">{[[LANG === 'de' ? ("Empfänger") : (lang==='en'?'Beneficiary':'Kedvezményezett'),bank.beneficiary],['Bank',bank.bank],[LANG === 'de' ? ("Kontonummer") : (lang==='en'?'Account number':'Számlaszám'),bank.account],[LANG === 'de' ? ("Bestellnummer") : (lang==='en'?'Reference':'Közlemény'),bank.reference],[LANG === 'de' ? ("Betrag") : (lang==='en'?'Amount':'Összeg'),money(bank.amount)]].map(([key,value])=><React.Fragment key={key}><dt>{key}</dt><dd>{value}{bank.configured&&<button type="button" className="btn btn-ghost btn-sm" aria-label={(LANG === 'de' ? ("Kopieren: ") : (lang==='en'?'Copy: ':'Másolás: '))+key} onClick={()=>copy(key===(LANG === 'de' ? ("Betrag") : (lang==='en'?'Amount':'Összeg'))?bank.amount:value)}>{LANG === 'de' ? ("Kopieren") : (lang==='en'?'Copy':'Másolás')}</button>}</dd></React.Fragment>)}</dl><p>{bank.dueAt && !req.paidAt && <>{customerText("Fizetési határidő:")} <strong>{fmtDate(bank.dueAt)}</strong> {customerText("(2 munkanap).")} </>}{LANG === 'de' ? ("Gib als Verwendungszweck die genaue Bestellnummer an. Die Fertigungszeit beginnt mit dem Zahlungseingang.") : (lang==='en'?'Use the exact order number as the payment reference. Production time starts when the transfer arrives.':'A közleménybe pontosan a rendelésazonosítót írd. Az elkészítési idő az átutalás beérkezésétől indul.')}</p>{!bank.configured&&<p role="status">{LANG === 'de' ? ("Die Bankverbindung wird noch ergänzt. Bitte warte mit der Überweisung auf die endgültige Kontonummer.") : (lang==='en'?'Bank details are being completed. Please wait for the final account number before paying.':'A számlaszám kitöltés alatt áll. A végleges számlaszám megadásáig ne indíts átutalást.')}</p>}</section>;
}
function OrderCad({req}) {
  const [job,setJob]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[styles,setStyles]=useState([]);
  useEffect(()=>{api('/admin/cad/schema').then(s=>setStyles(s.styles)).catch(()=>{});},[]);
  useEffect(()=>{if(!job||!['queued','running'].includes(job.status))return;const timer=setInterval(()=>api('/admin/cad/jobs/'+job.id).then(setJob).catch(()=>setError('Az export állapota nem tölthető be.')),2000);return()=>clearInterval(timer);},[job?.id,job?.status]);
  const create=async mode=>{setBusy(true);setError('');try{setJob(await api('/admin/cad/'+(mode==='mesh'?'mesh-jobs':'jobs'),{method:'POST',body:{requestId:req.id,name:req.requestNumber}}));}catch(e){setError(e.code==='CAD_CUSTOM_SPACING_REQUIRES_MESH'?'Az egyedi kőtávolságokat a teljes 3D export őrzi meg. Válaszd a Teljes 3D fájl vagy az STL export lehetőséget; a parametrikus STEP külön ötvösi előkészítést igényel.':e.message);}finally{setBusy(false);}};
  const download=async format=>{try{const r=await api('/admin/cad/jobs/'+job.id+'/download',{method:'POST',body:{format}});location.href=r.url;}catch(e){setError(e.code==='CAD_CUSTOM_SPACING_REQUIRES_MESH'?'Az egyedi kőtávolságokat a teljes 3D export őrzi meg. Válaszd a Teljes 3D fájl vagy az STL export lehetőséget; a parametrikus STEP külön ötvösi előkészítést igényel.':e.message);}};
  return <div><div className="btn-row"><a className="btn btn-dark btn-sm" href={`/api/admin/requests/${encodeURIComponent(req.requestNumber)}/design.zip`} download>Teljes 3D/CAD csomag letöltése (ZIP: STL, OBJ, műhelylap)</a><button className="btn btn-outline btn-sm" disabled={busy||['queued','running'].includes(job?.status)} onClick={()=>create('mesh')}>3D CAD letöltése · export előkészítése</button>{styles.includes(req.design.config.style)&&<button className="btn btn-outline btn-sm" disabled={busy||['queued','running'].includes(job?.status)} onClick={()=>create('cad')}>Parametrikus STEP előkészítése</button>}</div>{job&&<p role="status">{({queued:'Export várakozik…',running:'3D export készül…',ready:'A teljes 3D fájl letölthető.',failed:'Az export nem készült el: '})[job.status]} {job.error}</p>}{job?.status==='ready'&&<div className="btn-row">{job.formats?.map(format=><button className="btn btn-dark btn-sm" key={format} onClick={()=>download(format)}>{format.toUpperCase()} letöltése</button>)}</div>}{error&&<p role="alert">{error}</p>}</div>;
}
function GuestVisual({src,token}){
 const [url,setUrl]=useState('');
 useEffect(()=>{let live=true,obj='';fetch(src,{headers:{Authorization:'Bearer '+token}}).then(r=>{if(!r.ok)throw Error();return r.blob();}).then(b=>{obj=URL.createObjectURL(b);if(live)setUrl(obj);}).catch(()=>{});return()=>{live=false;if(obj)URL.revokeObjectURL(obj);};},[src,token]);
 return url?<img className="order-final-preview" src={url} alt="Látványterv"/>:null;
}
function VisualUpload({req,onChanged}){
 const {toast,te}=useA();
 const [busy,setBusy]=useState(false);
 const upload=async file=>{if(!file)return;setBusy(true);try{const fd=new FormData();fd.append('visual',file);const d=await api(`/admin/requests/${encodeURIComponent(req.requestNumber)}/visual`,{method:'POST',body:fd});onChanged(d.request);toast('Látványterv feltöltve.');}catch(e){toast(te(e.code),'err');}setBusy(false);};
 const uploadModel=async file=>{if(!file)return;setBusy(true);try{const fd=new FormData();fd.append('model',file);const d=await api(`/admin/requests/${encodeURIComponent(req.requestNumber)}/photo-model`,{method:'POST',body:fd});onChanged(d.request);toast('Forgatható 3D terv feltöltve.');}catch(e){toast(te(e.code),'err');}setBusy(false);};
 return <div className="note-box" style={{marginBottom:20}}>
  <h4>Látványterv a vásárlónak</h4>
  <p>Képfeltöltéssel érkezett rendelés. Jóváhagyás előtt töltsd fel a látványtervet: jóváhagyáskor ez kerül a második e-mailbe és a vásárló privát rendelési oldalára.</p>
  <p className="mono-sm dim">Formátum: animált GIF (ajánlott, mint a gyűrűtervezőé: 480×400 px), PNG, JPG vagy WebP · legfeljebb 10 MB.</p>
  {req.visual&&<p><a href={req.visual.url} target="_blank" rel="noopener noreferrer"><img src={req.visual.url} alt="Feltöltött látványterv" style={{maxWidth:'100%',maxHeight:320}}/></a><br/><small>{req.visual.name} · {fmtDate(req.visual.uploadedAt)}</small></p>}
  {!req.acceptance&&<label className="btn btn-outline btn-sm" style={{cursor:busy?'wait':'pointer'}}>{busy?<Spinner size={14}/>:req.visual?'Látványterv cseréje':'Látványterv feltöltése'}<input type="file" hidden accept="image/gif,image/png,image/jpeg,image/webp" disabled={busy} onChange={e=>{upload(e.target.files[0]);e.target.value='';}}/></label>}
  <h4>Forgatható 3D terv</h4><p>A GIF az e-mailbe kerül; a szabadon forgatható nézethez külön 3D terv kell. Töltsd fel a fotó alapján elkészített BRIGHTAL-tervfájlt (JSON, legfeljebb 20 KB). A GIF és a 3D terv ugyanazt a gyűrűt mutassa. Csere esetén újra jóvá kell hagyni az ajánlatot.</p>
  {req.photoDesign&&<p>Feltöltve: {req.photoDesign.name||'Műhelyterv'} · {req.photoDesign.sha256.slice(0,12)}</p>}
  {req.photoDesign&&<p><a className="btn btn-dark btn-sm" href={`/api/admin/requests/${encodeURIComponent(req.requestNumber)}/design.zip`} download>Teljes 3D/CAD csomag letöltése (ZIP: STL, OBJ, műhelylap)</a></p>}
  {!req.acceptance&&<label className="btn btn-outline btn-sm">{req.photoDesign?'3D terv cseréje':'3D terv feltöltése'}<input type="file" hidden accept=".json,application/json" disabled={busy} onChange={e=>{uploadModel(e.target.files[0]);e.target.value='';}}/></label>}
 </div>;
}
function OrderingPage(){ return <HowPage/>; }

function OrderCard({ req, onPay, onRevise, paying }) {
  const [approval,setApproval]=useState({});
  const [revision,setRevision]=useState('');
  const { t, config, lang } = useA();
  useEffect(()=>setApproval({}),[req.finalOffer?.digest]);
  const needsApproval=req.source!=='diamond';
  const approved=['designApproved','priceAccepted','termsAccepted','privacyRead','withdrawalAcknowledged','paymentObligation'].every(k=>approval[k]===true)&&['name','country','zip','city','street'].every(k=>String(approval.billing?.[k]||'').trim().length>=2)&&String(approval.shippingAddress||'').trim().length>=10;
  const days = req.productionDays || [];
  const h = (config && config.shop && config.shop.reviewHours) || 1;

  const desc = {
    submitted: t('ord_waiting_d', { h }),
    approved: t('ord_approved_d'),
    rejected: t('ord_rejected_d'),
    paid: t('ord_paid_d'),
    in_production: t('ord_production_d', { a: days[0], b: days[1] }),
    completed: t('ord_completed_d'),
    canceled: ''
  }[req.status];

  return <div className="panel order-card">
    <div className="order-head">
      <div>
        <p className="mono-sm">{t('ord_ref')}: <strong>{req.requestNumber}</strong></p>
        <p className="mono-sm dim">{t('ord_submitted')}: {fmtDate(req.createdAt)}</p>
      </div>
      <StatusBadge status={req.status} />
    </div>

    {!!req.images.length && <div className="order-thumbs">
      {req.images.map((im, i) => <a key={i} href={im.url} target="_blank" rel="noopener noreferrer">
        <img src={im.url} alt={im.name} loading="lazy" />
      </a>)}
    </div>}

    <p className="order-desc">{desc}</p><p style={{whiteSpace:'pre-wrap'}}>{req.productSummary}</p>
    {req.productionDays && <div className="note-box"><strong>{LANG === 'de' ? ("Fertigungszeit") : (lang==='en'?'Production time':'Elkészülési idő')}: {req.productionDays.join('–')} {LANG === 'de' ? ("Arbeitstage nach Zahlungseingang") : (lang==='en'?'working days after payment arrives':'munkanap az átutalás beérkezésétől')}</strong></div>}
    {req.status==='approved' && <BankTransfer req={req}/>}


    {req.adminNote && <div className="note-box">
      <span>{t('ord_note')}</span>
      <p>{req.adminNote}</p>
    </div>}

    {req.finalOffer&&<div className="final-offer">
      <h3>{LANG === 'de' ? ("Endgültiger Entwurf und Angebot") : (lang==='en'?'Final design and offer':'Végleges látványterv és ajánlat')}</h3>
      <img src={req.finalOffer.previewUrl} alt={LANG === 'de' ? ("Endgültiger Entwurf") : (lang==='en'?'Final design':'Végleges látványterv')} style={{maxWidth:'100%',maxHeight:360}}/>
      <p style={{whiteSpace:'pre-wrap'}}>{req.finalOffer.specification}</p>
      <dl className="kv">{[['Ékszer ára',money(req.finalOffer.productPrice)],['Szállítási díj',money(req.finalOffer.shippingFee)],['Gyártási idő',req.finalOffer.productionTime],['Átadás / feladás',req.finalOffer.deliveryTime],['Szállítás módja',req.finalOffer.shippingMethod],['Fizetési feltételek',req.finalOffer.paymentTerms],['Ajánlat érvényessége',fmtDate(req.finalOffer.validUntil)]].map(([k,v])=><React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>
      {!req.acceptance&&req.payable&&<details><summary>{LANG === 'de' ? ("Änderung vor der Freigabe anfragen") : (lang==='en'?'Request a correction before approval':'Módosítást kérek a jóváhagyás előtt')}</summary><label className="field">{LANG === 'de' ? ("Gewünschte Änderungen") : (lang==='en'?'Requested changes':'Kért módosítások')}<textarea className="input" maxLength={2000} value={revision} onChange={e=>setRevision(e.target.value)}/></label><button className="btn btn-outline" disabled={revision.trim().length<3||paying} onClick={()=>onRevise(req,revision)}>{LANG === 'de' ? ("Änderungsanfrage senden") : (lang==='en'?'Send correction request':'Módosítási kérés elküldése')}</button></details>}
      {req.payable&&!req.acceptance&&<>
        <fieldset><legend>{LANG === 'de' ? ("Rechnungsdaten") : (lang==='en'?'Billing details':'Számlázási adatok')}</legend>{[['name','Név','Name'],['country','Ország','Country'],['zip','Irányítószám','Postal code'],['city','Település','City'],['street','Utca, házszám','Street and house number']].map(([key,hu,en])=><label className="field" key={key}>{lang==='de'?(BRIGHTAL_DE[en]||en):lang==='en'?en:hu}<input className="input" maxLength={250} value={approval.billing?.[key]||''} onChange={e=>setApproval(a=>({...a,billing:{...a.billing,[key]:e.target.value}}))}/></label>)}</fieldset>
        <label className="field">{LANG === 'de' ? ("Empfänger und vollständige Lieferadresse") : (lang==='en'?'Recipient and complete delivery address':'Címzett és teljes szállítási cím')}<textarea className="input" maxLength={1000} value={approval.shippingAddress||''} onChange={e=>setApproval(a=>({...a,shippingAddress:e.target.value}))}/></label>
        {[['designApproved','A végleges látványtervet és valamennyi termékparamétert – méret, anyag, finomság, kövek és gravírozás – ellenőriztem és jóváhagyom.'],['priceAccepted','A feltüntetett teljes, szállítási díjat is tartalmazó végleges árat elfogadom.'],['termsAccepted','Az Általános Szerződési Feltételeket elolvastam és elfogadom.'],['privacyRead','Az Adatkezelési Tájékoztatót megismertem.'],['withdrawalAcknowledged','Tudomásul veszem, hogy a jóváhagyott látványterv és egyedi paramétereim alapján készülő ékszernél a 45/2014. (II. 26.) Korm. rendelet 29. § (1) c) pontja alapján nincs 14 napos indokolás nélküli elállási jog. Ez nem érinti szavatossági és jótállási jogaimat.'],['paymentObligation','Az ékszert a fenti feltételekkel megrendelem; nyilatkozatom fizetési kötelezettséggel jár.']].map(([key,label])=><label key={key} className="check-label"><input type="checkbox" checked={approval[key]===true} onChange={e=>setApproval(a=>({...a,[key]:e.target.checked}))}/><span>{label}</span></label>)}
        <p><a href="/aszf" target="_blank" rel="noopener noreferrer">ÁSZF – menthető / nyomtatható</a> · <a href="/adatkezeles" target="_blank" rel="noopener noreferrer">Adatkezelési tájékoztató</a></p>
      </>}
    </div>}
    {req.price > 0 && <div className="price-row">
      <div>
        <span className="mono-sm dim">{t('ord_price')}</span>
        <div className="price-big">{money(req.price)}</div>
        {req.vat ? <span className="mono-sm dim">{t('ord_vat')}: {money(req.vat)}</span> : null}
      </div>
      {req.payable && !req.acceptance && <button className="btn btn-gold" disabled={paying||(needsApproval&&!req.acceptance&&!approved)} onClick={() => onPay(req,{...approval,offerId:req.finalOffer?.id,offerDigest:req.finalOffer?.digest})}>
        {paying ? <><Spinner size={14} /> {t('ord_paying')}</> : <><Ico.lock s={13} /> {needsApproval?'Látványterv és végleges ár elfogadása – fizetési kötelezettséggel járó megrendelés':t('ord_pay')}</>}
      </button>}
    </div>}

    {(req.details && (req.details.metal || req.details.ringSize || req.details.engraving)) &&
      <div className="detail-chips">
        {req.details.metal && <span>{req.details.metal}</span>}
        {req.details.ringSize && <span>{req.details.ringSize}</span>}
        {req.details.engraving && <span>„{req.details.engraving}”</span>}
      </div>}
  </div>;
}

function OrdersPage() {
  const { t, te, user, setAuthModal, navigate, toast } = useA();
  const [list, setList] = useState(null);
  const [paying, setPaying] = useState(null);

  const load = useCallback(() => {
    api('/requests').then(d => setList(d.requests)).catch(() => setList([]));
  }, []);

  useEffect(() => { if (!user) return; load(); const timer=setInterval(load,30000); const refresh=()=>load();window.addEventListener('focus',refresh);return()=>{clearInterval(timer);window.removeEventListener('focus',refresh);}; }, [user, load]);

  const revise=async(req,note)=>{setPaying(req.requestNumber);try{await api('/requests/'+encodeURIComponent(req.requestNumber)+'/revision',{method:'POST',body:{note}});await load();}catch(e){toast(te(e.code),'err');}finally{setPaying(null);}};
  /* fizetés indítása */
  const pay = async (req,approval={}) => {
    setPaying(req.requestNumber);
    try {
      const d = await api('/payment/start', { method: 'POST', body: { requestNumber: req.requestNumber,...approval } });
      if(d.bankTransfer){await load();toast('A rendelés véglegesítve. Az átutalási adatokat a rendelésnél találod.');setPaying(null);}else window.location.href = d.gatewayUrl;
    } catch (e) {
      toast(te(e.code) + (e.detail ? ' — ' + e.detail : ''), 'err');
      setPaying(null);
    }
  };

  if (!user) return <div className="page">
    <div className="wrap-s" style={{ textAlign: 'center', paddingBottom: 80 }}>
      <h1 className="h-display page-title">{t('ord_title')}</h1>
      <p className="lead-sm" style={{ margin: '16px 0 24px' }}>{t('au_login_sub')}</p>
      <button className="btn btn-dark" onClick={() => setAuthModal('login')}>Admin belépés</button>
    </div>
    <Footer />
  </div>;

  return <div className="page">
    <div className="page-head">
      <p className="eyebrow-gold">{t('ord_eyebrow')}</p>
      <h1 className="h-display page-title">{t('ord_title')}</h1>
      <div className="rule" />
    </div>
    <div className="wrap-n" style={{ paddingBottom: 80 }}>
      {list === null && <div style={{ textAlign: 'center', padding: 40 }}><Spinner dark size={26} /></div>}
      {list && !list.length && <div className="empty-state">
        <span className="lock-ring"><Ico.ring s={22} /></span>
        <p>{t('ord_empty')}</p>
        <button className="btn btn-gold" onClick={() => navigate('upload')}>{t('ord_empty_cta')}</button>
      </div>}
      {list && list.map(r => <OrderCard key={r.requestNumber} req={r} onPay={pay} onRevise={revise} paying={paying === r.requestNumber} />)}
    </div>
    <Footer />
  </div>;
}

/* ═══════════ FIZETÉS VISSZATÉRÉS ═══════════ */

function PaymentReturnPage() {
  const { t, te, navigate, toast } = useA();
  const [state, setState] = useState('checking');
  const [req, setReq] = useState(null);
  const tries = useRef(0);

  useEffect(() => {
    const rn = new URLSearchParams(location.search).get('request');
    if (!rn) { setState('unknown'); return; }
    let stop = false;
    const poll = async () => {
      if (stop) return;
      tries.current++;
      try {
        const d = await api('/payment/status/' + encodeURIComponent(rn));
        setReq(d.request);
        if (['paid','in_production','completed'].includes(d.request.status)) { setState('paid'); return; }
        if (d.request.paymentStatus && ['Canceled', 'Failed', 'Expired'].includes(d.request.paymentStatus)) {
          setState(d.request.paymentStatus === 'Canceled' ? 'canceled' : 'failed'); return;
        }
      } catch (e) { if (tries.current > 3) { setState('error'); return; } }
      if (tries.current > 12) { setState('pending'); return; }
      setTimeout(poll, 1400);
    };
    poll();
    return () => { stop = true; };
  }, []);

  if (state === 'checking') return <div className="page center-screen">
    <Spinner dark size={32} />
    <p className="lead-sm" style={{ marginTop: 18 }}>{t('pr_checking')}</p>
  </div>;

  const map = {
    paid: ['✓', 'var(--green)', t('pr_paid_t')],
    failed: ['✕', '#9C5A4E', t('pr_failed_t')],
    canceled: ['–', '#7A7A7A', t('pr_canceled_t')],
    pending: ['…', 'var(--gold-deep)', t('pr_pending_t')],
    error: ['!', '#9C5A4E', te('SERVER_ERROR')],
    unknown: ['?', '#7A7A7A', te('NOT_FOUND')]
  };
  const [sym, color, title] = map[state] || map.error;
  const days = (req && req.productionDays) || [10, 14];

  const retry = () => navigate('orders');

  return <div className="page">
    <div className="wrap-s" style={{ paddingBottom: 80 }}>
      <div className="panel success-panel">
        <div className="success-ring" style={{ borderColor: color, color }}>{sym}</div>
        <h1 className="h-display" style={{ fontSize: 29, marginBottom: 12 }}>{title}</h1>
        {state === 'paid' && <p className="lead-sm">{t('pr_paid_d', { a: days[0], b: days[1] })}</p>}
        {req && <div className="ref-box">
          <span>{t('ord_ref')}</span>
          <strong>{req.requestNumber}</strong>
          {req.price ? <em>{money(req.price)}</em> : null}
        </div>}
        <div className="btn-row">
          <button className="btn btn-dark" onClick={() => navigate('orders')}>{t('pr_orders')}</button>
          {req && (state === 'failed' || state === 'canceled') &&
            <button className="btn btn-gold" onClick={retry}>{t('pr_retry')}</button>}
        </div>
      </div>
    </div>
    <Footer />
  </div>;
}

/* ═══════════ FIÓK ═══════════ */

function AccountPage() {
  const { t, te, user, setUser, setAuthModal, toast, logout, navigate } = useA();
  const [f, setF] = useState({ name: '', phone: '', address: { country: '', zip: '', city: '', street: '' } });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    setF({
      name: user.name || '', phone: user.phone || '',
      address: user.address || { country: '', zip: '', city: '', street: '' }
    });
  }, [user]);

  if (!user) return <div className="page">
    <div className="wrap-s" style={{ textAlign: 'center', paddingBottom: 80 }}>
      <h1 className="h-display page-title">{t('nav_account')}</h1>
      <button className="btn btn-dark" style={{ marginTop: 20 }} onClick={() => setAuthModal('login')}>{t('nav_login')}</button>
    </div>
    <Footer />
  </div>;

  const save = async () => {
    setBusy(true);
    try { const d = await api('/auth/me', { method: 'PUT', body: f }); setUser(d.user); toast(t('g_saved')); }
    catch (e) { toast(te(e.code), 'err'); }
    setBusy(false);
  };

  const A = (k, v) => setF(p => ({ ...p, address: { ...p.address, [k]: v } }));

  return <div className="page">
    <div className="page-head">
      <p className="eyebrow-gold">{t('ord_eyebrow')}</p>
      <h1 className="h-display page-title">{user.name}</h1>
      <p className="page-lead">{user.email}{user.provider === 'google' ? ' · Google' : ''}</p>
    </div>
    <div className="wrap-s" style={{ paddingBottom: 80 }}>
      <div className="panel form-panel">
        <Field label={t('au_name')}><input className="input" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></Field>
        <Field label={t('au_phone')}><input className="input" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} /></Field>
        <div className="grid-2-gap">
          <Field label={LANG === 'hu' ? 'Ország' : 'Country'}><input className="input" value={f.address.country} onChange={e => A('country', e.target.value)} /></Field>
          <Field label={LANG === 'hu' ? 'Város' : 'City'}><input className="input" value={f.address.city} onChange={e => A('city', e.target.value)} /></Field>
          <Field label={LANG === 'hu' ? 'Irányítószám' : 'Postcode'}><input className="input" value={f.address.zip} onChange={e => A('zip', e.target.value)} /></Field>
          <Field label={LANG === 'hu' ? 'Utca, házszám' : 'Street'}><input className="input" value={f.address.street} onChange={e => A('street', e.target.value)} /></Field>
        </div>
        <button className="btn btn-dark btn-block" disabled={busy} onClick={save}>{busy ? <Spinner size={14} /> : t('g_save')}</button>
      </div>
      <div className="btn-row" style={{ marginTop: 20 }}>
        <button className="btn btn-ghost" onClick={() => navigate('orders')}>{t('nav_orders')}</button>
        <button className="btn btn-ghost" onClick={logout}>{t('nav_logout')}</button>
      </div>
    </div>
    <Footer />
  </div>;
}
/* ═══════════ ADMIN ═══════════ */

function AdminRow({ req, onChanged, defaultOpen }) {
  const { t, te, toast, lang } = useA();
  const [open, setOpen] = useState(!!defaultOpen);
  useEffect(() => { if (defaultOpen) setOpen(true); }, [defaultOpen]);
  const [price, setPrice] = useState(req.price || '');
  const [stoneId,setStoneId]=useState(req.diamond?.id||'');
  const [stock,setStock]=useState([]);
  useEffect(()=>{if(open&&req.sourcing)api('/diamonds').then(x=>setStock(x.items.filter(s=>s.purchasable&&Object.keys(req.sourcing).every(k=>s[k]===req.sourcing[k])))).catch(()=>setStock([]));},[open,req.sourcing]);
  const [note, setNote] = useState(req.adminNote || '');
  const [finalOffer,setFinalOffer]=useState(req.finalOffer||{specification:req.productSummary||req.note||'Egyedi ékszer',previewUrl:req.images[0]?.url||'',shippingFee:0,deliveryTime:'Egyeztetett átadás / feladás',shippingMethod:'Egyeztetett átadás',validUntil:new Date(Date.now()+14*86400000).toISOString().slice(0,16)});
  const [reviewReference,setReviewReference]=useState('');
  const [productionRange,setProductionRange]=useState(req.productionDays?.join('-')||'');
  const [bankReference,setBankReference]=useState('');

  const [busy, setBusy] = useState(false);

  const call = async (action, body) => {
    setBusy(true);
    try {
      const endpoint=action==='approve'&&req.sourcing&&!req.combinationOffer?`/diamonds/sourcing/${encodeURIComponent(req.requestNumber)}/confirm`:`/admin/requests/${encodeURIComponent(req.requestNumber)}/${action}`;
      const d = await api(endpoint, { method: 'POST', body:{...body,stoneId} });
      onChanged(d.request);
      toast(action === 'approve' ? t('ad_approved_ok') : t('g_saved'));
      if (action === 'approve') setOpen(false);
    } catch (e) { toast(te(e.code), 'err'); }
    setBusy(false);
  };

  const canApprove = !req.acceptance&&['submitted', 'approved', 'rejected'].includes(req.status);
  const canReject = false;

  return <div className="panel admin-row">
    <div className="admin-head" onClick={() => setOpen(o => !o)}>
      <div className="admin-thumbs">
        {req.images.slice(0, 2).map((im, i) => <img key={i} src={im.url} alt="" loading="lazy" />)}
        {req.images.length > 2 && <span className="more">+{req.images.length - 2}</span>}
      </div>
      <div className="admin-main">
        <p className="mono-sm"><strong>{req.requestNumber}</strong>{req.design && <span> · ◇ {LANG === 'de' ? ("3D-Entwurf") : (lang === 'en' ? '3D design' : '3D gyűrűterv')}</span>}</p>
        <p className="mono-sm dim">{req.customer.name} · {req.customer.email}</p>
        <p className="mono-sm dim">{fmtDate(req.createdAt)}</p>
      </div>
      <div className="admin-side">
        {req.price ? <div className="price-big sm">{money(req.price)}</div> : null}
        <StatusBadge status={req.status} />
      </div>
      <span className={'chev' + (open ? ' up' : '')}>▾</span>
    </div>

    {open && <div className="admin-body">
      {req.diamond && <div className="note-box"><h4>Laboratóriumi gyémánt · {req.diamond.id}</h4><p>{req.diamond.shape} · {req.diamond.carat} ct · {req.diamond.color}/{req.diamond.clarity}</p><a href={req.diamond.certificate.url} target="_blank" rel="noopener noreferrer">IGI {req.diamond.certificate.number}</a></div>}
      {req.design && <div className="note-box" style={{marginBottom:20}}>
        <h4>{req.design.name || req.design.config.style} · {LANG === 'de' ? ("Gespeicherter Ringentwurf") : (lang === 'en' ? 'Saved ring design' : 'Mentett gyűrűterv')}</h4>
        <p>{LANG === 'de' ? ("Die ZIP-Datei enthält die Konfiguration, das 3D-Konzept (OBJ), Referenzbilder und eine druckbare Werkstattbeschreibung. Eine CAD-Aufbereitung für die Fertigung und eine Prüfung durch den Goldschmied sind erforderlich.") : (lang === 'en' ? 'The ZIP contains the submitted configuration, 3D concept (OBJ), reference images and a printable workshop brief. Production CAD preparation and goldsmith review are required.' : 'A ZIP tartalmazza a beküldött konfigurációt, a 3D látványtervet (OBJ), a referenciaképeket és a nyomtatható műhelylapot. Gyártási CAD-előkészítést és ötvösi ellenőrzést igényel.')}</p>
        <OrderCad req={req}/>
      </div>}
      <div className="admin-grid">
        <div>
          <h4>{t('ord_photos')}</h4>
          <div className="order-thumbs big">
            {req.images.map((im, i) => <a key={i} href={im.url} target="_blank" rel="noopener noreferrer">
              <img src={im.url} alt={im.name} loading="lazy" />
            </a>)}
          </div>
        </div>
        <div>
          <h4>{t('ad_details')}</h4>
          <dl className="kv">
            {[['Email', req.customer.email], ['Tel', req.customer.phone], ['Szállítási cím', req.acceptance?.shippingAddress],
              [t('up_metal'), req.details.metal], [t('up_size'), req.details.ringSize],
              [t('up_budget'), req.details.budget], [t('up_deadline'), req.details.deadline],
              [t('up_engraving'), req.details.engraving]]
              .filter(([, v]) => v).map(([k, v]) => <React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}
          </dl>
          {req.note && <div className="note-box"><span>{t('up_note')}</span><p>{req.note}</p></div>}
        </div>
      </div>

      {!req.design&&!req.diamond&&!req.sourcing&&<VisualUpload req={req} onChanged={onChanged}/>}
      {(canApprove || canReject) && <div className="admin-actions">
        <h4>{t('ad_setprice')}</h4>
        {canApprove && <label className="field">Elkészülési idő (munkanap, például 2-5 vagy 8-11)<input className="input" placeholder="2-5" value={productionRange} onChange={e=>setProductionRange(e.target.value)} pattern="[0-9]+-[0-9]+"/><small>Az átutalás beérkezésétől számítva. Ez kerül a vásárló privát rendelési oldalára és a jóváhagyó e-mailbe.</small></label>}

        {!req.sourcing&&!req.diamond&&<div className="final-offer">
          <details><summary>Rendelési részletek és szállítás pontosítása</summary><p>A teljes végösszeg tartalmazza a szállítást. A beküldött terv és paraméterek automatikusan bekerülnek az összesítőbe.</p>
          {Object.entries({specification:'Végleges specifikáció (anyag és finomság, kövek, méret, gravírozás)',previewUrl:'Jóváhagyandó látványterv HTTPS vagy /uploads/ URL-je',shippingFee:'Szállítási díj a végösszegen belül',deliveryTime:'Várható átadás / feladás',shippingMethod:'Szállítás módja',validUntil:'Ajánlat érvényessége (dátum és idő)'}).map(([key,label])=><label className="field" key={key}>{label}{key==='specification'?<textarea className="input" value={finalOffer[key]} onChange={e=>setFinalOffer(x=>({...x,[key]:e.target.value}))}/>:<input className="input" type={key==='shippingFee'?'number':key==='validUntil'?'datetime-local':'text'} min={key==='shippingFee'?0:undefined} value={finalOffer[key]} onChange={e=>setFinalOffer(x=>({...x,[key]:e.target.value}))}/>}</label>)}
        </details></div>}
        <div className="price-form">
          {req.sourcing&&!req.combinationOffer?<label>Igazolt, pontosan egyező kő<select value={stoneId} onChange={e=>setStoneId(e.target.value)}><option value="">Válassz igazolt készletből</option>{stock.map(s=><option key={s.id} value={s.id}>{s.id} · IGI {s.certificate.number} · {money(s.price)}</option>)}</select><small>A végösszeget a szerver számítja. Hiányzó kőnél előbb importálj igazolt készletet és friss beszerzési árat.</small></label>:<input className="input" type="number" min="0" step="100" value={price}
            onChange={e => setPrice(e.target.value)} placeholder={t('ad_price_ph')} />}
          <input className="input" value={note} onChange={e => setNote(e.target.value)} placeholder={t('ad_note_ph')} />
        </div>
        <div className="btn-row" style={{ marginTop: 12 }}>
          {canApprove && <button className="btn btn-gold" disabled={busy || (!req.design&&!req.diamond&&!req.sourcing&&(!req.visual||!req.photoDesign)) || !/^\d{1,3}\s*[-–]\s*\d{1,3}$/.test(productionRange) || (req.sourcing&&!req.combinationOffer?!stoneId:!price)}
            onClick={() => call('approve', { price: Number(price), adminNote: note,finalOffer,productionRange })}>
            {busy ? <Spinner size={14} /> : <><Ico.check s={14} /> {t('ad_approve')}</>}
          </button>}

        </div>
      </div>}

      {req.status==='approved' && <div className="note-box"><h4>Banki átutalás rögzítése</h4><p>{req.acceptance||req.source==='diamond'?'Csak a bankszámlán ténylegesen beérkezett összeget igazold vissza.':'A vásárló még nem véglegesítette a rendelési összesítőt.'}</p><label>Banki tranzakció hivatkozása<input className="input" value={bankReference} onChange={e=>setBankReference(e.target.value)}/></label><button className="btn btn-dark" disabled={busy||!bankReference.trim()||(!req.acceptance&&req.source!=='diamond')} onClick={()=>call('bank-received',{reference:bankReference,confirmed:true})}>Az átutalás beérkezett</button></div>}
      {req.emailDeliveries?.length>0 && <div className="note-box"><h4>Rendelési e-mailek</h4>{req.emailDeliveries.map(mail=><p key={mail.id}>{({received:'Rendelés beérkezett (ügyfél)',approved:'Ajánlat / jóváhagyás (ügyfél)',payment:'Fizetés beérkezett (ügyfél)',contract:'Megrendelés elfogadva (ügyfél)',rejected:'Elutasítás (ügyfél)',admin:'Új kérés értesítő (admin)'})[mail.kind]||mail.kind}{mail.sentAt&&<small> · {new Date(mail.sentAt).toLocaleString('hu-HU')}</small>}: {({pending:'Küldésre vár',sending:'Küldés folyamatban',retry:'Újrapróbálásra vár',sent:'Elküldve',failed:'Küldés sikertelen'})[mail.status]}{mail.error&&<small> · {mail.error}</small>}{['failed','retry','pending'].includes(mail.status)&&<button className="btn btn-ghost btn-sm" disabled={busy} onClick={()=>call('retry-email',{id:mail.id})}>Újrapróbálás</button>}</p>)}</div>}
      {req.status==='paid'&&req.source!=='diamond'&&!req.contractAcceptedAt&&<div className="note-box"><h4>Teljesítés előtti ellenőrzés</h4><p>A szankciószűrést és az alkalmazandó ügyfél-átvilágítást a belső szabályzat szerint el kell végezni. Ide kizárólag a külön, védett nyilvántartás hivatkozása kerüljön, ne okmányadat.</p><label>Ellenőrzési nyilvántartás hivatkozása<input className="input" value={reviewReference} onChange={e=>setReviewReference(e.target.value)}/></label><button className="btn btn-outline" disabled={busy||!reviewReference.trim()} onClick={()=>call('fulfilment-review',{sanctionsChecked:true,dueDiligenceCompleted:true,contractAccepted:true,reviewReference})}>Elvégeztem az ellenőrzéseket; a megrendelést elfogadom</button></div>}
      {req.status === 'paid' && <div className="btn-row" style={{ marginTop: 14 }}>
        <button className="btn btn-dark btn-sm" disabled={busy}
          onClick={() => call('status', { status: 'in_production' })}>{t('ad_toproduction')}</button>
      </div>}
      {req.status === 'in_production' && <div className="btn-row" style={{ marginTop: 14 }}>
        <button className="btn btn-dark btn-sm" disabled={busy}
          onClick={() => call('status', { status: 'completed' })}>{t('ad_complete')}</button>
      </div>}

      {req.history && <details className="faq" style={{ marginTop: 16 }}>
        <summary>{t('ad_history')}</summary>
        <ul className="history">
          {req.history.map((h, i) => <li key={i}>
            <em>{fmtDate(h.at)}</em> — {h.event}{h.price ? ` (${money(h.price)})` : ''}{h.barionStatus ? ` · ${h.barionStatus}` : ''}
          </li>)}
        </ul>
      </details>}
    </div>}
  </div>;
}

/**
 * Táblázatos nézet: egy pillantással látszik, ki mit mikor rendelt.
 * Bármelyik fejlécre kattintva rendezhető, sorra kattintva megnyílik
 * a részletes kártya. A látott lista tölthető le CSV / Excel formában.
 */
function AdminTable({ requests, onOpen }) {
  const { t } = useA();
  const [sort, setSort] = useState({ key: 'createdAt', dir: -1 });

  const cols = [
    ['requestNumber', t('th_id'), r => r.requestNumber],
    ['createdAt', t('th_date'), r => r.createdAt],
    ['customer', t('th_customer'), r => (r.customer.name || '') + r.customer.email],
    ['what', t('th_what'), r => (r.details && r.details.metal) || ''],
    ['status', t('th_status'), r => r.status],
    ['price', t('th_price'), r => r.price || 0],
    ['paidAt', t('th_paid'), r => r.paidAt || '']
  ];

  const rows = useMemo(() => {
    const col = cols.find(c => c[0] === sort.key) || cols[1];
    return requests.slice().sort((a, b) => {
      const x = col[2](a), y = col[2](b);
      if (typeof x === 'number' && typeof y === 'number') return (x - y) * sort.dir;
      return String(x).localeCompare(String(y), 'hu') * sort.dir;
    });
  }, [requests, sort]);

  const head = (key, label) => <th key={key}
    onClick={() => setSort(p => ({ key, dir: p.key === key ? -p.dir : -1 }))}>
    {label}<span className="sort">{sort.key === key ? (sort.dir === 1 ? '▲' : '▼') : '↕'}</span>
  </th>;

  const total = rows.reduce((n, r) => n + (r.price || 0), 0);

  return <div className="table-wrap">
    <table className="admin-table">
      <thead><tr><th style={{ width: 46 }} />{cols.map(c => head(c[0], c[1]))}</tr></thead>
      <tbody>
        {rows.map(r => <tr key={r.requestNumber} onClick={() => onOpen(r.requestNumber)}>
          <td>{r.images && r.images[0]
            ? <img className="tbl-thumb" src={r.images[0].url} alt="" loading="lazy" />
            : <span className="tbl-thumb" style={{ display: 'inline-block', background: 'var(--bg-warm)' }} />}</td>
          <td className="id">{r.requestNumber}{r.design && <span> ◇ 3D</span>}</td>
          <td className="dim">{fmtDate(r.createdAt)}</td>
          <td>
            <div>{r.customer.name}</div>
            <div style={{ color: 'var(--text-mute)', fontSize: 11 }}>{r.customer.email}</div>
          </td>
          <td className="dim">
            {[(r.details && r.details.metal), (r.details && r.details.ringSize)].filter(Boolean).join(' · ') || '—'}
            <span style={{ marginLeft: 6, color: 'var(--text-mute)' }}>({(r.images || []).length}📷)</span>
          </td>
          <td><StatusBadge status={r.status} /></td>
          <td className="num">{r.price ? money(r.price) : '—'}</td>
          <td className="dim">{r.paidAt ? fmtDate(r.paidAt) : '—'}</td>
        </tr>)}
      </tbody>
      <tfoot><tr>
        <td colSpan={6}>{rows.length} {t('ad_count').toLowerCase()}</td>
        <td className="num">{money(total)}</td>
        <td />
      </tr></tfoot>
    </table>
  </div>;
}

function AdminPage() {
  const { t, isAdmin, setAuthModal, navigate, config, lang } = useA();
  const [data, setData] = useState(null);
  const [filter, setFilter] = useState('all');
  const [source, setSource] = useState('all');
  const [q, setQ] = useState('');
  const [view, setView] = useState('table');     // táblázat az alapértelmezett nézet
  const [openRow, setOpenRow] = useState(null);  // táblázatból megnyitott sor

  const load = useCallback(() => {
    const params = new URLSearchParams();
    if (filter !== 'all') params.set('status', filter);
    if (q) params.set('q', q);
    if (source !== 'all') params.set('source', source);
    api('/admin/requests?' + params.toString()).then(setData).catch(() => setData({ requests: [], counts: {}, revenue: 0 }));
  }, [filter, q, source]);

  useEffect(() => { if (isAdmin) load(); }, [isAdmin, load]);

  /* automatikus frissítés 30 mp-enként, hogy az új kérések megjelenjenek */
  useEffect(() => {
    if (!isAdmin) return;
    const id = setInterval(load, 30000);
    return () => clearInterval(id);
  }, [isAdmin, load]);

  if (!isAdmin) return <div className="page">
    <div className="wrap-s" style={{ textAlign: 'center', paddingBottom: 80 }}>
      <h1 className="h-display page-title">Admin</h1>
      <p className="lead-sm" style={{ margin: '16px 0 22px' }}>{t('e_ADMIN_REQUIRED')}</p>
      <button className="btn btn-dark" onClick={() => setAuthModal('login')}>Admin belépés</button>
    </div>
    <Footer />
  </div>;

  const counts = (data && data.counts) || {};
  const tabs = ['all', 'submitted', 'approved', 'paid', 'in_production', 'completed', 'rejected'];
  const list = (data && data.requests) || [];
  const paidCount = (counts.paid || 0) + (counts.in_production || 0) + (counts.completed || 0);
  const avg = paidCount ? Math.round((data.revenue || 0) / paidCount) : 0;
  /* az export ugyanazt a szűrést kapja, amit a képernyőn látunk */
  const exportQs = (() => {
    const p = new URLSearchParams();
    if (filter !== 'all') p.set('status', filter);
    if (q) p.set('q', q);
    if (source !== 'all') p.set('source', source);
    const qs = p.toString();
    return qs ? '?' + qs : '';
  })();

  const onChanged = updated => setData(d => ({
    ...d, requests: d.requests.map(r => r.requestNumber === updated.requestNumber ? updated : r)
  }));

  return <div className="page">
    <div className="wrap" style={{ paddingBottom: 70 }}>
      <div className="admin-top">
        <div>
          <p className="eyebrow-gold">ADMIN</p>
          <h1 className="h-display" style={{ fontSize: 30, marginTop: 8 }}>{t('ad_title')}</h1>
          <p className="mono-sm dim">Fizetés: banki átutalás · Ötvösi visszajelzés: 48 órán belül</p>
          {config?.mail?.simulated && <p role="status">Az SMTP még nincs beállítva. A rendelési e-mailek a küldési sorban várakoznak.</p>}
        </div>
        {data && <div className="stat-box">
          <span>{t('ad_revenue')}</span>
          <strong>{money(data.revenue || 0)}</strong>
        </div>}
      </div>

      <div className="stat-strip">
        <div className="stat-mini"><span>{t('ad_count')}</span><strong>{counts.all || 0}</strong></div>
        <div className="stat-mini"><span>{t('ad_pending')}</span><strong>{counts.submitted || 0}</strong></div>
        <div className="stat-mini"><span>{t('ad_paidcount')}</span><strong>{paidCount}</strong></div>
        <div className="stat-mini"><span>{t('ad_avg')}</span><strong>{avg ? money(avg) : '—'}</strong></div>
      </div>

      <div className="admin-tabs">
        {tabs.map(s => <button key={s} className={filter === s ? 'on' : ''} onClick={() => setFilter(s)}>
          {s === 'all' ? t('ad_all') : t('st_' + s)}
          <em>{counts[s] || 0}</em>
        </button>)}
      </div>

      <div className="admin-toolbar">
        <label>{LANG === 'de' ? ("Herkunft der Bestellung") : (lang === 'en' ? 'Order source' : 'Rendelés forrása')} <select className="input" value={source} onChange={e=>setSource(e.target.value)}>
          <option value="all">{LANG === 'de' ? ("Alle Bestellungen") : (lang === 'en' ? 'All orders' : 'Minden rendelés')}</option>
          <option value="diamond">Laboratóriumi gyémánt</option>
          <option value="designer">{LANG === 'de' ? ("Ringdesigner") : (lang === 'en' ? 'Ring designer' : 'Gyűrűtervező')}</option>
        </select></label>
        <input className="input" value={q} onChange={e => setQ(e.target.value)} placeholder={t('ad_search')} />
        <div className="view-switch">
          <button className={view === 'table' ? 'on' : ''} onClick={() => setView('table')}>
            <Ico.table s={13} /> {t('ad_view_table')}
          </button>
          <button className={view === 'cards' ? 'on' : ''} onClick={() => setView('cards')}>
            <Ico.cards s={13} /> {t('ad_view_cards')}
          </button>
        </div>
        <a className="btn btn-ghost btn-sm" href={'/api/admin/export.csv' + exportQs}>
          <Ico.download s={13} /> {t('ad_export_csv')}
        </a>
        <a className="btn btn-ghost btn-sm" href={'/api/admin/export.xls' + exportQs}>
          <Ico.download s={13} /> {t('ad_export_xls')}
        </a>
      </div>

      <DiamondImport/><DiamondPriceAdmin/><SupplierAdmin/><SupplierEvidenceAdmin/><AdminCad/>
      {!data && <div style={{ textAlign: 'center', padding: 40 }}><Spinner dark size={26} /></div>}
      {data && !list.length && <div className="empty-state"><p>{t('ad_empty')}</p></div>}

      {data && !!list.length && view === 'table' &&
        <AdminTable requests={list} onOpen={n => { setOpenRow(n); setView('cards'); }} />}

      {data && !!list.length && view === 'cards' && list.map(r =>
        <AdminRow key={r.requestNumber} req={r} onChanged={onChanged}
          defaultOpen={openRow === r.requestNumber} />)}
    </div>
    <Footer />
  </div>;
}

/* ═══════════ GYÖKÉR ═══════════ */

let builderLoad;
function loadRingRuntime(){
 if(window.BrightalBuilder)return Promise.resolve();
 if(!builderLoad)builderLoad=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='/builder/bundle.js';script.onload=resolve;script.onerror=()=>{builderLoad=null;script.remove();reject(new Error('3D load failed'));};document.head.appendChild(script);});
 return builderLoad;
}
function OrderContact(){
 const {config}=useA(),c=config?.company||{},s=config?.shop||{},email=c.email||s.email,phone=c.phone||s.phone;
 return <aside className="note-box"><h3>{customerText("Kérdésed van? Keress minket!")}</h3><p>{customerText("Az ajánlatkéréstől a kézbesítésig bármilyen kérdés esetén írj nekünk")}{phone?customerText(" vagy hívj minket telefonon"):''}{customerText(". Hivatkozz a rendelési azonosítódra, hogy gyorsan segíthessünk.")}</p>{email&&<p>E-mail: <a href={'mailto:'+email}>{email}</a></p>}{phone&&<p>{customerText("Telefon:")} <a href={'tel:'+phone.replace(/[^+\d]/g,'')}>{phone}</a></p>}</aside>;
}
function OrderPaymentPage({req}){
 const bank=req.bankTransfer,offer=req.acceptance?.offer||req.finalOffer,paid=!!req.paidAt;
 return <div className="page"><div className="wrap-n guest-order">
  <h1 className="h-display page-title">{paid?customerText("Köszönjük a fizetésedet!"):customerText("Sikeres rendelés – fizetési tudnivalók")}</h1>
  <p>{paid?customerText("Az átutalásod beérkezését rögzítettük."):customerText("A rendelésedet rögzítettük. A következő lépés a teljes vételár banki átutalása.")}</p>
  <div className="ref-box"><span>{customerText("Rendelési azonosító")}</span><strong>{req.requestNumber}</strong></div>
  <p role="status">{customerText("Állapot:")} <strong>{({paid:customerText("Fizetés beérkezett"),in_production:customerText("Gyártás alatt"),completed:customerText("Elkészült")})[req.status] || (paid?customerText("Fizetés beérkezett"):customerText("Átutalásra vagy a befizetés ellenőrzésére vár"))}</strong>{customerText(". Az elkészült állapot önmagában nem jelenti a csomag kézbesítését.")}</p>
  {!paid&&<section className="panel form-panel"><h2 className="h-display">{customerText("Hogyan tudsz fizetni?")}</h2>
   {bank?.configured?<><p>{customerText("A fizetés banki átutalással történik. A fizetendő végösszeg a szállítási díjat is tartalmazza.")}</p><ol>
    <li>{customerText("Nyisd meg a bankod mobilalkalmazását vagy internetbankját, és válassz új forintátutalást.")}</li>
    <li>{customerText("Másold be az alábbi kedvezményezett nevét és bankszámlaszámát.")}</li>
    <li>{customerText("Összegként pontosan")} <strong>{money(bank.amount)}</strong> {customerText("értéket adj meg.")}</li>
    <li>{customerText("A közlemény mezőbe ezt írd:")} <strong>{bank.reference}</strong>{customerText(". Ez alapján azonosítjuk a befizetésedet.")}</li>
    <li>{customerText("Ellenőrizd az adatokat, majd hagyd jóvá az átutalást a bankod felületén. Őrizd meg az átutalási bizonylatot.")}</li>
   </ol><p>{customerText("Kérjük, a jóváhagyástól számított")} <strong>{customerText("2 munkanapon belül")}</strong> {customerText("utald el a teljes összeget. A banki jóváhagyás önmagában még nem jelenti, hogy az összeg hozzánk is beérkezett.")}</p></>:<p role="status">{customerText("Az átutaláshoz szükséges bankszámlaszámot még véglegesítjük. Kérjük, egyelőre ne indíts utalást; a fizetési adatokért írj nekünk az alábbi elérhetőségen.")}</p>}
   <BankTransfer req={req}/>
  </section>}
  <section className="note-box"><h2>{customerText("Mi történik az utalás után?")}</h2><p>{customerText("Az utalás beérkezését ellenőrizzük, majd e-mailben visszaigazoljuk. Az oldal állapota az ellenőrzés után frissül; a banki utalás elküldésétől még nem vált azonnal fizetettre. Ha már utaltál, ne fizess újra. Kérdés esetén az azonosítóddal és az utalás bizonylatával keress minket.")}</p><p>{customerText("A gyártás a jóváhagyott terv, a fizetés beérkezése és az ötvösi ellenőrzés után kezdődhet meg. Őrizd meg a privát linket, ezen az oldalon is követheted a rendelést.")}</p></section>
  <section className="panel form-panel"><h2 className="h-display">{customerText("Mikor érkezik a csomagod?")}</h2>
   <p>{customerText("Várható elkészítési idő:")} <strong>{offer?.productionTime||customerText("Az ajánlatban egyeztetett határidő szerint")}</strong>{customerText(". A határidő az összeg bankszámlánkra történő beérkezésétől indul.")}</p>
   <p>{customerText("Az elkészítési idő nem tartalmazza automatikusan a kézbesítés idejét. Az átadás vagy feladás módját és határidejét az alábbi elfogadott ajánlat tartalmazza. Ha a kézbesítés napja nincs külön megadva, kérj tőlünk pontosítást.")}</p>
   {offer?.deliveryTime&&<p>{customerText("Egyeztetett szállítás:")} {offer.deliveryTime}</p>}
   <h3>{customerText("Szállítási cím")}</h3><p style={{whiteSpace:'pre-wrap'}}>{req.acceptance.shippingAddress}</p>
  </section><OrderContact/>
 </div><Footer/></div>;
}
function PhotoOrderViewer({design,onReady}){
 const [loaded,setLoaded]=useState(!!window.BrightalBuilder),[failed,setFailed]=useState(false);
 useEffect(()=>{let live=true;loadRingRuntime().then(()=>{if(live)setLoaded(true);}).catch(()=>{if(live)setFailed(true);});return()=>{live=false;};},[]);
 const Viewer=window.BrightalBuilder?.OrderViewer;
 return <section className="photo-order-viewer"><h2 className="h-display">{customerText("A fotód alapján készített 3D látványterv")}</h2><p>{customerText("Fogd meg és húzd el a gyűrűt a forgatáshoz. Görgetéssel vagy két ujjal nagyíthatsz.")}</p>{failed?<p role="alert">{customerText("A 3D terv nem tölthető be. Frissítsd az oldalt, vagy írj nekünk.")}</p>:loaded&&Viewer?<Viewer lang={LANG} design={design} onReady={onReady}/>:<p>{customerText("3D látványterv kirajzolása…")}</p>}</section>;
}
function GuestOrderPage(){
 const {toast}=useA();
 const number=decodeURIComponent(location.pathname.split('/').pop());
 const [token]=useState(()=>{
  const incoming=location.hash.slice(1),key='brightal-order:'+number;
  if(/^[\w-]{43}$/.test(incoming)){try{sessionStorage.setItem(key,incoming);}catch{}history.replaceState(null,'',location.pathname);return incoming;}
  try{return sessionStorage.getItem(key)||'';}catch{return '';}
 });
 const [photoReady,setPhotoReady]=useState(false);
 const [req,setReq]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[ready,setReady]=useState(false),[runtime,setRuntime]=useState(false);
 const [form,setForm]=useState({email:'',shipping:{name:'',country:'Magyarország',zip:'',city:'',street:'',houseNumber:'',extra:''}}),[checks,setChecks]=useState({}),[note,setNote]=useState('');
 const endpoint='/guest-orders/'+encodeURIComponent(number),headers={Authorization:'Bearer '+token};
 const messages={INVALID_DESIGN_GEOMETRY:customerText("A terv geometriai javítást igényel. Kérj módosítást a műhelytől; a megrendelés addig nem véglegesíthető."),ORDER_LINK_INVALID:customerText("A hivatkozás érvénytelen. Nyisd meg a rendeléshez kapott e-mailben szereplő teljes linket."),OFFER_CHANGED:customerText("Az ajánlat időközben megváltozott. Frissítsd az oldalt, és ellenőrizd újra."),OFFER_EXPIRED:customerText("Az ajánlat lejárt. Kérj új ajánlatot vagy módosítást."),ADDRESS_REQUIRED:customerText("Töltsd ki a nevet és a teljes szállítási címet."),EMAIL_MISMATCH:customerText("A rendeléshez eredetileg megadott e-mail-címet használd."),APPROVAL_REQUIRED:customerText("A véglegesítéshez fogadd el a nyilatkozatokat."),NOT_PAYABLE:customerText("Ez az ajánlat jelenleg nem hagyható jóvá.")};
 const fail=e=>setError(messages[e.code]||customerText("A művelet nem sikerült. Kérjük, próbáld újra."));
 useEffect(()=>{let live=true;api(endpoint,{headers}).then(d=>{if(!live)return;setReq(d.request);setForm(f=>({...f,email:d.request.customer.email,shipping:{...f.shipping,name:d.request.customer.name==='Vásárlónk'?'':d.request.customer.name}}));}).catch(e=>{if(live)fail(e);});return()=>{live=false;};},[number,token]);
 useEffect(()=>{if(req?.design&&!req.acceptance)loadRingRuntime().then(()=>setRuntime(true)).catch(()=>setError(customerText("A 3D nézet nem tölthető be. Frissítsd az oldalt.")));},[req?.design?.sha256]);
 const post=async(action,body)=>{setBusy(true);setError('');try{const d=await api(endpoint+'/'+action,{method:'POST',headers,body});setReq(d.request);setChecks({});if(action==='revision'){setNote('');toast(customerText("A módosítási kérésedet elküldtük. Új ajánlatot küldünk e-mailben; addig ne utalj."));}}catch(e){fail(e);}finally{setBusy(false);}};
 const download=async(kind='design.json')=>{try{const res=await fetch('/api'+endpoint+'/'+kind,{headers});if(!res.ok)throw Error();const url=URL.createObjectURL(await res.blob()),a=document.createElement('a');a.href=url;a.download=number+(kind==='terms'?'-ASZF.txt':'-design.json');a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch{setError(customerText("A terv letöltése nem sikerült."));}};
 if(!req)return <div className="page"><div className="wrap-n"><h1 className="h-display">{customerText("Rendelés megtekintése")}</h1>{error?<p role="alert">{error}</p>:<Spinner dark/>}<OrderContact/></div><Footer/></div>;
 const o=req.finalOffer,accepted=!!req.acceptance,expired=o&&Date.parse(o.validUntil)<=Date.now();
 if(accepted)return <OrderPaymentPage req={req}/>;
 const Viewer=window.BrightalBuilder?.OrderViewer;
 const declarations=[['designApproved',customerText("A fenti látványtervet és a megrendelésben szereplő valamennyi termékparamétert – különösen a méretet, az anyagot, a nemesfém finomságát, a kövek adatait és az esetleges gravírozást – ellenőriztem, és azokat jóváhagyom. Tudomásul veszem, hogy az ékszer ezen jóváhagyott adatok alapján kerül egyedileg legyártásra.")],['termsAccepted',customerText("Az Általános Szerződési Feltételeket elolvastam és elfogadom.")],['priceAccepted',customerText("A szállítást is tartalmazó teljes végösszeget elfogadom.")],['privacyRead',customerText("Az Adatkezelési Tájékoztatót megismertem.")],['withdrawalAcknowledged',customerText("Tudomásul veszem az egyedileg gyártott ékszerre vonatkozó, az ÁSZF-ben ismertetett elállási feltételeket.")],['paymentObligation',customerText("A megrendelés fizetési kötelezettséggel jár.")]];
 const valid=declarations.every(([k])=>checks[k])&&['name','country','zip','city','street','houseNumber'].every(k=>form.shipping[k].trim())&&form.email.trim().toLowerCase()===req.customer.email&&(!req.design||ready)&&(!o?.photoDesign||photoReady);
 return <div className="page"><div className="wrap-n guest-order">
  <h1 className="h-display page-title">{accepted?customerText("Sikeres rendelés"):o?customerText("Látványterv jóváhagyása és megrendelés"):customerText("Megérkezett az elképzelésed")}</h1>
  <div className="ref-box"><span>{customerText("Rendelési azonosító")}</span><strong>{req.requestNumber}</strong></div>
  {accepted?<><p role="status">{customerText("A jóváhagyásodat és a szállítási adataidat rögzítettük.")}</p><BankTransfer req={req}/><p>{customerText("Szállítás:")} {req.acceptance.shippingAddress}</p></>:!o?<p>{customerText("Az ajánlat egyeztetés alatt áll. A végleges látványtervet és ajánlatot e-mailben küldjük. Most még nincs fizetési kötelezettséged.")}</p>:null}
  {req.design&&runtime&&Viewer?<Viewer lang={LANG} design={req.design} onReady={setReady}/>:req.design?<p>{customerText("3D látványterv betöltése…")}</p>:null}
  {o&&!req.design&&o.photoDesign&&<PhotoOrderViewer key={o.photoDesign.sha256} design={o.photoDesign} onReady={setPhotoReady}/>}
  {o&&!req.design&&!o.photoDesign&&req.visual&&<GuestVisual src={'/api'+endpoint+'/visual'} token={token}/>}

  <h2 className="h-display">{customerText("A gyűrűd részletei")}</h2><p style={{whiteSpace:'pre-wrap'}}>{o?.specification||req.productSummary}</p>
  {o&&<dl className="kv">{[[customerText("Ékszer vételára"),money(o.productPrice)],[customerText("Szállítási díj"),money(o.shippingFee)],[customerText("Fizetendő végösszeg"),money(o.total)],[customerText("Várható gyártási idő"),o.productionTime],[customerText("Várható átadás / feladás"),o.deliveryTime],[customerText("Szállítás módja"),o.shippingMethod],[customerText("Ajánlat érvényessége"),fmtDate(o.validUntil)]].map(([k,v])=><React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>}
  {o&&<aside className="note-box"><h2>{customerText("Előbb ellenőrizd az ajánlatot")}</h2><p>{customerText("A megtekintés nem jelent megrendelést. Ellenőrizd a tervet, a gyűrű méretét, anyagát, köveit, a szállítással együtt fizetendő végösszeget és a határidőket. A gyártási idő és a kézbesítés ideje külön értendő. Ha bármi hiányzik vagy nem megfelelő, az alábbi mezőben kérj módosítást.")}</p><p>{customerText("Ha mindent rendben találtál, töltsd ki a szállítási adatokat és fogadd el a nyilatkozatokat. A „Megrendelem – fizetési kötelezettséggel” gomb hozza létre a megrendelést. Ezután megmutatjuk a banki átutalás adatait; itt nem történik automatikus pénzlevonás.")}</p></aside>}
  {o&&!accepted&&req.status==='approved'&&!expired&&<form onSubmit={e=>{e.preventDefault();post('accept',{...form,...checks,offerId:o.id,offerDigest:o.digest});}}>
   <h2 className="h-display">{customerText("Szállítási adatok")}</h2><div className="grid-2-gap">{[['name',customerText("Teljes név")],['country',customerText("Ország")],['zip',customerText("Irányítószám")],['city',customerText("Város / település")],['street',customerText("Utca")],['houseNumber',customerText("Házszám")],['extra',customerText("Emelet, ajtó (nem kötelező)")]].map(([k,label])=><label className="field" key={k}>{label}<input className="input" required={k!=='extra'} maxLength={250} value={form.shipping[k]} onChange={e=>setForm(f=>({...f,shipping:{...f.shipping,[k]:e.target.value}}))}/></label>)}</div>
   <label className="field">{customerText("E-mail-cím")}<input className="input" type="email" required value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/></label>
   <p>{customerText("A megadott név és cím a számlázási cím is. Eltérő számlázási adatokhoz kérj egyeztetést a véglegesítés előtt.")}</p>
   {declarations.map(([k,label])=><label key={k} className="checkline"><input type="checkbox" checked={!!checks[k]} onChange={e=>setChecks(c=>({...c,[k]:e.target.checked}))}/><span>{label}{k==='termsAccepted'&&<> <a href="/aszf" target="_blank" rel="noopener noreferrer">{customerText("ÁSZF megnyitása")}</a> · <button type="button" className="legal-link" onClick={()=>download('terms')}>{customerText("ÁSZF letöltése")}</button></>}{k==='privacyRead'&&<> <a href="/adatkezeles" target="_blank" rel="noopener noreferrer">{customerText("Adatkezelési tájékoztató")}</a></>}</span></label>)}
   {!valid&&<p role="status">{customerText("A megrendeléshez töltsd ki az összes kötelező címadatot, használd az ajánlatkéréskor megadott e-mail-címedet és jelöld be valamennyi nyilatkozatot.")}{((req.design&&!ready)||(o?.photoDesign&&!photoReady))&&customerText(" A 3D látványterv betöltését is meg kell várnod. Ha nem jelenik meg, frissítsd az oldalt, vagy kérj segítséget; addig ne rendeld meg.")}</p>}
   <button className="btn btn-dark btn-block" disabled={!valid||busy}>{busy?customerText("Megrendelés rögzítése…"):customerText("Megrendelem – fizetési kötelezettséggel")}</button>
  </form>}
  {expired&&!accepted&&<p role="status">{customerText("Az ajánlat lejárt. Kérj frissített ajánlatot az alábbi mezőben.")}</p>}
  {!accepted&&['submitted','approved'].includes(req.status)&&<section><h2 className="h-display">{customerText("Módosítást kérek")}</h2><p>{customerText("Írd le, min változtatnál, vagy kérj friss ajánlatot, ha a korábbi lejárt. A kérés elküldése után a jelenlegi ajánlat már nem fogadható el: egyeztetünk veled, majd új ajánlatot küldünk e-mailben. Addig ne indíts utalást.")}</p><label className="field">{customerText("Kért módosítások")}<textarea className="textarea" maxLength={2000} value={note} onChange={e=>setNote(e.target.value)}/></label><button className="btn btn-outline" disabled={busy||note.trim().length<3} onClick={()=>post('revision',{note})}>{customerText("Módosítási kérés elküldése")}</button></section>}
  {error&&<p role="alert" className="err-msg">{error}</p>}<OrderContact/>
 </div><Footer/></div>;
}

function BuilderPage() {
  const { lang, navigate } = useA();
  const [loaded, setLoaded] = useState(!!window.BrightalBuilder);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    if (!builderLoad) builderLoad = new Promise((resolve, reject) => {
      if (window.BrightalBuilder) return resolve();
      const script = document.createElement('script');
      script.src = '/builder/bundle.js'; script.onload = resolve;
      script.onerror = () => { builderLoad = null; script.remove(); reject(new Error('Builder load failed')); };
      document.head.appendChild(script);
    });
    builderLoad.then(() => { if (live) setLoaded(true); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, []);
  if (failed) return <div className="center-screen"><p>{LANG === 'de' ? ("Der Designer konnte nicht geladen werden. Bitte lade die Seite neu.") : (lang === 'en' ? 'The designer could not load. Please reload.' : 'A tervező nem töltődött be. Kérjük, töltsd újra az oldalt.')}</p><button className="btn btn-dark" onClick={() => location.reload()}>{LANG === 'de' ? ("Neu laden") : (lang === 'en' ? 'Reload' : 'Újratöltés')}</button></div>;
  if (!loaded) return <div className="center-screen"><Spinner dark size={28}/></div>;
  const Builder = window.BrightalBuilder.RingBuilder;
  return <Builder lang={lang} onUpload={() => navigate('upload')} onQuote={draft => {
    window.brightalRingDraft = draft;
    try { localStorage.setItem('brightal-design-v1', JSON.stringify(draft.design)); } catch (e) {}
    try { const { file, ...saved } = draft; sessionStorage.setItem('brightal-quote-v1', JSON.stringify(saved)); } catch (e) {}
    navigate('designerQuote');
  }}/>;
}

function DiamondArtwork({stone}) {
 const [ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 return <div className={'diamond-preview '+(ready?'ready':'')}>
 {!ready&&!failed&&<div className="diamond-skeleton" aria-label="Termékkép betöltése"/>}
 {failed?<span className="diamond-image-fallback">{stone.shape} · {stone.carat} ct<br/>360° nézet megnyitása ↗</span>:<img src={stone.previewUrl} width="640" height="520" loading="lazy" decoding="async" alt={`${stone.shape} csiszolású gyémánt, ${stone.length} × ${stone.width} × ${stone.height} mm – 3D szemléltetés`} onLoad={()=>setReady(true)} onError={()=>setFailed(true)}/>}
 </div>;
}
function DiamondScene({stone}) {
 const host=useRef(null),engine=useRef(null);const [error,setError]=useState(false),[loaded,setLoaded]=useState(false),[rotate,setRotate]=useState(!matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{let live=true;loadRingRuntime().then(()=>{if(live){engine.current=new window.BrightalBuilder.DiamondViewer(host.current,stone,()=>setError(true));setLoaded(true);}}).catch(()=>setError(true));return()=>{live=false;engine.current?.dispose();};},[stone.id]);
 return <div className="diamond-view"><div className="diamond-canvas" ref={host}/>{!loaded&&!error&&<div className="diamond-skeleton" role="status">3D…</div>}{error&&<p role="alert">A 3D nézet nem tölthető be.</p>}<div className="diamond-tools"><button onClick={()=>engine.current?.zoom(.8)} aria-label="Nagyítás">+</button><button onClick={()=>engine.current?.zoom(1.2)} aria-label="Kicsinyítés">−</button><button aria-pressed={rotate} onClick={()=>{setRotate(!rotate);if(engine.current)engine.current.controls.autoRotate=!rotate;}}>Forgatás</button><button onClick={()=>engine.current?.view('hero')}>Nézet visszaállítása</button><button onClick={()=>{const box=host.current.parentElement;if(document.fullscreenElement)document.exitFullscreen();else box.requestFullscreen?.().catch(()=>setError(true));}}>Teljes képernyő</button></div><small>Húzás: forgatás · görgetés: nagyítás · jobb húzás / két ujj: eltolás</small></div>;
}
const DIAMOND_CHOICES={shape:['round','oval','pear','emerald','radiant','cushion','princess','marquise','asscher','heart'],color:['D','E','F','G','H','I','J','K','L','M'],clarity:['FL','IF','VVS1','VVS2','VS1','VS2','SI1','SI2'],cut:['Excellent','Very Good','Good','Fair','Poor','Not graded'],polish:['Excellent','Very Good','Good','Fair','Poor','Not graded'],symmetry:['Excellent','Very Good','Good','Fair','Poor','Not graded'],fluorescence:['None','Faint','Medium','Strong','Very Strong']};
function DiamondCombination({value,onChange}){
 return <div className="cad-fields">{Object.entries(DIAMOND_CHOICES).map(([key,options])=><label key={key}>{({shape:'Forma',color:'Szín',clarity:'Tisztaság',cut:'Csiszolás',polish:'Polírozás',symmetry:'Szimmetria',fluorescence:'Fluoreszcencia'})[key]}<select value={value[key]||options[0]} onChange={e=>onChange({...value,[key]:e.target.value})}>{options.map(x=><option key={x}>{x}</option>)}</select></label>)}<label>Karát<input type="number" min="0.1" max="30" step="0.01" value={value.carat} onChange={e=>onChange({...value,carat:Number(e.target.value)})}/></label></div>;
}
function DiamondSourcing(){
 const {user,isAdmin,setAuthModal,lang}=useA();
 const [value,setValue]=useState({shape:'round',color:'F',clarity:'VS1',carat:1}),[message,setMessage]=useState(''),[busy,setBusy]=useState(false),[offer,setOffer]=useState(null),[loading,setLoading]=useState(true),[terms,setTerms]=useState(false),[revision,setRevision]=useState(0);
 const orderKey=useRef(null);
 const errors={NO_SUPPLIER_OBSERVATIONS:'Az árak feltöltése folyamatban van.',PRICE_UNAVAILABLE:'Az ár jelenleg nem elérhető. Kérjük, próbáld újra később.',INVALID_COMBINATION:'Válassz 0,10 és 30 ct közötti karátértéket.',PRICE_CHANGED:'Az ár megváltozott. Frissítsd az árat, majd fogadd el az új összeget.'};
 useEffect(()=>{let live=true;setOffer(null);setLoading(true);setMessage('');setTerms(false);orderKey.current=null;
  const timer=setTimeout(()=>api('/diamonds/offer',{method:'POST',body:value}).then(x=>{if(live)setOffer(x);}).catch(e=>{if(live)setMessage(errors[e.code]||'Az ár nem tölthető be.');}).finally(()=>{if(live)setLoading(false);}),200);
  return()=>{live=false;clearTimeout(timer);};
 },[value,revision]);
 const buy=async()=>{if(!user){setAuthModal('login');return;}setBusy(true);setMessage('');
  try{if(!orderKey.current)orderKey.current=crypto.randomUUID();const {request}=await api('/diamonds/combination/order',{method:'POST',body:{...value,expectedPrice:offer.price,orderKey:orderKey.current,acceptTerms:terms,lang}});setMessage('Rendelés rögzítve: '+request.requestNumber+'. A fiókodban is megtalálod.');location.href='/rendeleseim';}
  catch(e){if(e.code==='PRICE_CHANGED'){setOffer(null);setTerms(false);}setMessage(errors[e.code]||'A fizetés nem indult el. Próbáld újra, vagy nyisd meg a rendelést a fiókodban.');}finally{setBusy(false);}
 };
 return <section className="diamond-import" aria-label="Egyedi gyémánt vásárlása"><h2>Válaszd ki a gyémántodat</h2><p>10 forma · D–M szín · FL–SI2 tisztaság · 0,10–30 ct. Egyedileg beszerzendő laboratóriumi gyémánt, tanúsítvány a beszerzéskor.</p><fieldset disabled={busy} style={{border:0,padding:0}}><DiamondCombination value={value} onChange={v=>{setOffer(null);setLoading(true);setTerms(false);setValue(v);}}/></fieldset><div aria-live="polite">{loading?<p>Ár kiszámítása…</p>:offer?<><h3>Bruttó ár: {offer.price.toLocaleString('hu-HU')} Ft</h3><p>A megrendeléskor rögzített ár a gyémánt ára; a szállítás egyeztetése külön történik.</p></>:<p>Az ár jelenleg nem elérhető.</p>}</div>{offer&&!isAdmin&&<><label><input type="checkbox" checked={terms} disabled={busy} onChange={e=>setTerms(e.target.checked)}/> Elfogadom az <a href="/aszf" target="_blank" rel="noopener noreferrer">ÁSZF-et</a>, és tudomásul veszem, hogy egyedileg beszerzendő követ rendelek.</label><button className="btn btn-dark" disabled={busy||!terms||loading} onClick={buy}>{busy?'Rendelés leadása…':user?'Rendelés leadása':'Belépés és rendelés'}</button></>}{isAdmin&&<p>Vásárláshoz vásárlói fiókkal jelentkezz be.</p>}<button className="btn btn-ghost" disabled={busy||loading} onClick={()=>setRevision(x=>x+1)}>Ár frissítése</button><p role="status">{message}</p></section>;
}
function SupplierEvidenceAdmin(){
 const [data,setData]=useState(null),[message,setMessage]=useState('');
 useEffect(()=>{const refresh=()=>api('/diamonds/supplier/model').then(setData).catch(e=>setMessage(e.message));refresh();window.addEventListener('supplier-model-updated',refresh);return()=>window.removeEventListener('supplier-model-updated',refresh);},[]);
 return <details className="diamond-import"><summary>DIPEN · forrásellenőrzés és privát biztonsági mentés</summary>
  <p>Az egységármodell kizárólag elkülönített kőárakat használ. A csomagárakat, szállítást és bizonytalan tételeket az alábbi ellenőrzési jegyzék őrzi. Kevés adatból a nem megfigyelt formák, színek és tisztaságok felára nem azonosítható; az ezekre kapott ár extrapoláció.</p>
  {data?.reviewNotes?.map((x,i)=><article key={i}><p>{x.summary}</p><p><strong>Kezelés:</strong> {x.reason}</p></article>)}
  <a className="btn btn-ghost" href="/api/diamonds/supplier/model/export" download>Teljes privát modell letöltése (JSON)</a>
  <label>Teljes modell visszatöltése (felülírja a jelenlegi modellt)<input type="file" accept=".json" onChange={async e=>{
   const file=e.target.files[0];if(!file)return;
   try{if(file.size>1000000)throw Error('Legfeljebb 1 MB.');const next=JSON.parse(await file.text());await api('/diamonds/supplier/model',{method:'POST',body:next});window.dispatchEvent(new Event('supplier-model-updated'));setMessage('Modell mentve, az árbecslő adatai frissítve.');}
   catch(err){setMessage(err.message);}finally{e.target.value='';}
  }}/></label><p>A letöltés beszállítói árakat tartalmaz. Saját szerverre költözéshez használd; ne tedd nyilvános repóba.</p><p role="status">{message}</p>
 </details>;
}
function SupplierAdmin(){
 const [data,setData]=useState(null),[value,setValue]=useState({shape:'oval',color:'F',clarity:'VS1',carat:1}),[result,setResult]=useState(null),[message,setMessage]=useState('');
 useEffect(()=>{const refresh=()=>api('/diamonds/supplier/model').then(x=>{setData(x);setResult(null);}).catch(e=>setMessage(e.message));refresh();window.addEventListener('supplier-model-updated',refresh);return()=>window.removeEventListener('supplier-model-updated',refresh);},[]);
 const save=async next=>{try{setData(await api('/diamonds/supplier/model',{method:'POST',body:next}));setResult(null);window.dispatchEvent(new Event('supplier-model-updated'));setMessage('Privát beszállítói adatok mentve.');}catch(e){setMessage(e.message);}};
 return <details className="diamond-import"><summary>DIPEN · beszerzési becslés és adatok</summary><p>A becslés a rögzített egységárakból készül. A szállítás külön tétel. Történeti ár vagy interpoláció nem készletigazolás és nem garantált mai ajánlat.</p>{data&&<><p>{data.observations.length} megfigyelés · adatok kizárólag az admin számára.</p><label>Megfigyelések importálása (JSON-tömb)<input type="file" accept=".json" onChange={async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>240000)throw Error('Legfeljebb 240 KB.');await save({...data,observations:JSON.parse(await f.text())});}catch(err){setMessage(err.message);}finally{e.target.value='';}}}/></label><small>Mezők: id, shape, color, clarity, carat, usd (egységár), currency: USD, date (ÉÉÉÉ-HH-NN), kind: purchase vagy quote, stoneOnly: true, evidence. Az import a teljes megfigyeléslistát cseréli.</small><div className="cad-fields"><label>USD/HUF<input type="number" step="0.01" min="0.01" value={data.fx?.hufPerUsd||''} onChange={e=>setData({...data,fx:{...data.fx,hufPerUsd:e.target.value}})}/></label><label>Árfolyam forrása<input value={data.fx?.source||''} onChange={e=>setData({...data,fx:{...data.fx,source:e.target.value}})}/></label></div><button className="btn btn-ghost" onClick={()=>save({...data,fx:{...data.fx,checkedAt:new Date().toISOString()}})}>Árfolyam rögzítése most ellenőrzöttként</button><p>Utolsó árfolyam-ellenőrzés: {data.fx?.checkedAt||'Nincs'}</p><DiamondCombination value={value} onChange={v=>{setValue(v);setResult(null);}}/><button className="btn btn-dark" onClick={async()=>{try{setResult(await api('/diamonds/supplier/estimate',{method:'POST',body:value}));setMessage('');}catch(e){setResult(null);setMessage(e.message);}}}>Beszerzési becslés kiszámítása</button>{result&&<div role="status"><p>Modell: {result.modelVersion} · {result.confidence}</p><p>Kereskedelmi faktorok: {Object.entries(result.factorBreakdown||{}).map(([k,v])=>`${k}: ${v}×`).join(' · ')} · karátkitevő: {result.caratExponent}</p><p>Becsült kőár: {result.estimatedUsd} USD{result.estimatedCostHuf&&` · ${result.estimatedCostHuf} Ft`}</p><p>Bruttó eladási ár: {result.retailGrossHuf==null?'Árfolyam szükséges':result.retailGrossHuf.toLocaleString('hu-HU')+' Ft'}</p><p>Évesített trend: {result.annualTrendPercent==null?'Nincs elegendő adat':result.annualTrendPercent+'%'} · {result.trendPairs} összehasonlítható pár</p>{result.warnings.map(w=><p key={w}>⚠ {w}</p>)}<small>Felhasznált megfigyelések: {result.neighbors.map(x=>x.id).join(', ')}</small></div>}<details><summary>Rögzített ajánlatok és vásárlások</summary>{data.observations.map(x=><p key={x.id}>{x.date} · {x.shape} {x.carat} ct {x.color}/{x.clarity} · {x.usd} USD · {x.kind==='purchase'?'Vásárlás':'Ajánlat'}<br/><small>{x.evidence}</small></p>)}</details></>}<p role="alert">{message}</p></details>;
}
function DiamondsPage() {
 const {user,isAdmin,setAuthModal,navigate,lang}=useA();const [data,setData]=useState(null),[error,setError]=useState(''),[q,setQ]=useState({}),[selected,setSelected]=useState(null),[cart,setCart]=useState(()=>store.get('brightal-diamond-cart',[])),[busy,setBusy]=useState(false),[terms,setTerms]=useState(false);
 const dialog=useRef(null),opener=useRef(null),orderKey=useRef(null);const money=x=>x==null?'Ár egyeztetés alatt':new Intl.NumberFormat(LANG === 'de' ? ("de-DE") : (lang==='en'?'en-GB':'hu-HU'),{style:'currency',currency:'HUF',maximumFractionDigits:0}).format(x);
 useEffect(()=>{let alive=true;const timer=setTimeout(()=>api('/diamonds/configured?'+new URLSearchParams(Object.entries(q).filter(([,v])=>v!==''))).then(x=>{if(alive){setData(x);setError('');}}).catch(()=>{if(alive)setError('A választott paraméterekhez nem tölthető be az ár. Ellenőrizd a karátot és az admin árfolyam-beállítását.');}),180);return()=>{alive=false;clearTimeout(timer);};},[q]);
 useEffect(()=>{store.set('brightal-diamond-cart',cart);},[cart]);
 useEffect(()=>{const focus=()=>{const id=location.hash.slice(1);if(['diamond-search','diamond-cart'].includes(id)){const el=document.getElementById(id);el?.scrollIntoView({block:'start'});el?.focus({preventScroll:true});}};focus();window.addEventListener('hashchange',focus);return()=>window.removeEventListener('hashchange',focus);},[]);
 const choose=(x,event)=>{opener.current=event.currentTarget;setSelected(x);orderKey.current=crypto.randomUUID();setTerms(false);dialog.current.showModal();};
 const close=()=>{dialog.current.close();setSelected(null);opener.current?.focus();};
 const filtered=(data?.items||[]).filter(x=>{
   for(const key of ['shape','color','clarity','cut','polish','symmetry','fluorescence'])if(q[key]&&q[key]!==x[key])return false;
   if(q.certificate&&!x.certificate?.number.includes(q.certificate))return false;
   for(const key of ['carat','price','ratio','depth','table']){if(x[key]==null&&(q[key+'Min']||q[key+'Max']))return false;if(q[key+'Min']!==undefined&&q[key+'Min']!==''&&x[key]<Number(q[key+'Min']))return false;if(q[key+'Max']!==undefined&&q[key+'Max']!==''&&x[key]>Number(q[key+'Max']))return false;}return true;
 }).sort((a,b)=>q.sort==='desc'?b.price-a.price:a.price-b.price);
 const order=async()=>{if(!user){setAuthModal('login');close();return;}setBusy(true);setError('');try{const {request}=await api('/diamonds/combination/order',{method:'POST',body:{shape:selected.shape,color:selected.color,clarity:selected.clarity,carat:selected.carat,cut:selected.cut,polish:selected.polish,symmetry:selected.symmetry,fluorescence:selected.fluorescence,expectedPrice:selected.price,orderKey:orderKey.current,acceptTerms:terms,lang}});setCart(cart.filter(id=>id!==selected.id));location.href='/rendeleseim';}catch(e){setError(({PRICE_CHANGED:'Az ár megváltozott. Frissítsd a katalógust a vásárlás előtt.',PRICE_UNAVAILABLE:'Az ár ellenőrzése folyamatban van.',STONE_RESERVED:'Ez a kő már foglalt.',STONE_NOT_PURCHASABLE:'Ez a kő nem rendelhető.'})[e.code]||'A rendelés nem fejeződött be. Ellenőrizd a Rendeléseim menüpontot, mielőtt újrapróbálod.');}finally{setBusy(false);}};
 const labels={shape:'Forma',color:'Szín',clarity:'Tisztaság',cut:'Csiszolás',polish:'Polírozás',symmetry:'Szimmetria',fluorescence:'Fluoreszcencia',carat:'Karát',price:'Ár (Ft)',ratio:'Méretarány',depth:'Depth (%)',table:'Table (%)'};
 return <div className="page diamond-page"><div className="wrap"><span className="eyebrow">BRIGHTAL / LOOSE DIAMONDS</span><h1 className="h-display">Laboratóriumi gyémántok</h1><p className="lead-sm">Egyetlen kő. Végtelen lehetőség.</p>{data?.items.some(x=>x.demo)&&<p className="diamond-demo" role="status">Fejlesztési mintakatalógus. A mintákhoz nem tartozik IGI-tanúsítvány, és nem vásárolhatók meg.</p>}
 {error&&<p role="alert">{error} <button onClick={()=>location.reload()}>Újrapróbálás</button></p>}
 <aside id="diamond-cart" tabIndex={-1} className="diamond-cart"><strong>Kosár · {cart.length} kő</strong>{!cart.length&&<p>A kosarad még üres.</p>}{cart.map(id=>{const x=data?.items.find(x=>x.id===id);return <div key={id}><button onClick={e=>x&&choose(x,e)} disabled={!x}>{x?`${x.shape} · ${x.carat} ct · ${money(x.price)}`:id}</button><button onClick={()=>setCart(cart.filter(y=>y!==id))}>Eltávolítás</button></div>;})}<small>A kosár nem foglalja le a követ. A kövek egyenként fizethetők ki.</small></aside>
 <DiamondSourcing/>
 <div className="diamond-layout"><aside id="diamond-search" tabIndex={-1} className="diamond-filters" aria-label="Gyémántszűrők"><h2>Találd meg a sajátodat</h2>{['shape','color','clarity'].map(key=><label key={key}>{labels[key]}<select value={q[key]||''} onChange={e=>setQ({...q,[key]:e.target.value})}><option value="">Mind</option>{data?.facets[key].map(v=><option key={v}>{v}</option>)}</select></label>)}{['carat','price'].map(key=><fieldset key={key}><legend>{labels[key]}</legend>{['Min','Max'].map((end,i)=><input key={end} type="number" min="0" step="any" placeholder={i?'Maximum':'Minimum'} aria-label={labels[key]+(i?' maximum':' minimum')} value={q[key+end]||''} onChange={e=>setQ({...q,[key+end]:e.target.value})}/>)}</fieldset>)}
 <details><summary>Részletes szűrők</summary>{['cut','polish','symmetry','fluorescence'].map(key=><label key={key}>{labels[key]}<select value={q[key]||''} onChange={e=>setQ({...q,[key]:e.target.value})}><option value="">Mind</option>{data?.facets[key].map(v=><option key={v}>{v}</option>)}</select></label>)}{['ratio','depth','table'].map(key=><fieldset key={key}><legend>{labels[key]}</legend>{['Min','Max'].map((end,i)=><input key={end} type="number" min="0" step="any" placeholder={i?'Maximum':'Minimum'} aria-label={labels[key]+end} value={q[key+end]||''} onChange={e=>setQ({...q,[key+end]:e.target.value})}/>)}</fieldset>)}<label>IGI-azonosító<input value={q.certificate||''} onChange={e=>setQ({...q,certificate:e.target.value})}/></label></details><button className="btn btn-ghost" onClick={()=>setQ({})}>Szűrők törlése</button></aside>
 <section><div className="diamond-results"><span role="status">{data?`${filtered.length} gyémánt`:'Betöltés…'}</span><label>Rendezés <select value={q.sort||'asc'} onChange={e=>setQ({...q,sort:e.target.value})}><option value="asc">Ár szerint növekvő</option><option value="desc">Ár szerint csökkenő</option></select></label></div><div className="diamond-grid">{!data&&!error&&Array.from({length:6},(_,i)=><div className="diamond-skeleton" key={i}/>)}{filtered.map(x=><button className="diamond-card" key={x.id} onClick={e=>choose(x,e)}><DiamondArtwork stone={x}/><span>{x.fulfilment==='sourced'?'Egyedileg beszerzendő':x.demo?'Fejlesztési minta':'IGI · '+x.certificate?.number}</span><h2>{x.carat.toFixed(2)} ct · {x.shape}</h2><p>{x.color} · {x.clarity} · {x.cut}</p><strong>{money(x.price)}</strong><small>Részletek és 360° nézet ↗</small></button>)}</div>{data&&!filtered.length&&<p>Nincs a szűrésnek megfelelő kő. Módosítsd a feltételeket.</p>}</section></div>
 <dialog ref={dialog} className="diamond-dialog" onCancel={close} aria-label="Gyémánt adatlap"><button className="diamond-close" onClick={close} aria-label="Bezárás">×</button>{selected&&<><h2>{selected.carat} ct · {selected.shape}</h2><div className="diamond-detail"><DiamondScene stone={selected}/><section><p>{selected.illustrative?'Paraméterek alapján beszerzendő gyémánt. A 3D kép és a méretek szemléltető adatok; a tényleges méreteket és tanúsítványt a beszerzéskor adjuk meg.':'Parametrikus szemléltetés; a tényleges követ a tanúsítvány írja le.'}</p><dl>{['shape','carat','color','clarity','cut','polish','symmetry','fluorescence','depth','table','ratio'].map(key=><div key={key}><dt>{labels[key]}</dt><dd>{selected[key]}</dd></div>)}<div><dt>Méretek</dt><dd>{selected.length} × {selected.width} × {selected.height} mm</dd></div></dl>{selected.certificate&&<a href={selected.certificate.url} target="_blank" rel="noopener noreferrer">IGI {selected.certificate.number} ↗</a>}<h3>Bruttó ár: {money(selected.price)}</h3><p>A szállítás egyeztetése külön történik.</p>{selected.purchasable&&!isAdmin?<><button className="btn btn-ghost" onClick={()=>setCart([...new Set([...cart,selected.id])])}>{cart.includes(selected.id)?'Kosárban':'Kosárba'}</button><label><input type="checkbox" checked={terms} onChange={e=>setTerms(e.target.checked)}/> Elfogadom az <a href="/aszf" target="_blank" rel="noopener noreferrer">ÁSZF-et</a>, és tudomásul veszem, hogy egyedileg beszerzendő követ rendelek.</label><button className="btn btn-dark" disabled={!terms||busy} onClick={order}>{busy?'Rendelés leadása…':user?'Rendelés leadása':'Belépés és rendelés'}</button></>:<p>{isAdmin&&selected.purchasable?'Vásárláshoz vásárlói fiókkal jelentkezz be.':'Ez a kombináció jelenleg nem vásárolható meg.'}</p>}{error&&<p role="alert">{error}</p>}</section></div></>}</dialog>
 </div><Footer/></div>;
}
function DiamondImport() {
 const [message,setMessage]=useState(''),[authorized,setAuthorized]=useState(false),[busy,setBusy]=useState(false);
 return <details className="diamond-import"><summary>Gyémántkatalógus importálása (JSON)</summary><p>A teljes katalógust cseréli. Ellenőrzött IGI-adat és engedélyezett referenciaár szükséges az eladható kövekhez.</p><label><input type="checkbox" checked={authorized} onChange={e=>setAuthorized(e.target.checked)}/> Az adatforrás használatára jogosult vagyok; a tanúsítványokat ellenőriztem.</label><input aria-label="Gyémántkatalógus JSON" type="file" accept=".json" disabled={!authorized||busy} onChange={async e=>{const file=e.target.files[0];if(!file)return;setBusy(true);try{if(file.size>240000)throw new Error('A fájl legfeljebb 240 KB lehet.');const items=JSON.parse(await file.text());const r=await api('/diamonds/import',{method:'POST',body:{items,authorized}});setMessage(`${r.imported} kő importálva.`);}catch(err){setMessage(err.message);}finally{setBusy(false);e.target.value='';}}}/><p role="status">{message}</p></details>;
}

function AdminCad(){
 const [source,setSource]=useState('own'),[requests,setRequests]=useState([]),[library,setLibrary]=useState([]),[jobs,setJobs]=useState([]),[config,setConfig]=useState(null),[parameters,setParameters]=useState(null),[schema,setSchema]=useState(null),[job,setJob]=useState(null),[message,setMessage]=useState('');
 const refresh=()=>{try{setLibrary(JSON.parse(localStorage.getItem('brightal-library-v2')||'[]'));}catch{setLibrary([]);}api('/admin/cad/jobs').then(x=>setJobs(x.jobs)).catch(()=>setMessage('Az exportlista nem tölthető be.'));};
 useEffect(()=>{api('/admin/cad/schema').then(setSchema).catch(()=>{});api('/admin/requests?source=designer').then(x=>setRequests(x.requests)).catch(()=>{});refresh();window.addEventListener('storage',refresh);return()=>window.removeEventListener('storage',refresh);},[]);
 useEffect(()=>{if(!job||!['queued','running'].includes(job.status))return;const timer=setInterval(()=>api('/admin/cad/jobs/'+job.id).then(j=>{setJob(j);if(!['queued','running'].includes(j.status))refresh();}).catch(()=>setMessage('Az állapot nem tölthető be.')),1500);return()=>clearInterval(timer);},[job?.id,job?.status]);
 const selected=()=>{if(source==='preset:pinkmarquise')return {style:'pinkmarquise',metal:'yellow14',size:54};if(source==='own'){const own=JSON.parse(localStorage.getItem('brightal-design-v1')||'null');return own?.design||own?.config||own;}if(source.startsWith('saved:'))return library.find(x=>String(x.id)===source.slice(6))?.design;return requests.find(x=>x.id===source)?.design?.config;};
 const load=async()=>{try{const c=selected();if(!c)throw Error('Előbb ments egy tervet a gyűrűtervezőben, majd frissítsd a listát.');setConfig(c);setParameters(null);setJob(null);setMessage('');if(schema?.styles.includes(c.style)){const result=await api('/admin/cad/parameters',{method:'POST',body:{config:c}});setParameters(result.parameters);}}catch(e){setMessage(e.message);}};
 const generate=async mode=>{try{const c=config||selected();if(!c)throw Error('Válassz mentett tervet.');const body={config:c,name:library.find(x=>'saved:'+x.id===source)?.name||c.style};if(mode==='cad'){const {stones,...overrides}=parameters;body.overrides=overrides;}setJob(await api('/admin/cad/'+(mode==='mesh'?'mesh-jobs':'jobs'),{method:'POST',body}));setMessage('');}catch(e){setMessage(e.message);}};
 const download=async(j,format)=>{try{const r=await api('/admin/cad/jobs/'+j.id+'/download',{method:'POST',body:{format}});location.href=r.url;}catch(e){setMessage(e.message);}};
 const labels={innerDiameter:'Belső átmérő (mm)',width:'Sínszélesség',thickness:'Sínvastagság',stoneLength:'Kő hossza',stoneWidth:'Kő szélessége',stoneDepth:'Kő mélysége',bezelWall:'Bezel falvastagság',prongDiameter:'Karom átmérő',prongCount:'Karmok száma',prongRotation:'Karmok szöge',underOpening:'Kő alatti nyílás',settingHeight:'Foglalatmagasság',sideSize:'Mellékkő mérete',sideCount:'Mellékkövek száma',minimumWall:'Minimális anyagvastagság',allowance:'Gyártási ráhagyás',tolerance:'Foglalási hézag',sculpt:'Íveltség',gap:'Nyitott rész'};
 return <details className="diamond-import" open><summary>Admin CAD-műhely · mentett tervek és letöltések</summary><p>Minden mentett modell pontos 3D terve exportálható. A támogatott családokhoz külön parametrikus STEP is készíthető.</p><label>Mentett gyűrűtervek<select value={source} onChange={e=>{setSource(e.target.value);setConfig(null);setParameters(null);setJob(null);setMessage('');}}><option value="own">Legutóbb mentett terv</option><option value="preset:pinkmarquise">Pink Marquise Halo · katalógusmodell</option><optgroup label="Saját gyűjtemény">{library.map(x=><option key={x.id} value={'saved:'+x.id}>{x.name} · {x.design?.style}</option>)}</optgroup><optgroup label="Vásárlói rendelések">{requests.map(r=><option key={r.id} value={r.id}>{r.requestNumber} · {r.design?.name||r.design?.config.style}</option>)}</optgroup></select></label><div className="cad-actions"><button className="btn btn-ghost" onClick={refresh}>Lista frissítése</button><button className="btn btn-ghost" onClick={load}>Terv megnyitása</button><button className="btn btn-dark" disabled={['queued','running'].includes(job?.status)} onClick={()=>generate('mesh')}>{source==='preset:pinkmarquise'||config?.style==='pinkmarquise'?'3D/CAD export · STL / OBJ / ZIP / STEP / 3MF':'3D terv elkészítése · STL / OBJ / ZIP'}</button></div>{config?.style==='pinkmarquise'&&<p>A katalógusmodell azonos geometriája: STEP (facettált CAD), színes 3MF, OBJ és fém STL. Nem parametrikus STEP.</p>}{config&&config.style!=='pinkmarquise'&&!schema?.styles.includes(config.style)&&<p>Ehhez a modellhez az eredeti gyűrűgeometria tölthető le OBJ-ként, validált fémtest esetén STL-ként is. Parametrikus STEP ehhez a családhoz még nincs.</p>}
 {parameters&&<details><summary>Parametrikus STEP · műszaki beállítások</summary><div className="cad-fields">{Object.entries(schema?.limits||{}).map(([key,[min,max]])=><label key={key}>{labels[key]}<input type="number" min={min} max={max} step={['prongCount','sideCount'].includes(key)?1:.01} value={parameters[key]} onChange={e=>setParameters({...parameters,[key]:Number(e.target.value)})}/></label>)}</div><button className="btn btn-dark" disabled={['queued','running'].includes(job?.status)} onClick={()=>generate('cad')}>STEP generálása és ellenőrzése</button></details>}
 {job&&<div role="status"><p>{({queued:'Várakozik…',running:'3D export készül…',ready:'A letölthető fájlok elkészültek.',failed:'Az export nem készült el.'})[job.status]}</p>{job.error&&<p>{job.error}</p>}{job.report&&<p>{job.report.warning}</p>}{job.status==='ready'&&<div className="cad-actions">{job.formats?.map(f=><button className="btn btn-dark" key={f} onClick={()=>download(job,f)}>{f.toUpperCase()} letöltés</button>)}</div>}</div>}
 <label>Korábban elkészült exportok<select value={job?.id||''} onChange={e=>{setJob(jobs.find(j=>j.id===e.target.value)||null);setMessage('');}}><option value="">Válassz elkészült 3D tervet</option>{jobs.map(j=><option key={j.id} value={j.id}>{j.source?.name||j.source?.config?.style||'Gyűrű'} · {new Date(j.createdAt).toLocaleString('hu-HU')} · {j.status}</option>)}</select></label><p role="alert">{message}</p><small>A saját gyűjtemény ebben a böngészőben tárolódik. Az elkészült exportok a szerveren maradnak. Az ötvös végső műszaki jóváhagyása szükséges.</small></details>;
}

function DiamondPriceAdmin(){
 const [status,setStatus]=useState(null),[message,setMessage]=useState(''),[authorized,setAuthorized]=useState(false);
 const refresh=()=>api('/diamonds/pricing/status').then(setStatus).catch(()=>setMessage('Az árlista nem tölthető be.'));
 useEffect(()=>{refresh();},[]);
 return <details className="diamond-import"><summary>Referenciaárak és ellenőrzési lista</summary><p>Ellenőrzött beszállítói HUF-kőárak importja. Mezők: certificateNumber, costHuf, currency: HUF, source: dipen, status: verified, checkedAt (ISO). Szállítás nélküli kőár; ellenőrzés legfeljebb 24 óráig érvényes.</p><label><input type="checkbox" checked={authorized} onChange={e=>setAuthorized(e.target.checked)}/> Jogosult vagyok az adatok használatára, a beszállítói kőárakat ellenőriztem.</label><input type="file" accept=".json" aria-label="Árfrissítés JSON" disabled={!authorized} onChange={async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>240000)throw Error('Legfeljebb 240 KB.');const result=await api('/diamonds/pricing/import',{method:'POST',body:{authorized,items:JSON.parse(await f.text())}});setMessage(`${result.updated} ár frissítve; ${result.review.length} rekord ellenőrzést igényel.`);refresh();}catch(err){setMessage(err.message);}finally{e.target.value='';}}}/><p role="status">{message}</p>{status?.items.map(x=><p key={x.id}>{x.id}: {x.grossHuf} Ft · {x.status==='current'?'Ellenőrzött':'⚠ Ellenőrzés szükséges'} · {x.priceCheckedAt||'Nincs ellenőrzési időpont'}</p>)}{status?.review.map((x,i)=><p key={i} role="status">⚠ {x.certificateNumber||'Összetett azonosítás'}: {x.reason}</p>)}</details>;
}

const PAGES = {
  diamonds: DiamondsPage,
  builder: BuilderPage,
  'guest-order': GuestOrderPage,
  home: HomePage, how: HowPage, upload: UploadPage, designerQuote: DesignerQuotePage, inspiration: InspirationPage,
  orders: GuestAccessHelp, account: GuestAccessHelp, about: AboutPage, contact: ContactPage,
  admin: AdminPage, 'payment-return': PaymentReturnPage,
  /* jogi oldalak — mind ugyanazt a komponenst használja, más tartalommal */
  ordering: OrderingPage,
  terms: () => <LegalPage doc="terms" />,
  privacy: () => <LegalPage doc="privacy" />,
  impressum: () => <LegalPage doc="impressum" />,
  refund: () => <LegalPage doc="refund" />,
  cookies: () => <LegalPage doc="cookies" />,
  notfound: NotFoundPage
};

function App() {
  const { page, loading, t } = useA();
  useEffect(() => { document.body.dataset.page = page; }, [page]);
  const Page = PAGES[page] || NotFoundPage;
  if (loading) return <>
    <Nav />
    <div className="center-screen">
      <Spinner dark size={28} />
      <p className="loading-label">{t('g_loading')}</p>
    </div>
  </>;
  return <><Nav /><Page /><AuthModal /><Toasts /><CookieBanner /></>;
}

function boot() {
  if (typeof React === 'undefined' || typeof ReactDOM === 'undefined') { setTimeout(boot, 60); return; }
  ReactDOM.createRoot(document.getElementById('root')).render(<Prov><App /></Prov>);
}
boot();
