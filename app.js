// Tarot Card Data Structure - will be enhanced by loading JSON
let tarotData = {};

// Image path configuration - using relative paths
const imagePaths = {
    1: {
        ra: "public/images/tarot/ra/magician.png",
        rws: "public/images/tarot/rws/magician.jpg",
        thoth: "public/images/tarot/thoth/magician.webp"
    },
    2: {
        ra: "public/images/tarot/ra/high-priestess.png",
        rws: "public/images/tarot/rws/high-priestess.jpg",
        thoth: "public/images/tarot/thoth/priestess.webp"
    },
    3: {
        ra: "public/images/tarot/ra/empress.png",
        rws: "public/images/tarot/rws/empress.jpg",
        thoth: "public/images/tarot/thoth/empress.webp"
    },
    4: {
        ra: "public/images/tarot/ra/emperor.png",
        rws: "public/images/tarot/rws/emperor.jpg",
        thoth: "public/images/tarot/thoth/emperor.webp"
    },
    5: {
        ra: "public/images/tarot/ra/hierophant.png",
        rws: "public/images/tarot/rws/hierophant.jpg",
        thoth: "public/images/tarot/thoth/hierophant.webp"
    },
    6: {
        ra: "public/images/tarot/ra/lovers.png",
        rws: "public/images/tarot/rws/lovers.jpg",
        thoth: "public/images/tarot/thoth/lovers.webp"
    },
    7: {
        ra: "public/images/tarot/ra/chariot.png",
        rws: "public/images/tarot/rws/chariot.jpg",
        thoth: "public/images/tarot/thoth/chariot.webp"
    },
    8: {
        ra: "public/images/tarot/ra/justice.png",
        rws: "public/images/tarot/rws/justice.jpg",
        thoth: "public/images/tarot/thoth/justice.webp"
    },
    9: {
        ra: "public/images/tarot/ra/sage.png",
        rws: "public/images/tarot/rws/sage.jpg",
        thoth: "public/images/tarot/thoth/sage.webp"
    },
    10: {
        ra: "public/images/tarot/ra/wheel.png",
        rws: "public/images/tarot/rws/wheel.jpg",
        thoth: "public/images/tarot/thoth/wheel.webp"
    },
    11: {
        ra: "public/images/tarot/ra/enchantress.png",
        rws: "public/images/tarot/rws/enchantress.jpg",
        thoth: "public/images/tarot/thoth/enchantress.webp"
    },
    12: {
        ra: "public/images/tarot/ra/hangedman.png",
        rws: "public/images/tarot/rws/hangedman.jpg",
        thoth: "public/images/tarot/thoth/hangedman.webp"
    },
    13: {
        ra: "public/images/tarot/ra/death.png",
        rws: "public/images/tarot/rws/death.jpg",
        thoth: "public/images/tarot/thoth/death.webp"
    },
    14: {
        ra: "public/images/tarot/ra/alchemist.png",
        rws: "public/images/tarot/rws/alchemist.jpg",
        thoth: "public/images/tarot/thoth/alchemist.webp"
    },
    15: {
        ra: "public/images/tarot/ra/devil.png",
        rws: "public/images/tarot/rws/devil.jpg",
        thoth: "public/images/tarot/thoth/devil.webp"
    },
    16: {
        ra: "public/images/tarot/ra/lightning.png",
        rws: "public/images/tarot/rws/lightning.jpg",
        thoth: "public/images/tarot/thoth/lightning.webp"
    },
    17: {
        ra: "public/images/tarot/ra/star.png",
        rws: "public/images/tarot/rws/star.jpg",
        thoth: "public/images/tarot/thoth/star.webp"
    },
    18: {
        ra: "public/images/tarot/ra/moon.png",
        rws: "public/images/tarot/rws/moon.jpg",
        thoth: "public/images/tarot/thoth/moon.webp"
    },
    19: {
        ra: "public/images/tarot/ra/sun.png",
        rws: "public/images/tarot/rws/sun.jpg",
        thoth: "public/images/tarot/thoth/sun.webp"
    },
    20: {
        ra: "public/images/tarot/ra/judgement.png",
        rws: "public/images/tarot/rws/judgement.jpg",
        thoth: "public/images/tarot/thoth/judgement.webp"
    },
    21: {
        ra: "public/images/tarot/ra/world.png",
        rws: "public/images/tarot/rws/world.jpg",
        thoth: "public/images/tarot/thoth/world.webp"
    },
    22: {
        ra: "public/images/tarot/ra/fool.png",
        rws: "public/images/tarot/rws/fool.jpg",
        thoth: "public/images/tarot/thoth/fool.webp"
    }
};

