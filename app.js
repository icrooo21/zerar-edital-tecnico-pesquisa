/* ============================================================
   Zerar o Edital — lógica do aplicativo
   Dados: data.js · Estado local: localStorage · Backup: jsonstorage.com
   ============================================================ */

(() => {
  'use strict';

  const PLAN = window.PLAN_DATA;
  const app = document.getElementById('app');

  if (!PLAN || !app) {
    document.body.innerHTML = '<p style="padding:32px;font-family:Georgia,serif">Não foi possível carregar os dados do plano.</p>';
    return;
  }

  /* ---------- Constantes ---------- */

  const DAYS = [
    { key: 'seg', label: 'Segunda', short: 'S' },
    { key: 'ter', label: 'Terça', short: 'T' },
    { key: 'qua', label: 'Quarta', short: 'Q' },
    { key: 'qui', label: 'Quinta', short: 'Q' },
    { key: 'sex', label: 'Sexta', short: 'S' }
  ];
  const DAY_KEYS = DAYS.map(d => d.key);
  const SUBJECTS = {};
  PLAN.subjects.forEach(s => { SUBJECTS[s.id] = s; });

  const START = parseISO(PLAN.meta.inicio);
  const END = parseISO(PLAN.meta.fim);
  const EXAM = parseISO(PLAN.meta.prova);
  const TOTAL_WEEKS = PLAN.weeks.length;
  const TOTAL_SESSIONS = TOTAL_WEEKS * DAYS.length;
  const RING_C = 163.36;

  const STORE_KEY = 'zerar-edital-v1';
  /* Limite do contador livre: a meta do dia é só referência, dá para
     registrar mais questões do que a meta (o campo não trava mais). */
  const MAX_COUNT = 999;
  const CRED_KEY = 'zerar-edital-cred-v1';
  const API_ROOT = 'https://jsonstorage.com';

  /* ---------- Utilidades ---------- */

  function parseISO(value) {
    const [y, m, d] = String(value).split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function isoOf(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function todayISO() { return isoOf(new Date()); }

  function addDays(date, n) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() + n);
    return d;
  }

  function diffDays(a, b) {
    return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) -
      Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000);
  }

  function mondayOf(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const wd = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - wd);
    return d;
  }

  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }

  function capitalize(text) {
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const FMT_LONG = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
  const FMT_DAY_MONTH = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' });
  const FMT_DATE = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const FMT_DATE_TIME = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const FMT_TIME = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const WEEKDAY_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const MONTH_SHORT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  function fmtLongDate(date) { return capitalize(FMT_LONG.format(date)); }
  function fmtShortDate(date) { return FMT_DAY_MONTH.format(date).replace(' de ', ' ').replace('.', ''); }
  function fmtCompactDate(date) { return `${WEEKDAY_SHORT[date.getDay()]}, ${date.getDate()} ${MONTH_SHORT[date.getMonth()]} ${date.getFullYear()}`; }
  function fmtDate(value) {
    const d = typeof value === 'string' ? parseISO(value) : new Date(value);
    return FMT_DATE.format(d);
  }
  function fmtDateTime(value) {
    if (!value) return '—';
    const d = new Date(value);
    return isNaN(d.getTime()) ? '—' : FMT_DATE_TIME.format(d);
  }
  function fmtTime(value) {
    if (!value) return '—';
    const d = new Date(value);
    return isNaN(d.getTime()) ? '—' : FMT_TIME.format(d);
  }
  function fmtDateTimeShort(value) {
    if (!value) return '—';
    const d = new Date(value);
    if (isoOf(d) === todayISO()) return 'hoje, ' + FMT_TIME.format(d);
    return FMT_DATE.format(d) + ', ' + FMT_TIME.format(d);
  }

  function fmtRange(startISO, endISO) {
    const a = parseISO(startISO);
    const b = parseISO(endISO);
    if (a.getMonth() === b.getMonth()) {
      return `${a.getDate()} a ${b.getDate()} de ${new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(b)}`;
    }
    return `${a.getDate()} de ${new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(a)} a ${b.getDate()} de ${new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(b)}`;
  }

  function fmtRelativeDays(date) {
    const diff = diffDays(parseISO(todayISO()), date);
    if (diff === 0) return 'hoje';
    if (diff === 1) return 'amanhã';
    if (diff === -1) return 'ontem';
    if (diff < 0) return `há ${Math.abs(diff)} dias`;
    return `em ${diff} dias`;
  }

  function pad2(n) { return String(n).padStart(2, '0'); }

  /* ---------- Ícones ---------- */

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1Z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H7a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9.5a4.75 4.75 0 0 1-.5 9.5Z"/><path d="M12 12v5M9.5 14.5 12 12l2.5 2.5"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.54.84l10-6.5a1 1 0 0 0 0-1.68l-10-6.5A1 1 0 0 0 8 5.5Z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.4" height="14" rx="1"/><rect x="13.6" y="5" width="3.4" height="14" rx="1"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M17 10h2.2a2.8 2.8 0 0 1 0 5.6H17M6 4v2M10 3v3M14 4v2"/></svg>'
  };
  function icon(name) { return ICONS[name] || ''; }

  /* ---------- Tema (claro / noturno) ---------- */

  const THEME_KEY = 'zerar-edital-tema';
  const THEME_META_LIGHT = '#f5f1e8';
  const THEME_META_DARK = '#141713';
  let theme = 'light';

  function storedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (err) { /* sem armazenamento */ }
    return null;
  }

  function systemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function syncThemeButtons() {
    const dark = theme === 'dark';
    document.querySelectorAll('[data-action="theme-toggle"]').forEach(btn => {
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', dark ? 'Modo claro' : 'Modo noturno');
      const iconEl = btn.querySelector('.theme-btn-icon');
      if (iconEl) iconEl.innerHTML = dark ? icon('sun') : icon('moon');
      const labelEl = btn.querySelector('.theme-btn-label');
      if (labelEl) labelEl.textContent = dark ? 'Modo claro' : 'Modo noturno';
    });
  }

  function applyTheme(mode, save) {
    theme = mode === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? THEME_META_DARK : THEME_META_LIGHT);
    if (save) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (err) { /* sem armazenamento */ }
    }
    syncThemeButtons();
  }

  /* ---------- Estado ---------- */

  function blankState() {
    return { version: 2, done: {}, reviews: {}, quiz: {}, feitas: {}, notes: {}, createdAt: Date.now(), updatedAt: Date.now() };
  }

  function seedState() {
    const s = blankState();
    s.done['1-sex'] = {
      aula: true,
      q: false,
      aulaAt: parseISO('2026-11-27').getTime() + 20 * 3600000,
      doneAt: null
    };
    return s;
  }

  function sanitizeState(raw) {
    if (raw && typeof raw === 'object' && raw.app === 'zerar-edital' && raw.state) raw = raw.state;
    const base = blankState();
    if (!raw || typeof raw !== 'object') return base;
    base.version = typeof raw.version === 'number' ? raw.version : 1;
    ['done', 'reviews', 'quiz', 'feitas', 'notes'].forEach(group => {
      if (raw[group] && typeof raw[group] === 'object' && !Array.isArray(raw[group])) {
        base[group] = raw[group];
      }
    });
    if (typeof raw.createdAt === 'number') base.createdAt = raw.createdAt;
    if (typeof raw.updatedAt === 'number') base.updatedAt = raw.updatedAt;

    Object.keys(base.done).forEach(key => {
      const rec = base.done[key];
      if (!rec || typeof rec !== 'object') { delete base.done[key]; return; }
      const aula = !!rec.aula;
      const q = !!rec.q;
      base.done[key] = {
        aula,
        q,
        aulaAt: typeof rec.aulaAt === 'number' ? rec.aulaAt : null,
        qAt: typeof rec.qAt === 'number' ? rec.qAt : null,
        doneAt: aula && q
          ? (typeof rec.doneAt === 'number' ? rec.doneAt : rec.qAt || rec.aulaAt || base.updatedAt || Date.now())
          : null
      };
    });
    Object.keys(base.reviews).forEach(id => {
      if (typeof base.reviews[id] !== 'number') delete base.reviews[id];
    });
    ['quiz', 'feitas'].forEach(group => {
      Object.keys(base[group]).forEach(key => {
        const value = base[group][key];
        if (typeof value !== 'number' || !isFinite(value)) delete base[group][key];
        else base[group][key] = Math.max(0, Math.round(value));
      });
    });
    Object.keys(base.notes).forEach(key => {
      if (typeof base.notes[key] !== 'string') delete base.notes[key];
    });
    if (base.version < 2) {
      migrateDaySwap(base);
      base.version = 2;
    }
    return base;
  }

  /* Migracao v1->v2: a Matematica foi para a sexta e o DETRAN para a
     segunda. As chaves de sessao sao por dia (N-seg/N-sex); troca-se o
     dia das chaves para o progresso continuar grudado no mesmo conteudo. */
  function migrateDaySwap(state) {
    const mapKey = key => {
      const m = /^(\d+)-(seg|sex)(-r[12])?$/.exec(key);
      return m ? m[1] + '-' + (m[2] === 'seg' ? 'sex' : 'seg') + (m[3] || '') : key;
    };
    const swap = obj => {
      const out = {};
      Object.keys(obj).forEach(key => { out[mapKey(key)] = obj[key]; });
      return out;
    };
    state.done = swap(state.done);
    state.reviews = swap(state.reviews);
    state.quiz = swap(state.quiz);
    state.feitas = swap(state.feitas || {});
    state.notes = swap(state.notes);
  }

  function loadState() {
    let raw = null;
    try {
      raw = localStorage.getItem(STORE_KEY);
      if (raw) return sanitizeState(JSON.parse(raw));
    } catch (err) { /* dado local inválido: recomeça abaixo */ }
    const seed = seedState();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(seed)); } catch (err) { /* sem armazenamento */ }
    return seed;
  }

  function loadCredentials() {
    try {
      const raw = localStorage.getItem(CRED_KEY);
      if (!raw) return null;
      const c = JSON.parse(raw);
      return c && c.id && c.key ? c : null;
    } catch (err) {
      return null;
    }
  }

  function saveCredentials() {
    try {
      if (credentials) localStorage.setItem(CRED_KEY, JSON.stringify(credentials));
      else localStorage.removeItem(CRED_KEY);
    } catch (err) { /* sem armazenamento disponível */ }
  }

  let state = loadState();
  let credentials = loadCredentials();

  let view = 'hoje';
  let selectedISO = todayISO();
  let weekCursor = clamp(weekNumberForDate(parseISO(selectedISO)), 1, TOTAL_WEEKS);
  let trailFilter = 'all';
  let quoteOffset = 0;
  let noteTimer = null;
  let saveHintTimer = null;
  let revealKey = false;

  let sync = { status: 'idle', at: null, error: '' };
  let remoteInfo = null;
  let syncing = false;
  let syncQueued = false;
  let syncTimer = null;

  let timer = { active: false, running: false, remaining: 3600, total: 3600, label: '', endsAt: 0 };
  let timerInterval = null;
  let toastTimer = null;

  /* ---------- Sessões e progresso ---------- */

  function allSessions() {
    const out = [];
    PLAN.weeks.forEach(week => {
      DAYS.forEach((day, index) => {
        const session = week.sessions[day.key];
        if (!session) return;
        out.push({
          week: week.n,
          day: day.key,
          dayIndex: index,
          date: addDays(parseISO(week.start), index),
          session,
          key: `${week.n}-${day.key}`
        });
      });
    });
    return out;
  }

  const SESSIONS = allSessions();
  const SESSION_INDEX = {};
  SESSIONS.forEach(item => { SESSION_INDEX[item.key] = item; });

  function recFor(key) {
    const rec = state.done[key];
    return rec && typeof rec === 'object' ? rec : {};
  }

  function sessionDone(key) {
    const rec = recFor(key);
    return !!(rec.aula && rec.q);
  }

  function counts() {
    let aulas = 0, questoes = 0, done = 0;
    SESSIONS.forEach(item => {
      const rec = recFor(item.key);
      if (rec.aula) aulas++;
      if (rec.q) questoes++;
      if (rec.aula && rec.q) done++;
    });
    return { aulas, questoes, done, total: TOTAL_SESSIONS, pct: Math.round((done / TOTAL_SESSIONS) * 100) };
  }

  function weekNumberForDate(date) {
    return Math.round(diffDays(START, mondayOf(date)) / 7) + 1;
  }

  function weekByNumber(n) { return PLAN.weeks.find(w => w.n === n) || null; }

  function weekDate(week, dayIndex) { return addDays(parseISO(week.start), dayIndex); }

  function weekStats(week) {
    let aulas = 0, questoes = 0, done = 0;
    DAYS.forEach(day => {
      const rec = recFor(`${week.n}-${day.key}`);
      if (rec.aula) aulas++;
      if (rec.q) questoes++;
      if (rec.aula && rec.q) done++;
    });
    return { aulas, questoes, done };
  }

  function subjectStats(subjectId) {
    let done = 0;
    SESSIONS.filter(item => item.session.subject === subjectId).forEach(item => {
      if (sessionDone(item.key)) done++;
    });
    return done;
  }

  function subjectSessionCount(subjectId) {
    return SESSIONS.filter(item => item.session.subject === subjectId).length;
  }

  function countdownText() {
    const days = diffDays(parseISO(todayISO()), EXAM);
    if (days > 0) return `${days} dias`;
    if (days === 0) return 'É hoje';
    return 'Prova realizada';
  }

  /* ---------- Cabeçalho fixo ---------- */

  const NAV_ITEMS = [
    { view: 'hoje', label: 'Hoje', icon: 'sun' },
    { view: 'semana', label: 'Semana', icon: 'calendar' },
    { view: 'trilha', label: 'Trilha', icon: 'route' },
    { view: 'revisoes', label: 'Revisões', icon: 'refresh' },
    { view: 'backup', label: 'Backup', icon: 'cloud' }
  ];

  function renderNav() {
    const rail = document.getElementById('railNav');
    const bottom = document.getElementById('bottomNav');
    if (rail) {
      rail.innerHTML = NAV_ITEMS.map(item => {
        const active = view === item.view;
        return `<button class="nav-btn${active ? ' active' : ''}" data-action="nav" data-view="${item.view}"${active ? ' aria-current="page"' : ''}>${icon(item.icon)}<span>${item.label}</span></button>`;
      }).join('');
    }
    if (bottom) {
      bottom.innerHTML = NAV_ITEMS.map(item => {
        const active = view === item.view;
        return `<button data-action="nav" data-view="${item.view}" class="${active ? 'active' : ''}"${active ? ' aria-current="page"' : ''}>${icon(item.icon)}<span>${item.label}</span></button>`;
      }).join('');
    }
  }

  function updateChrome() {
    const c = counts();
    const ring = document.getElementById('ringFill');
    const pct = document.getElementById('ringPct');
    const hours = document.getElementById('railHours');
    if (ring) ring.style.strokeDashoffset = String(RING_C * (1 - c.pct / 100));
    if (pct) pct.textContent = c.pct + '%';
    if (hours) hours.textContent = (c.aulas + c.questoes) + ' h';
    document.querySelectorAll('[data-countdown]').forEach(el => { el.textContent = countdownText(); });
    document.body.classList.toggle('has-dock', timer.active && !document.getElementById('focusDock').hidden);
  }

  /* ---------- Salvamento e sincronização ---------- */

  function persist(options) {
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (err) {
      toast('Não foi possível salvar neste navegador. Exporte um arquivo em Backup.', 'error');
    }
    updateChrome();
    if (!(options && options.silent)) scheduleSync(3500);
  }

  function scheduleSync(delay) {
    if (!credentials || !credentials.autoSync) return;
    clearTimeout(syncTimer);
    sync.status = 'pending';
    sync.error = '';
    syncTimer = setTimeout(() => {
      if (credentials && credentials.autoSync) pushBackup({ silent: true });
    }, delay || 3500);
    if (view === 'backup') refreshSyncMessage();
  }

  function buildPayload() {
    return {
      app: 'zerar-edital',
      version: 1,
      cargo: 'Assistente de Trânsito — DETRAN (37)',
      savedAt: new Date().toISOString(),
      state: {
        version: state.version,
        done: state.done,
        reviews: state.reviews,
        quiz: state.quiz,
        feitas: state.feitas,
        notes: state.notes,
        createdAt: state.createdAt,
        updatedAt: state.updatedAt
      }
    };
  }

  async function apiFetch(path, options, timeout) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout || 15000);
    try {
      return await fetch(API_ROOT + path, Object.assign({}, options, { signal: controller.signal }));
    } finally {
      clearTimeout(id);
    }
  }

  async function pushBackup(options) {
    if (!credentials) return;
    if (syncing) { syncQueued = true; return; }
    const payload = buildPayload();
    const text = JSON.stringify(payload);
    const bytes = new Blob([text]).size;
    if (bytes > 100000) {
      sync.status = 'error';
      sync.error = 'O conteúdo passou do limite de 100 KB do serviço. Use o exportar arquivo.';
      refreshSyncMessage();
      if (!options || !options.silent) toast(sync.error, 'error');
      return;
    }
    syncing = true;
    sync.status = 'syncing';
    sync.error = '';
    refreshSyncMessage();
    try {
      const response = await apiFetch('/' + credentials.id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-Bin-Key': credentials.key },
        body: text
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json().catch(() => ({}));
      credentials.lastSync = Date.now();
      if (data && data.expiresAt) credentials.expiresAt = data.expiresAt;
      saveCredentials();
      sync.status = 'ok';
      sync.at = credentials.lastSync;
      sync.error = '';
      remoteInfo = { loading: false, savedAt: new Date().toISOString(), expiresAt: credentials.expiresAt || '', error: '' };
      remoteFetchedAt = Date.now();
      if (view === 'backup') render();
      if (!options || !options.silent) toast('Progresso enviado para o backup online.');
    } catch (err) {
      sync.status = 'error';
      sync.error = err && err.name === 'AbortError'
        ? 'O serviço demorou para responder. Tente novamente.'
        : 'Não foi possível sincronizar agora. Verifique sua conexão.';
      refreshSyncMessage();
      if (!options || !options.silent) toast(sync.error, 'error');
    } finally {
      syncing = false;
      if (syncQueued) {
        syncQueued = false;
        scheduleSync(1500);
      }
    }
  }

  async function createBackup() {
    if (credentials) return;
    const button = document.querySelector('[data-action="create-backup"]');
    if (button) { button.disabled = true; button.textContent = 'Criando…'; }
    try {
      const response = await apiFetch('', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload())
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (!data || !data.id || !data.key) throw new Error('Resposta inesperada');
      credentials = {
        id: data.id,
        key: data.key,
        url: data.url || `${API_ROOT}/${data.id}`,
        expiresAt: data.expiresAt || '',
        lastSync: Date.now(),
        autoSync: true
      };
      saveCredentials();
      revealKey = true;
      sync.status = 'ok';
      sync.at = Date.now();
      sync.error = '';
      toast('Backup online criado. Guarde a chave exibida na tela.');
      render();
    } catch (err) {
      toast('Não foi possível criar o backup online agora. Você pode exportar um arquivo JSON em vez disso.', 'error');
      if (button) { button.disabled = false; button.textContent = 'Criar backup online'; }
    }
  }

  async function pullBackup() {
    if (!credentials) return;
    try {
      const response = await apiFetch('/' + credentials.id, {}, 15000);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (!data || data.app !== 'zerar-edital' || !data.state) {
        throw new Error('O conteúdo online não é um backup deste plano.');
      }
      const when = data.savedAt ? fmtDateTime(data.savedAt) : 'data desconhecida';
      const confirmed = await askConfirm({
        title: 'Baixar o backup online?',
        body: `O progresso salvo online em ${when} vai substituir o que está neste navegador. O que ainda não foi enviado será perdido.`,
        ok: 'Baixar e substituir',
        danger: true
      });
      if (!confirmed) return;
      state = sanitizeState(data.state);
      if (credentials) credentials.autoSync = true;
      persist({ silent: true });
      if (credentials) {
        credentials.lastSync = Date.now();
        saveCredentials();
      }
      sync = { status: 'idle', at: null, error: '' };
      remoteInfo = { loading: false, savedAt: data.savedAt || '', expiresAt: data.expiresAt || '', error: '' };
      remoteFetchedAt = Date.now();
      render();
      toast('Progresso restaurado. Sincronização automática ligada.');
    } catch (err) {
      toast(err && err.message ? 'Não foi possível baixar: ' + err.message : 'Não foi possível baixar o backup.', 'error');
    }
  }

  function normalizeBinId(value) {
    let v = String(value || '').trim();
    if (!v) return null;
    if (v.includes('/')) {
      try {
        const url = new URL(v.startsWith('http') ? v : 'https://' + v);
        v = url.pathname.split('/').filter(Boolean).pop() || '';
      } catch (err) {
        v = v.split('/').filter(Boolean).pop() || '';
      }
    }
    return /^[A-Za-z0-9_-]{4,64}$/.test(v) ? v : null;
  }

  function connectBackup(idValue, keyValue) {
    const id = normalizeBinId(idValue);
    const key = String(keyValue || '').trim();
    if (!id) { toast('Link ou identificador inválido. Confira o endereço do backup.', 'error'); return; }
    if (key.length < 8) { toast('Chave inválida. Ela é longa e foi exibida quando o backup foi criado.', 'error'); return; }
    credentials = {
      id,
      key,
      url: `${API_ROOT}/${id}`,
      expiresAt: '',
      lastSync: 0,
      autoSync: false
    };
    saveCredentials();
    sync = { status: 'idle', at: null, error: '' };
    remoteInfo = null;
    toast('Backup conectado. Baixe os dados online antes de continuar a estudar aqui.');
    render();
  }

  function disconnectBackup() {
    if (!credentials) return;
    askConfirm({
      title: 'Desconectar este backup?',
      body: 'O arquivo continua no serviço online. Para voltar a usá-lo, você precisará do link e da chave. Este navegador para de sincronizar automaticamente.',
      ok: 'Desconectar'
    }).then(confirmed => {
      if (!confirmed) return;
      credentials = null;
      revealKey = false;
      sync = { status: 'idle', at: null, error: '' };
      remoteInfo = null;
      saveCredentials();
      render();
      toast('Backup online desconectado deste navegador.');
    });
  }

  /* ---------- Citações ---------- */

  function quoteForToday() {
    const base = Math.abs(diffDays(new Date(2020, 0, 1), parseISO(todayISO())));
    return PLAN.quotes[(base + quoteOffset) % PLAN.quotes.length];
  }

  /* ---------- Ações de estudo ---------- */

  function togglePart(key, part) {
    if (!state.done[key] || typeof state.done[key] !== 'object') {
      state.done[key] = { aula: false, q: false, doneAt: null };
    }
    const rec = state.done[key];
    const now = Date.now();
    rec[part] = !rec[part];
    if (part === 'aula') rec.aulaAt = rec[part] ? now : null;
    if (part === 'q') rec.qAt = rec[part] ? now : null;
    const wasDone = !!rec.doneAt;
    if (rec.aula && rec.q) {
      if (!rec.doneAt) rec.doneAt = now;
    } else {
      rec.doneAt = null;
      delete state.reviews[`${key}-r1`];
      delete state.reviews[`${key}-r2`];
    }
    persist();
    render();
    if (rec.doneAt && !wasDone) {
      toast('Sessão concluída. Revisões de 7 e 30 dias agendadas.');
    }
  }

  function changeCount(group, key, delta, target) {
    const current = typeof state[group][key] === 'number' ? state[group][key] : 0;
    state[group][key] = clamp(current + delta, 0, target);
    persist();
    render();
  }

  function changeQuiz(key, delta, target) { changeCount('quiz', key, delta, target); }
  function changeFeitas(key, delta, target) { changeCount('feitas', key, delta, target); }

  /* Registro digitado direto no campo (feitas e acertos). */
  function setCount(group, key, raw, target) {
    const value = Math.round(Number(raw));
    if (!isFinite(value) || value <= 0) delete state[group][key];
    else state[group][key] = clamp(value, 0, target);
    persist();
    render();
  }

  function buildWeekNumber() { return clamp(weekNumberForDate(parseISO(selectedISO)), 1, TOTAL_WEEKS); }

  function navigate(nextView) {
    if (view === nextView) {
      if (nextView === 'hoje') selectedISO = todayISO();
      if (nextView === 'semana') weekCursor = buildWeekNumber();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (nextView === 'hoje') selectedISO = clampISO(selectedISO);
    if (nextView === 'semana') weekCursor = buildWeekNumber();
    if (location.hash === '#' + nextView) {
      view = nextView;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      location.hash = nextView;
    }
  }

  function clampISO(value) {
    const d = parseISO(value);
    if (d < START) return isoOf(START);
    if (d > END) return isoOf(END);
    return value;
  }

  function shiftDay(delta) {
    const next = addDays(parseISO(selectedISO), delta);
    if (next < START || next > END) return;
    selectedISO = isoOf(next);
    weekCursor = buildWeekNumber();
    render();
  }

  function goToDate(date) {
    selectedISO = clampISO(isoOf(date));
    weekCursor = buildWeekNumber();
    view = 'hoje';
    if (location.hash !== '#hoje') {
      location.hash = 'hoje';
    } else {
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ---------- Renderização ---------- */

  function render() {
    renderNav();
    if (view === 'hoje') app.innerHTML = renderToday();
    else if (view === 'semana') app.innerHTML = renderWeek();
    else if (view === 'trilha') app.innerHTML = renderTrail();
    else if (view === 'revisoes') app.innerHTML = renderReviews();
    else if (view === 'backup') app.innerHTML = renderBackup();
    else app.innerHTML = renderToday();
    updateChrome();
    const item = NAV_ITEMS.find(i => i.view === view);
    document.title = `${item ? item.label : 'Hoje'} · Zerar o Edital`;
    if (view === 'backup') {
      updateRemoteLine();
      maybeFetchRemote();
    }
  }

  function renderToday() {
    const date = parseISO(selectedISO);
    const isToday = selectedISO === todayISO();
    const inPlan = date >= START && date <= END;
    const weekNumber = weekNumberForDate(date);
    const week = inPlan ? weekByNumber(weekNumber) : null;
    const isWeekday = date.getDay() >= 1 && date.getDay() <= 5;
    const dayKey = isWeekday ? DAY_KEYS[date.getDay() - 1] : null;
    const session = week && dayKey ? week.sessions[dayKey] : null;
    const key = week && dayKey ? `${week.n}-${dayKey}` : null;
    const c = counts();
    const atStart = selectedISO === isoOf(START);
    const atEnd = selectedISO === isoOf(END);

    let html = `
      <header class="view-head">
        <div class="today-title">
          <div class="day-controls">
            <button class="icon-btn" data-action="day-prev" aria-label="Dia anterior"${atStart ? ' disabled' : ''}>${icon('left')}</button>
            <p class="eyebrow"><span class="date-full">${fmtLongDate(date)}</span><span class="date-short">${fmtCompactDate(date)}</span>${isToday ? ' · hoje' : ''}</p>
            <button class="icon-btn" data-action="day-next" aria-label="Próximo dia"${atEnd ? ' disabled' : ''}>${icon('right')}</button>
          </div>
          <h1>${week ? `Semana ${pad2(week.n)} <span class="h1-sub">de ${TOTAL_WEEKS}</span>` : 'Fora do plano'}</h1>
          <p class="head-sub">${week ? `${fmtRange(week.start, isoOf(weekDate(week, 4)))} · ${c.done} de ${c.total} sessões concluídas` : `O plano vai de ${fmtDate(START)} a ${fmtDate(END)}`}</p>
          ${!isToday ? '<div class="head-actions"><button class="link-btn" data-action="day-today">Voltar para hoje</button></div>' : ''}
        </div>
        ${week ? weekMeter(week) : ''}
      </header>
      ${inPlan ? quoteCard() : ''}
      ${inPlan ? holidayNotice(selectedISO) : ''}
    `;

    if (!inPlan) {
      html += outOfPlanCard(date);
    } else if (!session) {
      html += restCard(date);
    } else {
      html += sessionCard(week, dayKey, session, key);
    }
    return html;
  }

  function weekMeter(week) {
    const st = weekStats(week);
    return `
      <div class="week-meter">
        <span class="eyebrow">Nesta semana</span>
        <div class="week-meter-dots">
          ${DAYS.map((day, index) => {
            const date = weekDate(week, index);
            const rec = recFor(`${week.n}-${day.key}`);
            const done = rec.aula && rec.q;
            const partial = (rec.aula || rec.q) && !done;
            const selected = isoOf(date) === selectedISO;
            return `<button class="meter-dot${done ? ' done' : partial ? ' partial' : ''}${selected ? ' selected' : ''}" data-action="open-day" data-date="${isoOf(date)}" title="${day.label} · ${esc(week.sessions[day.key].title)}" aria-label="${day.label}, ${esc(week.sessions[day.key].title)}${done ? ', concluída' : ''}">${day.short}</button>`;
          }).join('')}
        </div>
        <small>${st.done} de 5 concluídas</small>
      </div>`;
  }

  function quoteCard() {
    const q = quoteForToday();
    return `
      <figure class="quote">
        <blockquote>${esc(q.text)}</blockquote>
        <figcaption>${esc(q.author)} <span class="quote-source">${esc(q.source)}</span></figcaption>
        <button class="quote-next" data-action="quote-next">outra frase</button>
      </figure>`;
  }

  function holidayNotice(iso) {
    const holiday = PLAN.holidays && PLAN.holidays[iso];
    if (!holiday) return '';
    return `
      <div class="alert warn holiday-alert">
        ${icon('info')}<span><strong>${esc(holiday.nome)}.</strong> ${esc(holiday.nota)}</span>
      </div>`;
  }

  function sessionCard(week, dayKey, session, key) {
    const subject = SUBJECTS[session.subject];
    const rec = recFor(key);
    const done = rec.aula && rec.q;
    const questions = session.questions;
    const quiz = typeof state.quiz[key] === 'number' ? state.quiz[key] : null;
    const feitas = typeof state.feitas[key] === 'number' ? state.feitas[key] : null;
    const maxAcertos = feitas != null ? feitas : MAX_COUNT;
    const pctBase = feitas != null && feitas > 0 ? feitas : questions;
    const pct = quiz == null ? null : Math.min(100, Math.round((quiz / pctBase) * 100));
    const accClass = pct == null ? '' : pct >= 70 ? '' : pct >= 50 ? 'mid' : 'low';
    const dayLabel = DAYS.find(d => d.key === dayKey).label;
    const status = done ? 'Concluída' : (rec.aula || rec.q) ? 'Em andamento' : 'Sessão de ' + dayLabel.toLowerCase();
    const completedAt = rec.doneAt ? new Date(rec.doneAt) : null;
    const reviewLine = completedAt
      ? `Revisões em ${fmtDate(addDays(completedAt, 7))} e ${fmtDate(addDays(completedAt, 30))}.`
      : 'As revisões de 7 e 30 dias já estão agendadas.';
    const notes = state.notes[key] || '';

    return `
      <article class="session" style="--c:${subject.cor}">
        <div class="session-stripe"></div>
        <div class="session-body">
          <div class="session-top">
            <span class="subject-line"><span class="subject-dot"></span>${esc(subject.nome)}<span class="subject-area">${esc(subject.area)}</span></span>
            <span class="status-pill${done ? ' is-done' : ''}">${status}</span>
          </div>
          <h2>${esc(session.title)}</h2>
          <p class="session-objective">${esc(session.objective)}</p>
          <div class="tags">${session.edital.map(tag => `<span class="tag">${esc(tag)}</span>`).join('')}</div>
          ${session.note ? `<p class="session-note">${icon('info')}<span>${esc(session.note)}</span></p>` : ''}

          <div class="blocks">
            <section class="block${rec.aula ? ' is-done' : ''}">
              <div class="block-head">
                <span class="block-kicker">Bloco 1 · <strong>Aula</strong></span>
                <span class="block-time">60 min</span>
              </div>
              <ol class="focus-list">
                ${session.focus.map((focus, index) => `<li><span class="focus-num">${index + 1}</span><span>${esc(focus)}</span></li>`).join('')}
              </ol>
              <div class="block-actions">
                <button class="btn-check${rec.aula ? ' is-on' : ''}" data-action="toggle" data-key="${key}" data-part="aula" aria-pressed="${!!rec.aula}">
                  <span class="check-box">✓</span>${rec.aula ? 'Aula concluída' : 'Marcar aula'}
                </button>
                <button class="btn-focus" data-action="focus-start" data-minutes="60" data-label="Aula · ${esc(session.title)}">${icon('play')} Foco</button>
              </div>
            </section>

            <section class="block${rec.q ? ' is-done' : ''}">
              <div class="block-head">
                <span class="block-kicker">Bloco 2 · <strong>Questões</strong></span>
                <span class="block-time">60 min</span>
              </div>
              <p class="q-copy">Resolva ${questions} questões deste tema sem consultar. Depois corrija e registre quantas você fez e quantos acertou.</p>
              <div class="quiz">
                <span class="quiz-label">Feitas</span>
                <div class="stepper">
                  <button data-action="feitas-minus" data-key="${key}" data-target="${MAX_COUNT}" aria-label="Diminuir questões feitas">−</button>
                  <span class="quiz-num">
                    <input class="quiz-input" type="number" inputmode="numeric" min="0" max="${MAX_COUNT}" value="${feitas == null ? '' : feitas}" placeholder="—" data-count-input data-group="feitas" data-key="${key}" data-target="${MAX_COUNT}" aria-label="Questões feitas neste dia">
                    <small>/ ${questions}</small>
                  </span>
                  <button data-action="feitas-plus" data-key="${key}" data-target="${MAX_COUNT}" aria-label="Aumentar questões feitas">+</button>
                </div>
              </div>
              <div class="quiz">
                <span class="quiz-label">Acertos</span>
                <div class="stepper">
                  <button data-action="quiz-minus" data-key="${key}" data-target="${maxAcertos}" aria-label="Diminuir um acerto">−</button>
                  <span class="quiz-num">
                    <input class="quiz-input" type="number" inputmode="numeric" min="0" max="${maxAcertos}" value="${quiz == null ? '' : quiz}" placeholder="—" data-count-input data-group="quiz" data-key="${key}" data-target="${maxAcertos}" aria-label="Acertos registrados neste dia">
                    <small>${feitas != null ? `/ ${feitas}` : `/ ${questions}`}</small>
                  </span>
                  <button data-action="quiz-plus" data-key="${key}" data-target="${maxAcertos}" aria-label="Aumentar um acerto">+</button>
                </div>
                ${pct == null ? '' : `<span class="acc ${accClass}">${pct}%</span>`}
              </div>
              <div class="block-actions">
                <button class="btn-check${rec.q ? ' is-on' : ''}" data-action="toggle" data-key="${key}" data-part="q" aria-pressed="${!!rec.q}">
                  <span class="check-box">✓</span>${rec.q ? 'Questões concluídas' : 'Marcar questões'}
                </button>
                <button class="btn-focus" data-action="focus-start" data-minutes="60" data-label="Questões · ${esc(session.title)}">${icon('play')} Foco</button>
              </div>
            </section>
          </div>

          ${done ? `<div class="session-complete">${icon('check')}<div><strong>Sessão concluída.</strong> <span>${reviewLine}</span></div></div>` : ''}

          <div class="notes">
            <div class="notes-head">
              <label for="note-${key}">Anotações do dia</label>
              <span class="save-hint" data-save-hint>Salvo automaticamente</span>
            </div>
            <textarea id="note-${key}" data-note="${key}" placeholder="O que ficou claro, o que travou, o que precisa voltar...">${esc(notes)}</textarea>
          </div>

          <details class="method">
            <summary>Como estudar esta sessão</summary>
            <ol>
              <li><strong>Aula · 60 min.</strong> Estude o conteúdo com o caderno aberto. Ao terminar, feche o material e explique o tema em voz alta, como se ensinasse alguém.</li>
              <li><strong>Questões · 60 min.</strong> Resolva a lista sem consultar. Marque as que travarem e só depois volte ao material.</li>
              <li><strong>Correção.</strong> Registre os acertos, anote o motivo de cada erro e escreva uma frase sobre o que precisa rever.</li>
            </ol>
          </details>
        </div>
      </article>`;
  }

  function restCard(date) {
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    let next = null;
    for (let i = 1; i <= 14; i++) {
      const candidate = addDays(date, i);
      if (candidate < START || candidate > END) continue;
      const wd = candidate.getDay();
      if (wd < 1 || wd > 5) continue;
      const week = weekByNumber(weekNumberForDate(candidate));
      if (!week) continue;
      const dayKey = DAY_KEYS[wd - 1];
      if (!week.sessions[dayKey]) continue;
      next = { date: candidate, session: week.sessions[dayKey] };
      break;
    }
    const due = dueReviewsCount();
    return `
      <div class="rest-card">
        <span class="eyebrow">${isWeekend ? 'Fim de semana' : 'Dia sem sessão'}</span>
        <h2>${isWeekend ? 'Dia de respirar.' : 'Sem sessão neste dia.'}</h2>
        <p>O plano tem cinco sessões por semana, uma por matéria. Descansar também faz parte da constância: volte no próximo dia com a cabeça inteira.</p>
        ${due > 0 ? `<p class="rest-review-hint">Há ${due} ${due === 1 ? 'revisão vencida' : 'revisões vencidas'}. Se quiser adiantar, elas estão em <button class="link-btn" data-action="nav" data-view="revisoes">Revisões</button>.</p>` : ''}
        ${next ? `<div class="next-session">
          <div class="ns-info">
            <span class="eyebrow">Próxima sessão · ${fmtLongDate(next.date)}</span>
            <strong>${esc(next.session.title)}</strong>
            <small>${esc(SUBJECTS[next.session.subject].nome)}</small>
          </div>
          <button class="btn btn-ink" data-action="open-day" data-date="${isoOf(next.date)}">Abrir sessão</button>
        </div>` : ''}
      </div>`;
  }

  function outOfPlanCard(date) {
    const before = date < START;
    return `
      <div class="rest-card">
        <span class="eyebrow">Fora do período do plano</span>
        <h2>${before ? 'O plano ainda não começou.' : 'O plano terminou.'}</h2>
        <p>${before
          ? `A primeira sessão é ${fmtLongDate(START)}. Até lá, use o tempo para organizar o material e o local de estudo.`
          : `A prova é em ${fmtLongDate(EXAM)}. Volte às revisões e às questões erradas; não comece conteúdo novo.`}</p>
        <div class="btn-row" style="margin-top:18px">
          <button class="btn btn-ink" data-action="open-day" data-date="${before ? PLAN.meta.inicio : PLAN.meta.fim}">${before ? 'Ir para a primeira sessão' : 'Ir para a última semana'}</button>
          <button class="btn btn-line" data-action="day-today">Voltar para hoje</button>
        </div>
      </div>`;
  }

  /* ---------- Tela da semana ---------- */

  function renderWeek() {
    const week = weekByNumber(weekCursor);
    if (!week) return '<div class="empty"><strong>Semana não encontrada.</strong>Use o menu para voltar ao plano.</div>';
    const st = weekStats(week);
    const range = fmtRange(week.start, isoOf(weekDate(week, 4)));
    const current = buildWeekNumber();

    return `
      <header class="view-head">
        <div>
          <p class="eyebrow">Planejamento semanal</p>
          <h1>Semana ${pad2(week.n)} <span class="h1-sub">de ${TOTAL_WEEKS}</span></h1>
          <p class="head-sub">${range} · ${st.done} de 5 sessões concluídas</p>
          ${week.n !== current ? '<div class="head-actions"><button class="link-btn" data-action="week-today">Voltar para a semana atual</button></div>' : ''}
        </div>
        <div class="week-head-right">
          <button class="icon-btn" data-action="week-prev" aria-label="Semana anterior"${week.n <= 1 ? ' disabled' : ''}>${icon('left')}</button>
          <button class="icon-btn" data-action="week-next" aria-label="Próxima semana"${week.n >= TOTAL_WEEKS ? ' disabled' : ''}>${icon('right')}</button>
        </div>
      </header>

      <div class="week-summary">
        <div class="week-segments" aria-hidden="true">
          ${DAYS.map(day => {
            const rec = recFor(`${week.n}-${day.key}`);
            const done = rec.aula && rec.q;
            const partial = (rec.aula || rec.q) && !done;
            return `<span class="week-seg${done ? ' done' : partial ? ' partial' : ''}"></span>`;
          }).join('')}
        </div>
        <div class="week-summary-text"><strong>${st.done}/5 completas</strong> <span>· ${st.aulas} ${st.aulas === 1 ? 'aula' : 'aulas'} · ${st.questoes} ${st.questoes === 1 ? 'lista' : 'listas'}</span></div>
      </div>

      <div class="week-list">
        ${DAYS.map((day, index) => weekRow(week, day, index)).join('')}
      </div>

      <div class="week-note">
        <span>Fim de semana livre.</span>
        ${dueReviewsCount() > 0
          ? `<span>${dueReviewsCount()} ${dueReviewsCount() === 1 ? 'revisão esperando' : 'revisões esperando'} em Revisões.</span>`
          : '<span>As revisões aparecem automaticamente depois que você conclui uma sessão.</span>'}
      </div>`;
  }

  function weekRow(week, day, index) {
    const session = week.sessions[day.key];
    const subject = SUBJECTS[session.subject];
    const key = `${week.n}-${day.key}`;
    const rec = recFor(key);
    const date = weekDate(week, index);
    const isToday = isoOf(date) === todayISO();
    const done = rec.aula && rec.q;
    const quiz = typeof state.quiz[key] === 'number' ? state.quiz[key] : null;
    const feitas = typeof state.feitas[key] === 'number' ? state.feitas[key] : null;
    const chipValue = feitas != null ? feitas : quiz;
    const url = isoOf(date);

    return `
      <article class="week-row${isToday ? ' is-today' : ''}${done ? ' is-done' : ''}" style="--c:${subject.cor}">
        <button class="row-main" data-action="open-day" data-date="${url}">
          <span class="when"><strong>${day.label}</strong><span>${fmtShortDate(date)}</span></span>
          <span class="row-info">
            <span class="subject-mini">${esc(subject.curto)}</span>
            <span class="row-title">${esc(session.title)}${isToday ? '<span class="today-flag">hoje</span>' : ''}</span>
          </span>
        </button>
        <div class="toggles">
          <button class="toggle${rec.aula ? ' on' : ''}" data-action="toggle" data-key="${key}" data-part="aula" aria-pressed="${!!rec.aula}">Aula</button>
          <button class="toggle${rec.q ? ' on' : ''}" data-action="toggle" data-key="${key}" data-part="q" aria-pressed="${!!rec.q}">Questões</button>
        </div>
        <span class="quiz-chip${chipValue == null ? ' is-empty' : ''}" title="${feitas != null ? 'Questões feitas no dia' : 'Acertos registrados'}">${chipValue == null ? '—' : (chipValue > session.questions ? `${chipValue}` : `${chipValue}/${session.questions}`)}</span>
        <button class="icon-btn" data-action="open-day" data-date="${url}" aria-label="Abrir sessão de ${esc(session.title)}">${icon('right')}</button>
      </article>`;
  }

  /* ---------- Revisões espaçadas ---------- */

  function buildReviews() {
    const list = [];
    SESSIONS.forEach(item => {
      const rec = recFor(item.key);
      if (!rec.doneAt) return;
      const completed = new Date(rec.doneAt);
      if (isNaN(completed.getTime())) return;
      [7, 30].forEach((days, index) => {
        const id = `${item.key}-r${index + 1}`;
        const doneAt = typeof state.reviews[id] === 'number' ? state.reviews[id] : null;
        list.push({
          id,
          due: addDays(completed, days),
          days,
          item,
          doneAt
        });
      });
    });
    return list.sort((a, b) => a.due - b.due);
  }

  function dueReviews() {
    const today = parseISO(todayISO());
    return buildReviews().filter(review => !review.doneAt && review.due <= today);
  }

  function dueReviewsCount() { return dueReviews().length; }

  function renderReviews() {
    const all = buildReviews();
    const today = parseISO(todayISO());
    const pending = all.filter(r => !r.doneAt);
    const due = pending.filter(r => r.due <= today);
    const overdue = due.filter(r => r.due < today);
    const dueToday = due.filter(r => diffDays(r.due, today) === 0);
    const upcoming = pending.filter(r => r.due > today && diffDays(today, r.due) <= 14);
    const completed = all.filter(r => r.doneAt).sort((a, b) => b.doneAt - a.doneAt);
    const simulations = SESSIONS.filter(item => /simulado/i.test(item.session.title));

    return `
      <header class="view-head">
        <div>
          <p class="eyebrow">Memória de longo prazo</p>
          <h1>Revisões espaçadas</h1>
          <p class="head-sub">Depois que você conclui uma sessão, o plano agenda duas revisões: em 7 e em 30 dias.</p>
        </div>
      </header>

      <div class="stats-row">
        <div class="stat hot"><strong>${overdue.length}</strong><span>Atrasadas</span></div>
        <div class="stat"><strong>${dueToday.length}</strong><span>Para hoje</span></div>
        <div class="stat"><strong>${upcoming.length}</strong><span>Próximos 14 dias</span></div>
        <div class="stat"><strong>${completed.length}</strong><span>Feitas</span></div>
      </div>

      ${all.length === 0 ? `
        <div class="empty" style="margin-bottom:26px">
          <strong>Ainda não há revisões.</strong>
          Elas aparecem aqui quando você conclui a aula e as questões de uma sessão.
          <div style="margin-top:10px"><button class="btn btn-ink" data-action="nav" data-view="hoje">Ir para a sessão de hoje</button></div>
        </div>` : ''}

      ${all.length > 0 ? `
      <section class="review-group">
        <h2>Para fazer agora</h2>
        <p class="group-sub">${due.length === 0 ? 'Nada vencido. Siga o dia de hoje.' : `${due.length} ${due.length === 1 ? 'revisão acumulada' : 'revisões acumuladas'} — comece pelas mais antigas.`}</p>
        ${due.length === 0
          ? '<div class="empty"><strong>Em dia.</strong>As revisões vencidas aparecerão aqui na data certa.</div>'
          : `<div class="review-list">${due.map(review => reviewRow(review, today)).join('')}</div>`}
      </section>` : ''}

      ${upcoming.length > 0 ? `
        <section class="review-group">
          <h2>Próximos 14 dias</h2>
          <p class="group-sub">Você pode adiantar uma revisão, mas não precisa.</p>
          <div class="review-list">${upcoming.map(review => reviewRow(review, today)).join('')}</div>
        </section>` : ''}

      ${completed.length > 0 ? `
        <details class="history">
          <summary>Revisões concluídas · ${completed.length}</summary>
          <div class="review-list">${completed.slice(0, 24).map(review => reviewRow(review, today, true)).join('')}</div>
        </details>` : ''}

      <section class="review-group" style="margin-top:30px">
        <h2>Simulados do plano</h2>
        <p class="group-sub">Seis oportunidades de medir o ritmo antes da prova.</p>
        <div class="sim-list">
          ${simulations.map(item => {
            const rec = recFor(item.key);
            const done = rec.aula && rec.q;
            const partial = !done && (rec.aula || rec.q);
            return `<div class="sim-row" style="--c:${SUBJECTS[item.session.subject].cor}">
              <span class="sim-date">${fmtDate(item.date)}</span>
              <div class="sim-main">
                <strong>${esc(item.session.title)}</strong>
                <small>${esc(SUBJECTS[item.session.subject].nome)} · Semana ${pad2(item.week)}</small>
              </div>
              <span class="sim-status${done ? ' ok' : ''}">${done ? 'Concluído' : partial ? 'Em andamento' : 'Pendente'}</span>
              <button class="btn-sm" data-action="open-day" data-date="${isoOf(item.date)}">Abrir</button>
            </div>`;
          }).join('')}
        </div>
      </section>`;
  }

  function reviewRow(review, today, completed) {
    const item = review.item;
    const subject = SUBJECTS[item.session.subject];
    const isDone = typeof review.doneAt === 'number';
    const isOverdue = !completed && review.due < today;
    const dueText = completed
      ? `feita em ${fmtDate(review.doneAt)}`
      : isOverdue
        ? `venceu ${fmtRelativeDays(review.due)}`
        : `vence ${fmtRelativeDays(review.due)}`;
    const task = review.days === 7
      ? 'Refaça 5 questões e releia as anotações.'
      : 'Refaça 10 questões e explique o tema em voz alta.';

    return `
      <div class="review-row${isOverdue ? ' overdue' : ''}" style="--c:${subject.cor}">
        <div class="review-when">
          <strong>${fmtDate(review.due)}</strong>
          <span>${dueText}</span>
        </div>
        <div class="review-main">
          <span class="subject-mini">${esc(subject.curto)} · revisão de ${review.days} dias</span>
          <strong>${esc(item.session.title)}</strong>
          <small>Semana ${pad2(item.week)} · ${task}</small>
        </div>
        <div class="review-actions">
          ${isDone
            ? `<button class="btn-sm" data-action="review-undo" data-id="${review.id}">Desfazer</button>`
            : `<button class="btn-sm done" data-action="review-done" data-id="${review.id}">Concluir revisão</button>`}
        </div>
      </div>`;
  }

  /* ---------- Trilha do edital ---------- */

  function renderTrail() {
    const c = counts();
    const subjects = trailFilter === 'all'
      ? PLAN.subjects
      : PLAN.subjects.filter(subject => subject.id === trailFilter);
    const completedReviews = Object.keys(state.reviews).filter(key => typeof state.reviews[key] === 'number').length;

    return `
      <header class="view-head">
        <div>
          <p class="eyebrow">Cobertura do edital · DETRAN/MA</p>
          <h1>A trilha completa</h1>
          <p class="head-sub">${TOTAL_SESSIONS} sessões · ${TOTAL_WEEKS} semanas · 5 frentes de estudo.</p>
        </div>
      </header>

      <div class="stats-row">
        <div class="stat"><strong>${c.pct}%</strong><span>Do plano</span></div>
        <div class="stat"><strong>${c.done}</strong><span>Sessões feitas</span></div>
        <div class="stat"><strong>${c.aulas + c.questoes} h</strong><span>De estudo</span></div>
        <div class="stat"><strong>${completedReviews}</strong><span>Revisões feitas</span></div>
      </div>

      <div class="chips" role="group" aria-label="Filtrar por matéria">
        <button class="chip${trailFilter === 'all' ? ' active' : ''}" data-action="trail-filter" data-filter="all" aria-pressed="${trailFilter === 'all'}">Todas <small>${TOTAL_SESSIONS}</small></button>
        ${PLAN.subjects.map(subject => `<button class="chip${trailFilter === subject.id ? ' active' : ''}" data-action="trail-filter" data-filter="${subject.id}" aria-pressed="${trailFilter === subject.id}">${esc(subject.curto)} <small>${subjectSessionCount(subject.id)}</small></button>`).join('')}
      </div>

      ${subjects.map(subject => {
        const total = subjectSessionCount(subject.id);
        const done = subjectStats(subject.id);
        const items = SESSIONS.filter(item => item.session.subject === subject.id);
        return `
          <section class="subject-card" style="--c:${subject.cor}">
            <header class="subject-head">
              <h2><span class="subject-dot"></span>${esc(subject.nome)}</h2>
              <div class="subject-progress">
                <div class="mini-bar"><span style="width:${Math.round((done / total) * 100)}%"></span></div>
                <small>${done}/${total}</small>
              </div>
            </header>
            <div class="trail-list">
              ${items.map(item => trailRow(item)).join('')}
            </div>
          </section>`;
      }).join('')}

      ${PLAN.referenciaCNU ? `<details class="ref-cnu">
        <summary>Conteúdo específico do CNU · 04/04/2027 (consulta)</summary>
        <ol class="ref-cnu-list">
          ${PLAN.referenciaCNU.map(item => `<li>${esc(item)}</li>`).join('')}
        </ol>
        <p class="trail-count-note">Os Conhecimentos Gerais deste plano valem para as duas provas. As Específicas do CNU ficam aqui como consulta.</p>
      </details>` : ''}
      <p class="trail-count-note">As semanas 17 a 20 fecham o plano com revisão, reta final e simulados até a véspera da prova do DETRAN (11/04/2027).</p>`;
  }

  function trailRow(item) {
    const rec = recFor(item.key);
    const subject = SUBJECTS[item.session.subject];
    const day = DAYS.find(d => d.key === item.day);
    return `
      <button class="trail-row" data-action="open-day" data-date="${isoOf(item.date)}" title="Abrir ${esc(item.session.title)}">
        <span class="trail-week">${pad2(item.week)}</span>
        <span class="trail-info">
          <span class="trail-title">${esc(item.session.title)}</span>
          <span class="trail-sub">${day.label} · ${fmtShortDate(item.date)} · ${esc(item.session.edital.join(' · '))}</span>
        </span>
        <span class="trail-status" aria-label="Aula ${rec.aula ? 'feita' : 'pendente'}, questões ${rec.q ? 'feitas' : 'pendentes'}">
          <span class="sq${rec.aula ? ' on' : ''}" title="Aula ${rec.aula ? 'feita' : 'pendente'}">A</span>
          <span class="sq${rec.q ? ' on' : ''}" title="Questões ${rec.q ? 'feitas' : 'pendentes'}">Q</span>
        </span>
        <span class="trail-arrow" style="color:${subject.cor}">→</span>
      </button>`;
  }

  /* ---------- Tela de backup ---------- */

  let remoteFetchedAt = 0;

  function syncStateInfo() {
    if (!credentials) return { dot: '', text: 'Backup não configurado' };
    if (sync.status === 'syncing') return { dot: 'pending', text: 'Sincronizando…' };
    if (sync.status === 'pending') return { dot: 'pending', text: 'Alterações aguardando envio' };
    if (sync.status === 'error') return { dot: 'error', text: 'Falha na última sincronização' };
    if (!credentials.autoSync) {
      if (!credentials.lastSync) return { dot: '', text: 'Conectado. Baixe os dados online para começar' };
      return { dot: '', text: 'Sincronização automática desligada' };
    }
    if (credentials.lastSync) return { dot: 'ok', text: 'Sincronizado em ' + fmtDateTimeShort(credentials.lastSync) };
    return { dot: '', text: 'Conectado, aguardando o primeiro envio' };
  }

  function refreshSyncMessage() {
    const info = syncStateInfo();
    const dot = document.getElementById('syncDot');
    const dotAlt = document.getElementById('syncDotAlt');
    const label = document.getElementById('syncLabel');
    const msg = document.getElementById('syncMsg');
    if (dot) dot.className = 'status-dot ' + info.dot;
    if (dotAlt) dotAlt.className = 'status-dot ' + info.dot;
    if (label) label.textContent = info.text;
    if (msg) {
      msg.textContent = sync.error || '';
      msg.className = 'sync-msg' + (sync.error ? ' error' : '');
      msg.style.display = sync.error ? 'block' : 'none';
    }
  }

  async function maybeFetchRemote() {
    if (!credentials) { remoteInfo = null; return; }
    if (remoteInfo && remoteInfo.loading) return;
    const now = Date.now();
    if (remoteFetchedAt && now - remoteFetchedAt < 60000) return;
    remoteFetchedAt = now;
    remoteInfo = { loading: true, savedAt: '', expiresAt: '', error: '' };
    updateRemoteLine();
    try {
      const response = await apiFetch('/' + credentials.id, {}, 12000);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (!data || data.app !== 'zerar-edital') throw new Error('conteúdo desconhecido');
      remoteInfo = { loading: false, savedAt: data.savedAt || '', expiresAt: data.expiresAt || '', error: '' };
    } catch (err) {
      remoteInfo = { loading: false, savedAt: '', expiresAt: '', error: 'Não foi possível ler o backup online agora.' };
    }
    updateRemoteLine();
  }

  function updateRemoteLine() {
    const el = document.getElementById('remoteInfo');
    if (!el) return;
    if (!remoteInfo || remoteInfo.loading) { el.textContent = 'Consultando o backup online…'; return; }
    if (remoteInfo.error) { el.textContent = remoteInfo.error; return; }
    el.textContent = remoteInfo.savedAt
      ? 'No online: ' + fmtDateTime(remoteInfo.savedAt) + '.'
      : 'O backup online está vazio.';
  }

  function fmtDateValue(value) {
    if (!value) return '—';
    const d = new Date(value);
    return isNaN(d.getTime()) ? '—' : FMT_DATE.format(d);
  }

  function renderBackup() {
    const info = syncStateInfo();
    const connected = !!credentials;
    const maskedKey = connected
      ? (revealKey ? credentials.key : '••••••••' + credentials.key.slice(-4))
      : '';

    return `
      <header class="view-head">
        <div>
          <p class="eyebrow">Contra acidentes e troca de aparelho</p>
          <h1>Backup e segurança</h1>
          <p class="head-sub">O progresso fica no navegador. O backup online e o arquivo JSON existem para você nunca recomeçar.</p>
        </div>
      </header>

      <div class="grid-2">
        <section class="card">
          <div class="card-head"><h2>Neste navegador</h2><span class="status-dot ok"></span></div>
          <p>Salvo automaticamente a cada marcação. Não precisa clicar em salvar.</p>
          <dl class="kv">
            <div><dt>Último salvamento</dt><dd>${fmtDateTimeShort(state.updatedAt)}</dd></div>
            <div><dt>Sessões concluídas</dt><dd>${counts().done} de ${TOTAL_SESSIONS}</dd></div>
            <div><dt>Anotações</dt><dd>${Object.keys(state.notes).filter(k => state.notes[k]).length}</dd></div>
          </dl>
          <div class="alert">${icon('info')}<span>Limpar os dados do navegador apaga este progresso. Mantenha o arquivo no mesmo lugar: o navegador associa o progresso ao endereço dele. Por isso, tenha também um backup online ou um arquivo exportado.</span></div>
        </section>

        <section class="card">
          <div class="card-head"><h2>Backup online</h2><span class="status-dot ${connected ? info.dot : ''}" id="syncDot"></span></div>
          <p>${connected ? 'Um cofre pequeno, guardado online e atualizado pelo próprio plano.' : 'Crie um cofre online em 10 segundos, sem cadastro.'}</p>

          ${!connected ? `
            <div class="btn-row" style="margin-bottom:12px">
              <button class="btn btn-ink" data-action="create-backup">${icon('cloud')} Criar backup online</button>
            </div>
            <p class="sync-msg" style="margin-top:0">O serviço é o jsonstorage.com. O link expira após 30 dias sem uso — cada envio renova o prazo.</p>
            <div class="alert warn">${icon('info')}<span>O link do backup é público para quem o tiver. Não escreva dados sensíveis nas anotações. Guarde a chave que aparecer na tela.</span></div>

            <div class="howto" style="border-top:1px dashed var(--line-strong);margin-top:16px;padding-top:14px">
              <span class="eyebrow" style="margin-bottom:8px">Já tem um backup?</span>
              <form id="connectForm">
                <div class="field">
                  <label for="binId">Link ou identificador</label>
                  <input id="binId" name="binId" type="text" placeholder="https://jsonstorage.com/..." autocomplete="off">
                </div>
                <div class="field">
                  <label for="binKey">Chave secreta</label>
                  <input id="binKey" name="binKey" type="password" placeholder="cole a chave aqui" autocomplete="off">
                </div>
                <button class="btn btn-line" type="submit">Conectar este navegador</button>
              </form>
            </div>
          ` : `
            <div class="status-line" style="margin-bottom:12px"><span class="status-dot ${info.dot}" id="syncDotAlt"></span><span id="syncLabel">${info.text}</span></div>
            <dl class="kv">
              <div><dt>Última sincronização</dt><dd>${credentials.lastSync ? fmtDateTimeShort(credentials.lastSync) : 'ainda não enviado'}</dd></div>
              <div><dt>Expira em</dt><dd>${fmtDateValue(credentials.expiresAt)}</dd></div>
              <div><dt>Serviço</dt><dd>jsonstorage.com</dd></div>
            </dl>
            <p class="sync-msg" id="remoteInfo">Consultando o backup online…</p>

            <div class="credentials">
              <span class="eyebrow">Credenciais do backup</span>
              <div class="cred-row"><span>Link</span><code title="${esc(credentials.url)}">${esc(credentials.url)}</code><button data-action="copy-url" type="button">copiar</button></div>
              <div class="cred-row"><span>Chave</span><code>${esc(maskedKey)}</code><button data-action="reveal-key" type="button">${revealKey ? 'ocultar' : 'mostrar'}</button><button data-action="copy-key" type="button">copiar</button></div>
            </div>

            <label class="toggle-switch" style="margin-bottom:13px">
              <input type="checkbox" data-autosync ${credentials.autoSync ? 'checked' : ''}>
              Sincronizar automaticamente
            </label>

            <div class="btn-row">
              <button class="btn btn-ink" data-action="push-backup"${syncing ? ' disabled' : ''}>${syncing ? 'Enviando…' : 'Enviar agora'}</button>
              <button class="btn btn-line" data-action="pull-backup"${syncing ? ' disabled' : ''}>Baixar do online</button>
              <button class="btn btn-ghost" data-action="disconnect-backup">Desconectar</button>
            </div>
            <p class="sync-msg" id="syncMsg" style="${sync.error ? '' : 'display:none'}">${esc(sync.error)}</p>

            <div class="alert warn" style="margin-top:14px">${icon('info')}<span>Sem o link e a chave, não é possível recuperar o backup. O link é público para quem o tiver.</span></div>

            <details class="howto">
              <summary>Como restaurar em outro aparelho</summary>
              <ul>
                <li>Abra este mesmo arquivo no outro navegador.</li>
                <li>Em Backup, cole o link e a chave em “Já tem um backup?”.</li>
                <li>Clique em “Baixar do online” para trazer o progresso.</li>
                <li>Use um aparelho por vez. Se marcar nos dois sem baixar, a última sincronização prevalece.</li>
              </ul>
            </details>
          `}
        </section>
      </div>

      <section class="card wide">
        <h2>Arquivo local (o backup mais seguro)</h2>
        <p>Um arquivo JSON com todo o seu progresso. Funciona sem internet e não depende de serviço nenhum. Guarde no OneDrive, no Google Drive ou no e-mail.</p>
        <div class="btn-row">
          <button class="btn btn-ink" data-action="export-file">Baixar arquivo de backup</button>
          <button class="btn btn-line" data-action="import-file">Importar arquivo</button>
        </div>
        <details class="howto">
          <summary>O que entra no arquivo</summary>
          <ul>
            <li>Aulas e listas concluídas, acertos, anotações e revisões feitas.</li>
            <li>Não entram as credenciais do backup online nem dados do navegador.</li>
            <li>Para restaurar, importe o arquivo e confirme a substituição.</li>
          </ul>
        </details>
      </section>

      <section class="card danger-card">
        <h2>Zona de risco</h2>
        <p>Apagar o progresso local não apaga o que já estiver no backup online. A sincronização automática será desligada para você decidir o próximo passo.</p>
        <button class="btn btn-danger" data-action="reset-progress">Apagar progresso deste navegador</button>
      </section>`;
  }

  async function exportFile() {
    try {
      const payload = buildPayload();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `zerar-edital-${todayISO()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast('Arquivo de backup baixado.');
    } catch (err) {
      toast('Não foi possível gerar o arquivo neste navegador.', 'error');
    }
  }

  async function importFile(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const valid = parsed && (parsed.app === 'zerar-edital' || parsed.state || parsed.done || parsed.notes);
      if (!valid) throw new Error('formato');
      const when = parsed.savedAt ? fmtDateTime(parsed.savedAt) : 'data desconhecida';
      const confirmed = await askConfirm({
        title: 'Importar este arquivo?',
        body: `O arquivo guardado em ${when} vai substituir o progresso deste navegador. O backup online não será alterado sem o seu comando.`,
        ok: 'Importar e substituir',
        danger: true
      });
      if (!confirmed) return;
      state = sanitizeState(parsed);
      persist({ silent: true });
      remoteInfo = null;
      render();
      toast('Progresso importado do arquivo.');
    } catch (err) {
      toast('Arquivo inválido. Escolha um backup exportado por este plano.', 'error');
    }
  }

  async function resetProgress() {
    const confirmed = await askConfirm({
      title: 'Apagar o progresso local?',
      body: 'Aulas, listas, acertos, anotações e revisões deste navegador serão apagados. O backup online continua intacto e pode ser baixado depois.',
      ok: 'Apagar progresso',
      danger: true
    });
    if (!confirmed) return;
    state = blankState();
    persist({ silent: true });
    if (credentials) {
      credentials.autoSync = false;
      saveCredentials();
    }
    sync = { status: 'idle', at: null, error: '' };
    remoteFetchedAt = 0;
    render();
    toast('Progresso local apagado. O backup online não foi alterado.');
  }

  /* ---------- Utilidades de interface ---------- */

  function toast(message, tone) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.className = 'toast show' + (tone ? ' ' + tone : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = 'toast' + (tone ? ' ' + tone : ''); }, 4200);
  }

  function askConfirm(options) {
    return new Promise(resolve => {
      const dialog = document.getElementById('dialog');
      const title = document.getElementById('dlgTitle');
      const body = document.getElementById('dlgBody');
      const confirm = document.getElementById('dlgConfirm');
      if (!dialog || !title || !body || !confirm) { resolve(false); return; }
      title.textContent = options.title || 'Confirmar';
      body.textContent = options.body || '';
      confirm.textContent = options.ok || 'Confirmar';
      confirm.className = 'btn ' + (options.danger ? 'btn-danger' : 'btn-ink');
      dialog.returnValue = 'cancel';
      const onClose = () => {
        dialog.removeEventListener('close', onClose);
        resolve(dialog.returnValue === 'ok');
      };
      dialog.addEventListener('close', onClose);
      dialog.showModal();
    });
  }

  async function copyText(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      toast(message || 'Copiado.');
    } catch (err) {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      area.remove();
      toast(ok ? (message || 'Copiado.') : 'Não foi possível copiar. Selecione o texto manualmente.', ok ? '' : 'error');
    }
  }

  /* ---------- Cronômetro de foco ---------- */

  function startTimer(label, minutes) {
    timer.active = true;
    timer.total = clamp(Number(minutes) || 60, 1, 180) * 60;
    timer.remaining = timer.total;
    timer.label = label || 'Foco';
    timer.running = true;
    timer.endsAt = Date.now() + timer.remaining * 1000;
    const dock = document.getElementById('focusDock');
    const labelEl = document.getElementById('fdLabel');
    if (labelEl) labelEl.textContent = timer.label;
    if (dock) dock.hidden = false;
    document.body.classList.add('has-dock');
    updateTimerUI();
    startTimerLoop();
  }

  function updateTimerUI() {
    const time = document.getElementById('fdTime');
    const toggle = document.getElementById('fdToggle');
    if (time) {
      const seconds = Math.max(0, Math.ceil(timer.remaining));
      time.textContent = `${pad2(Math.floor(seconds / 60))}:${pad2(seconds % 60)}`;
      time.classList.toggle('is-done', seconds === 0);
    }
    if (toggle) {
      toggle.innerHTML = timer.running ? icon('pause') : icon('play');
      toggle.setAttribute('aria-label', timer.running ? 'Pausar cronômetro' : 'Iniciar cronômetro');
    }
  }

  function startTimerLoop() {
    stopTimerLoop();
    timerInterval = setInterval(() => {
      if (!timer.running) return;
      timer.remaining = Math.max(0, (timer.endsAt - Date.now()) / 1000);
      updateTimerUI();
      if (timer.remaining <= 0) {
        timer.remaining = 0;
        timer.running = false;
        stopTimerLoop();
        updateTimerUI();
        toast('Tempo encerrado. Registre o que concluiu e marque o bloco.');
      }
    }, 500);
  }

  function stopTimerLoop() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function toggleTimer() {
    if (!timer.active) return;
    if (timer.remaining <= 0) timer.remaining = timer.total;
    timer.running = !timer.running;
    if (timer.running) {
      timer.endsAt = Date.now() + timer.remaining * 1000;
      startTimerLoop();
    } else {
      stopTimerLoop();
    }
    updateTimerUI();
  }

  function resetTimer() {
    if (!timer.active) return;
    timer.running = false;
    timer.remaining = timer.total;
    stopTimerLoop();
    updateTimerUI();
  }

  function closeTimer() {
    timer.running = false;
    timer.active = false;
    stopTimerLoop();
    const dock = document.getElementById('focusDock');
    if (dock) dock.hidden = true;
    document.body.classList.remove('has-dock');
  }

  /* ---------- Eventos ---------- */

  document.addEventListener('click', event => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const key = target.dataset.key;
    const id = target.dataset.id;

    switch (action) {
      case 'nav':
        if (target.tagName === 'A') event.preventDefault();
        navigate(target.dataset.view);
        break;
      case 'day-prev':
        shiftDay(-1);
        break;
      case 'day-next':
        shiftDay(1);
        break;
      case 'day-today':
        selectedISO = todayISO();
        weekCursor = clamp(weekNumberForDate(parseISO(selectedISO)), 1, TOTAL_WEEKS);
        render();
        break;
      case 'open-day':
        goToDate(parseISO(target.dataset.date));
        break;
      case 'toggle':
        togglePart(key, target.dataset.part);
        break;
      case 'quiz-minus':
        changeQuiz(key, -1, Number(target.dataset.target));
        break;
      case 'quiz-plus':
        changeQuiz(key, 1, Number(target.dataset.target));
        break;
      case 'feitas-minus':
        changeFeitas(key, -1, Number(target.dataset.target));
        break;
      case 'feitas-plus':
        changeFeitas(key, 1, Number(target.dataset.target));
        break;
      case 'theme-toggle':
        applyTheme(theme === 'dark' ? 'light' : 'dark', true);
        break;
      case 'quote-next':
        quoteOffset += 1;
        render();
        break;
      case 'week-prev':
        weekCursor = clamp(weekCursor - 1, 1, TOTAL_WEEKS);
        render();
        break;
      case 'week-next':
        weekCursor = clamp(weekCursor + 1, 1, TOTAL_WEEKS);
        render();
        break;
      case 'week-today':
        weekCursor = buildWeekNumber();
        render();
        break;
      case 'trail-filter':
        trailFilter = target.dataset.filter;
        render();
        break;
      case 'review-done':
        state.reviews[id] = Date.now();
        persist();
        render();
        toast('Revisão registrada.');
        break;
      case 'review-undo':
        delete state.reviews[id];
        persist();
        render();
        toast('Revisão reaberta.');
        break;
      case 'focus-start':
        startTimer(target.dataset.label, Number(target.dataset.minutes));
        break;
      case 'timer-toggle':
        toggleTimer();
        break;
      case 'timer-reset':
        resetTimer();
        break;
      case 'timer-close':
        closeTimer();
        break;
      case 'create-backup':
        createBackup();
        break;
      case 'push-backup':
        pushBackup({ silent: false });
        break;
      case 'pull-backup':
        pullBackup();
        break;
      case 'disconnect-backup':
        disconnectBackup();
        break;
      case 'reveal-key':
        revealKey = !revealKey;
        render();
        break;
      case 'copy-url':
        if (credentials) copyText(credentials.url, 'Link copiado.');
        break;
      case 'copy-key':
        if (credentials) copyText(credentials.key, 'Chave copiada. Guarde em local seguro.');
        break;
      case 'export-file':
        exportFile();
        break;
      case 'import-file':
        document.getElementById('importFile').click();
        break;
      case 'reset-progress':
        resetProgress();
        break;
      default:
        break;
    }
  });

  document.addEventListener('input', event => {
    const area = event.target.closest('[data-note]');
    if (!area) return;
    state.notes[area.dataset.note] = area.value;
    const hint = document.querySelector('[data-save-hint]');
    if (hint) hint.textContent = 'Salvando…';
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => {
      persist();
      if (hint && document.body.contains(hint)) {
        hint.textContent = 'Salvo agora';
        clearTimeout(saveHintTimer);
        saveHintTimer = setTimeout(() => {
          if (hint && document.body.contains(hint)) hint.textContent = 'Salvo automaticamente';
        }, 2600);
      }
    }, 500);
  });

  document.addEventListener('change', event => {
    const counter = event.target.closest('[data-count-input]');
    if (counter) {
      setCount(counter.dataset.group, counter.dataset.key, counter.value, Number(counter.dataset.target));
      return;
    }
    if (event.target.matches('[data-autosync]') && credentials) {
      credentials.autoSync = event.target.checked;
      saveCredentials();
      sync.error = '';
      if (credentials.autoSync) {
        scheduleSync(400);
      } else {
        clearTimeout(syncTimer);
        if (sync.status === 'pending') sync.status = 'idle';
      }
      refreshSyncMessage();
      toast(credentials.autoSync ? 'Sincronização automática ligada.' : 'Sincronização automática desligada.');
    }
  });

  document.addEventListener('submit', event => {
    if (event.target.id !== 'connectForm') return;
    event.preventDefault();
    const form = event.target;
    connectBackup(form.elements.binId.value, form.elements.binKey.value);
  });

  document.getElementById('importFile').addEventListener('change', event => {
    const file = event.target.files && event.target.files[0];
    importFile(file);
    event.target.value = '';
  });

  window.addEventListener('hashchange', () => {
    view = readHash();
    if (view === 'hoje') selectedISO = clampISO(selectedISO);
    if (view === 'semana') weekCursor = buildWeekNumber();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  function readHash() {
    const hash = location.hash.replace('#', '');
    return NAV_ITEMS.some(item => item.view === hash) ? hash : 'hoje';
  }

  /* ---------- Início ---------- */

  applyTheme(storedTheme() || systemTheme(), false);
  if (window.matchMedia) {
    const schemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const onSchemeChange = event => { if (!storedTheme()) applyTheme(event.matches ? 'dark' : 'light', false); };
    if (schemeQuery.addEventListener) schemeQuery.addEventListener('change', onSchemeChange);
    else if (schemeQuery.addListener) schemeQuery.addListener(onSchemeChange);
  }

  view = readHash();
  if (view === 'hoje') selectedISO = clampISO(selectedISO);
  weekCursor = clamp(weekNumberForDate(parseISO(selectedISO)), 1, TOTAL_WEEKS);
  const toggleButton = document.getElementById('fdToggle');
  if (toggleButton) toggleButton.innerHTML = icon('play');
  render();
  if (credentials && credentials.autoSync && state.updatedAt > (credentials.lastSync || 0)) {
    setTimeout(() => pushBackup({ silent: true }), 1500);
  }




})();
