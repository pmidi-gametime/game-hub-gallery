/* ==========================================================================
   ARCADE GRENADE — Game Catalog & Interactive Showcase Logic
   Add or edit games right here in the GAMES array!
   ========================================================================== */

const GAMES = [
  {
    id: 'sparrow',
    number: '01',
    featured: true,
    title: 'Sparrow',
    eyebrow: 'Bow for Hire • 3D Open-World Archery RPG',
    url: 'sparrow/',
    domain: 'arcadegrenade.com/sparrow/',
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
    number: '02',
    title: 'Hookup',
    eyebrow: '4-Block Manhattan • 3rd-Person Open Sandbox',
    url: 'hookup/',
    domain: 'arcadegrenade.com/hookup/',
    genre: 'Sandbox Brawler',
    categories: ['3D Open World', 'Sandbox'],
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
    id: 'realms-of-command',
    number: '03',
    title: 'Realms of Command',
    eyebrow: 'A Chronicle of Conquest & Hidden Banners',
    url: 'realms/',
    domain: 'arcadegrenade.com/realms/',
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
    id: 'biome-battles',
    number: '04',
    title: 'Biome Battles',
    eyebrow: 'Toy-Box Battle Sandbox • 3D Army Clash',
    url: 'biome/',
    domain: 'arcadegrenade.com/biome/',
    genre: 'Battle Sandbox',
    categories: ['Sandbox', 'Strategy'],
    perspective: '3D Auto-Battler',
    shortDesc:
      'Paint opposing toy-box armies across a 3D tabletop meadow — pitting Ants, Roman Legions, Tanks, Flamethrowers, T-Rexes, and Unicorns against each other in real time.',
    fullSummary:
      'A tactile 3D miniature battle simulator where you click and drag to paint Team Blue vs. Team Red armies using 12 quirky units across Animals, Army, and Mythical rosters. Test counter matchups, launch 6 curated preset scenarios — from Roman Legion vs. WWII Tank to All-12 Biome Chaos — and watch the carnage unfold.',
    features: ['12 Wild Units & Counters', 'Paint Single, Squad or Swarm', '6 Preset Chaos Battles'],
    highlights: [
      'Mix Animals (Ants, Cats, Rats, Ape), Army (Legion, Soldiers, Flamethrower, Tank) & Mythical (T-Rex, Unicorn, Zombie, Cyclops)',
      'Click and drag directly onto the 3D meadow to paint Single units, Squads, or Swarms',
      '6 one-click preset clashes including Titans & Tanks Showdown and All-12 Biome Chaos',
      'Built-in power balance counter, counter-matchup hints, undo, erase & sound toggle'
    ],
    controls: [
      { key: 'Click & Drag', action: 'Paint Team Blue (left) or Team Red (right)' },
      { key: 'Draw / Erase', action: 'Switch placement tool & brush size' },
      { key: 'Presets ▾', action: 'Load 6 instant battle scenarios' },
      { key: 'Start Battle', action: 'Unleash the real-time 3D clash' }
    ],
    image: 'assets/biome-battle.jpg',
    accent: '#38bdf8',
    accentRgb: '56, 189, 248',
    accent2Rgb: '74, 222, 128',
    accentInk: '#06111a'
  },
  {
    id: 'mile51',
    number: '05',
    title: 'Mile 51',
    eyebrow: 'New Mexico • 1994 • 3.2 Miles from Area 51',
    url: 'mile51/',
    domain: 'arcadegrenade.com/mile51/',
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
  }
];

const FILTERS = [
  { id: 'all', label: 'All Worlds' },
  { id: '3D Open World', label: '3D Open World' },
  { id: 'Sandbox', label: 'Sandbox' },
  { id: 'Strategy', label: 'Strategy' },
  { id: 'RPG', label: 'RPG' },
  { id: 'Survival Horror', label: 'Survival Horror' }
];

/* ==========================================================================
   State & DOM Elements
   ========================================================================== */

let activeFilter = 'all';

const rootEl = document.documentElement;
const filterBarEl = document.getElementById('filterBar');
const gamesGridEl = document.getElementById('gamesGrid');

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
  const isFeaturedLayout = activeFilter === 'all' && list.length === 5;
  gamesGridEl.classList.toggle('is-bento', isFeaturedLayout);

  gamesGridEl.innerHTML = list
    .map((game, idx) => {
      const isFeaturedCard = isFeaturedLayout && idx === 0;
      return `
      <article
        class="game-card ${isFeaturedCard ? 'is-featured' : ''}"
        data-id="${game.id}"
        style="--card-accent: ${game.accent}; --card-accent-rgb: ${game.accentRgb}; --card-ink: ${game.accentInk};"
      >
        <span class="tactical-corner tl" aria-hidden="true"></span>
        <span class="tactical-corner tr" aria-hidden="true"></span>
        <a
          class="card-media-link"
          href="${game.url}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Play ${game.title} in a new tab"
        >
          <img class="card-img" src="${game.image}" alt="${game.title} cover artwork" loading="${isFeaturedCard ? 'eager' : 'lazy'}" />
          <div class="card-media-scrim"></div>
          <div class="card-top-badges">
            <span class="card-badge-group">
              <span class="card-num">${game.number}</span>
              ${isFeaturedCard ? '<span class="card-featured-pill">&#9733; Featured</span>' : ''}
            </span>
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
          <p class="card-desc">${isFeaturedCard ? game.fullSummary : game.shortDesc}</p>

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
    `;
    })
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
  intelModal.classList.remove('is-open');
  intelModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  setTimeout(() => {
    intelModal.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }, 200);
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */

modalCloseBtn.addEventListener('click', closeIntelModal);
intelModal.addEventListener('click', (e) => {
  if (e.target === intelModal) closeIntelModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !intelModal.hidden) {
    closeIntelModal();
  }
});

// Mobile banner Share / Copy Link button
const shareHubBtn = document.getElementById('shareHubBtn');
if (shareHubBtn) {
  shareHubBtn.addEventListener('click', async () => {
    const shareUrl = 'https://arcadegrenade.com/';
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Arcade Grenade', url: shareUrl });
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        window.prompt('Copy link to open on desktop:', shareUrl);
        return;
      }
      shareHubBtn.textContent = 'Link Copied ✓';
      setTimeout(() => {
        shareHubBtn.textContent = 'Share / Copy Link';
      }, 2200);
    } catch (_err) {
      // User canceled share sheet
    }
  });
}

// Boot (keep Arcade Grenade molten orange default atmosphere until a card is hovered)
renderFilters();
renderCards();