// Basic card names and positions (fallback if JSON doesn't load)
const basicCardData = {
    1: { name: "The Magician", raName: "Matrix of the Mind", cycle: "mind", position: "matrix" },
    2: { name: "The High Priestess", raName: "Potentiator of the Mind", cycle: "mind", position: "potentiator" },
    3: { name: "The Empress", raName: "Catalyst of the Mind", cycle: "mind", position: "catalyst" },
    4: { name: "The Emperor", raName: "Experience of the Mind", cycle: "mind", position: "experience" },
    5: { name: "The Hierophant", raName: "Significator of the Mind", cycle: "mind", position: "significator" },
    6: { name: "The Two Paths", raName: "Transformation of the Mind", cycle: "mind", position: "transformation" },
    7: { name: "The Chariot", raName: "Great Way of the Mind", cycle: "mind", position: "great-way" },
    8: { name: "Justice", raName: "Matrix of the Body", cycle: "body", position: "matrix" },
    9: { name: "The Sage", raName: "Potentiator of the Body", cycle: "body", position: "potentiator" },
    10: { name: "Wheel of Fortune", raName: "Catalyst of the Body", cycle: "body", position: "catalyst" },
    11: { name: "The Enchantress", raName: "Experience of the Body", cycle: "body", position: "experience" },
    12: { name: "The Martyr", raName: "Significator of the Body", cycle: "body", position: "significator" },
    13: { name: "Death", raName: "Transformation of the Body", cycle: "body", position: "transformation" },
    14: { name: "The Alchemist", raName: "Great Way of the Body", cycle: "body", position: "great-way" },
    15: { name: "The Devil", raName: "Matrix of the Spirit", cycle: "spirit", position: "matrix" },
    16: { name: "Lightning Struck Tower", raName: "Potentiator of the Spirit", cycle: "spirit", position: "potentiator" },
    17: { name: "The Star", raName: "Catalyst of the Spirit", cycle: "spirit", position: "catalyst" },
    18: { name: "The Moon", raName: "Experience of the Spirit", cycle: "spirit", position: "experience" },
    19: { name: "The Sun", raName: "Significator of the Spirit", cycle: "spirit", position: "significator" },
    20: { name: "Awakening", raName: "Transformation of the Spirit", cycle: "spirit", position: "transformation" },
    21: { name: "The World", raName: "Great Way of the Spirit", cycle: "spirit", position: "great-way" },
    22: { name: "The Fool", raName: "The Choice", cycle: "spirit", position: "choice" }
};


// Merge the basic data, image paths and (optionally) the enhanced JSON descriptions into tarotData
function mergeCardData(enhancedData) {
    for (const num in basicCardData) {
        tarotData[num] = {
            ...basicCardData[num],
            images: imagePaths[num],
            framework: "",
            character: "",
            symbols: [],
            levels: {},
            raNote: "",
            raQuotes: [],
            polarizedExpressions: {},
            distortions: [],
            jungian: "",
            lacanian: "",
            sources: []
        };

        if (enhancedData && enhancedData[num]) {
            tarotData[num] = {
                ...tarotData[num],
                ...enhancedData[num],
                images: imagePaths[num] // Keep image paths from our config
            };
        }
    }
}

// Load enhanced descriptions from JSON
async function loadEnhancedData() {
    try {
        const response = await fetch('tarot_card_descriptions.json');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        mergeCardData(await response.json());
        return true;
    } catch (error) {
        console.warn('Could not load card descriptions; showing basic card data only.', error);
        return false;
    }
}


// Application State
let currentView = 'grid';
let currentCard = null;
let currentDeck = 0;      // detail view deck: 0=Ra/Fathman, 1=RWS, 2=Thoth
let currentGridDeck = 0;  // grid deck
let previousView = null;
let gridScrollY = 0;
// Browser history: each view gets its own address (?card=5, ?cycle=mind, ?position=catalyst),
// so the phone's Back button moves back through the app instead of leaving it.
let restoringHistory = false;
let lastFocus = null;
let appHistoryDepth = 0;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

// Must match the "Mobile Portrait Mode" media query in styles.css
const mobileGridQuery = window.matchMedia('(max-width: 500px), (max-width: 768px) and (orientation: portrait)');

