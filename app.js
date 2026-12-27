/* ==========================================================================
   PLAYABLE WORLDS — Game Catalog & Interactive Showcase Logic
   Add or edit games right here in the GAMES array!
   ========================================================================== */

const GAMES = [
  {
    id: 'realms-of-command',
    number: '01',
    title: 'Realms of Command',
    eyebrow: 'A Chronicle of Conquest & Hidden Banners',
    url: 'https://realms-of-command.onrender.com/',
    domain: 'realms-of-command.onrender.com',
    genre: 'Strategy',
    categories: ['Strategy'],
    perspective: 'Turn-Based Tactical',
    shortDesc:
      'Expand across procedural 8×8 frontier chunks, hide your unit identities, enlist platoons, and outmaneuver rival empires for Regicide victory.',
    fullSummary:
      'A deep turn-based tactical strategy game blending Chess-style Regicide, Stratego hidden banners, Polytopia empire growth, and procedural frontier exploration. Choose from six distinct factions — including Denmark, Romans, and Greeks with Olympian Patrons — manage your war treasury, and commission Supreme Generals.',
    features: ['6 Factions & Patrons', 'Hidden Units & Regicide', 'Procedural 8×8 Frontier'],
    highlights: [
      'Choose from 6 factions with unique tactical strengths and Olympian Patrons',
      'Conceal unit identities behind hidden banners to ambush advancing foes',
      'Spend gold each turn to enlist platoons and commission Supreme Generals',
      'Built-in illustrated Field Guide, War Council battle log, and zoomable map'
    ],
    controls: [
      { key: 'Left Click', action: 'Select tiles, units & enlist platoons' },
      { key: 'Map Buttons', action: 'Zoom view & snap to castle' },
      { key: 'Field Guide', action: 'Open tactical reference anytime' },
      { key: 'Audio Toggle', action: 'Switch ambient war-room sound' }
    ],
    image: 'assets/realms-of-command.jpg',
    accent: '#f0b44c',
    accentRgb: '240, 180, 76',
    accent2Rgb: '68, 122, 236',
    accentInk: '#0a0b0e'
  },
  {
    id: 'mile51',
    number: '02',
    title: 'Mile 51',
    eyebrow: 'New Mexico • 1994 • 3.2 Miles from Area 51',
    url: 'https://mile51.onrender.com/',
    domain: 'mile51.onrender.com',
    genre: 'Survival Horror',
    categories: ['Survival Horror', '3D Open World'],
    perspective: '1st-Person Mystery',
    shortDesc:
      'Work the midnight shift at a lonely roadside convenience store outside Area 51 — juggling cleanup duties, security feeds, heat visors, and squad orders.',
    fullSummary:
      'Step into a 25-day 1994 nocturnal thriller just 3.2 miles from Area 51. What starts as night-shift cleanup and convenience work spirals into a tactical survival mystery with flashlight sweeps, security camera monitoring, a heat-sensory visor, tactical command maps, and AI squad coordination.',
    features: ['25-Day Shift Arc', 'Heat-Sensory Visor', 'Security Cams & Squad AI'],
    highlights: [
      '25 escalating midnight shifts (plus a Day-Jump selector for instant exploration)',
      'Switch between 5 weapon/utility slots, flashlight sweeps, and reloadable gear',
      'Monitor perimeter security cameras and scan anomalies with the heat visor',
      'Issue real-time AI squad commands (Follow, Suppress, Hold) via tactical map'
    ],
    controls: [
      { key: 'LMB / R', action: 'Fire or use gear / Reload' },
      { key: 'V / C / M', action: 'Heat visor / Cameras / Tactical map' },
      { key: 'Z / X / B', action: 'Squad orders: Follow, Suppress, Hold' },
      { key: '1 – 5', action: 'Switch inventory & weapon slots' }
    ],
    image: 'assets/mile51.jpg',
    accent: '#f29f38',
    accentRgb: '242, 159, 56',
    accent2Rgb: '66, 178, 196',
    accentInk: '#090b0d'
  },
  {
    id: 'sparrow',
    number: '03',
    title: 'Sparrow',
    eyebrow: 'Bow for Hire • 3D Open-World Archery RPG',
    url: 'https://sparrow-nzly.onrender.com/',
    domain: 'sparrow-nzly.onrender.com',
    genre: '3D Archery RPG',
    categories: ['3D Open World', 'RPG'],
    perspective: '1st-Person 3D RPG',
    shortDesc:
      'Start with a bent homemade willow bow, take contracts across five 3D biomes, and decide whether the Ring remembers you as a Folk Hero or a Notorious Shadow.',
    fullSummary:
      'An expansive first-person 3D open-world archery RPG set across rolling emerald hills, snow-capped pines, and sunlit desert mesas. Hunt boars, complete contracts, master long-range bow craft and melee bow swings, and unlock dark Shadow Cloak powers as your reputation shapes the world.',
    features: ['5 Seamless 3D Biomes', 'Folk Hero vs. Shadow Path', '3 Save Slots & Gear Craft'],
    highlights: [
      'Real-time 3D stylized open world spanning five distinct wilderness biomes',
      'Upgrade from a bent Homemade Willow Bow through contracts and hunts',
      'Fluid archery drawing, melee bow swings, telescope scouting & Shadow Cloak',
      'Full 3-slot save system, day/night cycle, procedural audio & custom keybinds'
    ],
    controls: [
      { key: 'WASD / Mouse', action: 'Explore 3D world & aim bow' },
      { key: 'LMB / RMB', action: 'Draw & loose arrow / Melee or scope' },
      { key: 'Telescope', action: 'Scout distant targets & biomes' },
      { key: 'Settings', action: 'Customize FOV, audio & keybinds' }
    ],
    image: 'assets/sparrow.jpg',
    accent: '#42d68d',
    accentRgb: '66, 214, 141',
    accent2Rgb: '240, 184, 76',
    accentInk: '#06120c'
  },
  {
    id: 'hookup',
    number: '04',
    title: 'Hookup',
    eyebrow: '4-Block Manhattan • 3rd-Person Open Sandbox',
    url: 'https://hookup-game.onrender.com/',
    domain: 'hookup-game.onrender.com',
    genre: 'Sandbox Brawler',
    categories: ['3D Open World', 'Sandbox Brawler'],
    perspective: '3rd-Person 3D Sandbox',
    shortDesc:
      'Roam 4 enterable Manhattan skyscraper blocks, leap rooftops, dodge yellow cabs, flirt at neon dive bars, or launch anyone across 5th Avenue with zero health bars.',
    fullSummary:
      'Pure nocturnal NYC sandbox chaos. Choose to play as a man or a woman, hit The Velvet Tap and O’Malley’s Dive, parkour across skyscrapers, mingle your way to an apartment, or spark absurd physics-driven street brawls across 5th Avenue where nobody has a health bar.',
    features: ['4 Enterable Skyscraper Blocks', 'Zero-Health Physics Brawling', 'Bars, Rooftops & Cabs'],
    highlights: [
      'Play as Man or Woman — dynamically shaping who flirts with you in bars',
      'Explore 4 enterable skyscraper blocks plus The Velvet Tap & O’Malley’s Dive',
      'Jump rooftops, dodge speeding yellow cabs, and interact across the streets',
      'Arcadey zero-health-bar physics combat with punches, kicks, ducks & dodges'
    ],
    controls: [
      { key: 'LMB / J · RMB / K', action: 'Left punch & right punch' },
      { key: 'F / C / Q', action: 'Kick / Duck / Dodge' },
      { key: 'E', action: 'Flirt, drink & interact in bars' },
      { key: 'WASD / Space', action: 'Roam streets & leap rooftops' }
    ],
    image: 'assets/hookup.jpg',
    accent: '#ff4fa3',
    accentRgb: '255, 79, 163',
    accent2Rgb: '64, 224, 240',
    accentInk: '#120610'
  },
  {
    id: 'myma',
    number: '05',
    title: 'Myma',
    eyebrow: 'Pact of the Five Hearths • 3D Playable Beta',
    url: 'https://myma-rpg.onrender.com/',
    domain: 'myma-rpg.onrender.com',
    genre: 'Narrative RPG',
    categories: ['3D Open World', 'RPG'],
    perspective: '1st-Person 3D Narrative',
    shortDesc:
      'Awaken in a stone cave as Myma the Wayfinder and traverse five fractured biomes of scarcity, quiet mystery, betrayal, and lasting consequence.',
    fullSummary:
      'An atmospheric first-person 3D open-world narrative RPG set in the Shattered Ring. Built around exploration, conversation, and meaningful choices rather than twitch combat — light your lantern, read the horizon with your telescope, and navigate the fragile Pact of the Five Hearths.',
    features: ['5 Fractured Biomes', 'Choices & Consequence', 'Lantern & Dialogue RPG'],
    highlights: [
      'Awaken in a twilight cave for a full 3D Shattered Ring narrative playthrough',
      'Story-first exploration driven by contacts, missions, scarcity, and trust',
      'Use your lantern, telescope zoom, and day/night cycle to uncover secrets',
      'Includes 3 Save Slots, procedural audio, and a Quest & Dialog Test Bench'
    ],
    controls: [
      { key: 'WASD / Mouse', action: 'Traverse the Shattered Ring' },
      { key: 'E / RMB', action: 'Talk to Wayfarers & interact' },
      { key: 'L / Z / T', action: 'Toggle lantern / Telescope / Day-Night' },
      { key: 'Esc / Menu', action: 'Inspect map, missions & contacts' }
    ],
    image: 'assets/myma.jpg',
    accent: '#d8b46a',
    accentRgb: '216, 180, 106',
    accent2Rgb: '112, 134, 214',
    accentInk: '#0b0c12'
  }
];

