/* ==========================================================================
   ARCADE GRENADE — Game Catalog & Interactive Showcase Logic
   Add or edit games right here in the GAMES array!
   ========================================================================== */

const GAMES = [
  {
    id: 'biome-battles',
    number: '01',
    featured: true,
    title: 'Biome Battles',
    eyebrow: 'Toy-Box Battle Sandbox • 3D Army Clash',
    url: 'biome/',
    domain: 'arcadegrenade.com/biome/',
    genre: 'Battle Sandbox',
    categories: ['Sandbox', 'Strategy'],
    perspective: '3D Auto-Battler',
    shortDesc:
      'Ever wondered if a swarm of ants and three unicorns could take down a Roman legion and a tank? Paint two ridiculous armies onto a 3D tabletop battlefield, let them loose, and watch the toy-box mayhem unfold.',
    fullSummary:
      'Ever wondered if a swarm of ants and three unicorns could take down a Roman legion and a tank? Paint two ridiculous armies onto a 3D tabletop battlefield, let them loose, and watch the toy-box mayhem unfold.',
    highlights: [
      'Pit 12 wild fighters against each other—from Ants, Apes, and Tanks to T-Rexes, Zombies, and Unicorns',
      'Click and drag right onto the 3D battlefield to brush in single units, squads, or giant swarms',
      'Jump straight into 6 preset chaos matchups or cook up your own absurd battle',
      'Watch outnumbered fighters lose their nerve and bolt thanks to real-time morale'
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
    id: 'sparrow',
    number: '02',
    title: 'Sparrow',
    eyebrow: 'Bow for Hire • Open-World Archery',
    url: 'sparrow/',
    domain: 'arcadegrenade.com/sparrow/',
    genre: 'Archery RPG',
    categories: ['3D Open World', 'RPG'],
    perspective: '1st-Person 3D',
    shortDesc:
      'Start deep in the woods with a crooked homemade bow and see where your aim takes you. Explore five biomes, take on bounties and trick-shot duels, load up on crazy bow upgrades, and decide whether to become a folk hero—or go full outlaw and vanish into the shadows.',
    fullSummary:
      'Start deep in the woods with a crooked homemade bow and see where your aim takes you. Explore five biomes, take on bounties and trick-shot duels, load up on crazy bow upgrades, and decide whether to become a folk hero—or go full outlaw and vanish into the shadows.',
    highlights: [
      'Wander five open-world biomes—from green villages and snowy peaks to desert ruins and swamps',
      'Start with a crooked homemade willow bow and upgrade into wild shots like explosive arrows',
      'Take on hunts, bounties, trick-shot duels, cosmic archery trials, and boss fights',
      'Choose your reputation: become a beloved folk hero or go full outlaw with a Shadow Cloak'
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
    id: 'realms-of-command',
    number: '03',
    title: 'Realms of Command',
    eyebrow: 'Empires, Bluffs & Hidden Armies',
    url: 'realms/',
    domain: 'arcadegrenade.com/realms/',
    genre: 'Strategy',
    categories: ['Strategy'],
    perspective: 'Turn-Based',
    shortDesc:
      'Grow an empire, bluff your rivals, and hunt down their Kings. Enemy armies stay hidden behind mystery banners until you scout or clash, the map keeps expanding as you push outward, and anything from mythical bosses to troops going AWOL in Hawaii can flip a match on its head.',
    fullSummary:
      'Grow an empire, bluff your rivals, and hunt down their Kings. Enemy armies stay hidden behind mystery banners until you scout or clash, the map keeps expanding as you push outward, and anything from mythical bosses to troops going AWOL in Hawaii can flip a match on its head.',
    highlights: [
      'Pick from six distinct empires—Vikings, Romans, Greeks, Saxons, Druids, or Puebloans',
      'Outsmart rivals with Stratego-style hidden banners, spies, ambushes, and Supreme Generals',
      'Push into an expanding frontier full of underground caves, mythical bosses, and wild twists',
      'Play solo against bots or drop into instant online rooms with friends'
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
    id: 'hookup',
    number: '04',
    title: 'Hookup',
    eyebrow: 'Midnight Manhattan • 3rd-Person Sandbox',
    url: 'hookup/',
    domain: 'arcadegrenade.com/hookup/',
    genre: 'NYC Brawler',
    categories: ['3D Open World', 'Sandbox'],
    perspective: '3rd-Person Sandbox',
    shortDesc:
      'It’s midnight in Manhattan and every door is open. Grab a drink at a dive bar, try your luck flirting with strangers, climb onto the rooftops, dodge speeding yellow cabs—or pick a fight with mouthy street hecklers and launch them across the avenue.',
    fullSummary:
      'It’s midnight in Manhattan and every door is open. Play as a man or a woman, hit The Velvet Tap or O’Malley’s Dive, try your luck flirting with strangers, climb onto the rooftops, dodge speeding yellow cabs—or pick a fight with mouthy street hecklers and launch them across the avenue with zero health bars.',
    highlights: [
      'Play as a man or a woman and hit neon lounges, gritty dive bars, and bustling midnight streets',
      'Walk right into buildings, climb up to apartments, and leap across Manhattan rooftops',
      'Flirt over drinks, play goofy arcade minigames, or trade insults with loudmouth street hecklers',
      'Throw hands in chaotic zero-health-bar brawls where punches send people flying'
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
    id: 'mile51',
    number: '05',
    title: 'Mile 51',
    eyebrow: '1994 • Right Outside Area 51',
    url: 'mile51/',
    domain: 'arcadegrenade.com/mile51/',
    genre: 'Survival Horror',
    categories: ['Survival Horror', '3D Open World'],
    perspective: '1st-Person Mystery',
    shortDesc:
      'Congrats on landing the graveyard shift at a lonely roadside convenience store right outside Area 51. Ring up weird late-night customers, mop up messes you probably shouldn’t ask about, keep an eye on the desert, and try to make it to sunrise with your sanity intact.',
    fullSummary:
      'Congrats on landing the graveyard shift at a lonely roadside convenience store right outside Area 51. Ring up weird late-night customers, mop up messes you probably shouldn’t ask about, keep an eye on the desert, and try to make it to sunrise with your sanity intact.',
    highlights: [
      'Survive escalating graveyard shifts right down the road from Area 51 (or jump straight to any night)',
      'Juggle late-night store chores with creepy desert encounters and flashlight sweeps',
      'Keep tabs on perimeter cameras and spot what shouldn’t be there with a heat visor',
      'Coordinate your AI squad on the fly when things go sideways outside'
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
  { id: 'all', label: 'All Games' },
  { id: '3D Open World', label: 'Open World' },
  { id: 'Sandbox', label: 'Sandbox' },
  { id: 'Strategy', label: 'Strategy' },
  { id: 'RPG', label: 'RPG' },
  { id: 'Survival Horror', label: 'Horror' }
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
            Launch &#8599;
          </span>
        </a>

        <div class="card-body">
          <p class="card-eyebrow">${game.perspective}</p>
          <h3 class="card-title">
            <a href="${game.url}" target="_blank" rel="noopener noreferrer">${game.title}</a>
          </h3>
          <p class="card-desc">${isFeaturedCard ? game.fullSummary : game.shortDesc}</p>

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
              More Info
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