// The desktop grid as written in index.html, kept so we can switch back without reloading the page
let desktopGrid = null;
const shortNames = {};

const POSITIONS = [
    { key: 'matrix', label: 'Matrix' },
    { key: 'potentiator', label: 'Poten&shy;tiator' },
    { key: 'catalyst', label: 'Catalyst' },
    { key: 'experience', label: 'Experi&shy;ence' },
    { key: 'significator', label: 'Signifi&shy;cator' },
    { key: 'transformation', label: 'Trans&shy;formation' },
    { key: 'great-way', label: 'Great Way' }
];
const CYCLES = ['mind', 'body', 'spirit'];

function escapeHTML(value) {
    return String(value).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function captureDesktopGrid() {
    const header = document.querySelector('.grid-header');
    const content = document.querySelector('.grid-content');
    desktopGrid = { header: header.innerHTML, content: content.innerHTML };
    content.querySelectorAll('.card-cell[data-archetype]').forEach(cell => {
        const name = cell.querySelector('.card-name');
        if (name) shortNames[cell.dataset.archetype] = name.textContent.trim();
    });
}

function findArchetype(cycle, position) {
    for (const [num, card] of Object.entries(basicCardData)) {
        if (card.cycle === cycle && card.position === position && num !== '22') return num;
    }
    return null;
}

function buildMobileGrid(header, content) {
    header.innerHTML = '<div class="spacer"></div>' + CYCLES.map(cycle =>
        `<div class="column-header mobile-cycle" data-cycle="${cycle}" role="button" tabindex="0">${cycle.toUpperCase()}</div>`
    ).join('');

    content.innerHTML = POSITIONS.map(pos => {
        let row = `<div class="row-header mobile-position" data-position="${pos.key}" role="button" tabindex="0">${pos.label}</div>`;
        CYCLES.forEach(cycle => {
            const num = findArchetype(cycle, pos.key);
            if (!num) {
                row += '<div class="card-cell card-placeholder"></div>';
                return;
            }
            const card = basicCardData[num];
            const label = shortNames[num] || card.name;
            row += `
                <div class="card-cell mobile-card cycle-${cycle}" data-archetype="${num}" data-cycle="${cycle}" data-position="${pos.key}">
                    <img src="${imagePaths[num].ra}" alt="${escapeHTML(card.name)}">
                    <span class="card-name">${escapeHTML(label)}</span>
                </div>`;
        });
        return row;
    }).join('');
}

// Switch the grid between the 7-column desktop layout and the 3-column phone layout.
// Called on load and whenever the media query changes; never reloads the page.
function applyGridLayout() {
    const header = document.querySelector('.grid-header');
    const content = document.querySelector('.grid-content');
    if (!header || !content || !desktopGrid) return;

    const wantMobile = mobileGridQuery.matches;
    const isMobile = content.classList.contains('mobile-rebuilt');
    if (wantMobile === isMobile) return;

    if (wantMobile) {
        buildMobileGrid(header, content);
        content.classList.add('mobile-rebuilt');
    } else {
        header.innerHTML = desktopGrid.header;
        content.innerHTML = desktopGrid.content;
        content.classList.remove('mobile-rebuilt');
    }
    makeGridFocusable();
    updateGridDeckImages(currentGridDeck);
}

function makeGridFocusable() {
    document.querySelectorAll('#grid-view .card-cell[data-archetype], #grid-view .column-header, #grid-view .row-header').forEach(el => {
        el.setAttribute('tabindex', '0');
        el.setAttribute('role', 'button');
    });
}

function initializeTheme() {
    // Default to dark mode for synthwave theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }
}

function handleGridActivate(target) {
    const cell = target.closest('.card-cell[data-archetype]');
    if (cell) {
        showCardDetail(parseInt(cell.dataset.archetype, 10));
        return true;
    }
    const header = target.closest('.column-header, .row-header');
    if (header) {
        if (header.dataset.position) {
            showFocusedView('position', header.dataset.position);
        } else if (header.dataset.cycle) {
            showFocusedView('cycle', header.dataset.cycle);
        }
        return true;
    }
    return false;
}

function initializeEventListeners() {
    document.getElementById('home-button').addEventListener('click', goHome);

    document.getElementById('theme-toggle').addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });

    const gridDeckSlider = document.getElementById('grid-deck-slider');
    if (gridDeckSlider) {
        gridDeckSlider.addEventListener('input', (e) => {
            currentGridDeck = parseInt(e.target.value, 10);
            updateGridDeckImages(currentGridDeck);
        });
    }

    // One delegated listener covers both grid layouts, so rebuilding the grid needs no re-binding
    const gridView = document.getElementById('grid-view');
    gridView.addEventListener('click', (e) => {
        if (handleGridActivate(e.target)) e.preventDefault();
    });
    gridView.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && handleGridActivate(e.target)) e.preventDefault();
    });

    // The Fool
    document.querySelectorAll('.card-small').forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.addEventListener('click', () => showCardDetail(22));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showCardDetail(22);
            }
        });
    });

    document.getElementById('prev-card').addEventListener('click', () => navigateCard(-1));
    document.getElementById('next-card').addEventListener('click', () => navigateCard(1));

    document.getElementById('deck-slider').addEventListener('input', (e) => {
        currentDeck = parseInt(e.target.value, 10);
        updateCardImage();
    });

    document.addEventListener('keydown', (e) => {
        if (currentView !== 'detail') return;
        if (e.target.matches && e.target.matches('input, textarea, select')) return;
        if (e.key === 'ArrowLeft') {
            navigateCard(-1);
        } else if (e.key === 'ArrowRight') {
            navigateCard(1);
        } else if (e.key === 'Escape') {
            goBackInApp();
        }
    });

    // Swipe between cards on phones. Ignore mostly-vertical gestures (scrolling)
    // and drags that start on the deck slider.
    const detailView = document.getElementById('detail-view');
    let touchStart = null;
    detailView.addEventListener('touchstart', (e) => {
        if (e.target.closest('input[type="range"]')) {
            touchStart = null;
            return;
        }
        const t = e.changedTouches[0];
        touchStart = { x: t.clientX, y: t.clientY };
    }, { passive: true });
    detailView.addEventListener('touchend', (e) => {
        if (!touchStart) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touchStart.x;
        const dy = t.clientY - touchStart.y;
        touchStart = null;
        if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        navigateCard(dx < 0 ? 1 : -1);
    }, { passive: true });

    if (mobileGridQuery.addEventListener) {
        mobileGridQuery.addEventListener('change', applyGridLayout);
    } else if (mobileGridQuery.addListener) {
        mobileGridQuery.addListener(applyGridLayout);
    }

    window.addEventListener('popstate', (e) => {
        if (appHistoryDepth > 0) appHistoryDepth--;
        renderFromState(e.state || stateFromURL());
    });
}

