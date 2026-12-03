/* =========================================================
   Zeth — Rayyan Al'dini portfolio
   script.js

   1. Helpers
   2. White / Black edition
   3. Command palette (Ctrl K)
   4. Moving grid spotlight
   5. Case study screen switcher
   6. Log table labels (for the phone layout)
   7. Copy phone number
   ========================================================= */

(function () {
  'use strict';

  /* ---------- 1. Helpers ---------- */

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const PHONE = '+962790130603';

  const escapeHTML = (text) =>
    text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const toast = $('#toast');
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 1800);
  }


  /* ---------- 2. White / Black edition ---------- */

  const editionButtons = $$('.edition button');
  const themeColor = $('meta[name="theme-color"]');

  function setEdition(value) {
    root.dataset.ed = value;
    try { localStorage.setItem('ed', value); } catch (e) { /* storage blocked: ignore */ }

    editionButtons.forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.v === value));
    if (themeColor) themeColor.content = value === 'black' ? '#0e0e10' : '#ede5d8';
  }

  function toggleEdition() {
    setEdition(root.dataset.ed === 'black' ? 'white' : 'black');
    showToast(root.dataset.ed === 'black' ? 'Black edition' : 'White edition');
  }

  setEdition(root.dataset.ed === 'black' ? 'black' : 'white');
  editionButtons.forEach((btn) => btn.addEventListener('click', () => setEdition(btn.dataset.v)));


  /* ---------- 3. Command palette (Ctrl K) ---------- */

  // Icons drawn as SVG paths (24 × 24)
  const ICONS = {
    home:  '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    zeth:  '<path d="M6 6h12L6 18h12"/>',
    grid:  '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    bag:   '<path d="M6 8h12l-1 12H7z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    sofa:  '<path d="M4 12V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M3 12h18v5H3zM5 17v2M19 17v2"/>',
    user:  '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-5 8-5s6.5 1 8 5"/>',
    list:  '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    mail:  '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    out:   '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    copy:  '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    moon:  '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',
    pause: '<path d="M9 5v14M15 5v14"/>'
  };

  // Everything the palette can do.
  // href = jump to a section, url = open a site, action = run something
  const COMMANDS = [
    { group: 'Navigate', title: 'Home',               desc: 'Back to the top',                 icon: 'home',  href: '#top' },
    { group: 'Navigate', title: 'Zeth',               desc: 'My company',                      icon: 'zeth',  href: '#zeth' },
    { group: 'Navigate', title: 'Selected work',      desc: 'Whooplo and Arts Plans',          icon: 'grid',  href: '#now' },
    { group: 'Navigate', title: 'Whooplo',            desc: 'Case study with screenshots',     icon: 'bag',   href: '#whooplo' },
    { group: 'Navigate', title: 'Arts Plans',         desc: 'Interior studio website',         icon: 'sofa',  href: '#artsplans' },
    { group: 'Navigate', title: 'Who I am',           desc: 'About me and what I study',       icon: 'user',  href: '#about' },
    { group: 'Navigate', title: 'How Zeth builds',    desc: 'Principles',                      icon: 'list',  href: '#principles' },
    { group: 'Navigate', title: 'Operating history',  desc: 'The log',                         icon: 'clock', href: '#log' },
    { group: 'Navigate', title: 'Contact',            desc: 'WhatsApp, GitHub',                icon: 'mail',  href: '#contact' },

    { group: 'Links', title: 'whooplo.com', desc: 'Open the store',        icon: 'out', url: 'https://www.whooplo.com' },
    { group: 'Links', title: 'Arts Plans',  desc: 'art-plan.netlify.app',  icon: 'out', url: 'https://art-plan.netlify.app/#home' },
    { group: 'Links', title: 'GitHub',      desc: 'github.com/rayyandini', icon: 'out', url: 'https://github.com/rayyandini' },
    { group: 'Links', title: 'WhatsApp',    desc: '+962 79 013 0603',      icon: 'out', url: 'https://wa.me/962790130603' },

    { group: 'Actions', title: 'Switch edition',        desc: 'White ↔ Black',     icon: 'moon',  action: 'edition' },
    { group: 'Actions', title: 'Copy my number',        desc: PHONE,               icon: 'copy',  action: 'copy' },
    { group: 'Actions', title: 'Pause / play the grid', desc: 'Background motion', icon: 'pause', action: 'grid' }
  ];

  const palette = $('#palette');
  const input = $('#paletteInput');
  const listEl = $('#paletteList');
  let results = [];
  let selected = 0;

  const icon = (name) =>
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    ICONS[name] + '</svg>';

  function renderPalette() {
    const query = input.value.trim().toLowerCase();
    results = COMMANDS.filter((c) => !query || (c.title + ' ' + c.desc + ' ' + c.group).toLowerCase().includes(query));
    if (selected >= results.length) selected = 0;

    if (!results.length) {
      listEl.innerHTML = '<div class="palette__empty">Nothing matches “' + escapeHTML(input.value) + '”.</div>';
      return;
    }

    let html = '';
    let lastGroup = '';

    results.forEach((cmd, i) => {
      if (cmd.group !== lastGroup) {
        lastGroup = cmd.group;
        html += '<div class="palette__group">' + cmd.group.toUpperCase() + '</div>';
      }
      const tag = cmd.url ? 'a' : 'button';
      const attrs = cmd.url ? ' href="' + cmd.url + '" target="_blank" rel="noopener"' : ' type="button"';
      html +=
        '<' + tag + attrs + ' class="item' + (i === selected ? ' is-selected' : '') + '" data-index="' + i + '">' +
          '<span class="item__icon">' + icon(cmd.icon) + '</span>' +
          '<span class="item__text">' + escapeHTML(cmd.title) + '<small>' + escapeHTML(cmd.desc) + '</small></span>' +
          '<span class="item__go">' + (cmd.url ? 'open ↗' : '↵') + '</span>' +
        '</' + tag + '>';
    });

    listEl.innerHTML = html;
    const current = $('.is-selected', listEl);
    if (current) current.scrollIntoView({ block: 'nearest' });
  }

  function openPalette() {
    palette.classList.add('is-open');
    input.value = '';
    selected = 0;
    renderPalette();
    setTimeout(() => input.focus(), 10);
  }

  function closePalette() {
    palette.classList.remove('is-open');
  }

  const isOpen = () => palette.classList.contains('is-open');

  function runCommand(index) {
    const cmd = results[index];
    if (!cmd) return;

    if (cmd.url) {
      const link = $('[data-index="' + index + '"]', listEl);
      closePalette();
      if (link) link.click();
      return;
    }

    closePalette();

    if (cmd.href) {
      const target = cmd.href === '#top' ? document.body : $(cmd.href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd.action === 'copy') {
      copyNumber();
    } else if (cmd.action === 'edition') {
      toggleEdition();
    } else if (cmd.action === 'grid') {
      document.body.classList.toggle('paused');
      showToast(document.body.classList.contains('paused') ? 'Grid paused' : 'Grid moving');
    }
  }

  document.addEventListener('keydown', (e) => {
    // Ctrl K / Cmd K opens and closes the palette
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      isOpen() ? closePalette() : openPalette();
      return;
    }
    if (!isOpen()) return;

    const count = Math.max(results.length, 1);
    if (e.key === 'Escape') {
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      selected = (selected + 1) % count;
      renderPalette();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selected = (selected - 1 + count) % count;
      renderPalette();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(selected);
    }
  });

  input.addEventListener('input', () => {
    selected = 0;
    renderPalette();
  });

  listEl.addEventListener('click', (e) => {
    const item = e.target.closest('.item');
    if (!item) return;
    const index = Number(item.dataset.index);
    if (results[index] && results[index].url) {
      closePalette(); // let the link open normally
      return;
    }
    e.preventDefault();
    runCommand(index);
  });

  listEl.addEventListener('mousemove', (e) => {
    const item = e.target.closest('.item');
    if (!item || Number(item.dataset.index) === selected) return;
    selected = Number(item.dataset.index);
    $$('.item', listEl).forEach((el) => el.classList.toggle('is-selected', el === item));
  });

  palette.addEventListener('click', (e) => {
    if (e.target === palette) closePalette();
  });

  $('#openPalette').addEventListener('click', openPalette);


  /* ---------- 4. Moving grid spotlight ---------- */

  const hotGrid = $('.grid--hot');

  window.addEventListener('pointermove', (e) => {
    hotGrid.style.setProperty('--mx', e.clientX + 'px');
    hotGrid.style.setProperty('--my', e.clientY + 'px');
  }, { passive: true });


  /* ---------- 5. Case study screen switcher ---------- */

  $$('.case').forEach((caseEl) => {
    const browserShots = $$('.browser img', caseEl);
    const phoneShots = $$('.phone img', caseEl);
    const tabs = $$('.tabs button', caseEl);
    let current = 0;
    let timer;

    function show(n) {
      current = (n + browserShots.length) % browserShots.length;
      browserShots.forEach((img, i) => img.classList.toggle('is-on', i === current));
      phoneShots.forEach((img, i) => img.classList.toggle('is-on', i === current % phoneShots.length));
      tabs.forEach((tab, i) => tab.setAttribute('aria-selected', i === current));
    }

    // auto-advance every 4.5s until the visitor picks a tab
    timer = setInterval(() => show(current + 1), 4500);

    tabs.forEach((tab, i) => tab.addEventListener('click', () => {
      clearInterval(timer);
      show(i);
    }));

    // swipe on the browser frame (phones and tablets)
    let startX = null;
    const media = $('.show', caseEl);
    media.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    media.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) {
        clearInterval(timer);
        show(current + (dx < 0 ? 1 : -1));
      }
      startX = null;
    });
  });


  /* ---------- 6. Log table labels (for the phone layout) ---------- */

  $$('table.log').forEach((table) => {
    const headers = [...table.rows[0].cells].map((cell) => cell.textContent);
    [...table.tBodies[0].rows].forEach((row) => {
      [...row.cells].forEach((cell, i) => { cell.dataset.label = headers[i] || ''; });
    });
  });


  /* ---------- 7. Copy phone number ---------- */

  function copyNumber() {
    try {
      navigator.clipboard.writeText(PHONE).then(
        () => showToast('Copied ' + PHONE),
        () => showToast(PHONE)
      );
    } catch (e) {
      showToast(PHONE);
    }
  }

  $('#copyNumber').addEventListener('click', copyNumber);
})();
