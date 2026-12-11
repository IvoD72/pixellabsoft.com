(() => {
  const script = document.currentScript;
  const api = script?.dataset.api?.trim();
  const site = script?.dataset.site?.trim() || 'pixellab';
  // Client sites name themselves (data-owner="Община Примерно"); the default is our own site.
  const owner = script?.dataset.owner?.trim();
  if (!api) return;

  // data-lang wins; otherwise <html lang>, except that many Bulgarian sites ship lang="en" (or none),
  // so a missing/English lang on a mostly Cyrillic page counts as Bulgarian.
  const pageLang = document.documentElement.lang.toLowerCase().split('-')[0];
  const cyrillicPage = () => {
    const text = (document.title + ' ' + (document.body?.innerText || '').slice(0, 4000)).replace(/[^\p{L}]/gu, '');
    return text.length > 0 && (text.match(/\p{Script=Cyrillic}/gu) || []).length / text.length > 0.5;
  };
  const lang = script?.dataset.lang?.trim().toLowerCase()
    || ((pageLang === '' || pageLang === 'en') && cyrillicPage() ? 'bg' : pageLang);
  const ui = lang === 'bg' ? {
    title: 'AI асистент на ' + (owner || 'Пиксел\u00a0Лаб'), close: 'Затворете чата',
    greeting: 'Здравейте, аз съм Pixo.', welcome: 'С какво мога да помогна?',
    voice: 'Диктувайте съобщение', stopVoice: 'Спрете диктовката',
    voiceError: 'Диктовката е недостъпна. Можете да напишете въпроса си.',
    message: 'Вашият въпрос', send: 'Изпратете', log: 'Разговор', you: 'Вие',
    typing: 'Pixo пише…', note: 'Pixo използва ИИ и може да греши.',
    error: 'Съобщението не беше изпратено. Опитайте отново или пишете на support@pixellabsoft.com.',
    rate: 'Изпратихте твърде много съобщения. Моля, опитайте по-късно.',
  } : {
    title: (owner || 'Pixel Lab') + ' AI assistant', close: 'Close chat',
    greeting: 'Hello, I’m Pixo.', welcome: 'How can I help?',
    voice: 'Dictate a message', stopVoice: 'Stop dictation',
    voiceError: 'Dictation is unavailable. You can type your question.',
    message: 'Your question', send: 'Send', log: 'Conversation', you: 'You',
    typing: 'Pixo is typing…', note: 'Pixo uses AI and can make mistakes.',
    error: 'Your message could not be sent. Please try again or email support@pixellabsoft.com.',
    rate: 'You’ve sent too many messages. Please try again later.',
  };
  const storageKey = 'pixel-lab-chat-v1' + (site === 'pixellab' ? '' : '-' + site);
  const collapsedKey = 'pixel-lab-chat-collapsed';
  const invitation = lang === 'bg' ? {
    question: 'Имате въпрос?', prompt: 'Попитайте Pixo, асистента на ' + (owner || 'Пиксел Лаб'),
    chat: 'Пишете ни', compact: 'Попитайте Pixo', collapse: 'Свийте поканата за чат',
  } : {
    question: 'Have a question?', prompt: 'Ask Pixo, the ' + (owner || 'Pixel Lab') + ' assistant',
    chat: 'Chat with us', compact: 'Ask Pixo', collapse: 'Collapse chat invitation',
  };
  const maxMessages = 20;
  const maxChars = 1000;
  const paths = {
    mic: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0V5Z M5 10v1a7 7 0 0 0 14 0v-1 M12 18v4m-3 0h6',
    close: 'm6 6 12 12M18 6 6 18',
    send: 'M12 19V5m-6 6 6-6 6 6',
  };

  function element(tag, className, label) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (label) node.textContent = label;
    return node;
  }

  // Our original logo mark (cut from the 1254 px master in Logo/), shown small so it stays sharp.
  // Client sites show their own logo (data-logo); our Pixo mark is the default on our site.
  const logoUrl = script.dataset.logo ? new URL(script.dataset.logo, location.href).href : new URL('pixo-logo.png', script.src).href;

  function logo() {
    const img = element('img', 'pl-chat-logo');
    img.src = logoUrl;
    img.alt = '';
    img.decoding = 'async';
    img.setAttribute('aria-hidden', 'true');
    return img;
  }

  function icon(name) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', paths[name]);
    svg.append(path);
    return svg;
  }

  function button(className, label, glyph, type = 'button') {
    const node = element('button', className);
    node.type = type;
    node.setAttribute('aria-label', label);
    node.title = label;
    if (glyph) node.append(icon(glyph));
    return node;
  }

  function loadHistory() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      if (Array.isArray(saved)) {
        return saved.filter(message => message && ['user', 'model'].includes(message.role) &&
          typeof message.text === 'string' && message.text.trim()).slice(-maxMessages);
      }
    } catch (error) {
      console.debug('Pixel Lab chat could not read session history', error.name);
    }
    return [];
  }

  function addLinks(node, text) {
    const links = /https?:\/\/[^\s<>"`\[\]()]+|support@pixellabsoft\.com/gi;
    let offset = 0;
    for (const match of text.matchAll(links)) {
      const label = match[0].replace(/[.,!?;:]+$/, '');
      node.append(text.slice(offset, match.index));
      const link = element('a', '', label);
      link.href = label.toLowerCase() === 'support@pixellabsoft.com' ? 'mailto:' + label : label;
      node.append(link);
      offset = match.index + label.length;
    }
    node.append(text.slice(offset));
  }

  const stylesheet = element('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('chat.css', script.src).href;
  const root = element('div', 'pl-chat');
  root.dir = 'ltr';
  root.lang = lang === 'bg' ? 'bg' : 'en';
  root.hidden = true;
  stylesheet.addEventListener('load', () => { root.hidden = false; }, { once: true });

  const launcher = element('div', 'pl-chat-launcher');
  const launcherContent = element('div', 'pl-chat-launcher-content');
  const card = element('div', 'pl-chat-card');
  const cardOpen = element('button', 'pl-chat-card-open');
  cardOpen.type = 'button';
  const cardMark = element('span', 'pl-chat-card-mark');
  cardMark.append(logo());
  const cardCopy = element('span', 'pl-chat-card-copy');
  const chatPill = element('span', 'pl-chat-pill');
  chatPill.textContent = invitation.chat;
  cardCopy.append(
    element('strong', 'pl-chat-question', invitation.question),
    element('span', 'pl-chat-prompt', invitation.prompt),
    chatPill,
  );
  cardOpen.append(cardMark, cardCopy);
  const collapse = button('pl-chat-collapse', invitation.collapse, 'close');
  card.append(cardOpen, collapse);
  const compact = button('pl-chat-pill pl-chat-compact', invitation.compact);
  compact.append(logo(), invitation.compact);
  launcherContent.append(card, compact);
  launcher.append(launcherContent);
  try {
    launcher.classList.toggle('is-collapsed', sessionStorage.getItem(collapsedKey) === '1');
  } catch (error) {
    console.debug('Pixel Lab chat could not read launcher preference', error.name);
  }
  const openButtons = [cardOpen, compact];
  for (const opener of openButtons) {
    opener.setAttribute('aria-haspopup', 'dialog');
    opener.setAttribute('aria-controls', 'pl-chat-panel');
    opener.setAttribute('aria-expanded', 'false');
  }
  const dialog = element('dialog', 'pl-chat-panel');
  dialog.id = 'pl-chat-panel';
  dialog.setAttribute('aria-labelledby', 'pl-chat-title');
  const header = element('header', 'pl-chat-header');
  const mark = element('span', 'pl-chat-mark');
  mark.append(logo());
  const heading = element('div', 'pl-chat-heading');
  const title = element('h2', '', 'Pixo');
  title.id = 'pl-chat-title';
  const subtitle = element('p', '', ui.title);
  subtitle.id = 'pl-chat-subtitle';
  dialog.setAttribute('aria-describedby', subtitle.id);
  heading.append(title, subtitle);
  const close = button('pl-chat-close', ui.close, 'close');
  header.append(mark, heading, close);

  const welcome = element('div', 'pl-chat-welcome');
  const welcomeMark = element('span', 'pl-chat-welcome-mark');
  welcomeMark.append(logo());
  welcome.append(welcomeMark, element('h3', '', ui.greeting), element('p', '', ui.welcome));
  const log = element('div', 'pl-chat-log');
  log.setAttribute('role', 'log');
  log.setAttribute('aria-label', ui.log);
  log.tabIndex = 0;
  const status = element('div', 'pl-chat-status');
  status.setAttribute('role', 'status');
  const form = element('form', 'pl-chat-form');
  const composer = element('div', 'pl-chat-composer');
  const input = element('textarea');
  input.rows = 2;
  input.maxLength = maxChars;
  input.placeholder = ui.message;
  input.setAttribute('aria-label', ui.message);
  input.setAttribute('aria-describedby', 'pl-chat-note');
  const send = button('pl-chat-send', ui.send, 'send', 'submit');
  send.disabled = true;
  const note = element('p', 'pl-chat-note', ui.note);
  note.id = 'pl-chat-note';
  const actions = element('div', 'pl-chat-actions');
  const voice = script.dataset.voice === '1' ? button('pl-chat-mic', ui.voice, 'mic') : null;
  if (voice) actions.append(voice);
  actions.append(send);
  composer.append(input, actions);
  form.append(composer, note, element('p', 'pl-chat-credit', 'Powered by Pixel Lab Soft'));
  dialog.append(header, welcome, log, status, form);
  root.append(launcher, dialog);
  document.head.append(stylesheet);
  document.body.append(root);

  let history = loadHistory();
  let pending = false;

  function showWelcome(show) {
    welcome.hidden = !show;
    log.hidden = show;
  }

  function appendMessage({ role, text }, animate = false) {
    const bubble = element('div', 'pl-chat-message pl-chat-' + role);
    if (animate) bubble.classList.add('pl-chat-reply');
    const sender = element('span', 'pl-chat-sender', (role === 'user' ? ui.you : ui.title) + ': ');
    const content = element('span');
    content.dir = 'auto';
    if (role === 'model') addLinks(content, text);
    else content.textContent = text;
    bubble.append(sender, content);
    log.append(bubble);
    log.scrollTop = log.scrollHeight;
    return bubble;
  }

  showWelcome(!history.length);
  history.forEach(appendMessage);

  collapse.addEventListener('click', () => {
    launcher.classList.add('is-collapsed');
    try {
      sessionStorage.setItem(collapsedKey, '1');
    } catch (error) {
      console.debug('Pixel Lab chat could not save launcher preference', error.name);
    }
    compact.focus();
  });
  let activeOpener;
  for (const opener of openButtons) {
    opener.addEventListener('click', () => {
      activeOpener = opener;
      dialog.showModal();
      launcherContent.hidden = true;
      opener.setAttribute('aria-expanded', 'true');
      input.focus();
      log.scrollTop = log.scrollHeight;
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    launcherContent.hidden = false;
    activeOpener.setAttribute('aria-expanded', 'false');
    const visibleOpener = compact.getClientRects().length ? compact : cardOpen;
    (activeOpener.getClientRects().length ? activeOpener : visibleOpener).focus();
  });
  input.addEventListener('input', () => {
    send.disabled = pending || !input.value.trim();
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  if (voice) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = SpeechRecognition ? new SpeechRecognition() : null;
    let listening = false;
    function setListening(active) {
      listening = active;
      voice.setAttribute('aria-label', active ? ui.stopVoice : ui.voice);
      voice.title = active ? ui.stopVoice : ui.voice;
      voice.classList.toggle('is-listening', active);
    }
    if (recognition) {
      recognition.lang = lang === 'bg' ? 'bg-BG' : (pageLang && pageLang !== 'bg' ? document.documentElement.lang : 'en');
      recognition.onresult = event => {
        if (!dialog.open || pending) return;
        const transcript = event.results[0][0].transcript.trim();
        input.value = [input.value.trim(), transcript].filter(Boolean).join(' ').slice(0, maxChars);
        input.dispatchEvent(new Event('input'));
        input.focus();
      };
      recognition.onend = () => setListening(false);
      recognition.onerror = event => {
        if (dialog.open && !pending && event.error !== 'aborted') status.textContent = ui.voiceError;
      };
      dialog.addEventListener('close', () => {
        if (listening) recognition.abort();
      });
    }
    voice.addEventListener('click', () => {
      if (!recognition) {
        status.textContent = ui.voiceError;
        return;
      }
      if (listening) {
        recognition.stop();
        return;
      }
      try {
        status.textContent = '';
        recognition.start();
        setListening(true);
      } catch {
        status.textContent = ui.voiceError;
      }
    });
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const text = input.value.trim();
    if (pending || !text) return;
    const user = { role: 'user', text };
    showWelcome(false);
    const bubble = appendMessage(user);
    input.value = '';
    pending = true;
    send.disabled = true;
    if (voice) voice.disabled = true;
    const thinkingMark = element('span', 'pl-chat-thinking');
    thinkingMark.append(logo());
    status.replaceChildren(thinkingMark, ui.typing);
    let errorMessage = ui.error;
    try {
      const messages = [...history.slice(-(maxMessages - 2)), user].map(message => ({
        role: message.role,
        text: Array.from(message.text).slice(0, maxChars).join(''),
      }));
      const response = await fetch(api.replace(/\/+$/, '') + '/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages, page: location.pathname, lang: lang || 'bg', site }),
        signal: AbortSignal.timeout(60000),
      });
      if (response.status === 429) errorMessage = ui.rate;
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const answer = await response.json();
      if (typeof answer.text !== 'string' || !answer.text.trim()) throw new Error('Empty answer');
      const model = { role: 'model', text: answer.text };
      appendMessage(model, true);
      history = [...history, user, model].slice(-maxMessages);
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(history));
      } catch (error) {
        console.debug('Pixel Lab chat could not save session history', error.name);
      }
      status.textContent = '';
    } catch (error) {
      console.warn('Pixel Lab chat request failed', error.message);
      bubble.remove();
      showWelcome(!history.length);
      if (!input.value) input.value = text;
      status.replaceChildren();
      addLinks(status, errorMessage);
    } finally {
      pending = false;
      if (voice) voice.disabled = false;
      send.disabled = !input.value.trim();
      log.scrollTop = log.scrollHeight;
    }
  });
})();
