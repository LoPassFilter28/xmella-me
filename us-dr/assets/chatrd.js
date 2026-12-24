/* ChatRD widget for "DR in the American Press / RD en la Prensa
   Norteamericana". Drop-in: one stylesheet link + this script tag.
   Adapted from the ChatFYI widget (407 FYI, deployment-12 pattern):
   corner button, panel, message flow, suggestion chips rendered from
   the function's cited records, visitor id in localStorage, thinking
   state, soft-opening notice. Differences: the widget builds its own
   DOM (ChatFYI's markup lived in the page), its strings are bilingual
   and follow the site's language state (body[data-lang], Spanish by
   default), and its chips link to archive article pages, resolved
   against the branch root derived from this script's own URL.
   Talks to the ChatRD Supabase edge function; answers come only from
   the archive's records. Result chips open in a new tab, and the
   transcript + panel state persist in sessionStorage, so the
   conversation survives moving around the site within a tab. */
(() => {
  if (window.__chatrdLoaded) return;
  window.__chatrdLoaded = true;

  // PostHog (2026-11-10, the "DR in the American Press" project):
  // this script is the one file every content page of the branch
  // loads, so the project's analytics live here rather than as a
  // snippet pasted into each page. Pageviews only — autocapture
  // OFF, session recording OFF — plus the chat's own events through
  // the track() hook further down, which has waited on
  // window.posthog since it was written; this is what wakes it. The
  // library loads async from the project's US cloud host and inits
  // on arrival; if it never arrives, window.posthog stays undefined
  // and nothing on the page changes.
  try {
    const phScript = document.createElement('script');
    phScript.async = true;
    phScript.src = 'https://us.i.posthog.com/static/array.js';
    phScript.onload = () => {
      try {
        window.posthog.init('phc_scqUeU7g27yTDr5Jb3xLeZn2j3hVLa8CA7jqsy2xQArz', {
          api_host: 'https://us.i.posthog.com',
          autocapture: false,
          capture_pageview: true,
          disable_session_recording: true,
        });
      } catch (e) { /* analytics never breaks the page */ }
    };
    document.head.appendChild(phScript);
  } catch (e) { /* analytics never breaks the page */ }

  // Ship-day values, replaced at deploy time (same placeholder pattern
  // as ChatFYI's __CHAT_KEY__).
  const FN = 'https://xxdgxigwpnezsdvbiawi.supabase.co/functions/v1/chatrd';   // e.g. https://<project>.supabase.co/functions/v1/chatrd
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4ZGd4aWd3cG5lenNkdmJpYXdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE2OTM0MDYsImV4cCI6MjEwNzI2OTQwNn0.3fuj9vjXspT31fQhgcejf4Thmk9yHPc7RSBZ0v97Gw4';

  // Branch root: this script is served from <root>assets/chatrd.js, so
  // article paths ("articles/<id>.html") resolve from the script URL,
  // whatever depth the host page sits at.
  const scriptSrc = (document.currentScript && document.currentScript.src) || '';
  const ROOT = scriptSrc.replace(/assets\/chatrd\.js(\?.*)?$/, '') || './';

  const STR = {
    es: {
      title: 'ChatRD',
      sub: 'Respuestas solo de los artículos de este archivo.',
      greet: 'Pregunta por un año, un tema o un periódico.',
      placeholder: 'Pregunta por un año, tema o diario...',
      send: 'Enviar',
      thinking: 'Buscando en el archivo...',
      error: 'Algo falló de mi lado. La cronología de esta página puede ayudarte, o inténtalo de nuevo en un momento.',
      ratelimit_retry_min: 'ChatRD llegó a su límite de uso. La espera indicada es de unos {N} minutos; vuelve a intentarlo pasado ese tiempo.',
      ratelimit_retry_hr: 'ChatRD llegó a su límite de uso. La espera indicada es de unas {H} horas; vuelve a intentarlo pasado ese tiempo.',
      ratelimit_day: 'ChatRD llegó a su límite diario de uso. El límite se renueva en unas {H} horas.',
      ratelimit_minute: 'ChatRD llegó a su límite de uso por minuto. La espera es de unos 2 minutos.',
      ratelimit_fallback: 'ChatRD llegó a su límite de uso y no puede responder ahora. Vuelve a intentarlo en unos 15 minutos.',
      close: 'Cerrar el chat',
      open: 'Abrir ChatRD',
    },
    en: {
      title: 'ChatRD',
      sub: 'Answers only from this archive\'s articles.',
      greet: 'Ask about a year, a topic, or a newspaper.',
      placeholder: 'Ask about a year, topic, or paper...',
      send: 'Send',
      thinking: 'Searching the archive...',
      error: 'Something went wrong on my end. The timeline on this page can still help, or try me again in a moment.',
      ratelimit_retry_min: 'ChatRD has reached its usage limit. The indicated wait is about {N} minutes; please try again after that.',
      ratelimit_retry_hr: 'ChatRD has reached its usage limit. The indicated wait is about {H} hours; please try again after that.',
      ratelimit_day: 'ChatRD has reached its daily usage limit. The limit resets in about {H} hours.',
      ratelimit_minute: 'ChatRD has reached its per-minute usage limit. The wait is about 2 minutes.',
      ratelimit_fallback: 'ChatRD has reached its usage limit and can\'t respond right now. Please try again in about 15 minutes.',
      close: 'Close chat',
      open: 'Open ChatRD',
    },
  };
  const MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  };

  function siteLang() {
    const l = (document.body && document.body.dataset.lang) ||
      (() => { try { return localStorage.getItem('xm-lang'); } catch (e) { return null; } })();
    return l === 'en' ? 'en' : 'es';
  }
  let lang = siteLang();
  const S = () => STR[lang];

  // ------------------------------------------------------------- DOM
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'crd-chat-btn';
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'crd-chat-panel');
  btn.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg><span class="crd-chat-btn-label">ChatRD</span>';

  const panel = document.createElement('section');
  panel.id = 'crd-chat-panel';
  panel.className = 'crd-chat-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'crd-chat-title');
  panel.inert = true;
  panel.innerHTML =
    '<div class="crd-chat-head"><div>' +
    '<h2 id="crd-chat-title" class="crd-chat-title"></h2><p class="crd-chat-sub"></p></div>' +
    '<button class="crd-chat-close" type="button">&times;</button></div>' +
    '<div class="crd-chat-msgs" role="log" aria-live="polite" aria-relevant="additions"></div>' +
    '<form class="crd-chat-form"><input class="crd-chat-input" type="text" autocomplete="off" maxlength="500">' +
    '<button class="crd-chat-send" type="submit"></button></form>';

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  const msgs = panel.querySelector('.crd-chat-msgs');
  const form = panel.querySelector('.crd-chat-form');
  const input = panel.querySelector('.crd-chat-input');
  const send = panel.querySelector('.crd-chat-send');
  const closeBtn = panel.querySelector('.crd-chat-close');

  function applyStrings() {
    panel.querySelector('.crd-chat-title').textContent = S().title;
    panel.querySelector('.crd-chat-sub').textContent = S().sub;
    input.placeholder = S().placeholder;
    input.setAttribute('aria-label', S().placeholder);
    send.textContent = S().send;
    closeBtn.setAttribute('aria-label', S().close);
    btn.setAttribute('aria-label', S().open);
  }
  applyStrings();

  // Follow the site's language toggle live (the site sets
  // body[data-lang] and stores xm-lang; theme needs no JS: the CSS
  // tokens switch with body[data-theme] on their own).
  if (window.MutationObserver && document.body) {
    new MutationObserver(() => {
      const l = siteLang();
      if (l !== lang) { lang = l; applyStrings(); }
    }).observe(document.body, { attributes: true, attributeFilter: ['data-lang'] });
  }

  // ---------------------------------------------------------- state
  let opened = false, busy = false, noticeShown = false;
  let history = [];
  let visitor = '';
  try {
    visitor = localStorage.getItem('chatrd-visitor') || '';
    if (!visitor) {
      visitor = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2));
      localStorage.setItem('chatrd-visitor', visitor);
    }
  } catch (e) { visitor = 'anon'; }
  const track = (name) => { try { if (window.captureEvent) captureEvent(name, {}); else if (window.posthog) posthog.capture(name); } catch (e) {} };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (s) => String(s || '')
    .replace(/([.!?"»”)])((?:The |New-York |Evening |Daily |Chicago |Richmond |Alexandria |Washington |Morning |Weekly |Boston |Baltimore |San |Los |Detroit |Atlanta |Philadelphia )[A-Z])/g, '$1\n\n$2')
    .replace(/([a-z])((?:The New York|New-York Tribune|Evening Star|Daily National|Chicago Tribune|Richmond Enquirer|Alexandria Gazette|Washington Sentinel|The Sun|Boston |Morning News|Saint Paul|Wheeling ))/g, '$1\n\n$2')
    .split(/\n\s*\n/).map((para) => '<p>' + esc(para)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/^\s*[-*]\s+/gm, '• ')
    .replace(/\n/g, '<br>') + '</p>').join('');
  function fmtDate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
    if (!m) return iso || '';
    const y = +m[1], mo = +m[2], d = +m[3];
    return lang === 'es' ? `${d} de ${MONTHS.es[mo - 1]} de ${y}` : `${MONTHS.en[mo - 1]} ${d}, ${y}`;
  }
  function addMsg(cls, text) {
    const d = document.createElement('div');
    d.className = 'crd-chat-msg ' + cls;
    d.innerHTML = fmt(text);
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }
  function addChips(articles) {
    if (!articles || !articles.length) return;
    const row = document.createElement('div');
    row.className = 'crd-chat-chips';
    for (const a of articles) {
      const link = document.createElement('a');
      link.className = 'crd-chat-chip';
      link.href = ROOT + a.path;
      // A result opens in a new tab: following it never takes the
      // reader away from the conversation.
      link.target = '_blank';
      link.rel = 'noopener';
      link.innerHTML = esc(a.newspaper) + ' <small>' + esc(fmtDate(a.date)) + '</small>';
      row.appendChild(link);
    }
    msgs.appendChild(row);
    msgs.scrollTop = msgs.scrollHeight;
  }
  // --------------------------------------------- session persistence
  // The transcript and the panel's open state live in sessionStorage
  // (per-tab, gone when the tab closes), so following a link — or
  // landing on another page of the site — never costs the reader the
  // conversation. Entries are plain render data: {k:'user'|'bot',
  // text, articles?} for conversation turns, {k:'note', text} for
  // system notes; the greeting renders as a bot entry but stays out
  // of the history sent to the function, exactly as it does live.
  const TKEY = 'chatrd-transcript-v1';
  const OKEY = 'chatrd-open-v1';
  const MAX_KEEP = 50;
  let transcript = [];
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
  };
  function saveTranscript() {
    store.set(TKEY, JSON.stringify(transcript.slice(-MAX_KEEP)));
  }
  function record(entry) {
    transcript.push(entry);
    if (transcript.length > MAX_KEEP) transcript = transcript.slice(-MAX_KEEP);
    saveTranscript();
  }
  function saveOpen(open) { store.set(OKEY, open ? '1' : '0'); }
  // The feedback flow's state is recovered by the function from the
  // history it is sent, keyed on its own two prompt markers (the same
  // substrings feedback.js matches, on the same normalization:
  // lowercase, accents stripped). If the last assistant turn in the
  // saved transcript is one of those prompts, the flow was mid-state
  // when the reader left: restore the words as a plain transcript but
  // start the sent history empty, so no half-finished ticket flow can
  // resume from a restored page.
  const FLOW_MARKERS = ['escribe tu observacion', 'write your observation',
    'quieres dejar un nombre', 'would you like to leave a name'];
  const foldText = (s) => String(s || '').toLowerCase().normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
  function midFeedbackFlow(entries) {
    for (let i = entries.length - 1; i >= 0; i--) {
      if (entries[i].k !== 'bot' || entries[i].greet) continue;
      const flat = foldText(entries[i].text);
      return FLOW_MARKERS.some((m) => flat.includes(m));
    }
    return false;
  }
  function restore() {
    let entries = [];
    try { entries = JSON.parse(store.get(TKEY) || '[]'); } catch (e) { entries = []; }
    if (!Array.isArray(entries)) entries = [];
    entries = entries.filter((e) => e && typeof e.text === 'string' &&
      (e.k === 'user' || e.k === 'bot' || e.k === 'note'));
    transcript = entries.slice(-MAX_KEEP);
    if (transcript.length) {
      opened = true;
      for (const e of transcript) {
        if (e.k === 'note') {
          const n = document.createElement('div');
          n.className = 'crd-chat-note';
          n.textContent = e.text;
          msgs.appendChild(n);
          noticeShown = true;
        } else {
          addMsg(e.k === 'user' ? 'user' : 'bot', e.text);
          if (e.k === 'bot' && e.articles) addChips(e.articles);
        }
      }
      msgs.scrollTop = msgs.scrollHeight;
      if (!midFeedbackFlow(transcript)) {
        history = transcript
          .filter((e) => (e.k === 'user' || e.k === 'bot') && !e.greet)
          .map((e) => ({ role: e.k === 'user' ? 'user' : 'assistant', text: e.text }));
      }
    }
    const isNarrow = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
    if (transcript.length) {
      btn.classList.add('has-history');
    }
    if (store.get(OKEY) === '1' && !isNarrow) {
      panel.classList.add('open');
      panel.inert = false;
      btn.setAttribute('aria-expanded', 'true');
      btn.classList.remove('has-history');
      if (!opened) {
        opened = true;
        addMsg('bot', S().greet);
        record({ k: 'bot', text: S().greet, greet: true });
      }
    }
  }

  function toggle(open) {
    panel.classList.toggle('open', open);
    panel.inert = !open;
    btn.setAttribute('aria-expanded', String(open));
    saveOpen(open);
    if (open) {
      btn.classList.remove('has-history');
      if (!opened) {
        opened = true;
        addMsg('bot', S().greet);
        record({ k: 'bot', text: S().greet, greet: true });
        track('chatrd_open');
      }
      setTimeout(() => input.focus(), 60);
    } else if (panel.contains(document.activeElement)) {
      btn.focus();
    }
  }
  btn.addEventListener('click', () => toggle(!panel.classList.contains('open')));
  closeBtn.addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) toggle(false); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q || busy) return;
    busy = true; send.disabled = true; input.value = '';
    addMsg('user', q);
    record({ k: 'user', text: q });
    history.push({ role: 'user', text: q });
    const thinking = addMsg('bot thinking', S().thinking);
    // One POST attempt, with its own 30 s timeout. Any failure to
    // obtain a usable answer (network error, abort/timeout, bad
    // status or body) throws to the caller.
    async function postChat() {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 30000);
      try {
        // lang (2026-11-13, Closing Arc A): the page's current language
        // (siteLang(): body[data-lang], else the xm-lang store, Spanish
        // by default) travels with every request; the function's one
        // language decision (decideLanguage) falls back to it for
        // questions whose own language cannot be read.
        const r = await fetch(FN, {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + KEY, 'apikey': KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: q, history: history.slice(0, -1).slice(-6), visitor, page: location.pathname, lang: siteLang() }),
          signal: ctrl.signal,
        });
        const data = await r.json();
        // The function's structured rate limit (HTTP 429, error code
        // rate_limited) is a result, not a failure: it returns as a
        // sentinel so the caller renders the prepared note and does
        // NOT spend the one retry on it — retrying is the reader's
        // own next move, never an automatic loop. The sentinel carries
        // the variant and the concrete wait the function computed from
        // the provider's own error (Revision 2, 2026-11-03); a 429
        // without those fields (an older function build) renders the
        // fallback note.
        if (r.status === 429 || (data && data.error === 'rate_limited')) {
          return {
            rate_limited: true,
            variant: (data && data.variant) || 'fallback',
            display_value: data && data.display_value,
            display_unit: data && data.display_unit,
          };
        }
        if (!r.ok || !data.answer) throw new Error('bad response');
        return data;
      } finally {
        clearTimeout(timer);
      }
    }
    try {
      let data;
      try {
        data = await postChat();
      } catch (firstErr) {
        // Exactly one retry after a short delay: the edge function's
        // cold start made first attempts fail in live testing
        // (2026-11-03) while an immediate re-ask succeeded. A second
        // failure falls through to the error message below.
        await new Promise((res) => setTimeout(res, 1200));
        data = await postChat();
      }
      thinking.remove();
      if (data.rate_limited) {
        // Calm system note in the page's current language — not a
        // fake assistant answer, not a raw error. It carries the
        // concrete wait the function computed from the provider's own
        // error response (Revision 2): the provider's indicated delay,
        // the hours to the daily reset, or the approved fixed waits
        // for the per-minute and unparseable cases. Nothing is added
        // to the conversation history, and the input stays enabled so
        // the reader can ask again when they choose.
        const s = S();
        let noteText;
        if (data.variant === 'retry' && data.display_unit === 'hours') {
          noteText = s.ratelimit_retry_hr.replace('{H}', data.display_value);
        } else if (data.variant === 'retry') {
          noteText = s.ratelimit_retry_min.replace('{N}', data.display_value);
        } else if (data.variant === 'day') {
          noteText = s.ratelimit_day.replace('{H}', data.display_value);
        } else if (data.variant === 'minute') {
          noteText = s.ratelimit_minute;
        } else {
          noteText = s.ratelimit_fallback;
        }
        const n = document.createElement('div');
        n.className = 'crd-chat-note';
        n.textContent = noteText;
        msgs.appendChild(n);
        record({ k: 'note', text: noteText });
        msgs.scrollTop = msgs.scrollHeight;
        track('chatrd_rate_limited');
      } else {
        if (data.notice && !noticeShown) {
          noticeShown = true;
          const n = document.createElement('div');
          n.className = 'crd-chat-note';
          n.textContent = data.notice;
          msgs.appendChild(n);
          record({ k: 'note', text: data.notice });
        }
        addMsg('bot', data.answer);
        addChips(data.articles);
        record({ k: 'bot', text: data.answer, articles: data.articles || [] });
        history.push({ role: 'assistant', text: data.answer });
        track('chatrd_question');
      }
    } catch (err) {
      thinking.remove();
      addMsg('bot', S().error);
    }
    busy = false; send.disabled = false; input.focus();
  });

  // Bring back any conversation from earlier in this tab session
  // (runs last: every renderer it uses is defined above).
  restore();
})();