const FILTERS = [
  { id: 'all', label: 'All Worlds' },
  { id: '3D Open World', label: '3D Open World' },
  { id: 'RPG', label: 'RPG' },
  { id: 'Strategy', label: 'Strategy' },
  { id: 'Survival Horror', label: 'Survival Horror' },
  { id: 'Sandbox Brawler', label: 'Sandbox Brawler' }
];

/* ==========================================================================
   State & DOM Elements
   ========================================================================== */

const SPOTLIGHT_DURATION_MS = 3000;

let activeSpotlightIndex = 0;
let activeFilter = 'all';
let toastTimer = null;
let spotlightSwapTimer = null;
let autoCycleTimer = null;
let cycleStartedAt = 0;
let cycleRemainingMs = SPOTLIGHT_DURATION_MS;
let isSpotlightHovered = false;
let isModalOpen = false;

const rootEl = document.documentElement;
const spotlightSection = document.getElementById('spotlight');
const spotlightFrame = document.getElementById('spotlightFrame');
const spotlightImg = document.getElementById('spotlightImg');
const spotlightIndexEl = document.getElementById('spotlightIndex');
const spotlightGenreEl = document.getElementById('spotlightGenre');
const spotlightModeEl = document.getElementById('spotlightMode');
const spotlightEyebrowEl = document.getElementById('spotlightEyebrow');
const spotlightTitleEl = document.getElementById('spotlightTitle');
const spotlightDescEl = document.getElementById('spotlightDesc');
const spotlightFeaturesEl = document.getElementById('spotlightFeatures');
const spotlightPlayLink = document.getElementById('spotlightPlayLink');
const spotlightDetailsBtn = document.getElementById('spotlightDetailsBtn');
const spotlightDomainEl = document.getElementById('spotlightDomain');

