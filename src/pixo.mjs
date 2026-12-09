/**
 * Pixo — AI асистентът за сайтове на общини и фирми — /pixo/ (само bg; пишем на общини и фирми в България).
 * Ivo, 09.12.2026: „добави секция на сайта за чат бота“ + „качи и промо видеото ни за бота“.
 * Текстовете следват одобрените писма и оферти (Obsidian „Pixo — материали за Коде“); цените са тези от писмата.
 * Видеото: src/assets/video/pixo.mp4 (компресирано копие на pixo-marketing/video/out/pixo-16x9.mp4).
 */
import { esc } from './template.mjs';
import { SUPPORT_EMAIL } from './site.mjs';

/** The only place the Pixo prices on the site live — the same as in the letters of 08.12.2026 (euro, excl. VAT). */
export const PIXO_PRICES = {
  obshtini: { setup: '490 €', monthly: '149 €' },
  firmi: { setup: '199 €', monthly: '49,99 €' },
};

const T = {
  title: 'Pixo — AI асистент за сайта на общини и фирми',
  description: 'Pixo отговаря денонощно на въпросите на гражданите и клиентите Ви, въз основа на информацията от Вашия сайт, и дава линк към източника.',
  badge: 'AI асистент за сайт',
  h1: 'Pixo отговаря на посетителите на сайта Ви — денонощно',
  lead: 'Pixo отговаря на гражданите и клиентите Ви на български и английски, въз основа на информацията от Вашия сайт. Към всеки отговор дава линк към страницата, от която е взет.',
  tryIt: 'Пробвайте го сега: бутонът „Имате въпрос?“ долу вдясно на тази страница.',
  demo: 'Пример за сайт на община',
  write: 'Пишете ни',
  video: 'Как работи — видео, 40 секунди',
  what: 'Какво прави Pixo',
  features: [
    ['Отговаря по всяко време', 'вечер, през уикенда и в празничните дни, на български и английски, учтиво и с „Вие“'],
    ['Отговаря по Вашия сайт', 'използва само публикуваната на сайта информация; ако отговорът не е там, насочва към служител или имейл'],
    ['Показва източника', 'дава линк към страницата, от която идва отговорът, за да проверите сами'],
    ['Пази данните', 'не иска ЕГН, пароли или данни за карти и има лимити срещу злоупотреба'],
    ['С Вашето лого', 'панелът носи Вашето лого, а името и поздравът са по Ваш избор'],
    ['Работи на телефон и компютър', 'вгражда се в сайта Ви с един ред код'],
  ],
  how: 'Как започваме',
  steps: [
    ['Събираме съдържанието', 'страниците от сайта Ви и най-честите въпроси, които получавате'],
    ['Тестваме заедно', 'проверяваме отговорите с Вашия екип и ги одобрявате'],
    ['Пускаме го на сайта', 'администраторът на сайта добавя един ред код; цялото въвеждане отнема около две седмици'],
  ],
  forWho: 'За кого е',
  obshtini: {
    name: 'За общини',
    text: 'Гражданите питат какви документи са нужни, какви са таксите и сроковете и къде се подава заявлението. Pixo отговаря въз основа на сайта на общината и дава линк към страницата на услугата.',
    note: 'Цената е под прага за обществена поръчка по ЗОП.',
  },
  firmi: {
    name: 'За фирми',
    text: 'Хотели, клиники, магазини и сервизи: Pixo отговаря за услуги, цени, работно време и условия, а когато въпросът изисква служител, насочва клиента към Вас.',
  },
  from: 'от',
  setup: 'еднократно',
  monthly: 'на месец',
  vat: 'Цените са без ДДС.',
  cta: 'Искате Pixo на Вашия сайт?',
  ctaLead: 'Пишете ни и ще го настроим по една страница от Вашия сайт, за да видите как отговаря.',
};

const CSS = `<style>
.px { padding-top: 40px; }
.px .badge { display: inline-block; font-size: 13px; font-weight: 600; background: #0b1430; color: #fff; border-radius: 999px; padding: 5px 12px; margin-bottom: 18px; }
.px .lead { font-size: 19px; color: var(--muted); max-width: 700px; }
.px video { width: 100%; max-width: 960px; border-radius: 18px; display: block; margin: 28px 0 8px; background: #000; }
.px .try { background: #eef2ff; border: 1px solid #d7defa; border-radius: 16px; padding: 14px 18px; margin: 18px 0 0; max-width: 700px; }
.px .try a { font-weight: 700; }
.px .g2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin: 18px 0; }
.px .box { border: 1px solid var(--line-2); border-radius: 18px; padding: 18px 20px; background: #fff; }
.px .box b { display: block; margin-bottom: 4px; }
.px .box span { color: var(--muted); }
.px .plan h3 { margin: 0 0 6px; font-size: 21px; }
.px .plan p { color: var(--muted); margin: 0 0 12px; }
.px .plan .big { font-size: 26px; font-weight: 800; margin: 2px 0; }
.px .plan .big small { font-size: 15px; font-weight: 600; color: var(--muted); }
.px .fine { color: var(--muted); font-size: 15px; }
.px .cta { margin: 40px 0 20px; padding: 26px; border-radius: 22px; background: #0b1430; color: #fff; }
.px .cta p { color: #c9cde3; }
.px .cta a.mail { display: inline-block; color: #0b1430; background: #fff; border-radius: 14px; padding: 12px 18px; font-weight: 700; text-decoration: none; }
</style>`;

export function pixoText() {
  return T;
}

const plan = (p, price) => `<div class="box plan">
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.text)}</p>
    <div class="big">${esc(T.from)} ${esc(price.setup)} <small>${esc(T.setup)}</small></div>
    <div class="big">+ ${esc(price.monthly)} <small>${esc(T.monthly)}</small></div>
    ${p.note ? `<p class="fine" style="margin-top:10px">${esc(p.note)}</p>` : ''}
  </div>`;

export function pixoBody() {
  const mail = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Pixo за нашия сайт')}`;
  return `${CSS}<section class="wrap px">
  <span class="badge">${esc(T.badge)}</span>
  <h1>${esc(T.h1)}</h1>
  <p class="lead">${esc(T.lead)}</p>
  <p class="try">${esc(T.tryIt)} <a href="/demo/obshtina/">${esc(T.demo)} →</a></p>
  <video controls playsinline preload="metadata" poster="/assets/video/pixo.jpg"
    src="/assets/video/pixo.mp4" aria-label="${esc(T.video)}"></video>
  <small class="fine">${esc(T.video)}</small>
  <h2>${esc(T.what)}</h2>
  <div class="g2">${T.features.map(([b, s]) => `<div class="box"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>
  <h2>${esc(T.how)}</h2>
  <div class="g2">${T.steps.map(([b, s], i) => `<div class="box"><b>${i + 1}. ${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>
  <h2 id="cena">${esc(T.forWho)}</h2>
  <div class="g2">${plan(T.obshtini, PIXO_PRICES.obshtini)}${plan(T.firmi, PIXO_PRICES.firmi)}</div>
  <p class="fine">${esc(T.vat)}</p>
  <div class="cta">
    <h2 style="margin-top:0">${esc(T.cta)}</h2>
    <p>${esc(T.ctaLead)}</p>
    <p><a class="mail" href="${mail}">${esc(SUPPORT_EMAIL)}</a></p>
  </div>
</section>`;
}
