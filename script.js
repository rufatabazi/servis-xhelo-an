/* ==========================================================
   Servis Xhelo A&N — interactions
   1) Languages: Shqip / English / Македонски
   2) Three.js hero scene (red + chrome gears, follow the mouse)
   3) 3D tilt for cards and photos
   4) Navigation, back-to-top, photo viewer
   5) Contact form (mailto)   6) Helpers
   ========================================================== */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const YEARS = new Date().getFullYear() - 1996; // years in business

/* ---------- 1) Languages ----------
   Every visible text in index.html has data-i18n="key". The Albanian text is also written in the HTML,
   so the page still reads correctly if JavaScript is off. To change a sentence, edit it here. */
const T = {
  sq: {
    "meta.title": "Servis Xhelo A&N | Auto elektrikë dhe diagnostikë në Gostivar që nga 1996",
    "meta.desc": "Servis Xhelo A&N në Gostivar: auto elektrikë, diagnostikë kompjuterike dhe mekanikë. Përvojë që nga viti 1996. Thirrni 075 296 337.",
    "nav.home": "Kreu", "nav.about": "Rreth Nesh", "nav.services": "Shërbimet", "nav.gallery": "Servisi", "nav.contact": "Kontakti", "nav.call": "Thirr tani",
    "hero.since": "Gostivar, që nga viti 1996",
    "hero.lead": "Elektrikë e automjetit, diagnostikë kompjuterike dhe mekanikë në Gostivar. Gjejmë defektin shpejt dhe e rregullojmë siç duhet.",
    "hero.call": "Thirr Tani (075 296 337)", "hero.maps": "Hap në Google Maps", "hero.write": "Na Shkruani",
    "badge.1": "Elektrikë e automjetit", "badge.2": "Diagnostikë kompjuterike", "badge.3": "Mekanikë dhe mirëmbajtje",
    "about.title": "Rreth Nesh", "about.sub": "Të besuar në Gostivar që nga viti 1996",
    "about.p1": "Servis Xhelo A&N punon në Gostivar që nga viti 1996. Për {n} vjet kemi hapur kapakë, kemi matur me multimetër dhe kemi rregulluar makina të gjeneratave të ndryshme.",
    "about.p2": "Përvoja jonë me duar në mekanikë dhe elektrikë tani ndihmohet nga diagnostika kompjuterike moderne. Kështu bashkojmë ndjesinë e një mekaniku të vjetër me saktësinë e një skaneri.",
    "about.p3": "Klientët vijnë te ne sepse e dinë që do të marrin përgjigje të sinqertë: çfarë ka makina, çfarë duhet bërë dhe sa kushton.",
    "about.badge": "Që nga 1996", "about.caption": "Para hyrjes së servisit",
    "feat.1.t": "Përvojë që nga 1996", "feat.1.d": "Dekada pune me makina të ndryshme, nga elektrika te mekanika.",
    "feat.2.t": "Diagnostikë moderne", "feat.2.d": "Skanim kompjuterik për gjetjen e shpejtë të gabimeve elektronike.",
    "feat.3.t": "Përgjigje e sinqertë", "feat.3.d": "Ju themi çfarë ka makina para se të fillojë riparimi.",
    "feat.4.t": "Shërbim në vend", "feat.4.d": "Kur nuk mund ta sillni makinën, na thirrni dhe shohim si mund t'ju ndihmojmë.",
    "svc.title": "Shërbimet tona", "svc.intro": "Elektrikë, diagnostikë dhe mekanikë në një adresë. Sillni makinën dhe do t'ju themi saktësisht çfarë ka.",
    "svc.1.t": "Tela dhe kabllo elektrike", "svc.1.d": "Kontroll dhe riparim i instalimit elektrik të makinës, nga kontaktet e dobëta deri te kabllot e prishura.",
    "svc.2.t": "Alternatorë dhe starterë", "svc.2.d": "Diagnostikim dhe riparim kur makina nuk ndizet ose bateria nuk ngarkohet.",
    "svc.3.t": "Bateri", "svc.3.d": "Kontroll i gjendjes së baterisë dhe i sistemit të ngarkimit, që të mos ngecni rrugës.",
    "svc.4.t": "Drita dhe ndriçim", "svc.4.d": "Riparim i dritave të përparme e të pasme dhe i instalimit të ndriçimit.",
    "svc.5.t": "Diagnostikë kompjuterike", "svc.5.d": "Lexojmë kompjuterin e makinës për të gjetur gabimet elektronike, pa hamendje dhe pa zëvendësuar pjesë më kot.",
    "svc.6.t": "Mekanikë dhe mirëmbajtje", "svc.6.d": "Servisim i rregullt dhe riparime të përgjithshme mekanike, me mundësi shërbimi në vend.",
    "svc.ask": "Pyetni për këtë shërbim",
    "gal.title": "Servisi nga jashtë", "gal.intro": "Kështu duket servisi ynë në Gostivar. Kur të vini, kërkoni tabelën e servisit te hyrja.",
    "gal.tag1": "Hyrja", "gal.tag2": "Ndërtesa", "gal.close": "Mbyll",
    "gal.1.t": "Hyrja e servisit", "gal.1.d": "Tabela e servisit duket te porta.",
    "gal.2.t": "Ndërtesa e servisit", "gal.2.d": "Vitrina e madhe prej xhami dhe vendi ku parkohen makinat.",
    "gal.1.alt": "Hyrja e servisit me tabelën, me dy makina të parkuara përpara",
    "gal.2.alt": "Ndërtesa e servisit me vitrinë të madhe prej xhami dhe makina të parkuara përpara",
    "why.title": "Pse të na zgjidhni",
    "why.1.t": "Tradicion që nga 1996", "why.1.d": "Jemi në punë në Gostivar që nga viti 1996.",
    "why.2.t": "Elektrikë dhe mekanikë bashkë", "why.2.d": "Një adresë për defektet elektrike dhe për riparimet mekanike.",
    "why.3.t": "Diagnostikë kompjuterike", "why.3.d": "Gjejmë shkakun e vërtetë para se të ndërrojmë pjesë.",
    "why.4.t": "Përgjigje e sinqertë", "why.4.d": "Ju themi çfarë ka makina dhe çfarë duhet bërë.",
    "why.5.t": "Shërbim në vend", "why.5.d": "Kemi mundësi shërbimi në vend për disa raste.",
    "why.6.t": "Komunikim i qartë", "why.6.d": "Na thirrni ose na shkruani dhe do t'ju përgjigjemi shkurt e qartë.",
    "cta.t": "Makina ka problem?", "cta.d": "Thirrni tani dhe do t'ju themi si të vazhdoni.",
    "contact.title": "Kontakti dhe lokacioni", "contact.intro": "Na thirrni, na shkruani ose na vizitoni në Gostivar.",
    "contact.loc": "Vendndodhja", "contact.locv": "Gostivar, Maqedoni e Veriut", "contact.phone": "Telefon", "contact.email": "Email",
    "map.title": "Harta e Servis Xhelo A&N në Gostivar",
    "form.title": "Na dërgoni një mesazh", "form.name": "Emri", "form.email": "Email", "form.phone": "Telefoni (opsionale)", "form.subject": "Tema", "form.msg": "Mesazhi ose pyetja",
    "form.ph": "Shembull: Makina nuk ndez në mëngjes, ç'mund të jetë?", "form.send": "Dërgo mesazhin",
    "form.err": "Plotësoni emrin, temën dhe mesazhin për të vazhduar.",
    "form.ok": "Po hapet aplikacioni i email-it. Shtypni Dërgo aty për ta përfunduar. Mund të na thirrni edhe në 075 296 337.",
    "form.mailsubj": "Mesazh nga faqja",
    "footer.about": "Elektrikë, diagnostikë kompjuterike dhe mekanikë në Gostivar që nga viti 1996.", "footer.links": "Lidhje të shpejta",
    "footer.rights": "Në punë që nga 1996.", "footer.top": "Kthehu lart"
  },
  en: {
    "meta.title": "Servis Xhelo A&N | Auto electrics and diagnostics in Gostivar since 1996",
    "meta.desc": "Servis Xhelo A&N in Gostivar: auto electrics, computer diagnostics and mechanics. Experience since 1996. Call 075 296 337.",
    "nav.home": "Home", "nav.about": "About Us", "nav.services": "Services", "nav.gallery": "Our Shop", "nav.contact": "Contact", "nav.call": "Call now",
    "hero.since": "Gostivar, since 1996",
    "hero.lead": "Auto electrics, computer diagnostics and mechanics in Gostivar. We find the fault quickly and fix it properly.",
    "hero.call": "Call Now (075 296 337)", "hero.maps": "Open in Google Maps", "hero.write": "Write to Us",
    "badge.1": "Auto electrics", "badge.2": "Computer diagnostics", "badge.3": "Mechanics and maintenance",
    "about.title": "About Us", "about.sub": "Trusted in Gostivar since 1996",
    "about.p1": "Servis Xhelo A&N has worked in Gostivar since 1996. For {n} years we have opened bonnets, measured with multimeters and repaired cars of every generation.",
    "about.p2": "Our hands-on experience in mechanics and electrics is now backed by modern computer diagnostics. We combine an old mechanic's feel with the precision of a scanner.",
    "about.p3": "Customers come to us because they know they will get an honest answer: what is wrong with the car, what needs doing and what it costs.",
    "about.badge": "Since 1996", "about.caption": "In front of the shop",
    "feat.1.t": "Experience since 1996", "feat.1.d": "Decades of work on all kinds of cars, from electrics to mechanics.",
    "feat.2.t": "Modern diagnostics", "feat.2.d": "Computer scanning to find electronic faults quickly.",
    "feat.3.t": "Honest answers", "feat.3.d": "We tell you what is wrong before any repair starts.",
    "feat.4.t": "On-site service", "feat.4.d": "When you can't bring the car in, call us and we'll see how we can help.",
    "svc.title": "Our Services", "svc.intro": "Electrics, diagnostics and mechanics at one address. Bring the car in and we'll tell you exactly what is wrong.",
    "svc.1.t": "Wiring harnesses", "svc.1.d": "Inspection and repair of the car's electrical wiring, from poor contacts to damaged cables.",
    "svc.2.t": "Alternators and starters", "svc.2.d": "Diagnosis and repair when the car won't start or the battery won't charge.",
    "svc.3.t": "Batteries", "svc.3.d": "Battery and charging-system checks, so you don't get stranded.",
    "svc.4.t": "Lighting systems", "svc.4.d": "Repair of headlights, tail lights and lighting wiring.",
    "svc.5.t": "Computer diagnostics", "svc.5.d": "We read the car's computer to find electronic faults, without guesswork or replacing parts needlessly.",
    "svc.6.t": "Mechanics and maintenance", "svc.6.d": "Routine servicing and general mechanical repairs, with on-site service available.",
    "svc.ask": "Ask about this service",
    "gal.title": "Our Shop from Outside", "gal.intro": "This is what our shop in Gostivar looks like. When you visit, look for the shop sign at the entrance.",
    "gal.tag1": "Entrance", "gal.tag2": "Building", "gal.close": "Close",
    "gal.1.t": "Shop entrance", "gal.1.d": "The shop sign is by the gate.",
    "gal.2.t": "The shop building", "gal.2.d": "The large glass front and the parking area for cars.",
    "gal.1.alt": "Shop entrance with the sign and two cars parked in front",
    "gal.2.alt": "The shop building with a large glass front and cars parked outside",
    "why.title": "Why Choose Us",
    "why.1.t": "Tradition since 1996", "why.1.d": "We have been working in Gostivar since 1996.",
    "why.2.t": "Electrics and mechanics together", "why.2.d": "One address for electrical faults and mechanical repairs.",
    "why.3.t": "Computer diagnostics", "why.3.d": "We find the real cause before replacing parts.",
    "why.4.t": "Honest answers", "why.4.d": "We tell you what is wrong and what needs to be done.",
    "why.5.t": "On-site service", "why.5.d": "On-site service is available in some cases.",
    "why.6.t": "Clear communication", "why.6.d": "Call or write to us and we'll reply briefly and clearly.",
    "cta.t": "Car trouble?", "cta.d": "Call now and we'll tell you how to proceed.",
    "contact.title": "Contact and Location", "contact.intro": "Call us, write to us or visit us in Gostivar.",
    "contact.loc": "Location", "contact.locv": "Gostivar, North Macedonia", "contact.phone": "Phone", "contact.email": "Email",
    "map.title": "Map of Servis Xhelo A&N in Gostivar",
    "form.title": "Send us a message", "form.name": "Name", "form.email": "Email", "form.phone": "Phone (optional)", "form.subject": "Subject", "form.msg": "Message or question",
    "form.ph": "Example: my car won't start in the morning, what could it be?", "form.send": "Send message",
    "form.err": "Please fill in your name, subject and message to continue.",
    "form.ok": "Your email app is opening. Press Send there to finish. You can also call us on 075 296 337.",
    "form.mailsubj": "Message from the website",
    "footer.about": "Auto electrics, computer diagnostics and mechanics in Gostivar since 1996.", "footer.links": "Quick links",
    "footer.rights": "Working since 1996.", "footer.top": "Back to top"
  },
  mk: {
    "meta.title": "Servis Xhelo A&N | Автоелектрика и дијагностика во Гостивар од 1996",
    "meta.desc": "Servis Xhelo A&N во Гостивар: автоелектрика, компјутерска дијагностика и механика. Искуство од 1996 година. Повикајте 075 296 337.",
    "nav.home": "Почетна", "nav.about": "За нас", "nav.services": "Услуги", "nav.gallery": "Сервисот", "nav.contact": "Контакт", "nav.call": "Повикајте",
    "hero.since": "Гостивар, од 1996 година",
    "hero.lead": "Автоелектрика, компјутерска дијагностика и механика во Гостивар. Брзо го наоѓаме дефектот и го поправаме како што треба.",
    "hero.call": "Повикајте сега (075 296 337)", "hero.maps": "Отвори во Google Maps", "hero.write": "Пишете ни",
    "badge.1": "Автоелектрика", "badge.2": "Компјутерска дијагностика", "badge.3": "Механика и одржување",
    "about.title": "За нас", "about.sub": "Доверба во Гостивар од 1996 година",
    "about.p1": "Servis Xhelo A&N работи во Гостивар од 1996 година. Веќе {n} години отвораме хауби, мериме со мултиметар и поправаме автомобили од различни генерации.",
    "about.p2": "Нашето искуство во механика и електрика сега е поткрепено со модерна компјутерска дијагностика. Така го спојуваме чувството на стар мајстор со прецизноста на скенер.",
    "about.p3": "Клиентите доаѓаат кај нас затоа што знаат дека ќе добијат искрен одговор: што му е на автомобилот, што треба да се направи и колку чини.",
    "about.badge": "Од 1996", "about.caption": "Пред влезот на сервисот",
    "feat.1.t": "Искуство од 1996", "feat.1.d": "Децении работа на различни автомобили, од електрика до механика.",
    "feat.2.t": "Модерна дијагностика", "feat.2.d": "Компјутерско скенирање за брзо наоѓање на електронски грешки.",
    "feat.3.t": "Искрен одговор", "feat.3.d": "Ви кажуваме што не е во ред пред да почне поправката.",
    "feat.4.t": "Услуга на терен", "feat.4.d": "Кога не можете да го донесете автомобилот, јавете ни се и ќе видиме како можеме да помогнеме.",
    "svc.title": "Нашите услуги", "svc.intro": "Електрика, дијагностика и механика на една адреса. Донесете го автомобилот и ќе ви кажеме точно што му е.",
    "svc.1.t": "Електрични инсталации", "svc.1.d": "Преглед и поправка на електричната инсталација, од лоши контакти до оштетени кабли.",
    "svc.2.t": "Алтернатори и анласери", "svc.2.d": "Дијагноза и поправка кога автомобилот не пали или акумулаторот не се полни.",
    "svc.3.t": "Акумулатори", "svc.3.d": "Проверка на акумулаторот и на системот за полнење, за да не останете на пат.",
    "svc.4.t": "Светла и осветлување", "svc.4.d": "Поправка на предни и задни светла и на инсталацијата за осветлување.",
    "svc.5.t": "Компјутерска дијагностика", "svc.5.d": "Го читаме компјутерот на автомобилот за да ги најдеме електронските грешки, без погодување и без непотребна замена на делови.",
    "svc.6.t": "Механика и одржување", "svc.6.d": "Редовен сервис и општи механички поправки, со можност за услуга на терен.",
    "svc.ask": "Прашајте за оваа услуга",
    "gal.title": "Сервисот однадвор", "gal.intro": "Вака изгледа нашиот сервис во Гостивар. Кога ќе дојдете, побарајте ја таблата на сервисот на влезот.",
    "gal.tag1": "Влез", "gal.tag2": "Зграда", "gal.close": "Затвори",
    "gal.1.t": "Влез на сервисот", "gal.1.d": "Таблата на сервисот се гледа на портата.",
    "gal.2.t": "Зградата на сервисот", "gal.2.d": "Големата стаклена витрина и просторот каде се паркираат автомобилите.",
    "gal.1.alt": "Влез на сервисот со табла и два паркирани автомобили пред него",
    "gal.2.alt": "Зградата на сервисот со голема стаклена витрина и паркирани автомобили пред неа",
    "why.title": "Зошто да нè изберете",
    "why.1.t": "Традиција од 1996", "why.1.d": "Работиме во Гостивар од 1996 година.",
    "why.2.t": "Електрика и механика заедно", "why.2.d": "Една адреса за електрични дефекти и механички поправки.",
    "why.3.t": "Компјутерска дијагностика", "why.3.d": "Ја наоѓаме вистинската причина пред да менуваме делови.",
    "why.4.t": "Искрен одговор", "why.4.d": "Ви кажуваме што му е на автомобилот и што треба да се направи.",
    "why.5.t": "Услуга на терен", "why.5.d": "За некои случаи имаме можност за услуга на терен.",
    "why.6.t": "Јасна комуникација", "why.6.d": "Јавете ни се или пишете ни и ќе ви одговориме кратко и јасно.",
    "cta.t": "Автомобилот има проблем?", "cta.d": "Јавете се сега и ќе ви кажеме како да продолжите.",
    "contact.title": "Контакт и локација", "contact.intro": "Јавете ни се, пишете ни или посетете нè во Гостивар.",
    "contact.loc": "Локација", "contact.locv": "Гостивар, Северна Македонија", "contact.phone": "Телефон", "contact.email": "Е-пошта",
    "map.title": "Мапа на Servis Xhelo A&N во Гостивар",
    "form.title": "Испратете ни порака", "form.name": "Име и презиме", "form.email": "Е-пошта", "form.phone": "Телефон (по желба)", "form.subject": "Тема", "form.msg": "Порака или прашање",
    "form.ph": "Пример: Автомобилот не пали наутро, што може да биде?", "form.send": "Испрати порака",
    "form.err": "Пополнете име, тема и порака за да продолжите.",
    "form.ok": "Се отвора вашата апликација за е-пошта. Притиснете Испрати таму за да завршите. Можете да ни се јавите и на 075 296 337.",
    "form.mailsubj": "Порака од веб-страницата",
    "footer.about": "Автоелектрика, компјутерска дијагностика и механика во Гостивар од 1996 година.", "footer.links": "Брзи врски",
    "footer.rights": "Работиме од 1996.", "footer.top": "Назад горе"
  }
};

