
// ==UserScript==
// @name         Netflix Resolution Only
// @namespace    local.netflix.resolution
// @version      1.1.0
// @description  Display actual Netflix video resolution
// @match        https://www.netflix.com/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  const badge = document.createElement('div');

  badge.id = 'netflix-resolution-badge';

  Object.assign(badge.style, {
    position: 'fixed',
    zIndex: '2147483647',
    pointerEvents: 'none',
    display: 'none',
    padding: '5px 8px',
    borderRadius: '5px',
    background: 'rgba(0,0,0,0.78)',
    color: '#fff',
    font: '600 12px/1.3 system-ui, sans-serif',
    whiteSpace: 'nowrap',
    fontVariantNumeric: 'tabular-nums'
  });

  function update() {
    if (!location.pathname.startsWith('/watch/')) {
      badge.remove();
      return;
    }

    let best = null;

    document.querySelectorAll('video').forEach(video => {
      if (!video.videoWidth || !video.videoHeight) return;

      if (!video.checkVisibility({
        checkOpacity: true,
        checkVisibilityCSS: true
      })) return;

      const rect = video.getBoundingClientRect();

      const width = Math.min(innerWidth, rect.right) -
                    Math.max(0, rect.left);

      const height = Math.min(innerHeight, rect.bottom) -
                     Math.max(0, rect.top);

      if (width <= 0 || height <= 0) return;

      const score = width * height *
                    (!video.paused ? 1.5 : 1);

      if (!best || score > best.score) {
        best = { video, rect, score };
      }
    });

    if (!best) {
      badge.remove();
      return;
    }

    const { video, rect } = best;
    const fullscreen = document.fullscreenElement;

    let host = document.body;

    if (fullscreen) {
      if (fullscreen === video || !fullscreen.contains(video)) {
        badge.remove();
        return;
      }
      host = fullscreen;
    }

    if (badge.parentElement !== host) {
      host.appendChild(badge);
    }

    // Resolution only
    badge.textContent =
      `${video.videoWidth} × ${video.videoHeight}`;

    if (fullscreen) {
      badge.style.left = '12px';
      badge.style.top = '12px';
    } else {
      badge.style.left = `${Math.max(6, rect.left + 8)}px`;
      badge.style.top = `${Math.max(6, rect.top + 8)}px`;
    }

    badge.style.display = 'block';
  }

  let scheduled = false;

  function scheduleUpdate() {
    if (scheduled || document.hidden) return;

    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;
      update();
    });
  }

  [
    'loadedmetadata',
    'loadeddata',
    'resize',
    'play',
    'playing',
    'pause',
    'ended',
    'emptied'
  ].forEach(event => {
    document.addEventListener(event, scheduleUpdate, true);
  });

  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('scroll', scheduleUpdate, true);
  document.addEventListener('fullscreenchange', scheduleUpdate);
  document.addEventListener('visibilitychange', scheduleUpdate);

  setInterval(scheduleUpdate, 750);

  scheduleUpdate();
})();
