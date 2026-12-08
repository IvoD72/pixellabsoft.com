(() => {
  const script = document.currentScript;
  const api = script?.dataset.api?.trim();
  if (!api) return;

  const lang = document.documentElement.lang.toLowerCase().split('-')[0];
  const ui = lang === 'bg' ? {
    title: 'Асистент на Пиксел Лаб', open: 'Отворете чата', close: 'Затворете чата',
    greeting: 'Здравейте! Какво бихте искали да научите за Пиксел Лаб или нашите приложения?',
    message: 'Вашият въпрос', send: 'Изпратете', log: 'Разговор', you: 'Вие',
    typing: 'Асистентът пише…', note: 'Асистентът използва ИИ и може да греши.',
    error: 'Съобщението не беше изпратено. Опитайте отново или пишете на support@pixellabsoft.com.',
    rate: 'Изпратихте твърде много съобщения. Моля, опитайте по-късно.',
  } : {
    title: 'Pixel Lab assistant', open: 'Open chat', close: 'Close chat',
    greeting: 'Hello! What would you like to know about Pixel Lab or our apps?',
    message: 'Your question', send: 'Send', log: 'Conversation', you: 'You',
    typing: 'The assistant is typing…', note: 'This assistant uses AI and can make mistakes.',
    error: 'Your message could not be sent. Please try again or email support@pixellabsoft.com.',
    rate: 'You’ve sent too many messages. Please try again later.',
  };
  const storageKey = 'pixel-lab-chat-v1';
  const collapsedKey = 'pixel-lab-chat-collapsed';
  const invitation = lang === 'bg' ? {
    question: 'Имате въпрос?', prompt: 'Попитайте асистента на Пиксел Лаб',
    chat: 'Пишете ни', voice: 'Говорете с мен', compact: 'Попитайте', collapse: 'Свийте поканата за чат',
  } : {
    question: 'Have a question?', prompt: 'Ask the Pixel Lab assistant',
    chat: 'Chat with us', voice: 'Talk to me', compact: 'Ask', collapse: 'Collapse chat invitation',
  };
  const maxMessages = 20;
  const maxChars = 1000;
  const paths = {
    chat: 'M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-3.1A7.5 7.5 0 1 1 20 11.5Z M9 11.5h7',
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
    node.append(icon(glyph));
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
  cardMark.append(icon('chat'));
  const cardCopy = element('span', 'pl-chat-card-copy');
  const chatPill = element('span', 'pl-chat-pill');
  chatPill.append(icon('chat'), invitation.chat);
  cardCopy.append(
    element('strong', 'pl-chat-question', invitation.question),
    element('span', 'pl-chat-prompt', invitation.prompt),
    chatPill,
  );
  cardOpen.append(cardMark, cardCopy);
  const collapse = button('pl-chat-collapse', invitation.collapse, 'close');
  const voice = button('pl-chat-pill pl-chat-voice', invitation.voice, 'mic');
  voice.append(invitation.voice);
  voice.hidden = script.dataset.voice !== '1';
  card.append(cardOpen, collapse, voice);
  const compact = button('pl-chat-pill pl-chat-compact', invitation.compact, 'chat');
  compact.append(invitation.compact);
  launcherContent.append(card, compact);
  launcher.append(launcherContent);
  try {
    launcher.classList.toggle('is-collapsed', sessionStorage.getItem(collapsedKey) === '1');
  } catch (error) {
    console.debug('Pixel Lab chat could not read launcher preference', error.name);
  }
  const openButtons = [cardOpen, compact, voice];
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
  mark.append(icon('chat'));
  const title = element('h2', '', ui.title);
  title.id = 'pl-chat-title';
  const close = button('pl-chat-close', ui.close, 'close');
  header.append(mark, title, close);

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
  composer.append(input, send);
  form.append(composer, note);
  dialog.append(header, log, status, form);
  root.append(launcher, dialog);
  document.head.append(stylesheet);
  document.body.append(root);

  let history = loadHistory();
  let pending = false;

  function appendMessage({ role, text }) {
    const bubble = element('div', 'pl-chat-bubble pl-chat-' + role);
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

  appendMessage({ role: 'model', text: ui.greeting });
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

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const text = input.value.trim();
    if (pending || !text) return;
    const user = { role: 'user', text };
    const bubble = appendMessage(user);
    input.value = '';
    pending = true;
    send.disabled = true;
    status.textContent = ui.typing;
    let errorMessage = ui.error;
    try {
      const messages = [...history.slice(-(maxMessages - 2)), user].map(message => ({
        role: message.role,
        text: Array.from(message.text).slice(0, maxChars).join(''),
      }));
      const response = await fetch(api.replace(/\/+$/, '') + '/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages, page: location.pathname, lang: lang || 'bg' }),
        signal: AbortSignal.timeout(60000),
      });
      if (response.status === 429) errorMessage = ui.rate;
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const answer = await response.json();
      if (typeof answer.text !== 'string' || !answer.text.trim()) throw new Error('Empty answer');
      const model = { role: 'model', text: answer.text };
      appendMessage(model);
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
      if (!input.value) input.value = text;
      status.replaceChildren();
      addLinks(status, errorMessage);
    } finally {
      pending = false;
      send.disabled = !input.value.trim();
      log.scrollTop = log.scrollHeight;
    }
  });
})();
