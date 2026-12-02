/* AgentPayTrace navigation shell. Presentation only: no API calls or storage. */
(() => {
  'use strict';

  const page = location.pathname.split('/').pop() || 'home.html';
  // The isolated observer must never acquire workspace navigation or runtime APIs.
  if (page === 'research-observer.html' || page === 'home.html') return;

  const glyphs = {
    experiment: '<path d="M8 3v5l-4 9a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3l-4-9V3M7 3h10M7 13h10"/>',
    tasks: '<rect x="4" y="4" width="16" height="17" rx="3"/><path d="M9 4V2h6v2M8 10h8M8 15h5"/>',
    peers: '<circle cx="6" cy="7" r="3"/><circle cx="18" cy="17" r="3"/><path d="M11 5h7v6m0-6-4 4M13 19H6v-6m0 6 4-4"/>',
    services: '<path d="m3 8 9-5 9 5-9 5-9-5Zm0 0v9l9 5 9-5V8M12 13v9M7 5.8l9 5"/>',
    budget: '<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/><path d="M8 12h8M12 8v8"/>',
    research: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M7 11l2-3 2 4 2-3"/>',
    testnet: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
    sdk: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 20"/>',
    model: '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M10 10h4v4h-4z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name]}</svg>`;
  const groups = [
    { title: '实验工作台', items: [
      ['index.html', '/index.html#experiment', '运行实验', 'experiment'],
      ['tasks.html', '/tasks.html', '任务与 Agent', 'tasks'],
      ['scenarios.html', '/scenarios.html', '双 Agent 交易', 'peers'],
      ['services.html', '/services.html', '服务购买', 'services'],
      ['budget.html', '/budget.html', '预算与授权', 'budget'],
    ] },
    { title: '研究与扩展', items: [
      ['research.html', '/research.html', '支付隐私研究', 'research'],
      ['testnet.html', '/testnet.html', '公开测试网', 'testnet'],
      ['bnb-sdk.html', '/bnb-sdk.html', 'BNB SDK 实验室', 'sdk'],
      ['local-model.html', '/local-model.html', '本地模型', 'model'],
    ] },
  ];

  function mount() {
    const body = document.body;
    body.classList.add('apt-workspace');
    const isHome = page === 'index.html';
    const slug = page.replace(/\.html$/, '');
    body.classList.add(`apt-page-${slug}`);
    const main = document.querySelector('main');
    if (main) main.classList.add('apt-main');

    let sidebar = document.querySelector('aside.sidebar, body > aside, .app-shell > aside');
    if (!isHome) {
      body.classList.add('apt-secondary');
      if (!sidebar) {
        sidebar = document.createElement('aside');
        body.prepend(sidebar);
      }
      sidebar.classList.add('apt-sidebar');
      sidebar.setAttribute('aria-label', '实验平台导航');
      sidebar.innerHTML = `<a class="apt-brand" href="/" aria-label="AgentPayTrace 实验工作台"><span class="apt-brand-mark"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M8 23V9h16v14H8Zm0-14 8 7 8-7m-8 7v11" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="8" cy="9" r="3" fill="currentColor"/><circle cx="24" cy="9" r="3" fill="currentColor"/><circle cx="16" cy="26" r="3" fill="currentColor"/></svg></span><span class="apt-brand-copy">AgentPayTrace<small>WEB3 AGENT LAB</small></span></a>` +
        `<nav class="apt-navigation" aria-label="主导航">${groups.map(group => `<div class="apt-nav-group"><p class="apt-nav-label">${group.title}</p>${group.items.map(([id, href, label, glyph]) => `<a class="apt-nav-link${page === id ? ' active' : ''}" href="${href}"${page === id ? ' aria-current="page"' : ''}>${icon(glyph)}<span>${label}</span>${page === id ? '<span class="apt-nav-current" aria-hidden="true"></span>' : ''}</a>`).join('')}</div>`).join('')}</nav>` +
        '<div class="apt-sidebar-note"><span class="apt-sidebar-kicker">FROM ACTION TO EVIDENCE</span><p>可观察 · 可干预 · 可复现</p><small>以真实执行记录连接任务与链上结果</small></div><div class="apt-sidebar-version"><span>Web3 Agent Lab</span><span>V0.19.0</span></div>';
      // Research has a functional header outside main; keep it in place.
      for (const header of document.querySelectorAll('body > header, main > header')) header.classList.add('apt-page-header');
    }
    if (!sidebar) return;
    sidebar.id ||= 'apt-workspace-navigation';

    // Home retains its existing tab buttons, IDs, connection status and listeners.
    const mobileBar = document.createElement('div');
    mobileBar.className = 'apt-mobile-bar';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'apt-menu-toggle';
    toggle.setAttribute('aria-controls', sidebar.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '打开平台导航');
    toggle.innerHTML = icon('menu');
    const mobileBrand = document.createElement('a');
    mobileBrand.href = '/';
    mobileBrand.className = 'apt-mobile-brand';
    mobileBrand.textContent = 'AgentPayTrace';
    const mobileVersion = document.createElement('span');
    mobileVersion.className = 'apt-mobile-version';
    mobileVersion.textContent = 'V0.19.0';
    mobileBar.append(toggle, mobileBrand, mobileVersion);
    body.prepend(mobileBar);

    const backdrop = document.createElement('button');
    backdrop.type = 'button';
    backdrop.className = 'apt-nav-backdrop';
    backdrop.tabIndex = -1;
    backdrop.setAttribute('aria-label', '关闭平台导航');
    backdrop.hidden = true;
    body.append(backdrop);

    const desktop = window.matchMedia('(min-width: 761px)');
    const setOpen = open => {
      body.classList.toggle('apt-nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '关闭平台导航' : '打开平台导航');
      backdrop.hidden = !open;
      // A collapsed off-canvas menu must not keep invisible links in tab order.
      sidebar.inert = !desktop.matches && !open;
    };
    toggle.addEventListener('click', () => setOpen(!body.classList.contains('apt-nav-open')));
    backdrop.addEventListener('click', () => { setOpen(false); toggle.focus(); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && body.classList.contains('apt-nav-open')) { setOpen(false); toggle.focus(); }
    });
    sidebar.addEventListener('click', event => {
      if (event.target.closest('a, [data-tab]')) setOpen(false);
    });
    desktop.addEventListener('change', () => setOpen(false));
    setOpen(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
