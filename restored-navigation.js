const routeMotion = matchMedia('(prefers-reduced-motion: reduce)');
let updateNavigation;
let updateSectionLinks;

function bannerArt(key, sizes, {eager = false, className = ''} = {}) {
  const storefront = key === 'storefront';
  const base = 'images/web/' + (storefront ? 'salon-front' : (key.startsWith('gallery-') ? 'hero-' : 'bridal-') + key) + '-';
  const widths = storefront ? [640,1200,1920] : [600,900,1800];
  const width = widths.at(-1);
  const height = storefront ? 819 : 600;
  const srcset = widths.map(size => base + size + '.webp ' + size + 'w').join(', ');
  return '<img' + (className ? ' class="' + className + '"' : '') + ' src="' + base + width + '.webp" srcset="' + srcset + '" sizes="' + sizes +
    '" width="' + width + '" height="' + height + '" alt="" decoding="async" ' +
    (eager ? 'fetchpriority="high"' : 'loading="lazy"') + '>';
}

function heroWords(title) {
  return title.split(' ').map((word, index) =>
    '<span style="--word-index:' + index + '">' + word + '</span>'
  ).join(' ');
}

function activateRestoredHomepage() {
  initializeFirstVisit();
  initializeSpotlight();
  initializePromoMarquee();
  document.querySelectorAll('[data-carousel]').forEach(initializeHomeCarousel);
  initializeSalonViewer();
  initializeFeedback();
}