let lang = "sq";
const tr = (key) => {
  const s = (T[lang] && T[lang][key]);
  if (s === undefined) { console.warn("missing translation:", lang, key); return null; }
  return s.replace("{n}", YEARS);
};

function applyLang(next) {
  if (!T[next]) next = "sq";
  lang = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-i18n]").forEach((el) => { const s = tr(el.dataset.i18n); if (s !== null) el.textContent = s; });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { const s = tr(el.dataset.i18nPh); if (s !== null) el.placeholder = s; });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { const s = tr(el.dataset.i18nAlt); if (s !== null) el.alt = s; });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => { const s = tr(el.dataset.i18nTitle); if (s !== null) el.title = s; });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { const s = tr(el.dataset.i18nAria); if (s !== null) el.setAttribute("aria-label", s); });
  document.title = T[next]["meta.title"];
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = T[next]["meta.desc"];
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === next)));
  const status = document.getElementById("form-status"); if (status) status.textContent = "";
  try { localStorage.setItem("lang", next); } catch (e) { /* private mode: language just won't be remembered */ }
}
(function initLang() {
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  let saved = "sq";
  try { saved = localStorage.getItem("lang") || "sq"; } catch (e) { /* ignore */ }
  applyLang(saved);
})();

/* Shared pointer position, normalised to -0.5 .. 0.5 */
const pointer = { x: 0, y: 0 };
window.addEventListener("pointermove", (e) => {
  pointer.x = e.clientX / window.innerWidth - 0.5;
  pointer.y = e.clientY / window.innerHeight - 0.5;
});