const filmstripEl = document.getElementById('filmstrip');
const filterBarEl = document.getElementById('filterBar');
const gamesGridEl = document.getElementById('gamesGrid');
const navGameCountEl = document.getElementById('navGameCount');

const prevBtn = document.getElementById('prevSpotlightBtn');
const nextBtn = document.getElementById('nextSpotlightBtn');
const randomGameBtn = document.getElementById('randomGameBtn');

// Modal elements
const intelModal = document.getElementById('intelModal');
const modalPanel = document.getElementById('modalPanel');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalImg = document.getElementById('modalImg');
const modalGenre = document.getElementById('modalGenre');
const modalPerspective = document.getElementById('modalPerspective');
const modalEyebrow = document.getElementById('modalEyebrow');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalHighlights = document.getElementById('modalHighlights');
const modalControls = document.getElementById('modalControls');
const modalPlayLink = document.getElementById('modalPlayLink');

const toastEl = document.getElementById('toast');

/* ==========================================================================
   Theme / Ambient Color Engine
   ========================================================================== */

function applyAmbientTheme(game) {
  rootEl.style.setProperty('--accent', game.accent);
  rootEl.style.setProperty('--accent-rgb', game.accentRgb);
  rootEl.style.setProperty('--accent-2-rgb', game.accent2Rgb);
  rootEl.style.setProperty('--accent-ink', game.accentInk);
}

