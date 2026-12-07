(() => {
  let theme;
  try { theme = localStorage.getItem('gg-theme'); } catch {}
  document.documentElement.dataset.theme = theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const overlay = document.getElementById('brand-loader');
  const status = document.getElementById('brand-loader-status');
  let current;

  function clearTimers(load) {
    cancelAnimationFrame(load.frame);
    clearTimeout(load.timer);
    clearTimeout(load.deadline);
  }

  function announceLoading(loading) {
    status.textContent = loading ? 'Loading page' : '';
    const main = document.getElementById('mn');
    if (loading) main?.setAttribute('aria-busy', 'true');
    else main?.removeAttribute('aria-busy');
  }

  function start(intro = false) {
    if (current) clearTimers(current);
    overlay.classList.toggle('is-intro', intro);
    const load = {};
    current = load;
    let contentReady = false;
    let introComplete = !intro;

    function hide() {
      if (current !== load) return;
      clearTimers(load);
      current = null;
      overlay.classList.remove('is-visible', 'is-intro');
      announceLoading(false);
    }

    function show() {
      overlay.classList.add('is-visible');
      announceLoading(true);
    }

    if (intro) {
      show();
      // Time the intro from the first frame so fast or cached loads still show it.
      load.frame = requestAnimationFrame(() => {
        if (!contentReady) announceLoading(true);
        load.timer = setTimeout(() => {
          introComplete = true;
          if (contentReady) hide();
        }, 360);
      });
    } else if (overlay.classList.contains('is-visible')) {
      show();
    } else {
      load.timer = setTimeout(show, 180);
    }

    // A missing or stalled asset must never keep the overlay on the page.
    load.deadline = setTimeout(hide, 2500);
    return () => {
      if (current !== load) return;
      contentReady = true;
      if (introComplete) hide();
      else announceLoading(false);
    };
  }

  let finishStartup = start(true);
  window.brandLoader = {
    startRoute() {
      const finish = finishStartup || start();
      finishStartup = null;
      if (overlay.classList.contains('is-visible')) announceLoading(true);
      return finish;
    }
  };
})();
