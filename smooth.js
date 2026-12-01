/* =====================================================================
   Velora smooth scroll — inertia scrolling for mouse wheel / trackpad.
   - Frame-rate independent easing (same feel on 60Hz and 144Hz screens)
   - Leaves touch devices, reduced-motion users and keyboard on native scroll
   - Nested scrollable areas (tables, menus, modals) keep native scrolling
   - Smooth anchor links; exposes VeloraSmooth.to(y) for scripts
   Usage: VeloraSmooth.init(scrollerElement | window, { offset })
   ===================================================================== */
(function () {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches;

  function init(scroller, opts) {
    opts = Object.assign({ ease: 0.09, offset: 80, wheelMultiplier: 1 }, opts);
    const isWin = scroller === window;
    const el = isWin ? document.documentElement : scroller;
    const getY = () => (isWin ? window.scrollY : scroller.scrollTop);
    const setY = y => (isWin ? window.scrollTo(0, y) : (scroller.scrollTop = y));
    const max = () => el.scrollHeight - (isWin ? window.innerHeight : scroller.clientHeight);
    const api = { to: y => jump(y), get y() { return getY(); }, active: false };

    if (reduce || coarse) { api.to = y => setY(y); return api; }
    el.style.scrollBehavior = 'auto';
    if (isWin) document.documentElement.style.scrollBehavior = 'auto';

    let target = getY(), cur = target, raf = 0, last = 0, ours = false;

    function frame(now) {
      const dt = Math.min(64, now - (last || now)); last = now;
      const k = 1 - Math.pow(1 - opts.ease, dt / 16.667);
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < 0.4) cur = target;
      ours = true; setY(cur);
      if (cur !== target) raf = requestAnimationFrame(frame);
      else { raf = 0; last = 0; api.active = false; }
    }
    function start() { if (!raf) { cur = getY(); last = 0; api.active = true; raf = requestAnimationFrame(frame); } }
    function jump(y) { target = Math.max(0, Math.min(max(), y)); start(); }

    // does an inner element want this wheel event?
    function innerScrollable(node, dy) {
      while (node && node !== el && node !== document.body && node.nodeType === 1) {
        const st = getComputedStyle(node);
        if (/(auto|scroll)/.test(st.overflowY) && node.scrollHeight > node.clientHeight + 1) {
          if ((dy > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1) || (dy < 0 && node.scrollTop > 0)) return true;
        }
        if (node.closest && node.closest('.modal.open,.menu.open,[data-native-scroll]')) return true;
        node = node.parentElement;
      }
      return false;
    }

    (isWin ? window : scroller).addEventListener('wheel', e => {
      if (e.ctrlKey || e.defaultPrevented) return;              // pinch-zoom / handled elsewhere
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;      // horizontal gestures stay native
      let d = e.deltaY;
      if (e.deltaMode === 1) d *= 36; else if (e.deltaMode === 2) d *= (isWin ? innerHeight : scroller.clientHeight);
      if (innerScrollable(e.target, d)) return;
      e.preventDefault();
      if (!raf) target = getY();
      target = Math.max(0, Math.min(max(), target + d * opts.wheelMultiplier));
      start();
    }, { passive: false });

    // keyboard / scrollbar drag / find-in-page: resync without fighting the user
    (isWin ? window : scroller).addEventListener('scroll', () => {
      if (ours) { ours = false; return; }
      if (!raf) target = cur = getY();
    }, { passive: true });
    addEventListener('keydown', () => { if (raf) { cancelAnimationFrame(raf); raf = 0; api.active = false; target = cur = getY(); } });
    addEventListener('resize', () => { target = Math.min(target, max()); });

    // smooth in-page anchors
    if (isWin) document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return;
      const id = a.getAttribute('href');
      if (id === '#') { e.preventDefault(); jump(0); return; }
      let t; try { t = document.querySelector(id); } catch { return; }
      if (!t) return;
      e.preventDefault(); history.replaceState(null, '', id);
      jump(t.getBoundingClientRect().top + getY() - opts.offset);
    });

    api.to = jump; api.reset = () => { if (raf) cancelAnimationFrame(raf); raf = 0; target = cur = getY(); api.active = false; };
    return api;
  }
  window.VeloraSmooth = { init };
})();