/* ==========================================================================
   Spotlight Stage & Filmstrip
   ========================================================================== */

function renderFilmstrip() {
  filmstripEl.innerHTML = GAMES.map((game, idx) => `
    <button
      type="button"
      class="film-item ${idx === activeSpotlightIndex ? 'is-active' : ''}"
      role="tab"
      aria-selected="${idx === activeSpotlightIndex}"
      data-index="${idx}"
      style="--item-accent: ${game.accent}; --item-accent-rgb: ${game.accentRgb};"
    >
      <img class="film-thumb" src="${game.image}" alt="" loading="lazy" />
      <span class="film-text">
        <span class="film-num">${game.number}</span>
        <span class="film-name">${game.title}</span>
        <span class="film-tag">${game.genre}</span>
      </span>
    </button>
  `).join('');

  filmstripEl.querySelectorAll('.film-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index);
      setSpotlight(idx);
    });
  });
}

function updateSpotlightContent(game, idx) {
  spotlightIndexEl.textContent = `${game.number} / ${String(GAMES.length).padStart(2, '0')}`;
  spotlightGenreEl.textContent = game.genre;
  spotlightModeEl.textContent = game.perspective;
  spotlightEyebrowEl.textContent = game.eyebrow;
  spotlightTitleEl.textContent = game.title;
  spotlightDescEl.textContent = game.shortDesc;
  spotlightPlayLink.href = game.url;
  spotlightPlayLink.setAttribute('aria-label', `Play ${game.title} in a new tab`);
  spotlightDomainEl.textContent = game.domain;

  spotlightFeaturesEl.innerHTML = game.features
    .map((feat) => `<li>${feat}</li>`)
    .join('');

  spotlightImg.src = game.image;
  spotlightImg.alt = `${game.title} key art`;

  spotlightFrame.classList.remove('is-loaded');
  requestAnimationFrame(() => {
    spotlightFrame.classList.add('is-loaded');
  });

  // Update active filmstrip tab and restart 3s progress bar cleanly
  filmstripEl.querySelectorAll('.film-item').forEach((item, i) => {
    const active = i === idx;
    item.classList.remove('is-active');
    if (active) {
      void item.offsetWidth;
      item.classList.add('is-active');
    }
    item.setAttribute('aria-selected', String(active));
  });
}

function isAutoCyclePaused() {
  return isSpotlightHovered || isModalOpen || document.hidden;
}

function syncCyclePauseClass() {
  spotlightSection.classList.toggle('is-paused', isAutoCyclePaused());
}

function scheduleAutoCycle(delayMs) {
  clearTimeout(autoCycleTimer);
  if (isAutoCyclePaused()) {
    syncCyclePauseClass();
    return;
  }
  syncCyclePauseClass();
  cycleStartedAt = performance.now();
  cycleRemainingMs = delayMs;
  autoCycleTimer = setTimeout(() => {
    setSpotlight(activeSpotlightIndex + 1);
  }, delayMs);
}

function pauseAutoCycle() {
  if (autoCycleTimer !== null) {
    clearTimeout(autoCycleTimer);
    autoCycleTimer = null;
    const elapsed = performance.now() - cycleStartedAt;
    cycleRemainingMs = Math.max(250, cycleRemainingMs - elapsed);
  }
  syncCyclePauseClass();
}

function resumeAutoCycle() {
  if (isAutoCyclePaused()) return;
  scheduleAutoCycle(cycleRemainingMs);
}