// ---- Browser history ----

function urlForState(state) {
    const params = new URLSearchParams();
    if (state.view === 'detail') params.set('card', state.card);
    else if (state.view === 'focused') params.set(state.type, state.value);
    const query = params.toString();
    return window.location.pathname + (query ? '?' + query : '');
}

function recordState(state, replace) {
    if (restoringHistory) return;
    const url = urlForState(state);
    if (replace || (history.state && history.state.view === state.view && urlForState(history.state) === url)) {
        history.replaceState(state, '', url);
    } else {
        history.pushState(state, '', url);
        appHistoryDepth++;
    }
}

function stateFromURL() {
    const params = new URLSearchParams(window.location.search);
    const card = parseInt(params.get('card'), 10);
    if (card >= 1 && card <= 22) return { view: 'detail', card, from: 'grid' };
    const cycle = params.get('cycle');
    if (['mind', 'body', 'spirit'].includes(cycle)) return { view: 'focused', type: 'cycle', value: cycle };
    const position = params.get('position');
    if (position && document.querySelector(`.column-header[data-position="${CSS.escape(position)}"]`)) {
        return { view: 'focused', type: 'position', value: position };
    }
    return { view: 'grid' };
}

function renderFromState(state) {
    restoringHistory = true;
    try {
        if (state.view === 'detail' && tarotData[state.card]) {
            if (state.from === 'focused' && state.focus) {
                showFocusedView(state.focus.type, state.focus.value);
            }
            showCardDetail(state.card, state.from || 'grid');
        } else if (state.view === 'focused') {
            showFocusedView(state.type, state.value);
        } else {
            showView('grid');
        }
    } finally {
        restoringHistory = false;
    }
}

function goHome() {
    if (currentView === 'grid') return;
    showView('grid');
    recordState({ view: 'grid' });
}

// Escape on a card goes back the same way the Back button would.
function goBackInApp() {
    if (appHistoryDepth > 0) {
        history.back();
    } else if (previousView === 'focused' && lastFocus) {
        showFocusedView(lastFocus.type, lastFocus.value);
    } else {
        goHome();
    }
}

