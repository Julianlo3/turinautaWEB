/* ==========================================================================
   Turinauta Landing — Ciclo 2: Mockup Interactivo Fiel + Sincronización
   ========================================================================== */

const RELEASE_CONFIG = {
  owner: 'Julianlo3',
  repo: 'turinautaWEB',
  fallbackLatestUrl: 'https://github.com/Julianlo3/turinautaWEB/releases/latest',
  releasesPageUrl: 'https://github.com/Julianlo3/turinautaWEB/releases',
};

/**
 * Ilustraciones vectoriales traducidas 1:1 desde Illustrations.kt (Compose Canvas)
 */
const ILLUSTRATIONS = {
  gastronomia: `
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M34 36 Q29 27 34 18" stroke="#C48A2D" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M50 36 Q45 27 50 18" stroke="#C48A2D" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M66 36 Q61 27 66 18" stroke="#C48A2D" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="18" y1="48" x2="82" y2="48" stroke="#135054" stroke-width="7" stroke-linecap="round"/>
      <circle cx="50" cy="42" r="6" fill="#C48A2D"/>
      <rect x="22" y="50" width="56" height="34" rx="14" stroke="#135054" stroke-width="7" stroke-linejoin="round"/>
      <line x1="28" y1="90" x2="72" y2="90" stroke="#C48A2D" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
  artesanias: `
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <rect x="18" y="16" width="64" height="68" rx="8" stroke="#135054" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="34" y1="20" x2="34" y2="80" stroke="#135054" stroke-opacity="0.45" stroke-width="3.5"/>
      <line x1="50" y1="20" x2="50" y2="80" stroke="#135054" stroke-opacity="0.45" stroke-width="3.5"/>
      <line x1="66" y1="20" x2="66" y2="80" stroke="#135054" stroke-opacity="0.45" stroke-width="3.5"/>
      <path d="M50 30 L70 50 L50 70 L30 50 Z" stroke="#C48A2D" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="50" cy="50" r="5.5" fill="#135054"/>
    </svg>`,
  cultura: `
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M20 84 V46 C20 14 80 14 80 46 V84" stroke="#135054" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="14" y1="84" x2="86" y2="84" stroke="#135054" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M32.7 50 A20 20 0 0 1 67.3 50" stroke="#C48A2D" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="50" cy="62" r="8" fill="#C48A2D"/>
    </svg>`,
  amasijos: `
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="42" r="16" fill="#C48A2D"/>
      <circle cx="33" cy="48" r="12" fill="#C48A2D" fill-opacity="0.78"/>
      <circle cx="67" cy="48" r="12" fill="#C48A2D" fill-opacity="0.78"/>
      <path d="M16 54 H84 L74 84 H26 Z" fill="#EAE2D3" stroke="#135054" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="22" y1="69" x2="78" y2="69" stroke="#135054" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  ceramica: `
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M36 20 H64 L60 34 C84 44 82 74 64 84 H36 C18 74 16 44 40 34 Z" stroke="#135054" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="27" y1="56" x2="73" y2="56" stroke="#C48A2D" stroke-width="6" stroke-linecap="round"/>
      <circle cx="38" cy="67" r="3.8" fill="#C48A2D"/>
      <circle cx="50" cy="67" r="3.8" fill="#C48A2D"/>
      <circle cx="62" cy="67" r="3.8" fill="#C48A2D"/>
    </svg>`,
  cafe: `
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M38 34 Q33 25 38 16" stroke="#C48A2D" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M54 34 Q49 25 54 16" stroke="#C48A2D" stroke-width="5.5" stroke-linecap="round"/>
      <rect x="20" y="42" width="48" height="38" rx="12" stroke="#135054" stroke-width="6.5"/>
      <path d="M68 48 A11 12 0 0 1 68 70" stroke="#135054" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="16" y1="86" x2="74" y2="86" stroke="#C48A2D" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
};

const PLACES = [
  {
    id: 'cocina-barrio',
    name: 'Cocina del Barrio',
    category: 'Gastronomía',
    description: 'Recetas tradicionales de cocina caucana preparadas al fogón.',
    hours: null,
    address: 'Sector histórico · Calle 4',
    coords: '2.4419, -76.6063',
    stamp: 'Sabores de Fogón',
    collectionId: 'sabores-cafe',
    art: 'gastronomia',
  },
  {
    id: 'taller-tejido',
    name: 'Taller de tejido',
    category: 'Artesanías',
    description: 'Tejidos en telar manual con fibras naturales y tintes locales.',
    hours: 'Lun a vie, 9:00–12:00',
    address: 'Barrio Bolívar · Cra. 6',
    coords: '2.4442, -76.6021',
    stamp: 'Hilos y Telar',
    collectionId: 'oficios-cultura',
    art: 'artesanias',
  },
  {
    id: 'espacio-esquina',
    name: 'Espacio cultural La Esquina',
    category: 'Cultura',
    description: 'Agenda comunitaria de música acústica, lectura y encuentros.',
    hours: 'Mar a sáb, 14:00–19:00',
    address: 'Centro · Esquina Calle 5',
    coords: '2.4405, -76.6085',
    stamp: 'Acordes del Barrio',
    collectionId: 'oficios-cultura',
    art: 'cultura',
  },
  {
    id: 'amasijos-abuela',
    name: 'Amasijos de la Abuela',
    category: 'Gastronomía',
    description: 'Envueltos, carantanta y horneados de maíz molido a diario.',
    hours: 'Mié a dom, 15:00–19:30',
    address: 'Zona tradicional · Calle 7',
    coords: '2.4460, -76.6092',
    stamp: 'Maíz y Tradición',
    collectionId: 'sabores-cafe',
    art: 'amasijos',
  },
  {
    id: 'ceramica-ancestral',
    name: 'Taller de cerámica ancestral',
    category: 'Artesanías',
    description: 'Piezas moldeadas a mano en barro cocido y demostraciones.',
    hours: null,
    address: 'Callejón artesanal · Cra. 8',
    coords: '2.4431, -76.6074',
    stamp: 'Barro Vivo',
    collectionId: 'oficios-cultura',
    art: 'ceramica',
  },
  {
    id: 'tostadora-cafe',
    name: 'Tostadora de café de origen',
    category: 'Emprendimientos',
    description: 'Micro-lotes del Cauca tostados en el sitio y barra de filtrados.',
    hours: 'Lun a sáb, 8:30–18:00',
    address: 'Pasaje central · Calle 3',
    coords: '2.4412, -76.6050',
    stamp: 'Grano de Altura',
    collectionId: 'sabores-cafe',
    art: 'cafe',
  },
];

const ROUTES = [
  {
    id: 'oficios-saberes',
    title: 'Oficios y saberes locales',
    subtitle: 'Talleres de tejido, barro vivo y encuentro cultural a paso lento.',
    stops: ['taller-tejido', 'ceramica-ancestral', 'espacio-esquina'],
  },
  {
    id: 'sabores-cotidianos',
    title: 'Sabores cotidianos de Popayán',
    subtitle: 'Fogón tradicional, amasijos de maíz y café de origen del Cauca.',
    stops: ['cocina-barrio', 'amasijos-abuela', 'tostadora-cafe'],
  },
];

const COLLECTIONS = [
  {
    id: 'sabores-cafe',
    title: 'Sabores y Café',
    placeIds: ['cocina-barrio', 'amasijos-abuela', 'tostadora-cafe'],
  },
  {
    id: 'oficios-cultura',
    title: 'Oficios y Cultura',
    placeIds: ['taller-tejido', 'ceramica-ancestral', 'espacio-esquina'],
  },
];

const CATEGORIES = ['Todos', 'Gastronomía', 'Artesanías', 'Cultura', 'Emprendimientos'];

const state = {
  tab: 'explore',
  selectedPlaceId: null,
  category: 'Todos',
  query: '',
  sortAsc: false,
  signedIn: true,
  earnedIds: new Set(['cocina-barrio', 'taller-tejido']),
  lastUnlockedId: null,
};

function getPlaceById(id) {
  return PLACES.find((p) => p.id === id);
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderStampsBoard() {
  const board = document.getElementById('stamps-board');
  if (!board) return;

  board.innerHTML = PLACES.map((place, index) => {
    const earned = state.signedIn && state.earnedIds.has(place.id);
    const code = String(index + 1).padStart(2, '0');
    return `
      <button
        type="button"
        class="stamp-tile ${earned ? 'is-earned' : ''}"
        data-open-place="${place.id}"
        aria-label="Ver ficha de ${place.name}, sello ${place.stamp}, estado ${earned ? 'obtenida' : 'pendiente'}"
      >
        <span class="stamp-code" aria-hidden="true">#${code}</span>
        <div class="stamp-art">${ILLUSTRATIONS[place.art]}</div>
        <span class="stamp-tile-cat">${place.category}</span>
        <strong class="stamp-tile-name">${place.stamp}</strong>
        <span class="stamp-tile-place">${place.name}</span>
        <span class="stamp-status ${earned ? 'is-earned' : 'is-pending'}">
          ${earned ? '&#10003; Obtenida' : '&#9675; Pendiente'}
        </span>
      </button>
    `;
  }).join('');
}

function syncBottomTabs() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    const active = btn.dataset.tab === state.tab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function renderExploreScreen() {
  const filtered = PLACES.filter((place) => {
    const matchCat = state.category === 'Todos' || place.category === state.category;
    const matchQuery = !state.query || place.name.toLowerCase().includes(state.query.trim().toLowerCase());
    return matchCat && matchQuery;
  });

  if (state.sortAsc) {
    filtered.sort((a, b) => a.name.localeCompare(b.name, 'es'));
  }

  return `
    <div class="app-topbar">
      <div class="app-brand">
        <svg width="24" height="24" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="50" fill="#135054"/>
          <path d="M 26 68 C 34 34, 56 68, 68 34" fill="none" stroke="#FAF7F2" stroke-width="8.5" stroke-linecap="round"/>
          <circle cx="26" cy="68" r="5.5" fill="#FAF7F2"/>
          <circle cx="70" cy="32" r="11" fill="#C48A2D"/>
        </svg>
        <span class="app-brand-name">Turinauta</span>
      </div>
      <span class="city-pill">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#135054" stroke-width="2.2" aria-hidden="true"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg>
        Popayán
      </span>
    </div>

    <div class="app-search">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input type="text" id="mock-search" value="${escapeHtml(state.query)}" placeholder="Buscar lugares por nombre" aria-label="Buscar lugares en la vista previa" />
      ${state.query ? '<button type="button" class="app-search-clear" data-action="clear-search" aria-label="Limpiar búsqueda">&times;</button>' : ''}
    </div>

    <div class="chip-row" role="group" aria-label="Filtrar por categoría">
      ${CATEGORIES.map((cat) => `
        <button type="button" class="chip ${state.category === cat ? 'is-selected' : ''}" data-cat="${cat}">
          ${state.category === cat ? '&#10003; ' : ''}${cat}
        </button>
      `).join('')}
    </div>

    <button type="button" class="routes-banner" data-action="goto-routes">
      <span class="routes-banner-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="6" cy="19" r="2.5"/><path d="M8.5 19H16a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h7.5"/><circle cx="18" cy="7" r="2.5"/></svg>
      </span>
      <span class="routes-banner-text">
        <span class="routes-banner-title">Rutas temáticas</span>
        <span class="routes-banner-sub">${ROUTES.length} recorridos curados en Popayán</span>
      </span>
      <span aria-hidden="true">&rsaquo;</span>
    </button>

    <div class="app-list-head">
      <span class="app-list-title">Lugares para descubrir</span>
      <button type="button" class="app-sort-btn" data-action="toggle-sort">
        &uarr;&darr; ${state.sortAsc ? 'Nombre (A–Z)' : 'Destacados'}
      </button>
    </div>

    ${filtered.length === 0 ? `
      <div class="app-empty-card">
        <p>No encontramos lugares con ese filtro.</p>
        <button type="button" class="app-mini-btn" data-action="reset-filters">Limpiar búsqueda</button>
      </div>
    ` : `
      <div class="place-list">
        ${filtered.map((place) => {
          const visited = state.signedIn && state.earnedIds.has(place.id);
          return `
            <button type="button" class="place-card" data-place-id="${place.id}">
              <div class="place-thumb">${ILLUSTRATIONS[place.art]}</div>
              <div class="place-body">
                <span class="place-cat">${place.category}</span>
                <span class="place-name">${place.name}</span>
                <p class="place-desc">${place.description}</p>
                <span class="place-hours">
                  <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="flex-shrink:0;"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                  <span class="place-hours-text">${place.hours ?? 'Horario por confirmar'}</span>
                  ${visited ? '<span class="place-visited-dot">&#10003; Sellado</span>' : ''}
                </span>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `}
  `;
}

function renderPlaceDetailScreen(place) {
  const visited = state.signedIn && state.earnedIds.has(place.id);
  const justUnlocked = state.lastUnlockedId === place.id;

  return `
    <button type="button" class="app-back-btn" data-action="close-detail">
      &larr; Volver
    </button>

    <div class="detail-hero-card">
      <div class="detail-top">
        <div class="detail-art">${ILLUSTRATIONS[place.art]}</div>
        <div>
          <span class="place-cat">${place.category}</span>
          <strong class="place-name" style="font-size:0.95rem;">${place.name}</strong>
          <p class="place-desc" style="-webkit-line-clamp:3; margin-bottom:0;">${place.description}</p>
        </div>
      </div>

      <div class="detail-meta-list">
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#135054" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          <span>${place.hours ?? 'Horario por confirmar'}</span>
        </div>
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#135054" stroke-width="2" aria-hidden="true"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg>
          <span>${place.address}</span>
        </div>
      </div>
    </div>

    <div class="detail-stamp-box">
      <div>
        <span class="detail-stamp-label">Sello digital del lugar</span>
        <strong class="detail-stamp-name">${place.stamp}</strong>
      </div>
      <span class="stamp-status ${visited ? 'is-earned' : 'is-pending'}">
        ${visited ? '&#10003; Obtenida' : '&#9675; Pendiente'}
      </span>
    </div>

    ${visited ? `
      <button type="button" class="app-primary-cta is-visited" disabled>
        &#10003; Visita ya registrada
      </button>
    ` : `
      <button type="button" class="app-primary-cta" data-action="simulate-visit" data-place-id="${place.id}">
        ${state.signedIn ? 'Simular visita (foto + &le; 200 m)' : 'Iniciar con Google y registrar'}
      </button>
    `}

    ${justUnlocked ? `
      <div class="detail-toast" role="status">
        ¡Sello «${place.stamp}» añadido a tu colección!
      </div>
    ` : ''}

    <p class="detail-footnote">
      En la app real puedes validar tu visita con foto a &le; 200 m o reportar datos desactualizados en privado.
    </p>
  `;
}

function renderRoutesScreen() {
  return `
    <div class="app-screen-head">
      <h3 class="app-screen-title">Rutas temáticas</h3>
      <p class="app-screen-sub">${ROUTES.length} recorridos curados · ${PLACES.length} paradas en Popayán</p>
    </div>

    ${ROUTES.map((route) => `
      <article class="route-card">
        <div class="route-card-head">
          <strong class="route-card-title">${route.title}</strong>
          <span class="route-stops-count">${route.stops.length} paradas</span>
        </div>
        <p class="route-card-desc">${route.subtitle}</p>
        <div class="route-stop-list">
          ${route.stops.map((stopId, idx) => {
            const place = getPlaceById(stopId);
            const visited = state.signedIn && state.earnedIds.has(stopId);
            return `
              <button type="button" class="route-stop-btn" data-place-id="${place.id}">
                <span class="stop-index">${idx + 1}</span>
                <span class="stop-name">${place.name}</span>
                <span class="stop-badge">${visited ? '&#10003; Visitado' : 'Ver &rsaquo;'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </article>
    `).join('')}
  `;
}

function renderCollectionScreen() {
  const earnedCount = state.signedIn ? state.earnedIds.size : 0;
  const pct = Math.round((earnedCount / PLACES.length) * 100);

  return `
    <div class="app-screen-head">
      <h3 class="app-screen-title">Colección</h3>
      <p class="app-screen-sub">
        ${state.signedIn
          ? 'Sigue tu avance y revisa los sellos desbloqueados.'
          : 'Catálogo de sellos visible sin cuenta. Inicia sesión para guardar tu avance.'}
      </p>
    </div>

    <div class="col-summary">
      <div class="col-summary-row">
        <strong>${earnedCount} de ${PLACES.length} sellos</strong>
        <span>${pct}%</span>
      </div>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
    </div>

    ${COLLECTIONS.map((col) => {
      const colEarned = state.signedIn
        ? col.placeIds.filter((id) => state.earnedIds.has(id)).length
        : 0;
      const colPct = Math.round((colEarned / col.placeIds.length) * 100);

      return `
        <article class="col-card">
          <div class="col-card-head">
            <strong class="col-card-title">${col.title}</strong>
            <span class="col-card-count">${colEarned}/${col.placeIds.length}</span>
          </div>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" style="width:${colPct}%"></div>
          </div>
          <div class="col-stamp-rows">
            ${col.placeIds.map((id) => {
              const place = getPlaceById(id);
              const earned = state.signedIn && state.earnedIds.has(id);
              return `
                <button type="button" class="col-stamp-item ${earned ? '' : 'is-pending'}" data-place-id="${place.id}">
                  <div class="col-stamp-mini">${ILLUSTRATIONS[place.art]}</div>
                  <div class="col-stamp-text">
                    <strong>${place.stamp}</strong>
                    <span>${place.name}</span>
                  </div>
                  <span class="stamp-status ${earned ? 'is-earned' : 'is-pending'}">
                    ${earned ? '&#10003; Obtenida' : '&#9675; Pendiente'}
                  </span>
                </button>
              `;
            }).join('')}
          </div>
        </article>
      `;
    }).join('')}
  `;
}

function renderProfileScreen() {
  const earnedCount = state.signedIn ? state.earnedIds.size : 0;

  return `
    <div class="app-screen-head">
      <h3 class="app-screen-title">Perfil</h3>
      <p class="app-screen-sub">Tu cuenta de Google resguarda visitas y sellos.</p>
    </div>

    ${state.signedIn ? `
      <div class="profile-card">
        <div class="profile-row">
          <span class="profile-avatar" aria-hidden="true">TU</span>
          <div>
            <strong class="place-name" style="margin:0;">Explorador local</strong>
            <span class="place-hours">Sesión con Google activa</span>
          </div>
        </div>
        <div class="profile-stats">
          <div class="profile-stat">
            <strong>${earnedCount}</strong>
            <span>Visitas validadas</span>
          </div>
          <div class="profile-stat">
            <strong>${earnedCount}/${PLACES.length}</strong>
            <span>Sellos obtenidos</span>
          </div>
        </div>
        <button type="button" class="app-mini-btn" style="width:100%;" data-action="toggle-auth">
          Probar modo sin cuenta
        </button>
      </div>
    ` : `
      <div class="profile-card">
        <strong class="place-name" style="margin-bottom:4px;">Navegación sin cuenta</strong>
        <p class="place-desc" style="-webkit-line-clamp:4; margin-bottom:12px;">
          Puedes consultar todo el catálogo y las rutas libremente. Inicia sesión con Google solo cuando quieras guardar una visita.
        </p>
        <button type="button" class="app-primary-cta" data-action="toggle-auth">
          Continuar con Google (demo)
        </button>
      </div>
    `}
  `;
}

function renderAppScreen() {
  const screen = document.getElementById('app-screen');
  if (!screen) return;

  if (state.selectedPlaceId) {
    const place = getPlaceById(state.selectedPlaceId);
    if (place) {
      screen.innerHTML = renderPlaceDetailScreen(place);
      syncBottomTabs();
      return;
    }
  }

  if (state.tab === 'explore') {
    screen.innerHTML = renderExploreScreen();
  } else if (state.tab === 'routes') {
    screen.innerHTML = renderRoutesScreen();
  } else if (state.tab === 'collection') {
    screen.innerHTML = renderCollectionScreen();
  } else {
    screen.innerHTML = renderProfileScreen();
  }

  syncBottomTabs();
}

function wireMockupEvents() {
  const screen = document.getElementById('app-screen');
  if (!screen) return;

  // Bottom bar tabs
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.tab;
      state.selectedPlaceId = null;
      state.lastUnlockedId = null;
      renderAppScreen();
      screen.scrollTop = 0;
    });
  });

  // Delegated clicks inside phone screen
  screen.addEventListener('click', (event) => {
    const catBtn = event.target.closest('[data-cat]');
    if (catBtn) {
      state.category = catBtn.dataset.cat;
      renderAppScreen();
      return;
    }

    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      const { action } = actionEl.dataset;
      if (action === 'goto-routes') {
        state.tab = 'routes';
        state.selectedPlaceId = null;
        renderAppScreen();
        screen.scrollTop = 0;
      } else if (action === 'toggle-sort') {
        state.sortAsc = !state.sortAsc;
        renderAppScreen();
      } else if (action === 'clear-search') {
        state.query = '';
        renderAppScreen();
      } else if (action === 'reset-filters') {
        state.query = '';
        state.category = 'Todos';
        renderAppScreen();
      } else if (action === 'close-detail') {
        state.selectedPlaceId = null;
        state.lastUnlockedId = null;
        renderAppScreen();
      } else if (action === 'simulate-visit') {
        const placeId = actionEl.dataset.placeId;
        state.signedIn = true;
        state.earnedIds.add(placeId);
        state.lastUnlockedId = placeId;
        renderAppScreen();
        renderStampsBoard();
      } else if (action === 'toggle-auth') {
        state.signedIn = !state.signedIn;
        state.lastUnlockedId = null;
        renderAppScreen();
        renderStampsBoard();
      }
      return;
    }

    const placeBtn = event.target.closest('[data-place-id]');
    if (placeBtn) {
      state.selectedPlaceId = placeBtn.dataset.placeId;
      state.lastUnlockedId = null;
      renderAppScreen();
      screen.scrollTop = 0;
    }
  });

  // Search input inside phone screen
  screen.addEventListener('input', (event) => {
    if (event.target.id === 'mock-search') {
      const cursorPos = event.target.selectionStart;
      state.query = event.target.value;
      renderAppScreen();
      const nextInput = document.getElementById('mock-search');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(cursorPos, cursorPos);
      }
    }
  });
  // Click on any passport stamp tile opens its place inside the interactive phone
  const board = document.getElementById('stamps-board');
  if (board) {
    board.addEventListener('click', (event) => {
      const tile = event.target.closest('[data-open-place]');
      if (!tile) return;
      state.selectedPlaceId = tile.dataset.openPlace;
      state.lastUnlockedId = null;
      renderAppScreen();
      const stage = document.getElementById('vista-previa');
      if (stage) {
        stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
}

/* ==========================================================================
   GitHub Releases APK Resolver (Julianlo3/turinautaWEB)
   ========================================================================== */

function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function formatReleaseDate(isoDate) {
  if (!isoDate) return '';
  try {
    return new Intl.DateTimeFormat('es-CO', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return '';
  }
}

async function resolveLatestApkRelease() {
  const apiUrl = `https://api.github.com/repos/${RELEASE_CONFIG.owner}/${RELEASE_CONFIG.repo}/releases/latest`;
  const apkLinks = document.querySelectorAll('[data-apk-link]');
  const ctaLabels = document.querySelectorAll('[data-apk-cta-label]');
  const heroMeta = document.querySelector('[data-apk-meta]');
  const versionEl = document.getElementById('release-version');
  const detailsEl = document.getElementById('release-details');
  const sizeEl = document.getElementById('release-size');
  const filenameEl = document.getElementById('release-filename');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5500);

  try {
    const response = await fetch(apiUrl, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!response.ok) {
      // Sin release publicado aún (404) o límite de API: apuntar limpio a /releases
      apkLinks.forEach((link) => {
        if (link.getAttribute('href') !== '#descargar') {
          link.href = RELEASE_CONFIG.releasesPageUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
      });
      if (versionEl) versionEl.textContent = 'Distribución en GitHub Releases';
      if (detailsEl) detailsEl.textContent = 'Compatible con Android 7.0 (API 24) o superior · Próxima APK disponible aquí';
      return;
    }

    const release = await response.json();
    const apkAsset = Array.isArray(release.assets)
      ? release.assets.find((asset) => typeof asset.name === 'string' && asset.name.toLowerCase().endsWith('.apk'))
      : null;

    const tag = release.tag_name || release.name || 'Última versión';
    const published = formatReleaseDate(release.published_at);
    const sizeText = apkAsset ? formatFileSize(apkAsset.size) : '';
    const downloadUrl = apkAsset ? apkAsset.browser_download_url : (release.html_url || RELEASE_CONFIG.fallbackLatestUrl);

    apkLinks.forEach((link) => {
      if (link.getAttribute('href') !== '#descargar') {
        link.href = downloadUrl;
        if (apkAsset) {
          link.setAttribute('download', apkAsset.name);
        } else {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
      }
    });

    ctaLabels.forEach((label) => {
      label.textContent = `Descargar APK (${tag})`;
    });

    if (heroMeta) {
      heroMeta.textContent = [tag, sizeText, 'Android 7.0+'].filter(Boolean).join(' · ');
    }
    if (versionEl) {
      versionEl.textContent = `Turinauta ${tag}`;
    }
    if (detailsEl) {
      const parts = ['Android 7.0+ (API 24)'];
      if (published) parts.push(`Publicado el ${published}`);
      detailsEl.textContent = parts.join(' · ');
    }
    if (sizeEl && sizeText) {
      sizeEl.textContent = sizeText;
    }
    if (filenameEl && apkAsset) {
      filenameEl.textContent = apkAsset.name;
    }
  } catch {
    clearTimeout(timer);
    // Fallback silencioso y funcional sin errores visibles
  }
}

/* ==========================================================================
   Reproductor Editorial de Video + Capítulos Sincronizados
   ========================================================================== */

function formatVideoTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = String(total % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function initShowcaseVideo() {
  const video = document.getElementById('turinauta-video');
  const frame = document.getElementById('video-frame');
  const cover = document.getElementById('video-cover');
  const controls = document.getElementById('video-controls');
  const endcard = document.getElementById('video-endcard');
  const playBtn = document.getElementById('vc-play');
  const muteBtn = document.getElementById('vc-mute');
  const fsBtn = document.getElementById('vc-fullscreen');
  const scrubber = document.getElementById('vc-scrubber');
  const timeEl = document.getElementById('vc-time');
  const replayBtn = document.getElementById('video-replay-btn');
  const chapters = Array.from(document.querySelectorAll('.chapter-card'));

  if (!video || !frame || !cover || !controls) return;

  // Mejora progresiva: desactivar controles nativos solo cuando JS está listo
  video.controls = false;
  cover.hidden = false;
  controls.hidden = true;

  let hasStarted = false;
  let suppressAutoPauseUntil = 0;

  const getDuration = () => (Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 15);

  function updateProgressUI() {
    const duration = getDuration();
    const current = Math.min(video.currentTime || 0, duration);
    const pct = duration > 0 ? (current / duration) * 100 : 0;

    if (scrubber) {
      scrubber.max = String(duration);
      scrubber.value = String(current);
      scrubber.style.setProperty('--progress', `${pct.toFixed(2)}%`);
    }
    if (timeEl) {
      timeEl.textContent = `${formatVideoTime(current)} / ${formatVideoTime(duration)}`;
    }

    chapters.forEach((card) => {
      const start = parseFloat(card.dataset.seek || '0');
      const end = parseFloat(card.dataset.end || String(duration));
      const fill = card.querySelector('.chapter-bar-fill');
      const isActive = current >= start && current < end;
      const activeState = isActive || (current >= duration - 0.1 && end >= duration);
      card.classList.toggle('is-active', activeState);
      card.setAttribute('aria-pressed', activeState ? 'true' : 'false');

      if (fill) {
        let chPct = 0;
        if (current >= end) {
          chPct = 100;
        } else if (current > start) {
          chPct = ((current - start) / Math.max(end - start, 0.1)) * 100;
        }
        fill.style.width = `${Math.max(0, Math.min(100, chPct)).toFixed(1)}%`;
      }
    });
  }

  function syncPlayState() {
    const playing = !video.paused && !video.ended;
    frame.classList.toggle('is-playing', playing);
    frame.classList.toggle('is-muted', video.muted || video.volume === 0);

    if (playBtn) {
      playBtn.setAttribute('aria-label', playing ? 'Pausar video' : 'Reproducir video');
    }
    if (muteBtn) {
      const muted = video.muted || video.volume === 0;
      muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
      muteBtn.setAttribute('aria-label', muted ? 'Activar sonido' : 'Silenciar video');
    }
  }

  async function startPlayback(seekSeconds = null) {
    if (!hasStarted) {
      hasStarted = true;
      cover.hidden = true;
      controls.hidden = false;
      if (seekSeconds === null && video.currentTime < 0.2) {
        video.currentTime = 0;
      }
    }
    if (endcard) endcard.hidden = true;
    if (typeof seekSeconds === 'number') {
      video.currentTime = seekSeconds;
    } else if (video.ended) {
      video.currentTime = 0;
    }

    try {
      await video.play();
    } catch {
      // Si el navegador bloquea reproducción con audio, reintentar silenciado sin romper UX
      video.muted = true;
      try {
        await video.play();
      } catch {
        video.controls = true;
      }
    }
    syncPlayState();
    updateProgressUI();
  }

  function togglePlay() {
    if (!hasStarted || video.paused || video.ended) {
      startPlayback();
    } else {
      video.pause();
    }
  }

  cover.addEventListener('click', () => startPlayback(0));
  video.addEventListener('click', togglePlay);
  if (playBtn) playBtn.addEventListener('click', togglePlay);

  if (replayBtn) {
    replayBtn.addEventListener('click', () => startPlayback(0));
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      syncPlayState();
    });
  }

  if (scrubber) {
    scrubber.addEventListener('input', () => {
      const target = parseFloat(scrubber.value);
      if (Number.isFinite(target)) {
        if (!hasStarted) {
          hasStarted = true;
          cover.hidden = true;
          controls.hidden = false;
        }
        if (endcard) endcard.hidden = true;
        video.currentTime = target;
        updateProgressUI();
      }
    });
  }

  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (frame.requestFullscreen) {
        frame.requestFullscreen().catch(() => {});
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    });
  }

  chapters.forEach((card) => {
    card.addEventListener('click', () => {
      const target = parseFloat(card.dataset.seek || '0');
      startPlayback(Number.isFinite(target) ? target : 0);
    });
  });

  video.addEventListener('loadedmetadata', updateProgressUI);
  video.addEventListener('timeupdate', updateProgressUI);
  video.addEventListener('play', () => {
    if (endcard) endcard.hidden = true;
    syncPlayState();
  });
  video.addEventListener('pause', syncPlayState);
  video.addEventListener('volumechange', syncPlayState);
  video.addEventListener('ended', () => {
    syncPlayState();
    updateProgressUI();
    if (endcard) endcard.hidden = false;
  });

  // Atajos de teclado cuando el reproductor tiene foco
  frame.addEventListener('keydown', (event) => {
    if (event.target === scrubber) return;
    if (event.code === 'Space' || event.key === 'k' || event.key === 'K') {
      event.preventDefault();
      togglePlay();
    } else if (event.key === 'm' || event.key === 'M') {
      event.preventDefault();
      video.muted = !video.muted;
      syncPlayState();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      video.currentTime = Math.min(getDuration(), (video.currentTime || 0) + 3);
      updateProgressUI();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      video.currentTime = Math.max(0, (video.currentTime || 0) - 3);
      updateProgressUI();
    } else if (event.key === 'f' || event.key === 'F') {
      event.preventDefault();
      if (fsBtn) fsBtn.click();
    }
  });

  // Pausar automáticamente si el usuario se desplaza fuera de la sección del video
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            !entry.isIntersecting &&
            !video.paused &&
            !video.ended &&
            performance.now() > suppressAutoPauseUntil
          ) {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(frame);
  }

  // Enlaces con [data-play-video] (ej. CTA del Hero) desplazan y reproducen con audio
  document.querySelectorAll('[data-play-video]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      suppressAutoPauseUntil = performance.now() + 1100;
      const section = document.getElementById('video');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      startPlayback(0);
    });
  });

  // Exponer disparador limpio para enlaces del Hero u otras secciones
  window.TurinautaVideo = {
    playFromStart: () => startPlayback(0),
    pause: () => video.pause(),
  };

  syncPlayState();
  updateProgressUI();
}

document.addEventListener('DOMContentLoaded', () => {
  renderStampsBoard();
  renderAppScreen();
  wireMockupEvents();
  initShowcaseVideo();
  resolveLatestApkRelease();
});