function setSpotlight(index, { instant = false } = {}) {
  const safeIndex = (index + GAMES.length) % GAMES.length;
  activeSpotlightIndex = safeIndex;
  const game = GAMES[safeIndex];
  applyAmbientTheme(game);

  clearTimeout(autoCycleTimer);
  autoCycleTimer = null;
  cycleRemainingMs = SPOTLIGHT_DURATION_MS;

  if (instant) {
    updateSpotlightContent(game, safeIndex);
    scheduleAutoCycle(SPOTLIGHT_DURATION_MS);
    return;
  }

  clearTimeout(spotlightSwapTimer);
  spotlightFrame.classList.add('is-transitioning');
  spotlightSwapTimer = setTimeout(() => {
    updateSpotlightContent(game, safeIndex);
    spotlightFrame.classList.remove('is-transitioning');
    scheduleAutoCycle(SPOTLIGHT_DURATION_MS);
  }, 150);
}

/* ==========================================================================
   Filter Bar & Catalog Cards
   ========================================================================== */

function getFilteredGames() {
  if (activeFilter === 'all') return GAMES;
  return GAMES.filter((game) => game.categories.includes(activeFilter));
}

function renderFilters() {
  filterBarEl.innerHTML = FILTERS.map((filter) => {
    const count =
      filter.id === 'all'
        ? GAMES.length
        : GAMES.filter((g) => g.categories.includes(filter.id)).length;
    const isActive = filter.id === activeFilter;

    return `
      <button
        type="button"
        class="filter-pill ${isActive ? 'is-active' : ''}"
        role="tab"
        aria-selected="${isActive}"
        data-filter="${filter.id}"
      >
        ${filter.label} (${count})
      </button>
    `;
  }).join('');

  filterBarEl.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderCards();
    });
  });
}