function updateGridDeckImages(deckIndex) {
    const deckTypes = ['ra', 'rws', 'thoth'];
    const selectedDeck = deckTypes[deckIndex] || 'ra';

    document.querySelectorAll('#grid-view .card-cell[data-archetype] img').forEach(img => {
        const archetype = img.closest('.card-cell').dataset.archetype;
        if (imagePaths[archetype]) img.src = imagePaths[archetype][selectedDeck];
    });

    document.querySelectorAll('.card-small img').forEach(img => {
        img.src = imagePaths[22][selectedDeck];
    });
}

function showView(viewName) {
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
    document.getElementById(`${viewName}-view`).classList.add('active');
    if (currentView === 'grid' && viewName !== 'grid') gridScrollY = window.scrollY;
    currentView = viewName;
    // Start each card or group view at the top; return to the same spot on the grid
    window.scrollTo(0, viewName === 'grid' ? gridScrollY : 0);
}


function showFocusedView(type, value) {
    previousView = 'grid';
    const focusedContent = document.getElementById('focused-content');
    const focusedTitle = document.getElementById('focused-title');

    focusedContent.innerHTML = '';

    // Cycle and position descriptions
    const cycleDescriptions = {
        mind: `<p>The Mind Cycle (Archetypes 1-7) explores consciousness and the relationship between the conscious and unconscious mind. These archetypes show how we think, process catalyst, and develop our mental frameworks for understanding reality.</p>
        <p>The mind must be initiated before body and spirit, making this the foundational cycle for spiritual evolution. Ra emphasizes that the mind complex is the first to be developed, as without clear thinking and processing of catalyst, neither body nor spirit can progress effectively.</p>
        <p><strong>The Journey:</strong> Beginning with the Magician (conscious mind reaching toward potential), through the High Priestess (vast unconscious reservoir), the Empress (catalyst emerging), the Emperor (experience crystallizing), the Hierophant (the whole self processing), the Two Paths (choosing polarity), to the Chariot (conquering self through will).</p>`,

        body: `<p>The Body Cycle (Archetypes 8-14) deals with action, manifestation, and how we interact with the physical illusion. While the mind processes internally, the body acts externally. These archetypes show how our mental processing manifests in physical reality.</p>
        <p>The body complex is the creature of the mind and is the instrument of manifestation for the fruits of mind and spirit. It experiences catalyst in a more crude and unprocessed form than mind, dealing with pain, pleasure, disease, health, and all physical sensation.</p>
        <p><strong>The Journey:</strong> From Justice (balanced physical vehicle), through the Sage (wisdom of physical experience), the Wheel (fortune and catalyst), the Enchantress (physical experience integrating), the Martyr (crucified between paths), Death (transformation of action), to the Alchemist (mastery of physical manifestation).</p>`,

        spirit: `<p>The Spirit Cycle (Archetypes 15-21) represents our connection to the One Infinite Creator and the shuttle between mind and body. Spirit is neither created nor destroyed but is the channel through which unity and love flow into the experience of the entity.</p>
        <p>The spirit complex is the least distorted of the three complexes available for analysis and is the most difficult to discuss. Spirit is what enables contact with intelligent infinity and the opening to the greater self beyond the veiled experience.</p>
        <p><strong>The Journey:</strong> From the Devil (bondage to material, or freedom through it), through the Tower (lightning flash of revelation), the Star (hope and faith catalyst), the Moon (shadows of spirit experience), the Sun (radiant significator), Awakening (calling to transformation), to the World (dancing union with all).</p>`
    };

    const positionDescriptions = {
        matrix: `<p><strong>The Matrix</strong> is the foundation and stage upon which experience unfolds. It represents the conscious, active, masculine principle - full of desire but empty of content. The Matrix reaches toward the Potentiator seeking fulfillment.</p>
        <p>In each cycle, the Matrix represents what IS - the existing state of consciousness, body, or spirit. It is the starting point, the vessel waiting to be filled, the question seeking an answer.</p>
        <p><strong>Mind Matrix (Magician):</strong> The conscious mind, reaching upward with one hand to the Creator and downward to potentiate manifestation. <strong>Body Matrix (Justice):</strong> The balanced physical vehicle, scales representing the body's equilibrium of chemistry and energy. <strong>Spirit Matrix (Devil):</strong> Spirit in bondage to matter - or choosing to work through matter to achieve freedom.</p>`,

        potentiator: `<p><strong>The Potentiator</strong> is the vast reservoir of potential - the unconscious, passive, feminine principle containing all that can be known but is not yet known. It awaits activation by the Matrix.</p>
        <p>The veiling process makes the Potentiator mysterious and hidden, requiring effort to access its riches. This is why spiritual growth requires work - the treasures of the Potentiator are not handed freely but must be sought.</p>
        <p><strong>Mind Potentiator (High Priestess):</strong> The deep unconscious, veiled and mysterious, holding all memory and potential. <strong>Body Potentiator (Sage/Hermit):</strong> Wisdom gained through physical experience, the lantern of past incarnations. <strong>Spirit Potentiator (Tower):</strong> Lightning-struck revelation, sudden influx of spirit energy that shatters illusion.</p>`,

        catalyst: `<p><strong>The Catalyst</strong> is the mind/body/spirit as potentiated - experiences and stimuli that prompt processing and response. Catalyst is unconsciously generated material that the Matrix must work with.</p>
        <p>Catalyst appears in shades of grey requiring moral interpretation. Interestingly, apparently negative catalyst often polarizes toward service-to-others, while apparently positive catalyst may not offer clear choice.</p>
        <p><strong>Mind Catalyst (Empress):</strong> The catalyst of experience entering through doors of perception - thoughts, images, emotions arising. <strong>Body Catalyst (Wheel):</strong> Fortune's wheel turning - circumstances of physical life providing opportunities for growth. <strong>Spirit Catalyst (Star):</strong> Hope, faith, and inspiration flowing down from above - the call of spirit.</p>`,

        experience: `<p><strong>The Experience</strong> is the mind/body/spirit's relation to itself after processing Catalyst. It records and integrates what has been learned, creating the foundation for further evolution.</p>
        <p>Experience shows us making sense of catalyst through our chosen moral framework, building our understanding incrementally. This is where catalyst becomes wisdom - or remains unprocessed.</p>
        <p><strong>Mind Experience (Emperor):</strong> The structured experience of the mind - ordering, categorizing, building the architecture of understanding. <strong>Body Experience (Enchantress/Strength):</strong> The experience of physical power and limitation, learning what the body can do. <strong>Spirit Experience (Moon):</strong> The shadowy experience of spirit - illusion, confusion, the dark night of the soul.</p>`,

        significator: `<p><strong>The Significator</strong> is the harvest of all previous incarnational biases - the total complex experiencing itself through the cyclical processes of Matrix, Potentiator, Catalyst, and Experience.</p>
        <p>It is both actor and acted upon, representing our complete being as it currently exists, shaped by all we have been. The Significator is the "who" that is growing through each cycle.</p>
        <p><strong>Mind Significator (Hierophant):</strong> The complete mind complex - conscious, unconscious, and the bridge between. <strong>Body Significator (Martyr/Hanged Man):</strong> The body crucified between two ways of being, suspended in choice. <strong>Spirit Significator (Sun):</strong> The radiant spirit self - the Higher Self that we are becoming.</p>`,

        transformation: `<p><strong>The Transformation</strong> archetype emerges at the crossroads between two potential versions of the Significator. It represents the liminal state where choice determines moral polarity.</p>
        <p>These are moments of initiation where we must sacrifice one path to walk another. We cannot move forward until a clear choice is made - transformation requires death of the old self.</p>
        <p><strong>Mind Transformation (Two Paths/Lovers):</strong> The choice between polarities - which path will the mind walk? <strong>Body Transformation (Death):</strong> The great transformation of the body - release, change, letting go. <strong>Spirit Transformation (Awakening/Judgement):</strong> The final calling - the soul hearing the trumpet and rising.</p>`,

        'great-way': `<p><strong>The Great Way</strong> is the total environment within which evolution occurs. It depicts all coordinating elements in their large-scale relationships, showing the inescapable nature of the journey toward self-knowledge.</p>
        <p>Unlike other archetypes expressed periodically, the Great Way is always active for those pursuing inner evolution. It is the path itself, the ongoing journey of consciousness.</p>
        <p><strong>Great Way of Mind (Chariot):</strong> The conquering self, mind victorious through will and understanding. <strong>Great Way of Body (Alchemist/Temperance):</strong> The balanced blending of all physical experience into gold. <strong>Great Way of Spirit (World):</strong> The dancer in the center of all - spirit united with creation, the completed journey that is also eternal beginning.</p>`
    };

    if (type === 'cycle') {
        const cycleNames = { mind: 'Mind', body: 'Body', spirit: 'Spirit' };
        focusedTitle.textContent = `The ${cycleNames[value]} Cycle`;

        // Add description
        const descriptionDiv = document.createElement('div');
        descriptionDiv.className = 'cycle-description';
        descriptionDiv.innerHTML = cycleDescriptions[value];
        focusedContent.appendChild(descriptionDiv);

        // Create wrapper for cards
        const cardsWrapper = document.createElement('div');
        cardsWrapper.className = 'focused-cards-wrapper';
        focusedContent.appendChild(cardsWrapper);

        focusedContent.classList.add('cycle-view');
        focusedContent.classList.remove('position-view');

        // Get all cards in this cycle
        Object.entries(tarotData).forEach(([num, card]) => {
            if (card.cycle === value && num !== '22') {
                addFocusedCard(num, card, cardsWrapper);
            }
        });
    } else if (type === 'position') {
        const positionNames = {
            matrix: 'Matrix',
            potentiator: 'Potentiator',
            catalyst: 'Catalyst',
            experience: 'Experience',
            significator: 'Significator',
            transformation: 'Transformation',
            'great-way': 'Great Way'
        };
        focusedTitle.textContent = `The ${positionNames[value]}`;

        // Add description
        const descriptionDiv = document.createElement('div');
        descriptionDiv.className = 'position-description';
        descriptionDiv.innerHTML = positionDescriptions[value];
        focusedContent.appendChild(descriptionDiv);

        // Create wrapper for cards
        const cardsWrapper = document.createElement('div');
        cardsWrapper.className = 'focused-cards-wrapper';
        focusedContent.appendChild(cardsWrapper);

        focusedContent.classList.add('position-view');
        focusedContent.classList.remove('cycle-view');

        // Get all cards in this position
        Object.entries(tarotData).forEach(([num, card]) => {
            if (card.position === value && num !== '22') {
                addFocusedCard(num, card, cardsWrapper);
            }
        });
    }

    showView('focused');
    lastFocus = { type, value };
    recordState({ view: 'focused', type, value });
}

