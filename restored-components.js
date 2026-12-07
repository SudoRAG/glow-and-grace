function initializeHomeCarousel(rail) {
  const cards = [...rail.children];
  const surfaces = cards.map(card => card.querySelector(".carousel-surface"));
  const hasMomentum = rail.classList.contains("momentum-carousel");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const interval = Number(rail.dataset.interval);
  const resumeDelay = 2000;
  let current = -1;
  let direction = 1;
  let timer;
  let hoverTimer;
  let hoverCard = null;
  let lastHoverX;
  let inView = !("IntersectionObserver" in window);
  let autoStopped = false;
  let gesture = null;
  let frame;

  const cardPosition = card => card.offsetLeft + (card.offsetWidth - rail.clientWidth) / 2;
  const scrollLimit = () => Math.max(0, rail.scrollWidth - rail.clientWidth);
  const clampScroll = left => Math.max(0, Math.min(scrollLimit(), left));
  const targetCard = element => element.closest(".carousel-item");
  const focusHolding = () => rail.contains(document.activeElement) && document.activeElement.matches(":focus-visible");

  function nearestCard(left, centers) {
    let closest = 0;
    centers.forEach((center, index) => {
      if (Math.abs(center - left) < Math.abs(centers[closest] - left)) closest = index;
    });
    return closest;
  }

  function refreshCards() {
    frame = undefined;
    if (!rail.isConnected) return;
    const left = rail.scrollLeft;
    const centers = cards.map(cardPosition);
    const closest = nearestCard(left, centers);
    if (closest !== current) {
      if (current >= 0) cards[current].removeAttribute("data-current");
      current = closest;
      cards[current].setAttribute("data-current", "");
    }
    if (reduceMotion.matches) return;
    const step = centers[1] - centers[0] || 1;
    centers.forEach((center, index) => {
      const distance = Math.max(-1, Math.min(1, (center - left) / step));
      if (hasMomentum) {
        surfaces[index].style.setProperty("--card-side", distance.toFixed(3));
        surfaces[index].style.setProperty("--card-depth", Math.abs(distance).toFixed(3));
      } else {
        surfaces[index].style.setProperty("--card-tilt", `${(-distance * 2.2).toFixed(2)}deg`);
        surfaces[index].style.setProperty("--card-drop", `${(Math.abs(distance) * 7).toFixed(2)}px`);
      }
    });
  }

  function queueRefresh() {
    if (frame === undefined) frame = window.requestAnimationFrame(refreshCards);
  }

  function showCard(index, animate = true) {
    const card = cards[Math.max(0, Math.min(cards.length - 1, index))];
    rail.scrollTo({ left: clampScroll(cardPosition(card)), behavior: animate && !reduceMotion.matches ? "smooth" : "instant" });
    queueRefresh();
  }

  function openLinkedOffer() {
    const summary = document.getElementById(parseHash()?.anchor);
    if (!summary?.matches(".offer-details > summary") || !rail.contains(summary)) return;
    summary.parentElement.open = true;
    showCard(cards.indexOf(targetCard(summary)), false);
    summary.focus({ preventScroll: true });
    summary.scrollIntoView({ block: "start", inline: "nearest", behavior: "instant" });
    schedule();
  }

  function schedule(delay = interval) {
    window.clearTimeout(timer);
    if (!rail.isConnected || document.querySelector("dialog[open], .dr.on, .sbx.on") || reduceMotion.matches || autoStopped || !inView || document.hidden ||
        hoverCard || gesture || focusHolding() || rail.querySelector("details[open]") || scrollLimit() <= 1) return;
    timer = window.setTimeout(() => {
      if (rail.scrollLeft >= scrollLimit() - 1) direction = -1;
      if (rail.scrollLeft <= 1) direction = 1;
      showCard(current + direction);
      schedule();
    }, delay);
  }

  rail.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || gesture || reduceMotion.matches || event.clientX === lastHoverX) return;
    lastHoverX = event.clientX;
    const card = targetCard(event.target);
    if (card === hoverCard) return;
    hoverCard = card;
    window.clearTimeout(hoverTimer);
    schedule(resumeDelay);
    if (!card || focusHolding() || event.target.closest("a, summary, button") || rail.querySelector("details[open]")) return;
    hoverTimer = window.setTimeout(() => {
      if (hoverCard === card) showCard(cards.indexOf(card));
    }, 140);
  });

  rail.addEventListener("pointerleave", () => {
    hoverCard = null;
    lastHoverX = undefined;
    window.clearTimeout(hoverTimer);
    schedule(resumeDelay);
  });

  rail.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || scrollLimit() <= 1) return;
    window.clearTimeout(hoverTimer);
    const draggable = event.pointerType !== "mouse" || !event.target.closest("a, summary, button");
    gesture = {
      id: event.pointerId, x: event.clientX, y: event.clientY, left: rail.scrollLeft, index: current,
      draggable, moving: false, edge: null, samples: [{ x: event.clientX, time: event.timeStamp }]
    };
    if (draggable && event.pointerType === "mouse") {
      event.preventDefault();
      rail.scrollTo({ left: gesture.left, behavior: "instant" });
    }
    schedule();
  });

  window.addEventListener("pointermove", event => {
    if (gesture?.id !== event.pointerId || !gesture.draggable) return;
    const offset = event.clientX - gesture.x;
    if (!gesture.moving) {
      if (Math.abs(offset) < 7 || Math.abs(offset) <= Math.abs(event.clientY - gesture.y)) return;
      gesture.moving = true;
      rail.dataset.dragging = "";
      rail.setPointerCapture(event.pointerId);
    }
    const next = gesture.left - offset;
    gesture.samples = gesture.samples.filter(sample => event.timeStamp - sample.time <= 110);
    gesture.samples.push({ x: event.clientX, time: event.timeStamp });
    const left = clampScroll(next);
    const overshoot = left - next;
    gesture.edge = overshoot ? left : null;
    rail.scrollTo({ left, behavior: "instant" });
    if (!reduceMotion.matches) {
      rail.style.setProperty("--rail-edge-pull", `${28 * overshoot / (64 + Math.abs(overshoot))}px`);
    }
  });

  function releaseCard(drag, event) {
    const centers = cards.map(cardPosition);
    const nearest = nearestCard(rail.scrollLeft, centers);
    if (event.type !== "pointerup") return nearest;

    const offset = event.clientX - drag.x;
    const snap = nearest === drag.index && Math.abs(offset) > 52 ? nearest - Math.sign(offset) : nearest;
    const sample = drag.samples.find(point => {
      const age = event.timeStamp - point.time;
      return age > 0 && age <= 110;
    });
    const velocity = sample ? (sample.x - event.clientX) / (event.timeStamp - sample.time) : 0;
    if (reduceMotion.matches || Math.abs(velocity) < 0.35) return snap;

    const projected = nearestCard(rail.scrollLeft + velocity * 210, centers);
    return Math.max(nearest - 2, Math.min(nearest + 2, projected));
  }

  function endGesture(event) {
    if (gesture?.id !== event.pointerId) return;
    const drag = gesture;
    gesture = null;
    if (drag.moving) {
      const offset = event.clientX - drag.x;
      const snap = event.type === "pointerup" && Math.abs(offset) > 52 ? drag.index - Math.sign(offset) : current;
      delete rail.dataset.dragging;
      rail.style.removeProperty("--rail-edge-pull");
      if (drag.edge !== null) {
        rail.scrollTo({ left: drag.edge, behavior: "instant" });
        queueRefresh();
      } else {
        showCard(hasMomentum || event.pointerType !== "mouse" ? releaseCard(drag, event) : snap);
      }
    }
    schedule(resumeDelay);
  }

  window.addEventListener("pointerup", endGesture);
  window.addEventListener("pointercancel", endGesture);
  rail.addEventListener("lostpointercapture", event => {
    if (event.target === rail) endGesture(event);
  });
  rail.addEventListener("scroll", queueRefresh, { passive: true });
  rail.addEventListener("wheel", () => schedule(), { passive: true });
  rail.addEventListener("toggle", () => schedule(resumeDelay), true);
  rail.addEventListener("focusin", event => {
    const card = targetCard(event.target);
    if (card && event.target.matches(":focus-visible")) showCard(cards.indexOf(card), false);
    schedule();
  });
  rail.addEventListener("focusout", () => queueMicrotask(() => schedule(resumeDelay)));
  rail.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      autoStopped = true;
      schedule();
    }
    if (event.target !== rail || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    if (reduceMotion.matches && rail.classList.contains("review-deck")) return;
    event.preventDefault();
    showCard(current + (event.key === "ArrowRight" ? 1 : -1));
  });

  document.addEventListener("visibilitychange", () => schedule());
  reduceMotion.addEventListener("change", () => {
    window.clearTimeout(hoverTimer);
    hoverCard = null;
    showCard(reduceMotion.matches ? 0 : current, false);
    schedule();
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.35;
      schedule();
    }, { threshold: 0.35 });
    observer.observe(rail);
  }
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(queueRefresh);
    observer.observe(rail);
  }
  rail.dataset.enhanced = "";
  showCard(reduceMotion.matches ? 0 : 1, false);
  if (rail.id === "home-offer-list") {
    window.addEventListener("hashchange", openLinkedOffer);
    document.querySelectorAll('a[href^="#/#offer-"]').forEach(link => {
      link.addEventListener("click", event => {
        if (link.hash !== location.hash || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openLinkedOffer();
      });
    });
    openLinkedOffer();
  }
  window.addEventListener("home-return", () => { queueRefresh(); schedule(); });
  document.addEventListener("overlay-change", () => schedule());
  schedule();
}


