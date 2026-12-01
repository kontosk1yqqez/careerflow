/* CareerFlow — vanilla JS single-page app (hash routing, no frameworks) */
(function () {
  'use strict';

  /* ---------- Icons ---------- */
  const ICONS = {
    logo: '<path d="m4 16 5-5 4 4 7-7"/><path d="M15 8h5v5"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    chart: '<path d="M5 20v-5M12 20V10M19 20V4"/>',
    pulse: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    left: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    external: '<path d="M7 17 17 7M8 7h9v9"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'
  };
  const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* ---------- Data ---------- */
  const VACANCIES = [
    { id: 1, company: 'Creative Studio', letter: 'C', title: 'Молодший UI/UX дизайнер', loc: 'Віддалено', city: 'remote', level: 'Початковий рівень', min: 800, max: 1200, match: 85, ago: '2 год тому', order: 1,
      about: 'Дизайн-студія, що перетворює складні ідеї на прості цифрові рішення.', size: '11–50 співробітників', hq: 'Київ, Україна', site: 'creativestudio.design' },
    { id: 2, company: 'Genesis', letter: 'g', title: 'Продуктовий дизайнер', loc: 'Київ · Гібридно', city: 'kyiv', level: 'Середній рівень', min: 1500, max: 2500, match: 78, ago: '5 год тому', order: 2,
      about: 'Одна з найбільших IT-компаній Центральної та Східної Європи, що будує глобальні продукти.', size: '1000+ співробітників', hq: 'Київ, Україна', site: 'gen.tech' },
    { id: 3, company: 'MacPaw', letter: 'M', title: 'UI/UX дизайнер', loc: 'Віддалено', city: 'remote', level: 'Початковий рівень', min: 1200, max: 2000, match: 82, ago: '1 день тому', order: 3,
      about: 'Українська компанія, що створює застосунки для macOS та iOS, якими користуються мільйони.', size: '500–1000 співробітників', hq: 'Київ, Україна', site: 'macpaw.com' },
    { id: 4, company: 'Reface', letter: 'R', title: 'Молодший UX дизайнер', loc: 'Київ · Віддалено', city: 'kyiv', level: 'Початковий рівень', min: 900, max: 1400, match: 80, ago: '1 день тому', order: 4,
      about: 'Продуктова компанія, що розвиває AI-застосунки для творчості.', size: '100–250 співробітників', hq: 'Київ, Україна', site: 'reface.ai' },
    { id: 5, company: 'Ajax Systems', letter: 'A', title: 'Стажер з дизайну продукту', loc: 'Київ · Офіс', city: 'kyiv', level: 'Стажування', min: 600, max: 900, match: 92, ago: '2 дні тому', order: 5,
      about: 'Українська компанія, що створює системи безпеки та розумного дому.', size: '1000+ співробітників', hq: 'Київ, Україна', site: 'ajax.systems' },
    { id: 6, company: 'SoftServe', letter: 'S', title: 'Дизайнер інтерфейсів', loc: 'Львів · Віддалено', city: 'lviv', level: 'Початковий рівень', min: 1000, max: 1600, match: 76, ago: '2 дні тому', order: 6,
      about: 'Міжнародна IT-компанія, що надає послуги з розробки та консалтингу.', size: '1000+ співробітників', hq: 'Львів, Україна', site: 'softserveinc.com' },
    { id: 7, company: 'Design Company', letter: 'D', title: 'Молодший дизайнер', loc: 'Віддалено', city: 'remote', level: 'Початковий рівень', min: 800, max: 1200, match: 88, ago: '3 дні тому', order: 7,
      about: 'Невелика команда, що створює айдентику та вебсайти для брендів.', size: '11–50 співробітників', hq: 'Одеса, Україна', site: 'designcompany.ua' }
  ];
  const byId = (id) => VACANCIES.find((v) => v.id === Number(id));

  const STATUS = {
    'Надіслано': 'blue', 'На розгляді': 'orange', 'Співбесіда': 'purple',
    'Відхилено': 'red', 'Пропозиція': 'green'
  };

  const DEFAULT_APPS = [
    { id: 1, vid: 1, title: 'Молодший UI/UX дизайнер', company: 'Creative Studio', letter: 'C', date: '4 листопада 2026', ts: 20261104, status: 'Надіслано', updated: 'Сьогодні, 10:24' },
    { id: 2, vid: 4, title: 'Молодший UX дизайнер', company: 'Reface', letter: 'R', date: '3 листопада 2026', ts: 20261103, status: 'На розгляді', updated: 'Сьогодні, 09:40' },
    { id: 3, vid: 5, title: 'Стажер з дизайну продукту', company: 'Ajax Systems', letter: 'A', date: '2 листопада 2026', ts: 20261102, status: 'Співбесіда', updated: '5 листопада, 14:00' },
    { id: 4, title: 'UI/UX дизайнер', company: 'MacPaw', letter: 'M', date: '1 листопада 2026', ts: 20261101, status: 'На розгляді', updated: 'Вчора, 16:10' },
    { id: 5, title: 'Продуктовий дизайнер', company: 'Genesis', letter: 'g', date: '30 жовтня 2026', ts: 20261030, status: 'Надіслано', updated: '30 жовтня, 12:30' },
    { id: 6, vid: 6, title: 'Дизайнер інтерфейсів', company: 'SoftServe', letter: 'S', date: '28 жовтня 2026', ts: 20261028, status: 'Відхилено', updated: '2 листопада, 11:20' },
    { id: 7, title: 'Молодший дизайнер', company: 'Design Company', letter: 'D', date: '25 жовтня 2026', ts: 20261025, status: 'Пропозиція', updated: '1 листопада, 15:00' },
    { id: 8, title: 'Дизайнер інтерфейсів', company: 'Preply', letter: 'P', date: '24 жовтня 2026', ts: 20261024, status: 'Надіслано', updated: '24 жовтня, 10:00' },
    { id: 9, title: 'UI дизайнер', company: 'Grammarly', letter: 'G', date: '20 жовтня 2026', ts: 20261020, status: 'Відхилено', updated: '27 жовтня, 09:15' },
    { id: 10, title: 'Продуктовий дизайнер', company: 'monobank', letter: 'm', date: '18 жовтня 2026', ts: 20261018, status: 'Надіслано', updated: '18 жовтня, 17:45' },
    { id: 11, title: 'UX/UI дизайнер', company: 'Rozetka', letter: 'R', date: '15 жовтня 2026', ts: 20261015, status: 'На розгляді', updated: '29 жовтня, 13:05' },
    { id: 12, title: 'Молодший дизайнер', company: 'Readdle', letter: 'R', date: '12 жовтня 2026', ts: 20261012, status: 'Співбесіда', updated: '6 листопада, 11:00' }
  ];

  const DEFAULT_RESUME = {
    first: 'Олена', last: 'Коваль', email: 'olena.koval@email.com', phone: '+380 67 123 45 67',
    city: 'Київ, Україна', portfolio: 'behance.net/olenakoval', role: 'Молодший UI/UX дизайнер',
    about: 'Створюю зрозумілі цифрові інтерфейси. Працюю у Figma, досліджую потреби користувачів і перетворюю ідеї на інтерактивні прототипи.',
    expRole: 'UI/UX дизайнер', expCompany: 'Навчальні проєкти', expStart: 'Березень 2026', expEnd: 'Дотепер',
    expText: 'Створила інтерфейс CareerFlow: від досліджень до прототипу.\nРозробила адаптивні екрани та базовий UI Kit.',
    school: 'КНУ імені Тараса Шевченка', spec: "Комп'ютерні науки", period: '2022–2026',
    skills: ['Figma', 'Auto Layout', 'Прототипування', 'UI-дизайн', 'UX-дослідження', 'Дизайн-системи', 'Англійська B1']
  };

  const STEPS = [
    ["Визначити кар'єрну ціль", 'Молодший UI/UX дизайнер', 'done'],
    ['Проаналізувати навички', 'Сильні сторони та 2 зони розвитку', 'done'],
    ['Пройти основи UX-досліджень', "Завершіть 6 уроків і проведіть 3 інтерв'ю", 'current'],
    ['Зібрати бібліотеку компонентів', 'Створіть варіанти та змінні у Figma', 'next'],
    ['Додати кейс у портфоліо', 'Опишіть задачу, процес та результати', 'next']
  ];
  const COURSES = [
    { id: 1, tag: 'UX-дослідження', title: 'Основи UX-досліджень', meta: 'CareerFlow Learn · 8 уроків · 4 год', lessons: 8 },
    { id: 2, tag: 'Дизайн-системи', title: 'Компоненти та змінні у Figma', meta: 'CareerFlow Learn · 6 уроків · 3 год', lessons: 6 },
    { id: 3, tag: 'Портфоліо', title: 'Як оформити сильний UX-кейс', meta: 'CareerFlow Learn · 5 уроків · 2 год', lessons: 5 }
  ];

  /* ---------- Backend API (Render) ----------
     API address comes from config.js (window.CF_API_URL).
     Token: localStorage if "remember me", otherwise sessionStorage.
     The user's data { saved, apps, resume, courses, steps } is stored in PostgreSQL on the server. */
  const API_URL = String(window.CF_API_URL || '').replace(/\/$/, '');
  const token = {
    get() {
      try { return localStorage.getItem('cf_token') || sessionStorage.getItem('cf_token'); } catch (e) { return null; }
    },
    set(value, remember) {
      try { this.clear(); (remember ? localStorage : sessionStorage).setItem('cf_token', value); } catch (e) { /* ignore */ }
    },
    clear() {
      try { localStorage.removeItem('cf_token'); sessionStorage.removeItem('cf_token'); } catch (e) { /* ignore */ }
    }
  };
  // Email that is waiting for the confirmation code (survives page reloads)
  const pending = {
    get() { try { return JSON.parse(sessionStorage.getItem('cf_pending') || 'null'); } catch (e) { return null; } },
    set(email, resendIn) {
      try { sessionStorage.setItem('cf_pending', JSON.stringify({ email, resendAt: Date.now() + (resendIn || 60) * 1000 })); } catch (e) { /* ignore */ }
    },
    clear() { try { sessionStorage.removeItem('cf_pending'); } catch (e) { /* ignore */ } }
  };

  async function api(path, options) {
    const opts = options || {};
    const headers = { 'Content-Type': 'application/json' };
    const t = token.get();
    if (t) headers.Authorization = 'Bearer ' + t;
    let res;
    try {
      res = await fetch(API_URL + path, { method: opts.method || 'GET', headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
    } catch (e) {
      const err = new Error('Сервер недоступний. Перевірте інтернет або спробуйте за хвилину.');
      err.network = true;
      throw err;
    }
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(json.error || `Помилка сервера (${res.status}).`);
      err.status = res.status;
      err.body = json;
      throw err;
    }
    return json;
  }

  const state = {
    user: null,
    saved: new Set(), viewed: [], apps: [], resume: {}, courses: {}, steps: [],
    search: {}, tracker: {}, savedList: {}
  };

  function loadUser(u, data) {
    const d = data || {};
    const demo = !!u.demo;
    state.user = u.email;
    const blankResume = Object.assign(
      Object.fromEntries(Object.keys(DEFAULT_RESUME).map((k) => [k, ''])),
      { first: u.first, last: u.last, email: u.email, expEnd: 'Дотепер', skills: [] });
    state.saved = new Set(d.saved || (demo ? [1, 2, 3, 4, 5, 6] : []));
    state.viewed = d.viewed || (demo ? [1, 2, 3, 4, 5, 6, 7] : []);
    state.apps = d.apps || (demo ? DEFAULT_APPS : []);
    state.resume = Object.assign({}, demo ? DEFAULT_RESUME : blankResume, d.resume || {});
    state.courses = d.courses || (demo ? { 1: 'progress', 2: 'new', 3: 'new' } : { 1: 'new', 2: 'new', 3: 'new' });
    state.steps = d.steps || (demo ? STEPS.map((s) => s[2]) : ['done', 'current', 'next', 'next', 'next']);
    state.search = { q: demo ? 'UI/UX дизайнер' : '', loc: 'all', salary: 'all', level: 'all', type: 'full', sort: 'relevance', page: 1 };
    state.tracker = { q: '', status: 'all', period: '30', order: 'new', page: 1 };
    state.savedList = { q: '', filter: 'all', sort: 'new', page: 1 };
  }
  function logout() {
    clearTimeout(saveTimer);
    token.clear();
    state.user = null;
    location.hash = '#/login';
  }

  // Changes are sent to the server shortly after the last edit (debounced)
  let saveTimer;
  const persist = () => {
    if (!state.user) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(syncNow, 400);
  };
  async function syncNow() {
    if (!state.user) return;
    try {
      await api('/api/me/data', {
        method: 'PUT',
        body: { saved: [...state.saved], viewed: state.viewed, apps: state.apps, resume: state.resume, courses: state.courses, steps: state.steps }
      });
    } catch (e) {
      if (e.status === 401) { logout(); toast('Сесія завершилась. Увійдіть знову.'); }
      else toast('Не вдалося зберегти зміни: ' + e.message);
    }
  }

  /* ---------- Helpers ---------- */
  const money = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const salary = (v) => `$${money(v.min)}–${money(v.max)}`;
  const statusChip = (s) => `<span class="chip ${STATUS[s] || 'blue'}">${esc(s)}</span>`;
  const isApplied = (vid) => state.apps.some((a) => a.vid === Number(vid));
  const opt = (value, label, current) => `<option value="${esc(value)}" ${value === current ? 'selected' : ''}>${esc(label)}</option>`;
  const profilePct = () => {
    const r = state.resume;
    const keys = ['first', 'last', 'email', 'phone', 'city', 'portfolio', 'role', 'about', 'expRole', 'school'];
    const filled = keys.filter((k) => String(r[k] || '').trim()).length;
    return Math.min(100, Math.floor(filled * 7 + Math.min(r.skills.length, 10) * 1.5));
  };

  // toast(message) or toast(message, { label: 'Скасувати', run: fn }) — action gives the user an "undo"
  let toastTimer;
  function toast(msg, action) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.toggle('has-action', !!action);
    if (action) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = action.label;
      btn.addEventListener('click', () => { el.classList.remove('show'); action.run(); });
      el.appendChild(btn);
    }
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), action ? 6000 : 2400);
  }

  function pager(total, page, perPage, action, flat) {
    const pages = Math.max(1, Math.ceil(total / perPage));
    if (pages === 1) return '';
    let html = `<div class="pager ${flat ? 'flat' : ''}">`;
    for (let p = 1; p <= pages; p++) {
      html += `<button data-act="${action}" data-page="${p}" class="${p === page ? 'on' : ''}">${p}</button>`;
    }
    html += `<button data-act="${action}" data-page="${page + 1}" class="next" ${page >= pages ? 'disabled' : ''}>Наступна${flat ? ' →' : ''}</button></div>`;
    return html;
  }

  /* ---------- Shared components ---------- */
  function vacancyCard(v, opts) {
    opts = opts || {};
    const on = state.saved.has(v.id);
    const applied = isApplied(v.id);
    const levelChip = v.level === 'Середній рівень' ? 'blue' : 'blue';
    return `
      <article class="card vac">
        <div class="vac-top">
          <div class="letter" aria-hidden="true">${esc(v.letter)}</div>
          <div><b>${esc(v.company)}</b><small>${esc(v.ago)}</small></div>
          <button class="save-btn ${on ? 'on' : ''}" data-act="save" data-id="${v.id}" aria-label="${on ? 'Прибрати зі збережених' : 'Зберегти'}" title="${on ? 'Прибрати зі збережених' : 'Зберегти'}">${icon('bookmark')}</button>
        </div>
        <h3><a href="#/vacancy/${v.id}">${esc(v.title)}</a></h3>
        <div class="loc">${esc(v.loc)}</div>
        <div class="chips"><span class="chip ${levelChip}">${esc(v.level)}</span><span class="chip green">Повна зайнятість</span></div>
        <div class="price"><b>${salary(v)} <span>/ міс.</span></b>${opts.noMatch ? '' : `<small>${v.match}% відповідності</small>`}</div>
        <div class="actions">
          ${opts.apply
            ? `<button class="btn btn-primary" data-act="apply" data-id="${v.id}" ${applied ? 'disabled' : ''}>${applied ? 'Відгук надіслано' : 'Відгукнутися'}</button><a class="link" href="#/vacancy/${v.id}">Детальніше</a>`
            : `<a class="btn btn-primary" href="#/vacancy/${v.id}">Детальніше</a>`}
        </div>
      </article>`;
  }

  const NAV = [
    { href: '#/', key: 'home', label: 'Головна', icon: 'home' },
    { href: '#/vacancies', key: 'vacancies', label: 'Вакансії', icon: 'briefcase' },
    { href: '#/resume', key: 'resume', label: 'Моє резюме', icon: 'file' },
    { href: '#/saved', key: 'saved', label: 'Збережені', icon: 'bookmark' },
    { href: '#/tracker', key: 'tracker', label: 'Трекер відгуків', icon: 'chart' },
    { href: '#/skills', key: 'skills', label: 'Рекомендації навичок', icon: 'pulse' }
  ];
  const M_TABS = [
    { href: '#/', key: 'home', label: 'Головна' },
    { href: '#/vacancies', key: 'vacancies', label: 'Вакансії' },
    { href: '#/resume', key: 'resume', label: 'Резюме' },
    { href: '#/saved', key: 'saved', label: 'Збережені' },
    { href: '#/tracker', key: 'tracker', label: 'Трекер' },
    { href: '#/skills', key: 'skills', label: 'Навички' }
  ];

  function shell(section, crumbs, body) {
    const pct = profilePct();
    const r = state.resume;
    const initial = esc((r.first || 'О').charAt(0));
    return `
      <a class="skip-link" href="#main" data-act="skip">Перейти до основного вмісту</a>
      <div class="layout">
        <aside class="sidebar" id="sidebar" aria-label="Бічна панель">
          <a class="logo" href="#/"><span class="logo-mark">${icon('logo')}</span>CareerFlow</a>
          <div class="nav-label">Особистий кабінет</div>
          <nav class="nav" aria-label="Основна навігація">
            ${NAV.map((n) => `<a href="${n.href}" class="${n.key === section ? 'active' : ''}" ${n.key === section ? 'aria-current="page"' : ''}>${icon(n.icon)}${n.label}</a>`).join('')}
          </nav>
          <div class="profile-card">
            <div class="row"><span>Ваш профіль</span><span>${pct}%</span></div>
            <div class="bar"><i style="width:${pct}%"></i></div>
            <p>Додайте портфоліо, щоб вас помітили роботодавці.</p>
            <a class="btn btn-primary btn-block" href="#/resume/edit">Доповнити профіль</a>
          </div>
          <div class="user">
            <div class="avatar">${initial}</div>
            <div><b>${esc(r.first)} ${esc(r.last)}</b><small>Шукаю роботу</small></div>
            <button class="icon-btn" data-act="logout" title="Вийти" aria-label="Вийти" style="margin-left:auto;width:32px;height:32px">${icon('logout')}</button>
          </div>
        </aside>
        <div class="backdrop" data-act="menu-close"></div>
        <div class="main">
          <header class="topbar">
            <div class="crumbs">${crumbs}</div>
            <form class="top-search" data-form="top-search" role="search">
              ${icon('search')}<input name="q" placeholder="Посада або ключове слово..." aria-label="Пошук вакансій"><span class="kbd">Ctrl K</span>
            </form>
            <button class="icon-btn" data-act="notify" aria-label="Сповіщення">${icon('bell')}<span class="dot"></span></button>
            <a class="avatar" href="#/resume" title="Профіль">${initial}</a>
          </header>
          <div class="m-header">
            <a class="logo" href="#/"><span class="logo-mark">${icon('logo')}</span>CareerFlow</a>
            <a class="avatar" href="#/resume" aria-label="Профіль">${initial}</a>
          </div>
          <nav class="m-tabs" aria-label="Мобільна навігація">
            ${M_TABS.map((t) => `<a href="${t.href}" class="${t.key === section ? 'on' : ''}" ${t.key === section ? 'aria-current="page"' : ''}>${t.label}</a>`).join('')}
            <button data-act="menu-open" aria-controls="sidebar" aria-expanded="false">Меню</button>
          </nav>
          <main class="content" id="main" tabindex="-1">${body}</main>
        </div>
      </div>`;
  }
  // crumb('Last') or crumb(['Parent', '#/href'], 'Last')
  const crumb = (...parts) => `<a href="#/">Особистий кабінет</a><span>/</span>` +
    parts.map((p, i) => i === parts.length - 1 ? `<b>${p}</b>` : `<a href="${p[1]}">${p[0]}</a><span>/</span>`).join('');

  function appsTable(rows, compact) {
    if (!rows.length) return `<div class="card empty"><b>Нічого не знайдено</b>Спробуйте змінити фільтри або пошуковий запит.</div>`;
    return `
      <div class="card table-wrap"><table class="table">
        <thead><tr><th>Вакансія та компанія</th><th class="hide-m">Дата відгуку</th><th class="hide-m">Статус</th>${compact ? '' : '<th class="hide-m">Останнє оновлення</th>'}<th><span class="sr-only">Дія</span></th></tr></thead>
        <tbody>
          ${rows.map((a) => `
            <tr data-act="open-app" data-id="${a.id}">
              <td><div class="who"><div class="letter sm" aria-hidden="true">${esc(a.letter)}</div><div><b>${a.vid
                ? `<a class="row-link" href="#/vacancy/${a.vid}">${esc(a.title)}</a>`
                : `<button type="button" class="row-link" data-act="open-app" data-id="${a.id}">${esc(a.title)}</button>`}</b><small>${esc(a.company)}</small><div class="m-status">${statusChip(a.status)}</div></div></div></td>
              <td class="hide-m">${esc(a.date)}</td>
              <td class="hide-m">${statusChip(a.status)}</td>
              ${compact ? '' : `<td class="hide-m">${esc(a.updated)}</td>`}
              <td class="arrow">${icon('right')}</td>
            </tr>`).join('')}
        </tbody>
      </table></div>`;
  }

  /* ---------- Pages ---------- */
  function pageHome() {
    const recs = [7, 2, 3].map(byId);
    const body = `
      <div class="page-head">
        <div><h1>Вітаємо, ${esc(state.resume.first)}!</h1><p>Ваша наступна можливість уже ближче. Зробімо крок до неї.</p></div>
        <span class="pill">${icon('calendar')}Останні 30 днів</span>
      </div>
      <div class="grid g3">
        <a class="card stat" href="#/vacancies"><div class="top">Переглянуті вакансії<span class="ico">${icon('eye')}</span></div><div class="bottom"><strong>${state.viewed.length}</strong><small>із ${VACANCIES.length} доступних</small></div></a>
        <a class="card stat" href="#/tracker"><div class="top">Надіслані відгуки<span class="ico">${icon('send')}</span></div><div class="bottom"><strong>${state.apps.length}</strong><small>${state.apps.filter((a) => a.status === 'Співбесіда').length} на співбесіді</small></div></a>
        <a class="card stat" href="#/saved"><div class="top">Збережені вакансії<span class="ico">${icon('bookmark')}</span></div><div class="bottom"><strong>${state.saved.size}</strong><small>${[...state.saved].filter((id) => !isApplied(id)).length} без відгуку</small></div></a>
      </div>
      <div class="section-head"><h2>Рекомендовані вакансії <span class="count">3</span></h2><a class="link" href="#/vacancies">Усі вакансії</a></div>
      <div class="grid g3">${recs.map((v) => vacancyCard(v, { apply: true, noMatch: true })).join('')}</div>
      <div class="section-head"><h2>Остання активність</h2><a class="link" href="#/tracker">Трекер відгуків</a></div>
      ${appsTable(state.apps.slice(0, 3), true)}`;
    return shell('home', crumb('Головна'), body);
  }

  function filterVacancies() {
    const s = state.search;
    const words = s.q.toLowerCase().split(/[\s,]+/).filter((w) => w.length > 1).map((w) => w.slice(0, 5));
    const list = VACANCIES.filter((v) => {
      const hay = (v.title + ' ' + v.company).toLowerCase();
      if (words.length && !words.some((w) => hay.includes(w))) return false;
      if (s.loc === 'remote' && !v.loc.includes('Віддалено')) return false;
      if ((s.loc === 'kyiv' || s.loc === 'lviv') && v.city !== s.loc) return false;
      if (s.salary === 'lt1000' && v.min >= 1000) return false;
      if (s.salary === 'gte1000' && v.min < 1000) return false;
      if (s.level !== 'all' && v.level !== s.level) return false;
      return true;
    });
    if (s.sort === 'relevance') list.sort((a, b) => b.match - a.match);
    if (s.sort === 'salary') list.sort((a, b) => b.max - a.max);
    if (s.sort === 'new') list.sort((a, b) => a.order - b.order);
    return list;
  }

  function pageVacancies() {
    const s = state.search;
    const list = filterVacancies();
    const per = 6;
    const pages = Math.max(1, Math.ceil(list.length / per));
    if (s.page > pages) s.page = pages;
    const shown = list.slice((s.page - 1) * per, s.page * per);
    const body = `
      <div class="page-head">
        <div><h1>Пошук вакансій</h1><p>Знайдіть можливість, що відповідає вашим навичкам і цілям.</p></div>
        <a class="btn btn-outline" href="#/saved">Збережені вакансії</a>
      </div>
      <form class="searchbar" data-form="search">
        <div class="input-icon">${icon('search')}<input class="input" name="q" value="${esc(s.q)}" placeholder="Посада, компанія або навичка" aria-label="Пошук"></div>
        <button class="btn btn-primary" type="submit" style="height:42px">Знайти вакансії</button>
      </form>
      <div class="filters">
        <div class="field"><label for="f-loc">Локація</label><select id="f-loc" class="input" data-filter="loc">
          ${opt('all', 'Усі міста · Віддалено', s.loc)}${opt('remote', 'Лише віддалено', s.loc)}${opt('kyiv', 'Київ', s.loc)}${opt('lviv', 'Львів', s.loc)}</select></div>
        <div class="field"><label for="f-sal">Зарплата, $ / міс.</label><select id="f-sal" class="input" data-filter="salary">
          ${opt('all', 'Від 600 до 2 500', s.salary)}${opt('lt1000', 'До 1 000', s.salary)}${opt('gte1000', 'Від 1 000', s.salary)}</select></div>
        <div class="field"><label for="f-lvl">Досвід роботи</label><select id="f-lvl" class="input" data-filter="level">
          ${opt('all', 'Без досвіду · До 1 року', s.level)}${opt('Стажування', 'Стажування', s.level)}${opt('Початковий рівень', 'Початковий рівень', s.level)}${opt('Середній рівень', 'Середній рівень', s.level)}</select></div>
        <div class="field"><label for="f-type">Тип зайнятості</label><select id="f-type" class="input" data-filter="type">
          ${opt('full', 'Повна зайнятість', s.type)}${opt('any', 'Будь-який', s.type)}</select></div>
      </div>
      <div class="results-head">
        <h2>Знайдено вакансій <span class="count">${list.length}</span></h2>
        <label class="sort">Сортувати за: <select class="input" data-filter="sort">
          ${opt('relevance', 'Відповідністю', s.sort)}${opt('new', 'Датою', s.sort)}${opt('salary', 'Зарплатою', s.sort)}</select></label>
      </div>
      ${shown.length
        ? `<div class="grid g3">${shown.map((v) => vacancyCard(v)).join('')}</div>`
        : `<div class="card empty"><b>Вакансій не знайдено</b>Спробуйте інший запит або <button class="link" data-act="reset-search">скиньте фільтри</button>.</div>`}
      <div class="list-foot"><span>Показано ${shown.length} із ${list.length} вакансій</span>${pager(list.length, s.page, per, 'search-page')}</div>`;
    return shell('vacancies', crumb('Вакансії'), body);
  }

  function pageVacancy(id) {
    const v = byId(id);
    if (!v) return pageNotFound();
    if (!state.viewed.includes(v.id)) { state.viewed.push(v.id); persist(); }
    const applied = isApplied(v.id);
    const on = state.saved.has(v.id);
    const body = `
      <div class="page-head">
        <div><h1>Деталі вакансії</h1><p>Дізнайтеся більше про команду та вашу майбутню роль.</p></div>
        <a class="btn btn-outline" href="#/vacancies">${icon('left')}До пошуку вакансій</a>
      </div>
      <section class="card soft hero">
        <div class="letter lg" aria-hidden="true">${esc(v.letter)}</div>
        <div>
          <h2 class="hero-title">${esc(v.title)}</h2>
          <div class="meta"><b>${esc(v.company)}</b>Опубліковано ${esc(v.ago)}</div>
          <div class="chips"><span class="chip blue">${esc(v.loc)}</span><span class="chip green">Повна зайнятість</span><span class="chip blue">${esc(v.level)}</span></div>
        </div>
        <div class="salary"><b>${salary(v)}</b><small>на місяць · до податків</small></div>
      </section>
      <div class="split">
        <section class="card card-pad prose">
          <h3>Про вакансію</h3>
          <p>Шукаємо дизайнера, який допоможе створювати зручні цифрові продукти. Ви працюватимете з досвідченою командою над вебсервісами та мобільними застосунками для українських і міжнародних клієнтів.</p>
          <h3>Ваші обов'язки</h3>
          <ul><li>Створювати макети та інтерактивні прототипи у Figma.</li><li>Проєктувати користувацькі сценарії та адаптивні інтерфейси.</li><li>Брати участь у дослідженнях і тестуванні з користувачами.</li><li>Співпрацювати з розробниками та підтримувати дизайн-систему.</li></ul>
          <h3>Що очікуємо від вас</h3>
          <ul><li>До 1 року досвіду або портфоліо з 2–3 навчальними проєктами.</li><li>Впевнене володіння Figma, компонентами та Auto Layout.</li><li>Розуміння типографіки, композиції та основ UX-досліджень.</li><li>Англійська від рівня B1 та готовність навчатися.</li></ul>
          <h3>Ключові навички</h3>
          <div class="chips">${['Figma', 'Auto Layout', 'Прототипування', 'UX-дослідження', 'Дизайн-системи'].map((s) => `<span class="chip blue">${s}</span>`).join('')}</div>
        </section>
        <aside class="stack">
          <div class="card card-pad">
            <button class="btn btn-primary btn-block" data-act="apply" data-id="${v.id}" ${applied ? 'disabled' : ''}>${applied ? 'Відгук надіслано' : 'Відгукнутися'}</button>
            <button class="btn btn-outline btn-block" style="margin-top:10px" data-act="save" data-id="${v.id}">${on ? 'Прибрати зі збережених' : 'Зберегти вакансію'}</button>
            <a class="btn btn-outline btn-block" style="margin-top:10px" href="#/match/${v.id}">Аналіз відповідності</a>
            <p class="muted small" style="margin-top:12px;line-height:1.5">Перевірте, як ваші навички відповідають вимогам цієї вакансії.</p>
          </div>
          <div class="card card-pad side-card"><h3>Що пропонуємо</h3>
            <ul><li>Гнучкий графік і віддалена робота</li><li>Менторство від провідного дизайнера</li><li>Оплата навчання та курсів англійської</li><li>20 днів оплачуваної відпустки</li></ul></div>
          <div class="card card-pad side-card"><h3>Про ${esc(v.company)}</h3>
            <p>${esc(v.about)}</p>
            <p class="small" style="margin:12px 0;color:var(--text)">${esc(v.size)} &nbsp;·&nbsp; ${esc(v.hq)}</p>
            <a class="link" href="https://${esc(v.site)}" target="_blank" rel="noopener">${esc(v.site)} ${icon('external')}</a></div>
        </aside>
      </div>
      <div class="footer-note"><span>CareerFlow — ваш наступний кар'єрний крок починається тут.</span></div>`;
    return shell('vacancies', crumb(['Вакансії', '#/vacancies'], 'Деталі вакансії'), body);
  }

  function ring(pct) {
    const r = 52, c = 2 * Math.PI * r;
    return `<div class="ring"><svg viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="${r}" fill="none" stroke="#e5e9f1" stroke-width="8"/>
      <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--primary)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(c * pct / 100).toFixed(1)} ${c.toFixed(1)}"/>
    </svg><div class="lbl"><b>${pct}%</b><small>відповідність</small></div></div>`;
  }

  function pageMatch(id) {
    const v = byId(id);
    if (!v) return pageNotFound();
    const applied = isApplied(v.id);
    const level = v.match >= 80 ? ['green', 'Висока відповідність'] : ['orange', 'Середня відповідність'];
    const bar = (label, val, orange) => `<div class="skill-row"><div class="row"><span>${label}</span><b class="${orange ? 'orange' : ''}">${val}%</b></div><div class="bar ${orange ? 'orange' : 'light'}"><i style="width:${val}%"></i></div></div>`;
    const body = `
      <div class="page-head">
        <div><h1>Аналіз відповідності</h1><p>Ваші сильні сторони та наступні кроки до бажаної роботи.</p></div>
        <a class="btn btn-outline" href="#/vacancy/${v.id}">${icon('left')}До вакансії</a>
      </div>
      <section class="card soft match-hero">
        ${ring(v.match)}
        <div>
          <span class="chip ${level[0]}">${level[1]}</span>
          <h2>${esc(v.title)}</h2>
          <div class="muted">${esc(v.company)} · ${esc(v.loc)} · ${salary(v)}</div>
          <p style="margin-top:10px">Ваш профіль відповідає 6 із 8 ключових вимог вакансії.</p>
        </div>
        <div class="match-cta">
          <button class="btn btn-primary btn-block" data-act="apply" data-id="${v.id}" ${applied ? 'disabled' : ''}>${applied ? 'Відгук надіслано' : 'Відгукнутися'}</button>
          <p>Ви вже готові спробувати. Розвивайте навички паралельно з пошуком.</p>
        </div>
      </section>
      <div class="grid g2" style="margin-top:20px">
        <section class="card card-pad">
          <div class="card-title"><h3>Навички, що збігаються</h3><span class="chip green">6 із 8</span></div>
          ${bar('Figma та Auto Layout', 95)}${bar('Прототипування', 90)}${bar('Візуальний дизайн', 90)}
          <div class="chips"><span class="chip green">Типографіка</span><span class="chip green">Адаптивний дизайн</span><span class="chip green">Англійська B1</span></div>
        </section>
        <section class="card card-pad">
          <div class="card-title"><h3>Навички для розвитку</h3><span class="chip orange">2 навички</span></div>
          ${bar('UX-дослідження', 45, true)}${bar('Дизайн-системи', 60, true)}
          <div class="tip">${icon('bulb')}<span>Бракує практичних прикладів у портфоліо. Додайте кейси, щоб підтвердити ці навички.</span></div>
        </section>
      </div>
      <div class="section-head"><h2>Ваш план розвитку</h2><a class="link" href="#/skills">Усі рекомендації →</a></div>
      <div class="grid g3">
        <div class="card plan-card"><div class="top"><span class="chip blue">Пріоритет: високий</span>2 тижні</div><h3>Поглибте UX-дослідження</h3><p>Проведіть 3 інтерв'ю та опишіть висновки в одному кейсі портфоліо.</p><a class="link" href="#/skills">Переглянути матеріали →</a></div>
        <div class="card plan-card"><div class="top"><span class="chip blue">Практичне завдання</span>1 тиждень</div><h3>Попрактикуйте дизайн-системи</h3><p>Створіть бібліотеку компонентів у Figma з варіантами та змінними.</p><a class="link" href="#/skills">До плану розвитку →</a></div>
        <div class="card plan-card"><div class="top"><span class="chip blue">Кар'єрна порада</span>3–5 днів</div><h3>Підсильте портфоліо</h3><p>Додайте адаптивний кейс із поясненням рішень і результатами тестів.</p><a class="link" href="#/resume/edit">Оновити портфоліо →</a></div>
      </div>
      <div class="footer-note"><span>Оцінку сформовано на основі вашого резюме та вимог вакансії. Остаточне рішення ухвалює роботодавець.</span></div>`;
    return shell('vacancies', crumb(['Вакансії', '#/vacancies'], 'Аналіз відповідності'), body);
  }

  function pageTracker() {
    const t = state.tracker;
    const q = t.q.trim().toLowerCase();
    const rows = state.apps.filter((a) =>
      (t.status === 'all' || a.status === t.status) &&
      (!q || (a.title + ' ' + a.company).toLowerCase().includes(q)) &&
      (t.period === 'all' || a.ts >= 20261005))
      .sort((a, b) => t.order === 'old' ? a.ts - b.ts : b.ts - a.ts);
    const per = 8;
    const pages = Math.max(1, Math.ceil(rows.length / per));
    if (t.page > pages) t.page = pages;
    const shown = rows.slice((t.page - 1) * per, t.page * per);
    const next = state.apps.find((a) => a.status === 'Співбесіда');
    const body = `
      <div class="page-head">
        <div><h1>Трекер відгуків</h1><p>Усі ваші відгуки та наступні кроки — в одному місці.</p></div>
        <a class="btn btn-primary" href="#/vacancies">Знайти вакансії</a>
      </div>
      <div class="grid g5">
        ${Object.keys(STATUS).map((k) => `<button class="card kpi ${t.status === k ? 'active' : ''}" data-act="kpi" data-status="${k}" aria-pressed="${t.status === k}">
          <div class="top">${k}<i class="chip ${STATUS[k]}" style="padding:0"></i></div><strong>${state.apps.filter((a) => a.status === k).length}</strong></button>`).join('')}
      </div>
      <div class="toolbar">
        <div class="input-icon">${icon('search')}<input class="input" data-tracker="q" value="${esc(t.q)}" placeholder="Пошук за компанією або посадою..." aria-label="Пошук відгуків"></div>
        <select class="input" data-tracker="status" aria-label="Статус">${opt('all', 'Усі статуси', t.status)}${Object.keys(STATUS).map((k) => opt(k, k, t.status)).join('')}</select>
        <select class="input" data-tracker="period" aria-label="Період">${opt('30', 'Останні 30 днів', t.period)}${opt('all', 'Увесь час', t.period)}</select>
        <button class="btn btn-outline" data-act="tracker-order">${t.order === 'old' ? 'Спочатку старі' : 'Спочатку нові'}</button>
      </div>
      ${appsTable(shown)}
      <div class="list-foot"><span>Показано ${shown.length} із ${rows.length} відгуків</span>${pager(rows.length, t.page, per, 'tracker-page', true)}</div>
      <div class="footer-note">${next ? `<span>Наступна співбесіда: ${esc(next.company)} · ${esc(next.updated)}</span><a href="#/tracker" data-act="open-app" data-id="${next.id}">Переглянути відгук →</a>` : ''}</div>`;
    return shell('tracker', crumb('Трекер відгуків'), body);
  }

  function pageResume() {
    const r = state.resume;
    const pct = profilePct();
    const body = `
      <div class="page-head">
        <div><h1>Моє резюме</h1><p>Ваш професійний досвід — у зручному форматі.</p></div>
        <div class="head-actions"><button class="btn btn-outline" data-act="pdf">Завантажити PDF</button><a class="btn btn-primary" href="#/resume/edit">Редагувати</a></div>
      </div>
      <div class="tabs"><a class="on" href="#/resume">Перегляд</a><span>/</span><a href="#/resume/edit">Редагування</a></div>
      <div class="split">
        <div class="stack">
          <section class="card card-pad">
            <div class="resume-name">${esc(r.first)} ${esc(r.last)}</div>
            ${r.role ? `<div class="resume-role">${esc(r.role)}</div>` : `<p class="muted small" style="margin:10px 0">Бажану посаду ще не вказано. <a class="link" href="#/resume/edit">Заповнити резюме</a></p>`}
            ${r.city ? `<div class="muted small">${esc(r.city)}</div>` : ''}
            <div class="lines" style="margin:14px 0">${[r.email, r.phone, r.portfolio].filter(Boolean).map(esc).join('<br>')}</div>
            <div class="block-title">Про мене</div>
            <p class="lines">${r.about ? esc(r.about) : '<span class="muted">Розкажіть коротко про себе в режимі редагування.</span>'}</p>
          </section>
          <section class="card card-pad">
            <div class="block-title">Досвід роботи</div>
            ${r.expRole || r.expCompany ? `
            <div class="lines"><b style="color:var(--text);font-weight:500">${[r.expRole, r.expCompany].filter(Boolean).map(esc).join(' · ')}</b>${r.expStart ? `<br><span class="muted">${esc(r.expStart)} — ${esc((r.expEnd || 'дотепер').toLowerCase())}</span>` : ''}</div>
            <div class="lines" style="margin-top:8px">${esc(r.expText).split('\n').filter(Boolean).map((l) => '• ' + l).join('<br>')}</div>`
            : '<p class="lines muted">Досвід ще не додано. Навчальні проєкти теж рахуються.</p>'}
          </section>
          <section class="card card-pad">
            <div class="block-title">Освіта</div>
            <div class="lines">${esc(r.school)}<br><span class="muted">Бакалавр · ${esc(r.spec)} · ${esc(r.period)}</span></div>
          </section>
          <section class="card card-pad">
            <div class="block-title">Професійні навички</div>
            <div class="chips">${r.skills.map((s) => `<span class="chip blue">${esc(s)}</span>`).join('')}</div>
          </section>
        </div>
        <aside class="stack">
          <div class="card card-pad">
            <div class="block-title">Резюме заповнене на ${pct}%</div>
            <div class="bar"><i style="width:${pct}%"></i></div>
            <p class="muted small" style="margin:12px 0 14px;line-height:1.5">Додайте кейс у портфоліо, щоб показати навички на практиці.</p>
            <a class="btn btn-primary btn-block" href="#/resume/edit">Доповнити резюме</a>
          </div>
          <div class="card card-pad">
            <div class="block-title">Видимість резюме</div>
            <span class="chip blue">Відкрите для роботодавців</span>
            <p class="muted small" style="margin:12px 0 14px;line-height:1.6">Зміни зберігаються автоматично<br>Мова резюме: українська</p>
            <a class="btn btn-outline btn-block" href="#/resume/edit">Налаштувати профіль</a>
          </div>
        </aside>
      </div>
      <div class="footer-note"><span>CareerFlow — ваш наступний кар'єрний крок починається тут.</span></div>`;
    return shell('resume', crumb('Моє резюме'), body);
  }

  function pageResumeEdit() {
    const r = state.resume;
    const f = (name, label, full, type) => `<div class="field ${full ? 'full' : ''}"><label for="r-${name}">${label}</label>
      ${type === 'area' ? `<textarea class="input" id="r-${name}" name="${name}">${esc(r[name])}</textarea>` : `<input class="input" id="r-${name}" name="${name}" value="${esc(r[name])}" ${type ? `type="${type}"` : ''}>`}</div>`;
    const pct = profilePct();
    const body = `
      <form data-form="resume">
        <div class="page-head">
          <div><h1>Моє резюме</h1><p>Оновіть досвід і навички для наступного кар'єрного кроку.</p></div>
          <div class="head-actions"><a class="btn btn-outline" href="#/resume">Переглянути</a><button class="btn btn-primary" type="submit">Зберегти зміни</button></div>
        </div>
        <div class="tabs"><a href="#/resume">Перегляд</a><span>/</span><a class="on" href="#/resume/edit">Редагування</a></div>
        <div class="split">
          <div class="stack">
            <section class="card card-pad"><div class="block-title">Контактні дані</div><div class="form-grid">
              ${f('first', "Ім'я")}${f('last', 'Прізвище')}${f('email', 'Електронна пошта', false, 'email')}${f('phone', 'Телефон', false, 'tel')}
              ${f('city', 'Місто')}${f('portfolio', 'Портфоліо')}${f('role', 'Бажана посада', true)}${f('about', 'Про себе', true, 'area')}
            </div></section>
            <section class="card card-pad"><div class="block-title">Досвід роботи</div><div class="form-grid">
              ${f('expRole', 'Посада')}${f('expCompany', 'Компанія')}${f('expStart', 'Початок')}${f('expEnd', 'Завершення')}${f('expText', 'Досягнення (кожне з нового рядка)', true, 'area')}
            </div><button type="button" class="btn btn-outline btn-sm" style="margin-top:14px" data-act="soon">+ Додати досвід</button></section>
            <section class="card card-pad"><div class="block-title">Освіта</div><div class="form-grid">
              ${f('school', 'Навчальний заклад', true)}${f('spec', 'Спеціальність')}${f('period', 'Період')}
            </div><button type="button" class="btn btn-outline btn-sm" style="margin-top:14px" data-act="soon">+ Додати освіту</button></section>
            <section class="card card-pad"><div class="block-title">Професійні навички</div>
              <div class="chips">${r.skills.map((s, i) => `<button type="button" class="chip blue removable" data-act="rm-skill" data-i="${i}" aria-label="Видалити навичку ${esc(s)}">${esc(s)} <span aria-hidden="true">×</span></button>`).join('')}</div>
              <div class="skill-add"><input class="input" id="skill-input" placeholder="Нова навичка" aria-label="Нова навичка"><button type="button" class="btn btn-outline btn-sm" data-act="add-skill">+ Додати</button></div>
            </section>
          </div>
          <aside class="stack">
            <div class="card card-pad">
              <div class="block-title">Покажіть свої сильні сторони</div>
              <p class="muted small" style="line-height:1.55">Опишіть 2–3 результати роботи. Додайте посилання на портфоліо та навички, які важливі для бажаної посади.</p>
              <div class="bar"><i style="width:${pct}%"></i></div>
              <p class="small" style="color:var(--primary);font-weight:600;margin-top:10px">Готовність резюме · ${pct}%</p>
              <p class="muted small" id="dirty" style="margin-top:6px">Змін немає</p>
            </div>
          </aside>
        </div>
      </form>`;
    return shell('resume', crumb('Моє резюме'), body);
  }

  function pageSaved() {
    const s = state.savedList;
    const q = s.q.trim().toLowerCase();
    const list = VACANCIES.filter((v) => state.saved.has(v.id) &&
      (!q || (v.title + ' ' + v.company).toLowerCase().includes(q)) &&
      (s.filter === 'all' || (s.filter === 'remote' ? v.loc.includes('Віддалено') : !isApplied(v.id))))
      .sort((a, b) => s.sort === 'salary' ? b.max - a.max : a.order - b.order);
    const per = 6;
    const pages = Math.max(1, Math.ceil(list.length / per));
    if (s.page > pages) s.page = pages;
    const shown = list.slice((s.page - 1) * per, s.page * per);
    const body = `
      <div class="page-head">
        <div><h1>Збережені вакансії</h1><p>Повертайтеся до можливостей, які вас зацікавили.</p></div>
        <a class="btn btn-outline" href="#/vacancies">До пошуку вакансій</a>
      </div>
      <div class="toolbar" style="margin-top:0">
        <div class="input-icon">${icon('search')}<input class="input" data-saved="q" value="${esc(s.q)}" placeholder="Пошук за посадою або компанією..." aria-label="Пошук у збережених"></div>
        <select class="input" data-saved="filter" aria-label="Фільтр">${opt('all', 'Усі вакансії', s.filter)}${opt('remote', 'Віддалено', s.filter)}${opt('notapplied', 'Без відгуку', s.filter)}</select>
        <select class="input" data-saved="sort" aria-label="Сортування">${opt('new', 'Спочатку нові', s.sort)}${opt('salary', 'За зарплатою', s.sort)}</select>
      </div>
      <div class="results-head" style="margin-top:8px"><h2>Збережено вакансій <span class="count">${state.saved.size}</span></h2></div>
      ${shown.length
        ? `<div class="grid g3">${shown.map((v) => `<div>${vacancyCard(v)}<div class="vac-remove"><button class="link" data-act="save" data-id="${v.id}">Видалити зі збережених</button></div></div>`).join('')}</div>`
        : `<div class="card empty"><b>${state.saved.size ? 'Нічого не знайдено' : 'Список порожній'}</b>${state.saved.size ? 'Змініть пошуковий запит.' : 'Натисніть на закладку на картці вакансії, щоб зберегти її.'}<div style="margin-top:14px"><a class="btn btn-primary" href="#/vacancies">Знайти вакансії</a></div></div>`}
      <div class="list-foot"><span>Показано ${shown.length} із ${list.length} збережених вакансій</span>${pager(list.length, s.page, per, 'saved-page', true)}</div>
      <div class="card soft card-pad" style="margin-top:22px"><div class="block-title" style="margin-bottom:6px">Ваш список завжди під рукою</div><p class="muted small">Зберігайте цікаві пропозиції, порівнюйте умови та відгукуйтеся, коли будете готові.</p></div>
      <div class="footer-note"><span>CareerFlow — ваш наступний кар'єрний крок починається тут.</span></div>`;
    return shell('saved', crumb('Збережені вакансії'), body);
  }

  function pageSkills() {
    const steps = state.steps;
    const doneCount = steps.filter((s) => s === 'done').length;
    const inProgress = Object.values(state.courses).filter((c) => c === 'progress').length;
    const body = `
      <div class="page-head">
        <div><h1>Рекомендації навичок</h1><p>Розвивайте навички, які наближають вас до бажаної роботи.</p></div>
        <a class="btn btn-outline" href="#/resume/edit">Оновити ціль</a>
      </div>
      <section class="card soft goal">
        <div class="eyebrow">Ваша кар'єрна ціль</div>
        <h2>${esc(state.resume.role || 'Оберіть бажану посаду в резюме')}</h2>
        <p class="muted">Рекомендації на основі вашого резюме та аналізу відповідності вакансії Creative Studio.</p>
        <div class="row">
          <div><b>План розвитку · ${doneCount} із 5 завдань виконано</b><div class="bar"><i style="width:${doneCount * 20}%"></i></div></div>
          <button class="btn btn-primary" data-act="continue">Продовжити навчання</button>
        </div>
      </section>
      <div class="grid g3" style="margin-top:18px">
        <div class="card big-num"><b>2</b><span>Навички для розвитку</span></div>
        <div class="card big-num"><b>${inProgress}</b><span>${inProgress === 1 ? 'Курс' : 'Курси'} у процесі</span></div>
        <div class="card big-num"><b>3 год</b><span>Навчання цього тижня</span></div>
      </div>
      <div class="section-head"><h2>На чому зосередитися</h2></div>
      <div class="grid g2">
        <div class="card card-pad focus"><span class="tag-label orange">Високий пріоритет</span><h3>UX-дослідження</h3><p>Проводьте інтерв'ю та перевіряйте гіпотези на реальних користувачах.</p><div class="bar orange"><i style="width:45%"></i></div><span class="muted small">Поточний рівень · 45%</span></div>
        <div class="card card-pad focus"><span class="tag-label orange">Практичне завдання</span><h3>Дизайн-системи</h3><p>Поглибте роботу з компонентами, варіантами та змінними у Figma.</p><div class="bar orange"><i style="width:60%"></i></div><span class="muted small">Поточний рівень · 60%</span></div>
      </div>
      <div class="section-head"><h2>Рекомендовані курси</h2></div>
      <div class="grid g3">
        ${COURSES.map((c) => {
          const st = state.courses[c.id];
          const label = st === 'progress' ? `2 із ${c.lessons} уроків · 25%` : 'Ще не розпочато';
          const btn = st === 'progress'
            ? `<button class="btn btn-primary btn-block" data-act="course" data-id="${c.id}">Продовжити курс</button>`
            : `<button class="btn btn-outline btn-block" data-act="course" data-id="${c.id}">${c.id === 3 ? 'Переглянути курс' : 'Почати навчання'}</button>`;
          return `<div class="card course"><span class="tag-label blue">${c.tag}</span><h3>${c.title}</h3><span class="muted">${c.meta}</span><div class="state">${label}</div>${btn}</div>`;
        }).join('')}
      </div>
      <div class="section-head"><h2>Ваш план розвитку</h2></div>
      <section class="card card-pad">
        <div class="block-title">5 кроків до сильнішого профілю</div>
        <div class="steps">
          ${STEPS.map((s, i) => {
            const st = steps[i];
            const label = st === 'done' ? 'Виконано' : st === 'current' ? 'У процесі · тиждень 1' : `Далі · тиждень ${Math.max(2, i - 1)}`;
            return `<button class="step ${st === 'current' ? 'current' : ''}" data-act="step" data-i="${i}" title="Натисніть, щоб змінити статус">
              <div><b>0${i + 1}&nbsp; ${s[0]}</b><small>${s[1]}</small></div><span class="st ${st === 'done' ? 'done' : ''}">${label}</span></button>`;
          }).join('')}
        </div>
      </section>
      <div class="footer-note"><span>Рекомендації можуть змінюватися разом із вашими кар'єрними цілями.</span></div>`;
    return shell('skills', crumb('Рекомендації навичок'), body);
  }

  function authPromo(title) {
    return `
      <section class="promo">
        <div class="eyebrow" style="color:var(--primary)">Ваш кар'єрний простір</div>
        <h1>${title}</h1>
        <p>Знаходьте роботу, розвивайте навички та впевнено рухайтеся до своєї мети.</p>
        <ol><li><span>01</span>Вакансії, що відповідають вашим навичкам</li><li><span>02</span>Резюме та всі відгуки в одному місці</li><li><span>03</span>Персональний план професійного розвитку</li></ol>
        ${vacancyCard(byId(1)).replace('<h3>', '<h2 class="vac-title">').replace('</h3>', '</h2>')}
      </section>`;
  }
  function authShell(switchLink, promo, form) {
    return `
      <div class="auth">
        <header class="auth-top"><a class="logo" href="#/login"><span class="logo-mark">${icon('logo')}</span>CareerFlow</a>${switchLink}</header>
        <main class="auth-body" id="main" tabindex="-1">${promo}<div class="auth-form">${form}</div></main>
        <footer class="auth-foot">© 2026 CareerFlow<br>Умови використання · Конфіденційність · Допомога</footer>
      </div>`;
  }
  const passField = (id, label, ph, autocomplete) => `<div class="field"><label for="${id}">${label}</label><div class="pass">
    <input class="input" id="${id}" name="${id}" type="password" placeholder="${ph}" autocomplete="${autocomplete}">
    <button type="button" class="link" data-act="toggle-pass" data-for="${id}" aria-controls="${id}" aria-pressed="false">Показати</button></div></div>`;

  function pageLogin() {
    return authShell(`<a class="btn btn-outline btn-sm" href="#/register">Реєстрація</a>`, authPromo('Ваша наступна можливість — ближче.'), `
      <h2>Раді бачити вас знову</h2>
      <p>Увійдіть, щоб продовжити свій кар'єрний шлях.</p>
      <form data-form="login" novalidate>
        <div class="field"><label for="email">Електронна пошта</label><input class="input" id="email" name="email" type="email" placeholder="name@email.com" autocomplete="email"></div>
        ${passField('password', 'Пароль', 'Введіть пароль', 'current-password')}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;gap:10px;flex-wrap:wrap">
          <label class="check"><input type="checkbox" name="remember" checked> Запам'ятати мене</label><button type="button" class="link" data-act="soon">Забули пароль?</button></div>
        <div class="error" id="form-error" role="alert" aria-live="assertive"></div>
        <button class="btn btn-primary btn-block" type="submit">Увійти</button>
      </form>
      <div class="or">Ще не маєте акаунта?</div>
      <a class="btn btn-outline btn-block" href="#/register">Створити акаунт</a>
      <div class="info-box"><b>Безпечний доступ до вашої кар'єри</b><p>Особисту інформацію можна змінити в налаштуваннях профілю.</p></div>`);
  }

  function pageRegister() {
    return authShell(`<a class="btn btn-outline btn-sm" href="#/login">Увійти</a>`, authPromo("Новий етап кар'єри починається тут."), `
      <h2>Створіть акаунт</h2>
      <p>Приєднуйтеся до CareerFlow та зробіть перший крок до нової роботи.</p>
      <form data-form="register" novalidate>
        <div class="form-grid">
          <div class="field"><label for="first">Ім'я</label><input class="input" id="first" name="first" placeholder="Введіть ім'я" autocomplete="given-name"></div>
          <div class="field"><label for="last">Прізвище</label><input class="input" id="last" name="last" placeholder="Введіть прізвище" autocomplete="family-name"></div>
        </div>
        <div class="field" style="margin-top:14px"><label for="email">Електронна пошта</label><input class="input" id="email" name="email" type="email" placeholder="Введіть email" autocomplete="email"></div>
        ${passField('password', 'Пароль', 'Введіть пароль', 'new-password')}
        <p class="hint">Щонайменше 8 символів, великі літери та цифри.</p>
        ${passField('password2', 'Підтвердження пароля', 'Повторіть пароль', 'new-password')}
        <label class="check" style="margin-bottom:16px"><input type="checkbox" name="terms"> Я погоджуюся з Умовами використання та Політикою конфіденційності.</label>
        <div class="error" id="form-error" role="alert" aria-live="assertive"></div>
        <button class="btn btn-primary btn-block" type="submit">Створити акаунт</button>
      </form>
      <div class="or">Уже маєте акаунт?</div>
      <a class="btn btn-outline btn-block" href="#/login">Увійти до акаунта</a>
      <div class="info-box"><b>Ваші дані під вашим контролем</b><p>Особисту інформацію можна змінити в налаштуваннях профілю.</p></div>`);
  }

  function pageVerify() {
    const p = pending.get();
    return authShell(`<a class="btn btn-outline btn-sm" href="#/login">Увійти</a>`, authPromo('Залишився один крок.'), `
      <h2>Підтвердіть пошту</h2>
      <p>Ми надіслали 6-значний код на <b style="color:var(--text)">${esc(p ? p.email : '')}</b>. Введіть його, щоб активувати акаунт.</p>
      <form data-form="verify" novalidate>
        <div class="field"><label for="code">Код підтвердження</label>
          <input class="input code-input" id="code" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" autofocus></div>
        <div class="error" id="form-error" role="alert" aria-live="assertive"></div>
        <button class="btn btn-primary btn-block" type="submit">Підтвердити</button>
      </form>
      <div class="or">Не отримали лист? Перевірте папку «Спам».</div>
      <button class="btn btn-outline btn-block" id="resend-btn" data-act="resend">Надіслати код ще раз</button>
      <div style="text-align:center;margin-top:14px"><a class="link" href="#/register" data-act="change-email">Змінити електронну пошту</a></div>
      <div class="info-box"><b>Навіщо це потрібно?</b><p>Підтвердження пошти захищає ваш акаунт і дозволяє відновити доступ.</p></div>`);
  }

  function screenMessage(title, text, action) {
    return `<div class="auth"><header class="auth-top"><span class="logo"><span class="logo-mark">${icon('logo')}</span>CareerFlow</span></header>
      <div class="empty" style="margin:auto;max-width:420px"><b>${title}</b>${text}${action ? `<div style="margin-top:16px">${action}</div>` : ''}</div></div>`;
  }

  function pageNotFound() {
    return shell('', crumb('Сторінку не знайдено'), `<div class="card empty"><b>Сторінку не знайдено</b>Можливо, її було переміщено.<div style="margin-top:14px"><a class="btn btn-primary" href="#/">На головну</a></div></div>`);
  }

  /* ---------- Router ---------- */
  const app = document.getElementById('app');
  const TITLES = { '': 'Головна', vacancies: 'Пошук вакансій', vacancy: 'Деталі вакансії', match: 'Аналіз відповідності', tracker: 'Трекер відгуків', resume: 'Моє резюме', saved: 'Збережені', skills: 'Рекомендації навичок', login: 'Вхід', register: 'Реєстрація', verify: 'Підтвердження пошти' };
  const currentPage = () => (location.hash.replace(/^#\/?/, '') || '').split('/');

  function route() {
    const [page, arg] = currentPage();
    switch (page) {
      case '': return pageHome();
      case 'vacancies': return pageVacancies();
      case 'vacancy': return pageVacancy(arg);
      case 'match': return pageMatch(arg);
      case 'tracker': return pageTracker();
      case 'resume': return arg === 'edit' ? pageResumeEdit() : pageResume();
      case 'saved': return pageSaved();
      case 'skills': return pageSkills();
      case 'login': return pageLogin();
      case 'register': return pageRegister();
      case 'verify': return pageVerify();
      default: return pageNotFound();
    }
  }

  function render(keepScroll) {
    // Route guard: private pages need a session, auth pages are for guests only
    if (!ready) return;
    const page = currentPage()[0];
    const isAuthPage = ['login', 'register', 'verify'].includes(page);
    if (!state.user && !isAuthPage) { location.replace('#/login'); return; }
    if (state.user && isAuthPage) { location.replace('#/'); return; }
    if (page === 'verify' && !pending.get()) { location.replace('#/register'); return; }
    clearInterval(countdownTimer);
    const y = window.scrollY;
    const active = document.activeElement;
    const focusSel = active && active.dataset && (active.dataset.tracker ? `[data-tracker="${active.dataset.tracker}"]` : active.dataset.saved ? `[data-saved="${active.dataset.saved}"]` : null);
    const caret = focusSel ? active.selectionStart : null;
    document.body.classList.remove('menu-open');
    app.innerHTML = route();
    document.title = `CareerFlow — ${TITLES[currentPage()[0]] || 'Особистий кабінет'}`;
    window.scrollTo(0, keepScroll ? y : 0);
    if (!keepScroll && !focusSel) { const h = app.querySelector('main h1, .auth-form h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    if (focusSel) {
      const el = app.querySelector(focusSel);
      if (el) { el.focus(); try { el.setSelectionRange(caret, caret); } catch (e) { /* select */ } }
    }
    const mtab = app.querySelector('.m-tabs .on');
    if (mtab) mtab.parentNode.scrollLeft = mtab.offsetLeft - 12;
  }

  window.addEventListener('hashchange', () => render(false));

  /* ---------- Actions ---------- */
  function apply(id) {
    const v = byId(id);
    if (!v || isApplied(v.id)) return;
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const months = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
    state.apps.unshift({
      id: Date.now(), vid: v.id, title: v.title, company: v.company, letter: v.letter,
      date: `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`,
      ts: now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate(),
      status: 'Надіслано', updated: `Сьогодні, ${pad(now.getHours())}:${pad(now.getMinutes())}`
    });
    persist();
    toast(`Відгук на «${v.title}» надіслано`);
    render(true);
  }

  function collectResume() {
    const form = app.querySelector('[data-form="resume"]');
    if (!form) return;
    new FormData(form).forEach((val, key) => { state.resume[key] = String(val).trim(); });
  }
  function markDirty() { const d = document.getElementById('dirty'); if (d) d.textContent = 'Є незбережені зміни'; }
  function addSkill() {
    const input = document.getElementById('skill-input');
    const val = input.value.trim();
    if (!val) { input.focus(); return; }
    if (state.resume.skills.some((s) => s.toLowerCase() === val.toLowerCase())) { toast('Така навичка вже є'); return; }
    collectResume();
    state.resume.skills.push(val);
    render(true); markDirty();
    const ni = document.getElementById('skill-input'); if (ni) ni.focus();
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    const id = el.dataset.id;
    switch (act) {
      case 'save': {
        const n = Number(id);
        if (state.saved.has(n)) {
          state.saved.delete(n);
          toast('Вакансію прибрано зі збережених', { label: 'Скасувати', run: () => { state.saved.add(n); persist(); render(true); } });
        } else { state.saved.add(n); toast('Вакансію збережено'); }
        persist(); render(true); break;
      }
      case 'apply': apply(id); break;
      case 'open-app': {
        e.preventDefault();
        const a = state.apps.find((x) => String(x.id) === String(id));
        if (a && a.vid) location.hash = `#/vacancy/${a.vid}`;
        else if (a) toast(`${a.company}: статус «${a.status}», оновлено ${a.updated}`);
        break;
      }
      case 'search-page': state.search.page = Number(el.dataset.page); render(false); break;
      case 'tracker-page': state.tracker.page = Number(el.dataset.page); render(true); break;
      case 'saved-page': state.savedList.page = Number(el.dataset.page); render(true); break;
      case 'reset-search': Object.assign(state.search, { q: '', loc: 'all', salary: 'all', level: 'all', page: 1 }); render(true); break;
      case 'kpi': state.tracker.status = state.tracker.status === el.dataset.status ? 'all' : el.dataset.status; state.tracker.page = 1; render(true); break;
      case 'tracker-order': state.tracker.order = state.tracker.order === 'old' ? 'new' : 'old'; render(true); break;
      case 'menu-open': document.body.classList.add('menu-open'); el.setAttribute('aria-expanded', 'true'); { const first = document.querySelector('.sidebar .nav a'); if (first) first.focus(); } break;
      case 'menu-close': document.body.classList.remove('menu-open'); { const b = document.querySelector('[data-act="menu-open"]'); if (b) { b.setAttribute('aria-expanded', 'false'); b.focus(); } } break;
      case 'skip': e.preventDefault(); { const m = document.getElementById('main'); if (m) m.focus(); } break;
      case 'notify': toast('Нове: Ajax Systems запросили вас на співбесіду'); break;
      case 'pdf': window.print(); break;
      case 'logout': logout(); toast('Ви вийшли з акаунта'); break;
      case 'soon': toast('Ця функція з’явиться незабаром'); break;
      case 'continue': toast('Відкриваємо урок «Як провести інтерв’ю з користувачем»'); break;
      case 'toggle-pass': {
        const input = document.getElementById(el.dataset.for);
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        el.textContent = show ? 'Сховати' : 'Показати';
        el.setAttribute('aria-pressed', String(show));
        break;
      }
      case 'add-skill': addSkill(); break;
      case 'rm-skill':
        collectResume();
        state.resume.skills.splice(Number(el.dataset.i), 1);
        render(true); markDirty(); break;
      case 'course': {
        const was = state.courses[id];
        state.courses[id] = 'progress';
        persist();
        toast(was === 'progress' ? 'Відкриваємо наступний урок…' : 'Курс додано до навчання');
        render(true); break;
      }
      case 'step': {
        const i = Number(el.dataset.i);
        const cur = state.steps[i];
        state.steps[i] = cur === 'done' ? 'next' : cur === 'current' ? 'done' : 'current';
        persist(); render(true); break;
      }
      default: break;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.id === 'skill-input' && e.key === 'Enter') { e.preventDefault(); addSkill(); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      const s = app.querySelector('.top-search input');
      if (s && s.offsetParent) { e.preventDefault(); s.focus(); }
    }
    if (e.key === 'Escape') document.body.classList.remove('menu-open');
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.tracker === 'q') { state.tracker.q = t.value; state.tracker.page = 1; render(true); }
    if (t.dataset.saved === 'q') { state.savedList.q = t.value; state.savedList.page = 1; render(true); }
    if (t.closest('[data-form="resume"]')) markDirty();
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.filter) { state.search[t.dataset.filter] = t.value; state.search.page = 1; render(true); }
    if (t.dataset.tracker && t.dataset.tracker !== 'q') { state.tracker[t.dataset.tracker] = t.value; state.tracker.page = 1; render(true); }
    if (t.dataset.saved && t.dataset.saved !== 'q') { state.savedList[t.dataset.saved] = t.value; state.savedList.page = 1; render(true); }
  });

  const EMAIL_RE = /^\S+@\S+\.\S+$/;
  document.addEventListener('submit', (e) => {
    const form = e.target;
    const kind = form.dataset.form;
    if (!kind) return;
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const err = form.querySelector('#form-error');
    const fail = (msg) => { if (err) { err.textContent = msg; err.classList.add('show'); } };

    if (kind === 'search' || kind === 'top-search') {
      state.search.q = (data.q || '').trim();
      state.search.page = 1;
      if (location.hash !== '#/vacancies') location.hash = '#/vacancies'; else render(true);
    } else if (kind === 'resume') {
      collectResume();
      persist();
      toast('Зміни в резюме збережено');
      location.hash = '#/resume';
    } else if (kind === 'login' || kind === 'register' || kind === 'verify') {
      const btn = form.querySelector('[type="submit"]');
      const label = btn.textContent;
      btn.disabled = true;
      // Render free instances sleep when idle; the first request can take up to a minute
      const slow = setTimeout(() => { if (btn.isConnected) btn.textContent = 'Підключаємося до сервера…'; }, 3000);
      handleAuth(kind, data, fail)
        .catch((err) => fail(err.message))
        .finally(() => { clearTimeout(slow); if (btn.isConnected) { btn.disabled = false; btn.textContent = label; } });
    }
  });

  // Moves to the "enter code" screen
  function goVerify(res) {
    pending.set(res.email, res.resendIn);
    if (res.devCode) toast(`Локальний режим: код ${res.devCode}`);
    if (location.hash === '#/verify') render(false); else location.hash = '#/verify';
  }

  function signedIn(res, remember, message) {
    token.set(res.token, remember);
    pending.clear();
    loadUser(res.user, res.data);
    toast(message);
  }

  async function handleAuth(kind, data, fail) {
    const email = (data.email || '').trim().toLowerCase();
    if (kind === 'login') {
      if (!EMAIL_RE.test(email)) return fail('Введіть коректну електронну пошту.');
      if (!data.password) return fail('Введіть пароль.');
      try {
        const res = await api('/api/auth/login', { method: 'POST', body: { email, password: data.password, remember: !!data.remember } });
        signedIn(res, !!data.remember, `Вітаємо, ${res.user.first}!`);
        location.hash = '#/';
      } catch (err) {
        if (err.body && err.body.needsVerification) { toast(err.message); return goVerify(err.body); }
        throw err;
      }
      return;
    }
    if (kind === 'verify') {
      const p = pending.get();
      const code = String(data.code || '').replace(/\D/g, '');
      if (code.length !== 6) return fail('Введіть 6 цифр із листа.');
      const res = await api('/api/auth/verify', { method: 'POST', body: { email: p && p.email, code } });
      signedIn(res, true, 'Пошту підтверджено. Ласкаво просимо!');
      persist();
      location.hash = '#/resume/edit';
      return;
    }
    if (!(data.first || '').trim() || !(data.last || '').trim()) return fail("Вкажіть ім'я та прізвище.");
    if (!EMAIL_RE.test(email)) return fail('Введіть коректну електронну пошту.');
    if (!/^(?=.*[A-ZА-ЯІЇЄҐ])(?=.*\d).{8,}$/.test(data.password || '')) return fail('Пароль: щонайменше 8 символів, велика літера та цифра.');
    if (data.password !== data.password2) return fail('Паролі не збігаються.');
    if (!data.terms) return fail('Потрібно погодитися з умовами використання.');
    const res = await api('/api/auth/register', { method: 'POST', body: { first: data.first, last: data.last, email, password: data.password } });
    toast('Код підтвердження надіслано на пошту');
    goVerify(res);
  }

  // "Resend code" button with a countdown
  let countdownTimer;
  function startCountdown() {
    clearInterval(countdownTimer);
    const tick = () => {
      const btn = document.getElementById('resend-btn');
      const p = pending.get();
      if (!btn || !p) return clearInterval(countdownTimer);
      const left = Math.ceil((p.resendAt - Date.now()) / 1000);
      btn.disabled = left > 0;
      btn.textContent = left > 0 ? `Надіслати код ще раз (${left} с)` : 'Надіслати код ще раз';
      if (left <= 0) clearInterval(countdownTimer);
    };
    tick();
    countdownTimer = setInterval(tick, 1000);
  }
  async function resendCode(btn) {
    const p = pending.get();
    if (!p) return;
    btn.disabled = true;
    try {
      const res = await api('/api/auth/resend', { method: 'POST', body: { email: p.email } });
      pending.set(p.email, res.resendIn);
      toast(res.devCode ? `Локальний режим: код ${res.devCode}` : 'Новий код надіслано на пошту');
    } catch (err) {
      if (err.body && err.body.resendIn) pending.set(p.email, err.body.resendIn);
      toast(err.message);
    }
    startCountdown();
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act="resend"], [data-act="change-email"]');
    if (!el) return;
    if (el.dataset.act === 'resend') resendCode(el);
    else pending.clear();
  });
  window.addEventListener('hashchange', () => { if (currentPage()[0] === 'verify') startCountdown(); });

  /* ---------- Start: restore the session from the server ---------- */
  let ready = false;
  (async function init() {
    const t = token.get();
    if (t) {
      app.innerHTML = screenMessage('Завантаження…', 'Підключаємося до сервера. Перше підключення може тривати до хвилини.');
      try {
        const res = await api('/api/me');
        loadUser(res.user, res.data);
      } catch (err) {
        if (err.status === 401) token.clear();
        else {
          app.innerHTML = screenMessage('Сервер недоступний', esc(err.message), '<button class="btn btn-primary" onclick="location.reload()">Спробувати ще раз</button>');
          return;
        }
      }
    }
    ready = true;
    render(false);
    if (currentPage()[0] === 'verify') startCountdown();
  })();
})();