function addFocusedCard(num, card, container) {
    const cardDiv = document.createElement('div');
    cardDiv.className = `card-cell cycle-${card.cycle}`;
    cardDiv.dataset.archetype = num;
    cardDiv.dataset.cycle = card.cycle;
    cardDiv.setAttribute('tabindex', '0');
    cardDiv.setAttribute('role', 'button');
    cardDiv.innerHTML = `
        <img src="${card.images.ra}" alt="${escapeHTML(card.name)}">
        <span class="card-name">${escapeHTML(card.name)}</span>
    `;
    const open = () => {
        previousView = 'focused';
        showCardDetail(parseInt(num, 10), 'focused');
    };
    cardDiv.addEventListener('click', open);
    cardDiv.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
        }
    });
    container.appendChild(cardDiv);
}

function paragraph(text) {
    return `<p>${escapeHTML(text)}</p>`;
}

function listHTML(items) {
    return '<ul>' + items.map(item => `<li>${escapeHTML(item)}</li>`).join('') + '</ul>';
}

function placeholder(text) {
    return `<p class="placeholder"><em>${escapeHTML(text)}</em></p>`;
}

function renderRaQuotes(card) {
    let html = '';
    if (card.raNote) {
        html += `<p class="ra-note">${escapeHTML(card.raNote)}</p>`;
    }
    const quotes = Array.isArray(card.raQuotes) ? card.raQuotes : [];
    html += quotes.map(quote => {
        if (typeof quote === 'string') {
            return `<blockquote class="ra-quote"><p>“${escapeHTML(quote)}”</p></blockquote>`;
        }
        const cite = quote.session ? `<cite>Session ${escapeHTML(quote.session)}</cite>` : '';
        return `<blockquote class="ra-quote"><p>“${escapeHTML(quote.text)}”</p>${cite}</blockquote>`;
    }).join('');
    return html || placeholder('Ra quotes will be added from the Law of One material.');
}