function initializeFirstVisit() {
  const dialog = document.getElementById('first-visit-popup');
  const opener = document.querySelector('[data-first-visit-open]');
  if (!opener || typeof dialog?.showModal !== 'function') return;

  const sessionKey = 'gg-bridal-crown-popup-seen';
  let seen = false;
  let openedFromBanner = false;
  try {
    seen = sessionStorage.getItem(sessionKey) === '1';
  } catch {
    // The banner and this page's one-time prompt still work without storage.
  }

  function showOffer(fromBanner) {
    dialog.showModal();
    openedFromBanner = fromBanner;
    seen = true;
    try {
      sessionStorage.setItem(sessionKey, '1');
    } catch {
      // Keep the in-page state if browser storage is unavailable.
    }
  }

  opener.setAttribute('aria-haspopup', 'dialog');
  opener.setAttribute('aria-controls', dialog.id);
  opener.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showOffer(true);
  });

  dialog.querySelector('.first-visit-popup-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.first-visit-popup-link').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (openedFromBanner) opener.focus({ preventScroll: true });
  });

  if (seen || parseHash()?.anchor) return;
  function tryAutomaticOffer() {
    if (seen || !dialog.isConnected || document.hidden || parseHash()?.anchor || window.scrollY > 80 ||
        ![document.body, document.getElementById("mn")].includes(document.activeElement) ||
        document.querySelector("dialog[open], .dr.on, .sbx.on, .ck.on, .cwp.on")) return;
    showOffer(false);
  }
  window.setTimeout(() => {
    tryAutomaticOffer();
    if (!seen && document.querySelector('.ck.on')) {
      for (const button of document.querySelectorAll('#ck button')) {
        button.addEventListener('click', () => window.setTimeout(tryAutomaticOffer, 250), {once:true});
      }
    }
  }, 8000);
}