function initializeRestoredNavigation() {
  const header = document.getElementById('hd');
  const footer = document.getElementById('site-footer');
  const cookies = document.getElementById('ck');
  const sectionControl = document.getElementById('section-control');
  const button = sectionControl.querySelector('button');
  const menu = sectionControl.querySelector('nav');
  const progress = sectionControl.querySelector('.page-scroller-ring span');
  const line = document.querySelector('.page-progress-line');
  let lastY = 0;
  let travel = 0;
  let request = 0;
  let sections = [];
  let links = [];

  function setOpen(open) {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }

  function placeSectionControl() {
    const viewport = window.visualViewport;
    const viewportTop = viewport?.offsetTop ?? 0;
    const viewportBottom = viewportTop + (viewport?.height ?? innerHeight);
    const bottomEdge = cookies.classList.contains('on')
      ? Math.min(viewportBottom, cookies.getBoundingClientRect().top)
      : viewportBottom;
    sectionControl.style.setProperty('--section-control-clearance', Math.max(0, innerHeight - bottomEdge + 12) + 'px');
  }

  function fitSectionMenu() {
    const headerBottom = header.getBoundingClientRect().bottom;
    const safeHeaderBottom = header.hasAttribute('data-nav-hidden')
      ? headerBottom : Math.max(headerBottom, header.offsetHeight);
    const ceiling = Math.max(window.visualViewport?.offsetTop ?? 0, safeHeaderBottom) + 10;
    const room = Math.max(0, Math.floor(button.getBoundingClientRect().top - 9 - ceiling));
    sectionControl.style.setProperty('--section-menu-room', room + 'px');
    return room >= 60;
  }

  function update() {
    request = 0;
    const y = Math.max(0, window.scrollY);
    const delta = y - lastY;
    if (delta) travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
    lastY = y;
    const hero = document.getElementById('storefront');
    const pastHero = hero && hero.getBoundingClientRect().bottom <= header.offsetHeight;
    if (!pastHero || travel <= -10 || header.matches(':focus-within') ||
        document.querySelector('.dr.on, .sbx.on, dialog[open]')) header.removeAttribute('data-nav-hidden');
    else if (travel >= 10) header.setAttribute('data-nav-hidden', '');

    const remaining = footer.getBoundingClientRect().top - innerHeight;
    const visible = remaining > 0 && sections.length > 0;
    if (!visible && !sectionControl.inert && sectionControl.contains(document.activeElement)) {
      footer.tabIndex = -1;
      footer.focus({preventScroll:true});
    }
    sectionControl.inert = !visible;
    sectionControl.toggleAttribute('data-visible', visible);
    if (!visible) setOpen(false);
    const end = document.documentElement.scrollHeight - innerHeight;
    line.hidden = end <= 0;
    line.style.setProperty('--page-scroll-fraction', String(Math.min(1, y / Math.max(1, end))));
    if (!visible) return;
    placeSectionControl();
    const percent = Math.round(100 * y / (y + remaining));
    progress.textContent = percent + '%';
    progress.parentElement.style.setProperty('--page-progress', String(percent));
    button.setAttribute('aria-label', 'On this page, ' + percent + '%');
    if (menu.hidden) return;
    if (!fitSectionMenu()) {
      if (menu.contains(document.activeElement)) button.focus({preventScroll:true});
      setOpen(false);
      return;
    }
    const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= 170);
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }

  function queue() {
    if (!request) request = requestAnimationFrame(update);
  }

  updateNavigation = () => {
    header.removeAttribute('data-nav-hidden');
    travel = 0;
    lastY = window.scrollY;
    queue();
  };
  updateSectionLinks = () => {
    sections = [...document.querySelectorAll('#mn [data-scroll-section][id]')];
    links = sections.map(section => {
      const link = document.createElement('a');
      link.href = '#'+section.id;
      link.textContent = section.dataset.scrollSection;
      return link;
    });
    menu.querySelector('ul').replaceChildren(...links.map(link => {
      const item = document.createElement('li');
      item.append(link);
      return item;
    }));
    setOpen(false);
    queue();
  };
  button.addEventListener('click', () => {
    placeSectionControl();
    setOpen(menu.hidden && fitSectionMenu());
    queue();
  });
  sectionControl.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      button.focus({preventScroll:true});
    }
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    const local = link && (menu.contains(link) || ['#mn','#page-top'].includes(link.getAttribute('href')));
    if (local && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        event.preventDefault();
        setOpen(false);
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
        target.focus({preventScroll:true});
        target.scrollIntoView({behavior:routeMotion.matches?'instant':'smooth'});
      }
    } else if (!sectionControl.contains(event.target)) setOpen(false);
  });
  window.addEventListener('scroll', queue, {passive:true});
  window.addEventListener('resize', queue);
  window.visualViewport?.addEventListener('resize', queue);
  window.visualViewport?.addEventListener('scroll', queue, {passive:true});
  header.addEventListener('transitionend', event => { if (event.target === header) queue(); });
  header.addEventListener('focusin', queue);
  header.addEventListener('focusout', queue);
  const overlay = new MutationObserver(() => {
    queue();
    document.dispatchEvent(new Event('overlay-change'));
  });
  for (const selector of ['#dM','#dC','#sb','#ck','#cwp','#mn']) {
    overlay.observe(document.querySelector(selector), selector==='#mn'
      ? {subtree:true,attributes:true,attributeFilter:['open']}
      : {attributes:true,attributeFilter:['class']});
  }
  const layout = new ResizeObserver(queue);
  [document.body, header, cookies].forEach(element => layout.observe(element));
}

function refreshRestoredNavigation(key) {
  const views = {col:['Services'], prod:['Service details','Customer reviews','Related services'],
    contact:['Book or ask a question','Salon information'], gallery:['Salon photos'], deals:['Latest deals'],
    monthly:['Monthly deals'], price:['Price plan'], vouchers:['Vouchers'], about:['About the salon','Our standards','Reviews','Visit us']};
  if (key !== 'home' && key !== 'cart') {
    const sections = document.querySelectorAll('#mn > section');
    sections.forEach((section,index) => {
      const label = views[key]?.[index] || section.querySelector('h2,h1')?.textContent;
      if (!label) return;
      if (!section.id) section.id = 'section-'+(index+1);
      section.dataset.scrollSection = label;
    });
    if (key==='contact') document.getElementById('salon-location').dataset.scrollSection = 'Salon map and directions';
  }
  updateNavigation();
  updateSectionLinks();
}