function renderPolarized(card) {
    // Current data uses polarizedExpressions {note, rightHandPath, leftHandPath};
    // older data used polarized {positive, negative}.
    const pe = card.polarizedExpressions || {};
    const legacy = card.polarized || {};
    const right = pe.rightHandPath || legacy.positive;
    const left = pe.leftHandPath || legacy.negative;
    let html = '';
    if (pe.note) html += paragraph(pe.note);
    if (right) {
        html += `<h4 class="polarity-sto">Right-Hand Path (Service to Others)</h4>${paragraph(right)}`;
    }
    if (left) {
        html += `<h4 class="polarity-sts">Left-Hand Path (Service to Self)</h4>${paragraph(left)}`;
    }
    return html || placeholder('Polarized expressions will be added.');
}

function renderLevels(levels) {
    if (!levels) return placeholder('Levels of expression will be added.');
    const parts = [
        ['personal', 'Personal Level', 'level-personal'],
        ['interpersonal', 'Interpersonal Level', 'level-interpersonal'],
        ['social', 'Social Level', 'level-social']
    ];
    const html = parts
        .filter(([key]) => levels[key])
        .map(([key, label, cls]) => `<h4 class="${cls}">${label}</h4>${paragraph(levels[key])}`)
        .join('');
    return html || placeholder('Levels of expression will be added.');
}

