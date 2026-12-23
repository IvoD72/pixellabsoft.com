/**
 * Mebelo (Мебело) — мебели от скица до разкрой, в браузъра. Код: `35 Mebeli`
 * (FastAPI на Cloud Run `mebelo`, проект mebelo-app, Firestore база `mebelo`, europe-west1).
 *
 * ⚑ Правният текст описва това, което кодът НАИСТИНА прави (15.12.2026): акаунт с имейл и
 * парола (scrypt), име на фирма по избор; сесия = случаен ключ в бисквитка `mebelo_s`, на сървъра
 * само отпечатък; 30 дни със „Запомни ме“, иначе до затваряне на браузъра (най-много 12 ч);
 * 5 грешни опита → 15 мин. Проектите (име, клиент, статус, данните на редактора, умалена
 * картинка, брой модули/листове) стоят във Firestore и в браузъра. Снимки и скици минават през
 * сървъра за разчитане и не се пазят при нас; 30 на ден на акаунт. Скиците/чертежите отиват към
 * избрания в редактора четец (Gemini / Claude / ChatGPT), дръжки и декори — към Gemini; „AI команда“
 * праща текста и шкафа към Claude API (16.12.2026).
 * Без плащания (план „free“), без реклами и проследяване. Изтриване на акаунт — с писмо.
 * Вход с Google (16.12.2026): сървърът проверява ID token и пази само имейла и `sub`; същият имейл
 * отваря съществуващия акаунт; бутонът на /vhod е Google Identity Services (скрипт от Google).
 * Смени ли се кодът — сменя се и този текст.
 */

const UPDATED = { bg: '16 декември 2026', en: '16 December 2026' };

// Входът на Мебело (страницата за имейл/парола и Google вход).
// Отваря се в нов прозорец от бутона „Пробвай“. Новото статично приложение
// остава на /mebelo/app/, но публичният CTA минава през входа.
export const WEB = 'https://mebelo-166194622802.europe-west1.run.app/vhod';