/* ---------- 2) Three.js hero scene ---------- */
(function initScene() {
  const canvas = document.getElementById("scene");
  if (!canvas || typeof THREE === "undefined") return; // offline or blocked: the rest of the page still works

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) { return; } // no WebGL on this device

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.z = 11.5;

  scene.add(new THREE.AmbientLight(0xffffff, 0.8));
  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(-4, 6, 8); scene.add(key);
  const glow = new THREE.PointLight(0xff3b44, 2.4, 30); glow.position.set(6, -2, 5); scene.add(glow);

  /* Gear with trapezoid teeth and a centre hole */
  function makeGear(teeth, outerR, toothDepth, holeR, thickness) {
    const shape = new THREE.Shape();
    const pitch = (Math.PI * 2) / teeth;
    const rootR = outerR - toothDepth;
    for (let i = 0; i < teeth; i++) {
      const a = i * pitch;
      [[a - 0.30 * pitch, rootR], [a - 0.15 * pitch, outerR], [a + 0.15 * pitch, outerR], [a + 0.30 * pitch, rootR]]
        .forEach(([ang, r], j) => {
          const x = Math.cos(ang) * r, y = Math.sin(ang) * r;
          (i === 0 && j === 0) ? shape.moveTo(x, y) : shape.lineTo(x, y);
        });
    }
    shape.closePath();
    const hole = new THREE.Path();
    hole.absarc(0, 0, holeR, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
    geo.translate(0, 0, -thickness / 2);
    return geo;
  }

  const redSteel = new THREE.MeshStandardMaterial({ color: 0xd7222b, metalness: 0.6, roughness: 0.35, emissive: 0x2a0306 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xe6eaf0, metalness: 0.85, roughness: 0.25 });

  const rig = new THREE.Group();
  const inner = new THREE.Group();
  inner.position.x = 0.4; // centres the pair
  rig.add(inner);
  rig.scale.setScalar(0.74);
  scene.add(rig);

  // 24-tooth and 12-tooth gears mesh at a 2:1 ratio
  const bigGear = new THREE.Mesh(makeGear(24, 2.0, 0.22, 0.55, 0.5), redSteel);
  bigGear.position.x = -1.5;
  const smallGear = new THREE.Mesh(makeGear(12, 1.0, 0.22, 0.28, 0.5), chrome);
  smallGear.position.x = 1.32;

  // Wireframe rotor ring and a thin red pulse ring
  const rotor = new THREE.Mesh(
    new THREE.TorusGeometry(2.9, 0.45, 10, 40),
    new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.22 })
  );
  rotor.position.set(-1.5, 0, -0.9);
  const pulse = new THREE.Mesh(
    new THREE.TorusGeometry(2.4, 0.03, 8, 80),
    new THREE.MeshBasicMaterial({ color: 0xff4a52 })
  );
  pulse.position.copy(bigGear.position);
  inner.add(bigGear, smallGear, rotor, pulse);

  function resize() {
    const w = canvas.clientWidth || 300, h = canvas.clientHeight || 300;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  // Render only while the hero is on screen
  let visible = true;
  new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(canvas);

  const cur = { x: -0.2, y: -0.35 };
  const clock = new THREE.Clock();
  (function animate() {
    requestAnimationFrame(animate);
    if (!visible) return;
    const t = clock.getElapsedTime() * (reduceMotion ? 0.15 : 1);

    bigGear.rotation.z = t * 0.5;
    smallGear.rotation.z = Math.PI / 12 - t * 1.0; // opposite direction, double speed, teeth interlock
    rotor.rotation.z = -t * 0.25;
    rotor.rotation.x = Math.sin(t * 0.4) * 0.2;
    pulse.scale.setScalar(1 + Math.sin(t * 2) * 0.03);

    // The rig turns toward the cursor and floats a little
    cur.x += ((-0.2 + pointer.y * 0.7) - cur.x) * 0.06;
    cur.y += ((-0.35 + pointer.x * 1.0) - cur.y) * 0.06;
    rig.rotation.set(cur.x, cur.y, 0);
    rig.position.y = Math.sin(t * 0.8) * 0.12;
    glow.position.set(6 + pointer.x * 6, -2 - pointer.y * 6, 5);

    renderer.render(scene, camera);
  })();
})();

