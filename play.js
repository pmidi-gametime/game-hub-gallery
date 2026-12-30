/* ==========================================================================
   ARCADE GRENADE — Full-Screen Embed Controller
   ========================================================================== */

(function initTheater() {
  const stage = document.getElementById('theaterStage');
  const frame = document.getElementById('gameFrame');
  const loader = document.getElementById('stageLoader');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const fullscreenLabel = document.getElementById('fullscreenLabel');
  const reloadBtn = document.getElementById('reloadBtn');

  let loaderHidden = false;

  function hideLoader() {
    if (loaderHidden || !loader) return;
    loaderHidden = true;
    loader.classList.add('is-hidden');
  }

  if (frame) {
    frame.addEventListener('load', () => {
      // Brief grace period so initial render paints cleanly before revealing
      setTimeout(hideLoader, 250);
    });
    // Safety fallback in case a slow cold start fires load late
    setTimeout(hideLoader, 18000);
  }

  if (reloadBtn && frame) {
    reloadBtn.addEventListener('click', () => {
      loaderHidden = false;
      if (loader) loader.classList.remove('is-hidden');
      frame.src = frame.dataset.reloadUrl || frame.src;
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