export default {
  slug: 'mebelo',
  color: '#2f6f63',
  iconImg: '/assets/icon-mebelo.svg',
  wordmark: '/assets/mebelo-wordmark.svg',
  icon: '<rect x="3" y="3" width="8" height="18"/><path d="M13 5l8-2v5l-8 2zM13 12l8-2v5l-8 2z"/>',
  name: 'Мебело',
  nameEn: 'Mebelo',
  status: 'soon',
  external: {
    web: { url: WEB, small: { bg: 'В браузъра', en: 'In the browser' }, big: { bg: 'Пробвай', en: 'Try it' } },
  },
  features: {
    bg: ['От ръчна скица до 3D', 'Разкрой и оферта', 'Плочи Egger и Kronospan', 'В браузъра, без инсталиране'],
    en: ['From a hand sketch to 3D', 'Cutting list and quote', 'Egger and Kronospan boards', 'In the browser, nothing to install'],
  },
  short: { bg: 'От скица на ръка до 3D, разкрой и оферта.', en: 'From a hand sketch to 3D, cutting list and quote.' },
  note: { bg: 'от скица до разкрой', en: 'sketch to cutting list' },
  seo: {
    title: {
      bg: 'Мебело — програма за мебелисти: от скица до 3D, разкрой и оферта',
      en: 'Mebelo — for furniture makers: from a sketch to 3D, cutting list and quote',
    },
    description: {
      bg: 'Снимай ръчната скица на кухня или гардероб и Мебело я превръща в 3D модел със списък на детайлите и кантовете, карта за разкрой и оферта. В браузъра, на български.',
      en: 'Photograph a hand sketch of a kitchen or wardrobe and Mebelo turns it into a 3D model with parts, edge banding, sheet cutting and a quote. Runs in the browser.',
    },
  },
  tagline: {
    bg: 'От скицата на ръка до разкроя и офертата.',
    en: 'From a hand-drawn sketch to the cutting list and quote.',
  },
  description: {
    bg: [
      'Мебело е за мебелисти. Снимаш скицата на кухнята, както си я начертал при клиента — с мерките на ръка — и Мебело я превръща в 3D модел: долни и горни шкафове, колони, ъгли, плот и цокъл.',
      'В редактора сменяш вратите, чекмеджетата, рафтовете и мерките, а програмата следи дали всичко се събира и се отваря. Избираш плочите и плота от разпространените у нас декори на Egger и Kronospan; кантовете вървят в тон с плочата.',
      'Накрая получаваш списък с детайлите и кантовете, карта за разкрой на листове 2800 × 2070 мм, нужния обков и оферта за клиента, която се печата или записва като PDF.',
      'Работи в браузъра на компютъра, без инсталиране. Мебело е в разработка и докато е така, можеш да го пробваш безплатно.',
    ],
    en: [
      'Mebelo is for furniture makers. Photograph the kitchen sketch you drew at the client’s place — measurements by hand — and Mebelo turns it into a 3D model: base and wall cabinets, tall units, corners, worktop and plinth.',
      'In the editor you change the doors, drawers, shelves and sizes, and it checks that everything fits and opens. You pick the boards and worktop from common Egger and Kronospan decors; the edge banding follows the board.',
      'At the end you get the list of parts and edge banding, the cutting of 2800 × 2070 mm sheets, the hardware and a quote for the client to print or save as PDF.',
      'It runs in the browser on a computer, with nothing to install. Mebelo is in development and in Bulgarian; while it is, you can try it for free.',
    ],
  },
  legal: {
    privacy: {
      bg: {
        updated: UPDATED.bg,
        intro: 'Мебело има акаунти и собствен сървър, за да пазим проектите ти и да разчитаме скиците. Тук пише какво пазим, къде и кой друг го вижда.',
        sections: [
          ['Кой обработва данните',
            '„Пиксел Лаб“ ЕООД, ЕИК 205472124, ул. „Славянска“ 24, 5100 Горна Оряховица, България. Приложението се казва Мебело (Mebelo). За въпроси пиши на support@pixellabsoft.com.'],
          ['Акаунтът',
            'Пазим имейла ти, името на фирмата (ако го попълниш), датата на регистрация и на последния вход. Паролата пазим само като защитен отпечатък (scrypt) и никой не може да я прочете. Броим грешните опити за вход: след пет поредни опита входът спира за 15 минути.'],
          ['Входът и бисквитката',
            'При вход браузърът получава бисквитка mebelo_s със случаен ключ, а сървърът пази само отпечатъка му и докога важи. Със „Запомни ме“ тя важи 30 дни, без него — докато затвориш браузъра, но не повече от 12 часа. Други наши бисквитки няма. На страницата за вход бутонът на Google може да ползва бисквитки на Google.'],
          ['Вход с Google',
            'Можеш да влезеш и с Google акаунт. Тогава Google ни изпраща имейла ти, потвърждение, че е проверен, уникалния идентификатор на акаунта ти при Google, името и снимката на профила. Пазим само имейла и идентификатора, за да те разпознаваме при вход — без тях не можеш да ползваш акаунта си (чл. 6, ал. 1, б. „б“ от GDPR). Името и снимката не пазим. Паролата ти за Google, контактите и другите данни от акаунта не ги получаваме. Ако вече имаш акаунт в Мебело със същия имейл, входът с Google влиза в него. Имейлът и идентификаторът се пазят, докато акаунтът ти съществува. Бутонът за вход се зарежда от сървърите на Google, които виждат технически данни като IP адреса ти; за това важи политиката за поверителност на Google (policies.google.com/privacy).'],
          ['Проектите',
            'За всеки проект пазим името, клиента (така, както го напишеш), етапа, данните от редактора, малка картинка и броя модули и листове. Копие стои и в браузъра ти, за да работиш без прекъсване. За данните на твоите клиенти в проектите администратор си ти, а ние ги пазим от твое име.'],
          ['Снимките и скиците',
            'Когато качиш скица или чертеж, файлът минава през нашия сървър към услугата за изкуствен интелект, която си избрал в редактора: Google Gemini API (Google), Claude API (Anthropic) или OpenAI API (OpenAI). Услугата разчита размерите и ни ги връща. Снимка на дръжка или декор се разчита от Google Gemini API. Тези доставчици може да обработват снимката извън Европейския съюз, при стандартните договорни клаузи на ЕС в договорите им за обработка на данни. Снимката не се пази при нас; пази се само резултатът, ако го запишеш в проект. На ден могат да се разчетат до 30 снимки на акаунт.'],
          ['AI командата',
            'Когато напишеш команда в „AI команда“, текстът ѝ и данните на избрания шкаф (размери, деления, врати) минават през нашия сървър към Claude API (Anthropic), който връща промените. Anthropic може да ги обработва извън Европейския съюз, при същите клаузи. Командата не се пази при нас; пази се само промененият шкаф, ако я приемеш.'],
          ['Къде стоят данните',
            'Акаунтите и проектите се съхраняват в Google Cloud (Firestore и Cloud Run), регион Белгия, Европейски съюз. Техническите записи на сървъра (без пароли и снимки) се пазят до 30 дни.'],
          ['Реклами и плащания',
            'Няма реклами, проследяване и аналитика. Засега Мебело е безплатен и не приема плащания.'],
          ['Колко време пазим',
            'Докато акаунтът ти е активен. Изтриеш ли проект, той се трие от сървъра веднага. За изтриване на целия акаунт пиши на support@pixellabsoft.com от имейла на акаунта — трием го до 30 дни.'],
          ['Твоите права',
            'Можеш да поискаш копие на данните си, поправка или изтриване. Отговаряме до 30 дни. Имаш право и на жалба до Комисията за защита на личните данни (cpdp.bg).'],
        ],
      },
      en: {
        updated: UPDATED.en,
        intro: 'Mebelo has accounts and our own server, to keep your projects and read your sketches. This page says what we keep, where, and who else sees it.',
        sections: [
          ['Who processes the data',
            'Pixel Lab EOOD, UIC 205472124, 24 Slavyanska St, 5100 Gorna Oryahovitsa, Bulgaria. The app is called Mebelo. For questions write to support@pixellabsoft.com.'],
          ['Your account',
            'We keep your email, your company name (if you enter it), the date you signed up and your last sign-in. The password is kept only as a protected hash (scrypt) that nobody can read. We count failed sign-ins: after five in a row, signing in stops for 15 minutes.'],
          ['Sign-in and the cookie',
            'When you sign in, the browser gets a cookie mebelo_s with a random key; the server keeps only its hash and expiry. With “Remember me” it lasts 30 days, without it until you close the browser, at most 12 hours. We set no other cookies. On the sign-in page the Google button may use Google cookies.'],
          ['Sign in with Google',
            'You can also sign in with a Google account. Google then sends us your email address, a confirmation that it is verified, the unique identifier of your Google account, and your profile name and picture. We keep only the email and the identifier, to recognise you when you sign in — you cannot use your account without them (Art. 6(1)(b) GDPR). We do not keep the name or the picture. We never receive your Google password, contacts or any other account data. If you already have a Mebelo account with the same email, signing in with Google opens that account. The email and the identifier are kept for as long as your account exists. The sign-in button is loaded from Google\'s servers, which see technical data such as your IP address; Google\'s privacy policy applies to that (policies.google.com/privacy).'],
          ['Projects',
            'For each project we keep the name, the client (as you type it), the stage, the editor data, a small picture and the number of units and sheets. A copy also stays in your browser so you can work without interruption. For your clients’ data in the projects you are the controller and we keep it on your behalf.'],
          ['Pictures and sketches',
            'When you upload a sketch or drawing, the file goes through our server to the AI service you picked in the editor: Google Gemini API (Google), Claude API (Anthropic) or OpenAI API (OpenAI). The service reads the dimensions and sends them back to us. A photo of a handle or decor is read by the Google Gemini API. These providers may process the picture outside the European Union, under the EU Standard Contractual Clauses in their data processing terms. We do not keep the picture; only the result is kept if you save it in a project. Up to 30 pictures per account can be read per day.'],
          ['The AI command',
            'When you type a command in “AI command”, its text and the data of the selected cabinet (sizes, divisions, doors) go through our server to the Claude API (Anthropic), which sends back the changes. Anthropic may process them outside the European Union, under the same clauses. We do not keep the command; only the changed cabinet is kept if you accept it.'],
          ['Where the data is',
            'Accounts and projects are in Google Cloud (Firestore and Cloud Run), Belgium region, European Union. Server technical logs (no passwords or pictures) are kept for up to 30 days.'],
          ['Ads and payments',
            'No ads, tracking or analytics. For now Mebelo is free and takes no payments.'],
          ['How long we keep data',
            'As long as your account is active. A deleted project is removed from the server at once. To delete the whole account, write to support@pixellabsoft.com from the account’s email — we delete it within 30 days.'],
          ['Your rights',
            'You can ask for a copy of your data, a correction or deletion. We reply within 30 days. You can also complain to the Bulgarian Commission for Personal Data Protection (cpdp.bg).'],
        ],
      },
    },
  },
};