/* ---------- 3) 3D tilt: cards, photos, map (mouse only; touch screens skip it) ---------- */
(function initTilt() {
  if (reduceMotion) return;
  const MAX = 12; // maximum tilt in degrees at strength 1
  document.querySelectorAll(".tilt").forEach((el) => {
    const strength = parseFloat(el.dataset.tilt || "1");
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.classList.add("is-active");
      el.style.setProperty("--mx", px * 100 + "%");
      el.style.setProperty("--my", py * 100 + "%");
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * MAX * 2 * strength}deg) rotateY(${(px - 0.5) * MAX * 2 * strength}deg) translateZ(10px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.classList.remove("is-active");
      el.style.transform = ""; // back to the CSS resting transform
    });
  });
})();

/* ---------- 4) Navigation, back-to-top, photo viewer ---------- */
(function initChrome() {
  const nav = document.getElementById("nav");
  const totop = document.getElementById("totop");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    totop.classList.toggle("show", window.scrollY > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  totop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  const btn = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu");
  const set = (open) => { menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => set(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => set(false)));

  // Photo viewer: click a photo to see it large
  const box = document.getElementById("lightbox");
  const big = document.getElementById("lb-img");
  document.querySelectorAll(".photo-btn").forEach((b) => b.addEventListener("click", () => {
    const img = b.querySelector("img");
    big.src = b.dataset.full; big.alt = img ? img.alt : "";
    if (box.showModal) box.showModal();
  }));
  document.getElementById("lb-close").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); }); // click outside the photo closes it
})();

/* ---------- 5) Contact form: opens the visitor's email app with the message filled in ---------- */
(function initForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form) return;
  const f = { name: document.getElementById("f-name"), email: document.getElementById("f-email"), phone: document.getElementById("f-phone"), subject: document.getElementById("f-subject"), msg: document.getElementById("f-msg") };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = (el) => el.value.trim();
    [f.name, f.subject, f.msg].forEach((el) => el.classList.toggle("invalid", !v(el)));
    if (!v(f.name) || !v(f.subject) || !v(f.msg)) { status.textContent = tr("form.err"); return; }

    const subject = `${tr("form.mailsubj")}: ${v(f.subject)}`;
    const body = [
      `${tr("form.name")}: ${v(f.name)}`,
      `${tr("form.email")}: ${v(f.email) || "-"}`,
      `${tr("form.phone")}: ${v(f.phone) || "-"}`,
      "", v(f.msg)
    ].join("\n");
    window.location.href = `mailto:servisxheloan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    status.textContent = tr("form.ok");
    form.reset();
  });
  form.addEventListener("input", (e) => e.target.classList.remove("invalid"));
})();

/* ---------- 6) Helpers: footer year ---------- */
(function initHelpers() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();