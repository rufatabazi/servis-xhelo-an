const btn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
}
btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

const year = new Date().getFullYear();
document.getElementById('year').textContent = year;
document.getElementById('years').textContent = year - 1996;

const texts = {
 "sq": {
  "t0": "Menu",
  "t1": "Home",
  "t2": "Rreth nesh",
  "t3": "Kontakti",
  "t4": "Autoelektrikë Servis Xhelo A&N",
  "t5": "Gjejmë defektin dhe e rregullojmë. Në Gostivar që nga viti 1996.",
  "t6": "Thirr 076 296 337",
  "t7": "Na gjeni",
  "t8": "Me çka merremi",
  "t9": "Autoelektrikë",
  "t10": "Startera, alternatorë, bateri, instalime dhe njësi elektronike (ECU).",
  "t11": "Diagnostikë kompjuterike",
  "t12": "Lexim dhe analizim i gabimeve para se të ndërrohet ndonjë pjesë.",
  "t13": "Klima e veturës",
  "t14": "Kontrollim, mbushje dhe riparim i klimës.",
  "t15": "Fenerë dhe ndriçim",
  "t16": "Riparim i dritave dhe i sistemit të ndriçimit.",
  "t17": "Mekanikë dhe mirëmbajtje",
  "t18": "Riparime mekanike dhe servisim i rregullt.",
  "t19": "vjet përvojë",
  "t20": "Servis Xhelo A&N është i hapur që nga viti 1996. Gjatë këtyre viteve kemi punuar me vetura të markave dhe gjeneratave të ndryshme, nga modelet e vjetra deri te ato me elektronikë moderne.",
  "t21": "Qëllimi ynë është i thjeshtë: punë e saktë, shpjegim i qartë dhe klient i kënaqur.",
  "t22": "Servisi ynë",
  "t23": "Telefoni",
  "t24": "Adresa"
 },
 "mk": {
  "t0": "Мени",
  "t1": "Дома",
  "t2": "За нас",
  "t3": "Контакт",
  "t4": "Автоелектрика Сервис Џело A&N",
  "t5": "Го наоѓаме дефектот и го поправаме. Во Гостивар од 1996 година.",
  "t6": "Јавете се 076 296 337",
  "t7": "Најдете нè",
  "t8": "Што работиме",
  "t9": "Автоелектрика",
  "t10": "Анласери, алтернатори, акумулатори, инсталации и електронски единици (ECU).",
  "t11": "Компјутерска дијагностика",
  "t12": "Читање и анализа на грешките пред да се замени дел.",
  "t13": "Клима за автомобил",
  "t14": "Проверка, полнење и поправка на клима.",
  "t15": "Фарови и осветлување",
  "t16": "Поправка на светла и систем за осветлување.",
  "t17": "Механика и одржување",
  "t18": "Механички поправки и редовно сервисирање.",
  "t19": "години искуство",
  "t20": "Сервис Џело A&N работи од 1996 година. Низ годините работевме со возила од различни марки и генерации, од стари модели до такви со модерна електроника.",
  "t21": "Нашата цел е едноставна: прецизна работа, јасно објаснување и задоволен клиент.",
  "t22": "Нашиот сервис",
  "t23": "Телефон",
  "t24": "Адреса"
 },
 "en": {
  "t0": "Menu",
  "t1": "Home",
  "t2": "About us",
  "t3": "Contact",
  "t4": "Xhelo A&N Auto Electrics",
  "t5": "We find the fault and fix it. In Gostivar since 1996.",
  "t6": "Call 076 296 337",
  "t7": "Find us",
  "t8": "What we do",
  "t9": "Auto electrics",
  "t10": "Starters, alternators, batteries, wiring and control units (ECU).",
  "t11": "Computer diagnostics",
  "t12": "We read and analyse faults before any part is replaced.",
  "t13": "Car air conditioning",
  "t14": "AC inspection, recharge and repair.",
  "t15": "Headlights and lighting",
  "t16": "Repair of lights and lighting systems.",
  "t17": "Mechanics and maintenance",
  "t18": "Mechanical repairs and regular servicing.",
  "t19": "years of experience",
  "t20": "Servis Xhelo A&N has been open since 1996. Over these years we have worked on cars of many makes and generations, from older models to those with modern electronics.",
  "t21": "Our goal is simple: accurate work, a clear explanation and a satisfied customer.",
  "t22": "Our workshop",
  "t23": "Phone",
  "t24": "Address"
 }
};