/* Sitewide search loader (2026-11-14): this script is the one file
   every us-dr page already includes, so it also delivers
   assets/search.js, which turns the shared bar's search form into
   the home page's in-place results pop-up on interior pages (the
   form used to navigate to the home page). The module itself stays
   inert on the home page and on pages without the bar form; if this
   loader fails, the form keeps its previous behaviour. */
(function(){try{
  if(!document.querySelector('.topbar form.search-wrap'))return;
  if(document.querySelector('#search-panel')||document.querySelector('#search'))return;
  var s=document.querySelector('script[src*="chatrd.js"]');
  if(!s)return;
  var base=s.src.replace(/chatrd\.js(?:\?.*)?$/,'');
  if(!base)return;
  var el=document.createElement('script');
  el.src=base+'search.js?v=1';
  el.defer=true;
  document.head.appendChild(el);
}catch(_){}})();

/* Article cross-printing links loader (2026-11-14): this script is the
   one file every us-dr page already includes, so it also delivers
   assets/links.js, which adds a quiet "also ran in" line under the
   citation on article pages whose record has audited sibling printings
   in another newspaper. The loader only fires on the article template
   (pages carrying the citation factline); if it fails, the page keeps
   its shipped form exactly. */
(function(){try{
  if(!document.querySelector('article.page .plt-factline'))return;
  var s=document.querySelector('script[src*="chatrd.js"]');
  if(!s)return;
  var base=s.src.replace(/chatrd\.js(?:\?.*)?$/,'');
  if(!base)return;
  var el=document.createElement('script');
  el.src=base+'links.js?v=2';
  el.defer=true;
  document.head.appendChild(el);
}catch(_){}})();