function initializeSpotlight() {
  const section = document.querySelector('.offer-spotlight');
  if (!section) return;

  const track = section.querySelector('.offer-spotlight-track');
  const slides = Array.from(track.children);
  if (slides.length < 2) return;

  const controls = section.querySelector('.offer-spotlight-controls');
  const dotsGroup = controls.querySelector('.offer-spotlight-dots');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const hoverable = matchMedia('(hover: hover)');
  const rotationDelay = 7000;
  let current = 0;
  let isVisible = false;
  let manuallyNavigated = false;
  let lastChange = performance.now();
  let scrollFrame = 0;

  function goTo(index) {
    lastChange = performance.now();
    track.scrollTo({ left: track.clientWidth * index, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }

  const dots = slides.map((slide, index) => {
    const dot = document.createElement('button');
    const title = slide.querySelector('h3 span').textContent;
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show offer ${index + 1} of ${slides.length}, ${title}`);
    dot.setAttribute('aria-description', 'Stops automatic rotation.');
    dot.setAttribute('aria-controls', track.id);
    dot.addEventListener('click', () => {
      manuallyNavigated = true;
      goTo(index);
    });
    dotsGroup.append(dot);
    return dot;
  });

  function updateSelection() {
    dots.forEach((dot, index) => {
      if (index === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
      slides[index].querySelectorAll('a').forEach(link => {
        link.tabIndex = index === current ? 0 : -1;
      });
    });
  }

  track.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      const index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
      if (index === current) return;
      current = index;
      lastChange = performance.now();
      updateSelection();
    });
  }, { passive: true });

  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    manuallyNavigated = true;
    if (event.key === 'Home') goTo(0);
    else if (event.key === 'End') goTo(slides.length - 1);
    else goTo(Math.max(0, Math.min(slides.length - 1, current + (event.key === 'ArrowRight' ? 1 : -1))));
  });

  track.addEventListener('pointerdown', () => { manuallyNavigated = true; }, { passive: true });
  track.addEventListener('wheel', event => {
    if (event.deltaX || event.shiftKey) manuallyNavigated = true;
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      isVisible = entry.intersectionRatio >= .45;
      lastChange = performance.now();
    }, { threshold: .45 }).observe(section);

    window.setInterval(() => {
      const readingOffer = section.matches(':focus-within');
      const hoveringOffer = hoverable.matches && section.matches(':hover');
      if (!section.isConnected || !isVisible || manuallyNavigated || reducedMotion.matches || document.hidden || document.querySelector('dialog[open], .dr.on, .sbx.on') ||
          readingOffer || hoveringOffer) return;
      if (performance.now() - lastChange >= rotationDelay) goTo((current + 1) % slides.length);
    }, 1000);
  }

  updateSelection();
  controls.hidden = false;
}

function initializeFeedback() {
const feedbackSection = document.getElementById("review-feedback");
const feedbackForm = feedbackSection.querySelector(".feedback-form");
const ratingButtons = [...feedbackSection.querySelectorAll("[data-feedback-rating]")];
const feedbackPrompt = feedbackSection.querySelector("#feedback-prompt");
const feedbackReceipt = feedbackSection.querySelector(".feedback-receipt");
const receiptLink = feedbackReceipt.querySelector("a");
const feedbackError = feedbackForm.querySelector(".feedback-error");
const recoveryLink = feedbackForm.querySelector(".feedback-recovery");
let selectedRating;

function hideFeedbackForm() {
  feedbackForm.hidden = true;
  for (const button of ratingButtons) button.setAttribute("aria-pressed", "false");
}

for (const button of ratingButtons) {
  button.addEventListener("click", () => {
    selectedRating = button;
    for (const option of ratingButtons) option.setAttribute("aria-pressed", String(option === button));
    feedbackPrompt.textContent = button.dataset.feedbackRating === "positive"
      ? "What did you like most?"
      : "What could we improve?";
    feedbackError.textContent = "";
    recoveryLink.hidden = true;
    feedbackReceipt.hidden = true;
    feedbackForm.hidden = false;
    feedbackForm.querySelector("h3").focus();
  });
}

function closeFeedbackForm() {
  hideFeedbackForm();
  feedbackReceipt.hidden = !receiptLink.hasAttribute("href");
  selectedRating.focus();
}

feedbackSection.querySelector(".feedback-close").addEventListener("click", closeFeedbackForm);
feedbackForm.addEventListener("keydown", event => {
  if (event.key === "Escape") closeFeedbackForm();
});

feedbackForm.addEventListener("submit", event => {
  event.preventDefault();
  const rating = selectedRating.dataset.feedbackRating;
  const message = feedbackForm.elements.message.value.trim();
  const draft = new URL("https://wa.me/" + feedbackSection.dataset.whatsappNumber);
  draft.searchParams.set("text", [
    "Glow & Grace salon feedback",
    rating === "positive" ? "Rating: Positive" : "Rating: Needs improvement",
    message,
  ].filter(Boolean).join("\n\n"));

  try {
    const id = crypto.getRandomValues(new Uint32Array(4)).join("-");
    localStorage.setItem("gg-feedback:" + id, JSON.stringify({
      rating,
      message,
      status: "pending",
      submittedAt: new Date().toISOString(),
    }));
  } catch {
    recoveryLink.href = draft.href;
    recoveryLink.hidden = false;
    feedbackError.textContent = "Feedback could not be saved on this device. You can still share it in WhatsApp.";
    return;
  }

  receiptLink.href = draft.href;
  feedbackForm.reset();
  hideFeedbackForm();
  feedbackReceipt.hidden = false;
  feedbackReceipt.querySelector("h3").focus();
});

feedbackSection.hidden = false;
}

function initializeSalonViewer() {
  const section = document.getElementById('salon-preview');
  const viewer = section?.querySelector('.salon-preview-viewer');
  if (typeof viewer?.showModal !== 'function') return;

  const title = viewer.querySelector('h2');
  const stage = viewer.querySelector('.salon-preview-stage');
  const status = stage.querySelector('[role="status"]');
  let opener;

  section.querySelectorAll('.salon-preview-photo').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
  });

  section.addEventListener('click', event => {
    const link = event.target.closest('.salon-preview-photo');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    opener = link;
    const thumbnail = link.querySelector('img');
    title.textContent = link.closest('figure').querySelector('figcaption').textContent;
    status.textContent = 'Loading photo…';
    stage.querySelector('img')?.remove();
    const photo = new Image();
    photo.alt = thumbnail.alt;
    photo.hidden = true;
    photo.addEventListener('load', () => {
      if (viewer.open && photo.isConnected) {
        status.textContent = '';
        photo.hidden = false;
      }
    }, { once: true });
    photo.addEventListener('error', () => {
      if (viewer.open && photo.isConnected) status.textContent = 'This photo is currently unavailable.';
    }, { once: true });
    stage.append(photo);
    viewer.showModal();
    photo.src = link.href;
  });

  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });

  viewer.addEventListener('close', () => {
    if (viewer.open) return;
    stage.querySelector('img')?.remove();
    opener?.focus({ preventScroll: true });
    opener = undefined;
  });
}

function initializePromoMarquee() {
  const strip = document.querySelector('.promo-marquee');
  if (!strip) return;

  const track = strip.querySelector('.promo-marquee-track');
  const viewport = strip.querySelector('.promo-marquee-viewport');
  const links = track.querySelector('.promo-marquee-list');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let copyCount = 0;

  function measure() {
    const width = links.getBoundingClientRect().width;
    if (!width) return;
    const needed = Math.ceil(viewport.clientWidth / width);
    if (needed !== copyCount) {
      track.querySelectorAll('[data-copy]').forEach(copy => copy.remove());
      for (let index = 0; index < needed; index += 1) {
        const copy = links.cloneNode(true);
        copy.dataset.copy = '';
        copy.setAttribute('aria-hidden', 'true');
        copy.querySelectorAll('a').forEach(link => { link.tabIndex = -1; });
        track.append(copy);
      }
      copyCount = needed;
    }
    track.style.setProperty('--marquee-offset', `${-width}px`);
    track.style.setProperty('--marquee-duration', `${width / 37}s`);
  }

  function updateMotion() {
    const moving = !paused && !reduced.matches;
    strip.toggleAttribute('data-animate', moving);
    if (moving) viewport.scrollLeft = 0;
    measure();
  }

  links.addEventListener('focusin', event => {
    if (!strip.hasAttribute('data-animate') || !event.target.matches(':focus-visible')) return;
    paused = true;
    updateMotion();
    event.target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });

  reduced.addEventListener('change', updateMotion);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(links);
  } else {
    window.addEventListener('resize', measure, { passive: true });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      strip.toggleAttribute('data-visible', entry.isIntersecting);
    }).observe(strip);
  } else {
    strip.dataset.visible = '';
  }

  updateMotion();
}