const more = {"sq": {"why": "Pse klientët na zgjedhin", "srv": "Shërbimet", "gal": "Galeria", "cta": "Thirr tani", "c0a": "Përvojë që nga 1996", "c0b": "Tri dekada punë me vetura të markave të ndryshme.", "c1a": "Diagnostikë e saktë", "c1b": "Së pari e gjejmë defektin, pastaj e ndërrojmë pjesën.", "c2a": "Specialistë për elektrikë", "c2b": "Startera, alternatorë, bateri, instalime dhe ECU.", "c3a": "Shumë punë në një vend", "c3b": "Elektrikë, klima, fenerë dhe mekanikë.", "c4a": "Komunikim i qartë", "c4b": "Ju shpjegojmë çka ka vetura dhe çka duhet bërë.", "c5a": "Na kontaktoni lehtë", "c5b": "Na telefononi ose na shkruani në Instagram."}, "mk": {"why": "Зошто клиентите нè избираат", "srv": "Услуги", "gal": "Галерија", "cta": "Јавете се", "c0a": "Искуство од 1996", "c0b": "Три децении работа со возила од различни марки.", "c1a": "Прецизна дијагностика", "c1b": "Прво го наоѓаме дефектот, потоа го менуваме делот.", "c2a": "Специјалисти за електрика", "c2b": "Анласери, алтернатори, акумулатори, инсталации и ECU.", "c3a": "Повеќе услуги на едно место", "c3b": "Електрика, клима, фарови и механика.", "c4a": "Јасна комуникација", "c4b": "Ви објаснуваме што има возилото и што треба да се направи.", "c5a": "Лесен контакт", "c5b": "Јавете се или пишете ни на Instagram."}, "en": {"why": "Why customers choose us", "srv": "Services", "gal": "Gallery", "cta": "Call now", "c0a": "Experience since 1996", "c0b": "Three decades of work on many car makes.", "c1a": "Accurate diagnostics", "c1b": "We find the fault first, then replace the part.", "c2a": "Electrical specialists", "c2b": "Starters, alternators, batteries, wiring and ECU.", "c3a": "Many jobs in one place", "c3b": "Electrics, AC, headlights and mechanics.", "c4a": "Clear communication", "c4b": "We explain what is wrong and what needs doing.", "c5a": "Easy to reach", "c5b": "Call us or message us on Instagram."}};
for (const l in more) Object.assign(texts[l], more[l]);

const formTexts = {"sq": {"fn": "Emri dhe mbiemri", "ph": "Numri i telefonit", "sub": "Subjekti", "msg": "Mesazhi", "send": "Dërgo mesazhin", "loc": "Lokacioni", "hint": "Çfarë veture keni dhe çfarë problemi ka? Cilën ofertë dëshironi?", "short": "Shkruani një mesazh me së paku 10 shkronja.", "wait": "Duke dërguar…", "ok": "Faleminderit! Mesazhi u dërgua.", "err": "Mesazhi nuk u dërgua. Ju lutem na telefononi."}, "mk": {"fn": "Име и презиме", "ph": "Телефонски број", "sub": "Наслов", "msg": "Порака", "send": "Испрати порака", "loc": "Локација", "hint": "Какво возило имате и каков е проблемот? Каква понуда сакате?", "short": "Напишете порака со најмалку 10 знаци.", "wait": "Се испраќа…", "ok": "Ви благодариме! Пораката е испратена.", "err": "Пораката не е испратена. Јавете се."}, "en": {"fn": "Full name", "ph": "Phone number", "sub": "Subject", "msg": "Message", "send": "Send message", "loc": "Location", "hint": "What car do you have and what is the problem? What quote do you need?", "short": "Please write a message of at least 10 characters.", "wait": "Sending…", "ok": "Thank you! Your message has been sent.", "err": "The message was not sent. Please call us."}};
for (const l in formTexts) Object.assign(texts[l], formTexts[l]);

function setLang(lang) {
  if (!texts[lang]) lang = 'sq';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = texts[lang][el.dataset.i18n];
  });
  document.querySelectorAll('[data-lang]').forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.lang === lang);
  });
  try { localStorage.setItem('lang', lang); } catch (e) {}
}
document.querySelectorAll('[data-lang]').forEach(b =>
  b.addEventListener('click', () => setLang(b.dataset.lang)));

let saved = 'sq';
try { saved = localStorage.getItem('lang') || 'sq'; } catch (e) {}
setLang(saved);

// Formulari (Formspree)
const form = document.getElementById('quote');
const statusBox = document.getElementById('status');
const message = form.elements.message;
const t = key => texts[document.documentElement.lang][key];

message.addEventListener('invalid', () => message.setCustomValidity(t('short')));
message.addEventListener('input', () => message.setCustomValidity(''));

form.addEventListener('submit', async e => {
  e.preventDefault();
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  statusBox.textContent = t('wait');
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    statusBox.textContent = t('ok');
  } catch (error) {
    statusBox.textContent = t('err');
  }
  button.disabled = false;
});