/* Agent navigation & WebMCP tools loader (2026-11-25): delivers
   assets/agent-tools.js across every us-dr page for accessibility-tree
   semantics and WebMCP tool registration without visual changes. */
(function(){try{
  var s=document.querySelector('script[src*="chatrd.js"]');
  if(!s)return;
  var base=s.src.replace(/chatrd\.js(?:\?.*)?$/,'');
  if(!base)return;
  var el=document.createElement('script');
  el.src=base+'agent-tools.js?v=1';
  el.defer=true;
  document.head.appendChild(el);
}catch(_){}})();

/* Sitewide Chrome Harmonizer (2026-12-24):
   Propagates consistent nav order + Narratives link, dual sun/moon theme icon
   + dynamic aria-label/title, search '/' kbd hint, newspaper city/state
   breadcrumb on /paper/* pages, and era essay link on /chapter/* pages
   across all 10,000+ static leaf pages without rewriting them. */
(function(){try{
  var s=document.querySelector('script[src*="chatrd.js"]');
  if(!s)return;
  var base=s.src.replace(/chatrd\.js(?:\?.*)?$/,'');
  var root=base.replace(/assets\/$/,'');
  function pair(en,es){
    var f=document.createDocumentFragment();
    var a=document.createElement('span');a.className='l-en';a.lang='en';a.textContent=en;
    var b=document.createElement('span');b.className='l-es';b.lang='es';b.textContent=es;
    f.appendChild(a);f.appendChild(b);return f;
  }

  /* 1. Ensure nav.main includes Narratives and consistent order (Profiles before Glossary) */
  var nav=document.querySelector('nav.main');
  if(nav){
    var hasNarr=!!nav.querySelector('a[href$="narratives.html"]');
    if(!hasNarr){
      var erasA=nav.querySelector('a[href$="eras.html"]');
      var na=document.createElement('a');
      na.href=root+'narratives.html';
      na.appendChild(pair('Narratives','Narrativas'));
      if(/\/narratives\.html$/.test(location.pathname))na.setAttribute('aria-current','page');
      if(erasA&&erasA.nextSibling)nav.insertBefore(na,erasA.nextSibling);
      else nav.insertBefore(na,nav.firstChild);
    }
    var profA=nav.querySelector('a[href$="profiles.html"]');
    var glossA=nav.querySelector('a[href$="glossary.html"]');
    if(profA&&glossA&&(glossA.compareDocumentPosition(profA)&Node.DOCUMENT_POSITION_FOLLOWING)){
      nav.insertBefore(profA,glossA);
    }
  }

  /* 2. Upgrade #btn-theme with sun+moon SVGs and dynamic accessible labels */
  var themeBtn=document.getElementById('btn-theme');
  if(themeBtn){
    if(!themeBtn.querySelector('.i-sun')){
      var sr=themeBtn.querySelector('.sr-only');
      var srHtml=sr?sr.outerHTML:'<span class="sr-only"><span class="l-en">Dark mode</span><span class="l-es">Modo oscuro</span></span>';
      themeBtn.innerHTML=
        '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.5 8.5 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2Z"/></svg>'+
        '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>'+
        srHtml;
    }
    function syncThemeLabel(){
      var dark=document.body.dataset.theme==='dark';
      var en=dark?'Light mode':'Dark mode';
      var es=dark?'Modo claro':'Modo oscuro';
      themeBtn.setAttribute('data-en-aria-label',en);
      themeBtn.setAttribute('data-es-aria-label',es);
      themeBtn.setAttribute('data-en-title',en);
      themeBtn.setAttribute('data-es-title',es);
      var lbl=document.body.dataset.lang==='en'?en:es;
      themeBtn.setAttribute('aria-label',lbl);
      themeBtn.setAttribute('title',lbl);
      themeBtn.setAttribute('aria-pressed',String(dark));
    }
    syncThemeLabel();
    new MutationObserver(syncThemeLabel).observe(document.body,{attributes:true,attributeFilter:['data-theme','data-lang']});
  }

  /* 3. Ensure topbar search input has '/' shortcut hint and correct language placeholder */
  var sw=document.querySelector('.topbar .search-wrap');
  if(sw){
    if(!sw.querySelector('.search-kbd')){
      var kbd=document.createElement('kbd');
      kbd.className='search-kbd';
      kbd.setAttribute('aria-hidden','true');
      kbd.textContent='/';
      sw.appendChild(kbd);
    }
    var inp=sw.querySelector('input[type="search"], input[name="q"]');
    if(inp){
      function syncSearchLang(){
        var isEn=document.body.dataset.lang==='en';
        inp.placeholder=isEn?'Search':'Buscar';
        inp.setAttribute('aria-label',isEn?'Search all records':'Buscar en todos los registros');
      }
      syncSearchLang();
      new MutationObserver(syncSearchLang).observe(document.body,{attributes:true,attributeFilter:['data-lang']});
    }
  }

  /* 4. On /paper/<slug>-N.html pages, add City + State/Jurisdiction link back to papers.html */
  var pm=/\/paper\/([^\/]+)-\d+\.html$/.exec(location.pathname);
  if(pm){
    var pSlug=pm[1];
    fetch(base+'paper-meta.json?v=1').then(function(r){return r.ok?r.json():null;}).then(function(data){
      if(!data||!data.p||!data.s)return;
      var hit=null;
      for(var i=0;i<data.p.length;i++){if(data.p[i][0]===pSlug){hit=data.p[i];break;}}
      if(!hit)return;
      var st=data.s[hit[3]];
      if(!st)return;
      var bc=document.querySelector('main .meta');
      if(!bc||bc.querySelector('.paper-loc-link'))return;
      bc.appendChild(document.createTextNode(' \u00b7 '));
      var loc=document.createElement('a');
      loc.className='paper-loc-link';
      loc.href=root+'papers.html#'+st[0];
      loc.appendChild(pair(hit[2]+', '+st[1],hit[2]+', '+st[2]));
      bc.appendChild(loc);
    }).catch(function(){});
  }

  /* 5. On /chapter/<slug>-N.html pages, link directly to the full era essay (plain inline link) */
  var cm=/\/chapter\/([^\/]+)-\d+\.html$/.exec(location.pathname);
  if(cm){
    var eSlug=cm[1];
    var yr=document.querySelector('main .era-years');
    if(yr&&!document.querySelector('.chapter-essay-door')){
      var door=document.createElement('p');
      door.className='chapter-essay-door';
      var a=document.createElement('a');
      a.href=root+'era/'+eSlug+'.html';
      a.appendChild(pair('Read the full era essay \u2192','Leer el ensayo de la era \u2192'));
      door.appendChild(a);
      yr.parentNode.insertBefore(door,yr.nextSibling);
    }
  }
}catch(_){}})();
