/* ==========================================================================
   ARCADE GRENADE — Full-Screen Embed Controller & Mobile Soft Gate
   ========================================================================== */

(function initTheater() {
  const stage = document.getElementById('theaterStage');
  const frame = document.getElementById('gameFrame');
  const loader = document.getElementById('stageLoader');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const fullscreenLabel = document.getElementById('fullscreenLabel');
  const reloadBtn = document.getElementById('reloadBtn');

  let loaderHidden = false;
  let frameLoadedOnce = false;

  function isMobileTouchDevice() {
    const coarseNoHover = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const narrowTouch = window.matchMedia('(max-width: 900px)').matches && navigator.maxTouchPoints > 0;
    return coarseNoHover || narrowTouch;
  }

  function hideLoader() {
    if (loaderHidden || !loader) return;
    loaderHidden = true;
    loader.classList.add('is-hidden');
  }

  function startFrame(url) {
    if (!frame || !url) return;
    frameLoadedOnce = true;
    loaderHidden = false;
    if (loader) loader.classList.remove('is-hidden');
    frame.dataset.reloadUrl = url;
    frame.src = url;
    // Safety fallback in case a slow cold start fires load late
    setTimeout(hideLoader, 18000);
  }

  function buildMobileGate(gameName, coverUrl, targetUrl) {
    if (!stage) return;
    if (loader) loader.classList.add('is-hidden');

    const shareUrl = location.href;
    const displayUrl = location.host + location.pathname + location.search;

    const gate = document.createElement('div');
    gate.className = 'mobile-gate';
    gate.id = 'mobileGate';
    if (coverUrl) {
      gate.style.backgroundImage = `url('${coverUrl}')`;
    }

    gate.innerHTML = `
      <div class="mobile-gate-card" role="dialog" aria-labelledby="mobileGateTitle">
        <div class="mobile-gate-icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
            <line x1="12" y1="17" x2="12" y2="21"></line>
          </svg>
        </div>
        <span class="mobile-gate-pill">Desktop &middot; Keyboard &amp; Mouse</span>
        <h2 class="mobile-gate-title" id="mobileGateTitle">Play ${gameName} on Desktop</h2>
        <p class="mobile-gate-copy">
          ${gameName} is designed for a computer keyboard and mouse and won&rsquo;t play properly on a phone. Send this link to your computer to jump in.
        </p>
        <div class="mobile-gate-url" title="${shareUrl}">${displayUrl}</div>
        <div class="mobile-gate-actions">
          <button type="button" class="gate-btn-primary" id="gateShareBtn">Share / Copy Link</button>
          <a href="/" class="gate-btn-secondary">&larr; Back to Arcade Grenade</a>
        </div>
        <button type="button" class="gate-btn-bypass" id="gateBypassBtn">Try loading anyway</button>
      </div>
    `;

    stage.appendChild(gate);

    const shareBtn = gate.querySelector('#gateShareBtn');
    const bypassBtn = gate.querySelector('#gateBypassBtn');

    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        try {
          if (navigator.share) {
            await navigator.share({ title: `${gameName} — Arcade Grenade`, url: shareUrl });
            return;
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(shareUrl);
          } else {
            window.prompt('Copy link to open on desktop:', shareUrl);
            return;
          }
          shareBtn.textContent = 'Link Copied ✓';
          setTimeout(() => {
            shareBtn.textContent = 'Share / Copy Link';
          }, 2200);
        } catch (_err) {
          // User canceled share sheet
        }
      });
    }

    if (bypassBtn) {
      bypassBtn.addEventListener('click', () => {
        gate.classList.add('is-hidden');
        setTimeout(() => gate.remove(), 300);
        startFrame(frame.dataset.reloadUrl || targetUrl);
      });
    }
  }

  if (frame) {
    frame.addEventListener('load', () => {
      if (!frameLoadedOnce) return;
      // Brief grace period so initial render paints cleanly before revealing
      setTimeout(hideLoader, 250);
    });
  }

  // Expose helper so game pages (like Realms with ?room=) can hand over their computed URL
  window.ArcadeGrenadeTheater = {
    boot(targetUrl) {
      const mobileGateEnabled = stage && stage.dataset.mobileGate !== 'off';
      const gameName = (stage && stage.dataset.gameName) || (frame && frame.title) || 'This game';
      const coverUrl = (stage && stage.dataset.gameCover) || '';

      if (frame) {
        frame.dataset.reloadUrl = targetUrl;
      }

      if (mobileGateEnabled && isMobileTouchDevice()) {
        buildMobileGate(gameName, coverUrl, targetUrl);
      } else {
        startFrame(targetUrl);
      }
    }
  };

  // Auto-boot standard game pages that specify data-src on #gameFrame
  if (frame && frame.dataset.src) {
    window.ArcadeGrenadeTheater.boot(frame.dataset.src);
  }

  if (reloadBtn && frame) {
    reloadBtn.addEventListener('click', () => {
      const existingGate = document.getElementById('mobileGate');
      if (existingGate) {
        existingGate.remove();
      }
      startFrame(frame.dataset.reloadUrl || frame.dataset.src || frame.src);
    });
  }

  function updateFullscreenLabel() {
    if (!fullscreenLabel) return;
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    fullscreenLabel.textContent = isFs ? 'Exit Fullscreen' : 'Fullscreen';
  }

  if (fullscreenBtn && stage) {
    fullscreenBtn.addEventListener('click', async () => {
      try {
        const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
        if (isFs) {
          if (document.exitFullscreen) await document.exitFullscreen();
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        } else {
          if (stage.requestFullscreen) await stage.requestFullscreen();
          else if (stage.webkitRequestFullscreen) stage.webkitRequestFullscreen();
        }
      } catch (_err) {
        // Ignore browser fullscreen permission errors
      }
    });

    document.addEventListener('fullscreenchange', updateFullscreenLabel);
    document.addEventListener('webkitfullscreenchange', updateFullscreenLabel);
  }
})();
