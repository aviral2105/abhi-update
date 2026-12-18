function setLang(lang) {
  document.documentElement.lang = lang;
  try { localStorage.setItem('cmk-lang', lang); } catch {}
  document.querySelectorAll('[data-hi][data-en]').forEach((el) => {
    el.textContent = el.dataset[lang] || el.dataset.en;
  });
  document.querySelectorAll('[data-lang-label]').forEach((el) => {
    el.textContent = lang === 'hi' ? 'English' : 'हिन्दी';
  });
  const search = document.querySelector('[data-article-search]');
  if (search) {
    search.placeholder = search.dataset[lang === 'hi' ? 'placeholderHi' : 'placeholderEn'];
    search.setAttribute('aria-label', lang === 'hi' ? 'लेख खोजें' : 'Search articles');
  }
  updateThemeControl();
  updateMenuControl();
}

function updateThemeControl() {
  const button = document.querySelector('[data-theme-toggle]');
  if (!button) return;
  const dark = document.documentElement.dataset.theme === 'dark';
  const lang = document.documentElement.lang;
  const label = dark
    ? (lang === 'hi' ? 'लाइट मोड' : 'Light mode')
    : (lang === 'hi' ? 'डार्क मोड' : 'Dark mode');
  button.setAttribute('aria-pressed', String(dark));
  button.setAttribute('aria-label', lang === 'hi' ? `${label} पर जाएं` : `Switch to ${label.toLowerCase()}`);
  button.querySelector('[data-theme-label]').textContent = label;
  button.querySelector('[data-theme-icon]').textContent = dark ? '☀' : '☾';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0a1422' : '#147d70');
}

function updateMenuControl() {
  const nav = document.querySelector('header nav');
  const button = document.querySelector('.menu-toggle');
  if (!nav || !button) return;
  const open = nav.classList.contains('open');
  const lang = document.documentElement.lang;
  button.textContent = open ? (lang === 'hi' ? '× बंद करें' : '× Close') : (lang === 'hi' ? 'मेनू' : 'Menu');
  button.setAttribute('aria-label', open
    ? (lang === 'hi' ? 'नेविगेशन बंद करें' : 'Close navigation')
    : (lang === 'hi' ? 'नेविगेशन खोलें' : 'Open navigation'));
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('pakki-jankari-theme', theme); } catch {}
  updateThemeControl();
}

document.addEventListener('DOMContentLoaded', () => {
  let saved = 'hi';
  try { saved = localStorage.getItem('cmk-lang') || 'hi'; } catch {}
  setLang(saved);

  document.querySelectorAll('[data-lang-toggle]').forEach((button) => {
    button.addEventListener('click', () => setLang(document.documentElement.lang === 'hi' ? 'en' : 'hi'));
  });
  document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  const nav = document.querySelector('header nav');
  const toggle = document.querySelector('.menu-toggle');
  if (nav && toggle) {
    nav.id ||= 'main-navigation';
    toggle.setAttribute('aria-controls', nav.id);
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      updateMenuControl();
    });
  }

  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  document.body.prepend(progress);
  const backTop = document.createElement('button');
  backTop.className = 'back-top';
  backTop.type = 'button';
  backTop.setAttribute('aria-label', 'Back to top');
  backTop.textContent = '↑';
  document.body.append(backTop);
  const updateScrollUI = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    backTop.classList.toggle('visible', scrollY > 450);
  };
  addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
  backTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  const search = document.querySelector('[data-article-search]');
  const items = [...document.querySelectorAll('.article-link[data-category]')];
  const chips = [...document.querySelectorAll('[data-filter]')];
  let category = 'all';
  const filter = () => {
    const query = (search?.value || '').toLowerCase().trim();
    items.forEach((item) => {
      item.hidden = !((category === 'all' || item.dataset.category === category)
        && item.textContent.toLowerCase().includes(query));
    });
    const empty = document.querySelector('[data-no-results]');
    if (empty) empty.hidden = items.some((item) => !item.hidden);
  };
  chips.forEach((chip) => chip.addEventListener('click', () => {
    category = chip.dataset.filter;
    chips.forEach((item) => item.classList.toggle('active', item === chip));
    filter();
  }));
  search?.addEventListener('input', filter);

  document.querySelectorAll('.faq details').forEach((item) => item.addEventListener('toggle', () => {
    if (item.open) document.querySelectorAll('.faq details[open]').forEach((other) => {
      if (other !== item) other.open = false;
    });
  }));
});