function showCardDetail(archetypeNum, fromView) {
    const alreadyOnCard = currentView === 'detail';
    previousView = fromView || (currentView === 'detail' ? previousView : currentView);
    currentCard = archetypeNum;
    const card = tarotData[archetypeNum];
    if (!card) return;

    document.getElementById('detail-title').textContent = card.raName;

    let frameworkHTML = card.framework ? paragraph(card.framework) : placeholder('Detailed description will be added.');
    if (card.character) {
        frameworkHTML += `<h4 class="character-heading">Character</h4>${paragraph(card.character)}`;
    }
    document.getElementById('archetypal-framework').innerHTML = frameworkHTML;

    document.getElementById('ra-quotes').innerHTML = renderRaQuotes(card);

    document.getElementById('symbolic-elements').innerHTML =
        card.symbols && card.symbols.length ? listHTML(card.symbols)
            : placeholder('Symbolic elements will be extracted from "The Tarot According to Ra".');

    document.getElementById('levels-of-expression').innerHTML = renderLevels(card.levels);

    document.getElementById('polarized-expressions').innerHTML = renderPolarized(card);

    document.getElementById('distortions-section').innerHTML =
        card.distortions && card.distortions.length ? listHTML(card.distortions) : placeholder('Distortions will be added.');

    document.getElementById('jungian-section').innerHTML =
        card.jungian ? paragraph(card.jungian) : placeholder('Jungian analysis will be added.');

    document.getElementById('lacanian-section').innerHTML =
        card.lacanian ? paragraph(card.lacanian) : placeholder('Lacanian psychoanalysis will be added.');

    const sourcesDiv = document.getElementById('sources-section');
    if (sourcesDiv) {
        sourcesDiv.innerHTML = card.sources && card.sources.length ? listHTML(card.sources) : placeholder('Sources will be added.');
    }

    updateCardImage();
    showView('detail');
    // Moving card to card (arrows or swipe) replaces the address, so Back
    // returns to the grid or group you came from rather than every card seen.
    recordState({
        view: 'detail',
        card: archetypeNum,
        from: previousView === 'focused' ? 'focused' : 'grid',
        focus: previousView === 'focused' ? lastFocus : null
    }, alreadyOnCard);
}

function updateCardImage() {
    const card = tarotData[currentCard];
    if (!card) return;
    const deckTypes = ['ra', 'rws', 'thoth'];
    const img = document.getElementById('detail-card-image');
    img.src = card.images[deckTypes[currentDeck]];
    img.alt = card.name;
}

function navigateCard(direction) {
    let newCard = currentCard + direction;
    // Wrap around; the Fool (22) sits between the World and the Magician
    if (newCard < 1) newCard = 22;
    if (newCard > 22) newCard = 1;
    showCardDetail(newCard, previousView);
}

// Opens whatever the address asks for (a card, a cycle or a position) on first load.
function openCardFromURL() {
    const state = stateFromURL();
    renderFromState(state);
    history.replaceState(state, '', urlForState(state));
}

// Start-up: build the right grid layout straight away (no flash of the desktop grid on phones),
// then fill in the long descriptions when the JSON arrives.
mergeCardData(null);
captureDesktopGrid();
initializeTheme();
initializeEventListeners();
applyGridLayout();
makeGridFocusable();
loadEnhancedData().then(() => {
    if (currentView === 'detail' && currentCard) {
        showCardDetail(currentCard, previousView);
    } else {
        openCardFromURL();
    }
});