function renderCards() {
  const list = getFilteredGames();
  gamesGridEl.classList.toggle('is-bento', activeFilter === 'all' && list.length === 5);

  gamesGridEl.innerHTML = list
    .map(
      (game) => `
      <article
        class="game-card"
        data-id="${game.id}"
        style="--card-accent: ${game.accent}; --card-accent-rgb: ${game.accentRgb}; --card-ink: ${game.accentInk};"
      >
        <a
          class="card-media-link"
          href="${game.url}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Play ${game.title} in a new tab"
        >
          <img class="card-img" src="${game.image}" alt="${game.title} cover artwork" loading="lazy" />
          <div class="card-media-scrim"></div>
          <div class="card-top-badges">
            <span class="card-num">${game.number}</span>
            <span class="card-genre">${game.genre}</span>
          </div>
          <span class="card-hover-play" aria-hidden="true">
            Play in New Tab &#8599;
          </span>
        </a>

        <div class="card-body">
          <p class="card-eyebrow">${game.perspective}</p>
          <h3 class="card-title">
            <a href="${game.url}" target="_blank" rel="noopener noreferrer">${game.title}</a>
          </h3>
          <p class="card-desc">${game.shortDesc}</p>

          <div class="card-tags">
            ${game.features.map((f) => `<span class="card-tag">${f}</span>`).join('')}
          </div>

          <div class="card-actions">
            <a
              class="card-play-btn btn-launch"
              href="${game.url}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Play ${game.title} in a new tab"
            >
              <span>Play Now</span>
              <svg class="arrow-ext" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
            <button type="button" class="card-intel-btn" data-intel="${game.id}">
              Intel
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  // Wire up magnetic hover glow + live ambient shift + intel buttons
  gamesGridEl.querySelectorAll('.game-card').forEach((card) => {
    const game = GAMES.find((g) => g.id === card.dataset.id);
    if (!game) return;

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });

    card.addEventListener('pointerenter', () => {
      applyAmbientTheme(game);
    });

    card.addEventListener('pointerleave', () => {
      applyAmbientTheme(GAMES[activeSpotlightIndex]);
    });
  });

  gamesGridEl.querySelectorAll('.card-intel-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const game = GAMES.find((g) => g.id === btn.dataset.intel);
      if (game) openIntelModal(game);
    });
  });
}

/* ==========================================================================
   Game Dossier Modal
   ========================================================================== */

let lastFocusedElement = null;

function openIntelModal(game) {
  lastFocusedElement = document.activeElement;

  modalPanel.style.setProperty('--modal-accent', game.accent);
  modalPanel.style.setProperty('--modal-accent-rgb', game.accentRgb);
  modalPanel.style.setProperty('--modal-ink', game.accentInk);

  modalImg.src = game.image;
  modalImg.alt = `${game.title} key art`;
  modalGenre.textContent = game.genre;
  modalPerspective.textContent = game.perspective;
  modalEyebrow.textContent = game.eyebrow;
  modalTitle.textContent = game.title;
  modalSummary.textContent = game.fullSummary;
  modalPlayLink.href = game.url;
  modalPlayLink.setAttribute('aria-label', `Launch ${game.title} in a new tab`);

  modalHighlights.innerHTML = game.highlights.map((item) => `<li>${item}</li>`).join('');
  modalControls.innerHTML = game.controls
    .map(
      (ctrl) => `
      <div class="control-row">
        <span class="control-key">${ctrl.key}</span>
        <span>${ctrl.action}</span>
      </div>
    `
    )
    .join('');

  isModalOpen = true;
  pauseAutoCycle();

  intelModal.hidden = false;
  intelModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    intelModal.classList.add('is-open');
    modalCloseBtn.focus();
  });
}

function closeIntelModal() {
  if (intelModal.hidden) return;
  isModalOpen = false;
  intelModal.classList.remove('is-open');
  intelModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  setTimeout(() => {
    intelModal.hidden = true;
    resumeAutoCycle();
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }, 200);
}

/* ==========================================================================
   Random Game Roulette ("Surprise Me")
   ========================================================================== */

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2600);
}

function pickRandomGame() {
  randomGameBtn.classList.remove('is-spinning');
  void randomGameBtn.offsetWidth;
  randomGameBtn.classList.add('is-spinning');

  // Ensure a different game than currently spotlighted
  let nextIdx = Math.floor(Math.random() * GAMES.length);
  if (GAMES.length > 1 && nextIdx === activeSpotlightIndex) {
    nextIdx = (nextIdx + 1) % GAMES.length;
  }

  setSpotlight(nextIdx);
  const picked = GAMES[nextIdx];
  showToast(`Up next: ${picked.title} — hit Play Now to launch!`);

  document.getElementById('spotlight').scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Also pulse its card if visible
  const card = gamesGridEl.querySelector(`.game-card[data-id="${picked.id}"]`);
  if (card) {
    card.classList.remove('is-highlighted');
    void card.offsetWidth;
    card.classList.add('is-highlighted');
  }
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */

prevBtn.addEventListener('click', () => setSpotlight(activeSpotlightIndex - 1));
nextBtn.addEventListener('click', () => setSpotlight(activeSpotlightIndex + 1));
randomGameBtn.addEventListener('click', pickRandomGame);

spotlightDetailsBtn.addEventListener('click', () => {
  openIntelModal(GAMES[activeSpotlightIndex]);
});

modalCloseBtn.addEventListener('click', closeIntelModal);
intelModal.addEventListener('click', (e) => {
  if (e.target === intelModal) closeIntelModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !intelModal.hidden) {
    closeIntelModal();
    return;
  }

  if (!intelModal.hidden) return;
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if (e.key === 'ArrowRight') {
    setSpotlight(activeSpotlightIndex + 1);
  } else if (e.key === 'ArrowLeft') {
    setSpotlight(activeSpotlightIndex - 1);
  } else if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey && !e.altKey) {
    pickRandomGame();
  }
});

spotlightFrame.addEventListener('pointerenter', () => {
  isSpotlightHovered = true;
  pauseAutoCycle();
});

spotlightFrame.addEventListener('pointerleave', () => {
  isSpotlightHovered = false;
  resumeAutoCycle();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pauseAutoCycle();
  } else {
    resumeAutoCycle();
  }
});

// Boot
rootEl.style.setProperty('--spotlight-duration', `${SPOTLIGHT_DURATION_MS}ms`);
GAMES.forEach((game) => {
  const preloaded = new Image();
  preloaded.src = game.image;
});
navGameCountEl.textContent = String(GAMES.length);
renderFilmstrip();
renderFilters();
renderCards();
setSpotlight(0, { instant: true });
