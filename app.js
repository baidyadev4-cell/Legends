/* State */
const state = {
    view: 'home', // 'home', 'field', 'profile'
    searchQuery: '',
    categoryFilter: 'All', // 'All', 'science', 'business', 'arts', 'service', 'sport'
    selectedProfession: null,
    selectedLegendIndex: 0
};

const appContainer = document.getElementById('app');

/* Init */
function init() {
    render();
}

/* Render Router */
function render() {
    appContainer.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'fade-in';

    if (state.view === 'home') wrapper.appendChild(renderHome());
    else if (state.view === 'field') wrapper.appendChild(renderField());
    else if (state.view === 'profile') wrapper.appendChild(renderProfile());

    appContainer.appendChild(wrapper);
}

/* Screen 1: Home */
function renderHome() {
    const container = document.createElement('div');

    // Header
    const header = document.createElement('header');
    header.innerHTML = `
        <h1 class="brand-title serif">LEGENDS</h1>
        <div class="tagline section-heading-italic">The greatest people who ever lived. Their stories. Their lessons.</div>
        <div class="search-container">
            <input type="text" class="search-input" placeholder="Search a profession or a name..." value="${state.searchQuery}">
        </div>
        <div class="subtitle">Browse 20 professions · 200+ legends · Their stories, their lessons</div>
        <div class="filter-row">
            ${['All', 'Science', 'Business', 'Arts', 'Public Service', 'Sport'].map(cat => {
        const mapCat = cat === 'Public Service' ? 'service' : cat.toLowerCase();
        const isActive = state.categoryFilter === mapCat || (state.categoryFilter === 'All' && cat === 'All');
        return `<button class="filter-btn ${isActive ? 'active' : ''}" data-cat="${mapCat}">${cat}</button>`;
    }).join('')}
        </div>
    `;
    container.appendChild(header);

    // Bind Search
    const searchInput = header.querySelector('.search-input');
    searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase();
        updateHomeGrid(container);
    });

    // Bind Filters
    header.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.categoryFilter = e.target.getAttribute('data-cat') === 'all' ? 'All' : e.target.getAttribute('data-cat');
            render();
        });
    });

    const gridContainer = document.createElement('div');
    gridContainer.className = 'grid';
    gridContainer.id = 'home-grid';
    container.appendChild(gridContainer);

    updateHomeGrid(container);
    return container;
}

function updateHomeGrid(container) {
    const grid = container.querySelector('#home-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const query = state.searchQuery;

    const filteredProps = professions.filter(p => {
        const matchCat = state.categoryFilter === 'All' || p.category === state.categoryFilter;
        const matchSearch = p.title.toLowerCase().includes(query) || p.names.toLowerCase().includes(query);
        return matchCat && matchSearch;
    });

    filteredProps.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        const namesHtml = p.names.split('·').map(n => `<span class="name-pill">${n.trim()}</span>`).join('');

        card.innerHTML = `
            <div class="card-color-border" style="background: ${p.color}"></div>
            <div class="card-header">
                <div class="avatar-circle" style="background: ${p.color}">
                    <span class="avatar-emoji">${getEmojiForCat(p.category)}</span>
                </div>
                <div class="section-label">${p.category}</div>
            </div>
            <h3 class="card-title serif">${p.title}</h3>
            <div class="card-names">${namesHtml}</div>
            <div class="badge">${p.count} Legends</div>
        `;
        card.addEventListener('click', () => {
            state.selectedProfession = p;
            state.view = 'field';
            render();
        });
        grid.appendChild(card);
    });
}
function getEmojiForCat(cat) {
    const map = {
        'science': '🔬',
        'business': '🏢',
        'arts': '🎨',
        'service': '⚖️',
        'sport': '🏆'
    };
    return map[cat] || '✨';
}

/* Screen 2: Field Page */
function renderField() {
    const container = document.createElement('div');
    const p = state.selectedProfession;

    // Header
    const header = document.createElement('header');
    header.innerHTML = `
        <button class="nav-back">← All Professions</button>
        <div class="section-label" style="margin-top:24px;">${p.category}</div>
        <div class="field-title-wrapper">
            <h1 class="serif field-title-massive">${p.title}</h1>
            <p class="field-desc">Discover the pioneers and visionaries who reshaped the landscape of ${p.title}. These are the minds that built our modern world.</p>
        </div>
        <div class="stat-row">
            <span class="dateline-stat">Legends: ${p.count}</span>
            <span class="dateline-stat">Lessons: Hundreds</span>
            <span class="dateline-stat">History: Decades</span>
        </div>
        <div class="list-heading section-label">All Legends ◈ Click to explore</div>
    `;
    container.appendChild(header);

    header.querySelector('.nav-back').addEventListener('click', () => {
        state.view = 'home';
        render();
    });

    // Assume all fields use legendsTech for demo unless we only show for tech
    const legendList = p.title === 'Technology & Computing' ? legendsTech : [];

    const listContainer = document.createElement('div');
    if (legendList.length === 0) {
        listContainer.innerHTML = '<p class="field-desc">Data for this profession is coming soon. Please explore Technology & Computing.</p>';
    } else {
        legendList.forEach((leg, idx) => {
            const item = document.createElement('div');
            item.className = 'legend-list-item';

            const tagsHtml = leg.tags.map(t => `<span class="tag-pill">${t}</span>`).join('');

            item.innerHTML = `
                <div class="rank-number">${idx + 1}</div>
                <div class="avatar-circle" style="background: ${p.color}; width: 48px; height: 48px; border-radius: 50%;">
                    <span class="avatar-initials" style="font-family: var(--font-heading); font-size: 1.1rem">${leg.initials}</span>
                </div>
                <div class="legend-info">
                    <div class="legend-name">${leg.name}</div>
                    <div class="legend-role">${leg.role}</div>
                    <div class="legend-tags">${tagsHtml}</div>
                </div>
                <div class="arrow-icon">›</div>
            `;
            item.addEventListener('click', () => {
                state.selectedLegendIndex = idx;
                state.view = 'profile';
                render();
            });
            listContainer.appendChild(item);
        });
    }
    container.appendChild(listContainer);

    return container;
}

/* Screen 3: Profile */
function renderProfile() {
    const container = document.createElement('div');
    const p = state.selectedProfession;
    // Fallback to tech legends as instructed
    const legends = p.title === 'Technology & Computing' ? legendsTech : [];
    const legend = legends[state.selectedLegendIndex];
    if (!legend) {
        container.innerHTML = '<button class="nav-back">← Back</button><p>Profile not found.</p>';
        container.querySelector('.nav-back').addEventListener('click', () => { state.view = 'field'; render(); });
        return container;
    }

    const profData = profiles[legend.id];

    // Top Nav
    const navTop = document.createElement('div');
    navTop.innerHTML = `<button class="nav-back">← ${p.title}</button>`;
    navTop.querySelector('.nav-back').addEventListener('click', () => { state.view = 'field'; render(); });
    // Provide margin spacing
    navTop.style.marginBottom = '24px';
    container.appendChild(navTop);

    // Header
    const header = document.createElement('div');
    header.className = 'profile-header';
    header.innerHTML = `
        <div class="avatar-circle profile-avatar" style="background: ${p.color}">
            <span class="avatar-initials serif" style="font-size:2.5rem">${legend.initials}</span>
        </div>
        <h1 class="profile-name serif" style="border-bottom-color: ${p.color}">${legend.name}</h1>
        <div class="profile-role-desc section-heading-italic">${legend.role}</div>
    `;
    container.appendChild(header);

    if (profData) {
        // Section 1: Early Life
        const earlyLife = document.createElement('div');
        earlyLife.className = 'section-container';
        earlyLife.innerHTML = `
            <div class="section-label" style="margin-bottom:8px">◈ Background</div>
            <h2 class="section-title section-heading-italic">Early Life & Origins</h2>
            <div class="early-life-text">${profData.earlyLife}</div>
        `;
        container.appendChild(earlyLife);

        // Custom Sections
        if (profData.hisEmpire) {
            const empire = document.createElement('div');
            empire.className = 'section-container';
            empire.innerHTML = `
                <div class="section-label" style="margin-bottom:8px">◫ Ventures</div>
                <h2 class="section-title section-heading-italic">His Empire</h2>
                <div class="empire-grid">
                    ${profData.hisEmpire.map(e => `
                        <div class="card empire-card">
                            <div class="mastery-top-border" style="background: ${p.color}"></div>
                            <div class="empire-year">${e.year}</div>
                            <h3 class="serif" style="margin-bottom:4px">${e.title}</h3>
                            <p style="font-size:0.9rem; color:var(--text-muted)">${e.desc}</p>
                        </div>
                    `).join('')}
                </div>
            `;
            container.appendChild(empire);
        }

        if (profData.twoLives) {
            const twoLives = document.createElement('div');
            twoLives.className = 'section-container';
            twoLives.innerHTML = `
                <div class="section-label" style="margin-bottom:8px">◫ Evolution</div>
                <h2 class="section-title section-heading-italic">Two Lives</h2>
                <div class="two-lives-grid">
                    ${profData.twoLives.map(l => `
                        <div class="card empire-card" style="text-align:center">
                            <div class="mastery-top-border" style="background: ${p.color}"></div>
                            <div style="font-size:2rem; margin-bottom:12px">${l.icon}</div>
                            <h3 class="serif" style="margin-bottom:8px">${l.title}</h3>
                            <p style="font-size:0.95rem; color:var(--text-muted)">${l.desc}</p>
                        </div>
                    `).join('')}
                </div>
            `;
            container.appendChild(twoLives);
        }

        // Section 2: Choke Points
        const chokePoints = document.createElement('div');
        chokePoints.className = 'section-container';
        chokePoints.innerHTML = `
            <div class="section-label" style="margin-bottom:8px">◉ Timeline</div>
            <h2 class="section-title section-heading-italic">Career Choke Points</h2>
            <div class="timeline">
                ${profData.chokePoints.map(cp => `
                    <div class="timeline-item">
                        <div>
                            <span class="timeline-year">${cp.year}</span>
                            <span class="timeline-title">${cp.title}</span>
                        </div>
                        <div class="timeline-desc">${cp.desc}</div>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(chokePoints);

        // Section 3: Mastery
        const mastery = document.createElement('div');
        mastery.className = 'section-container';
        mastery.innerHTML = `
            <div class="section-label" style="margin-bottom:8px">◈ Skillset</div>
            <h2 class="section-title section-heading-italic">Profession Mastery</h2>
            <div class="grid-2x2">
                ${profData.mastery.map(m => `
                    <div class="mastery-card">
                        <div class="mastery-top-border" style="background: ${p.color}"></div>
                        <div class="mastery-icon">${m.icon}</div>
                        <h3 class="mastery-title serif">${m.title}</h3>
                        <div style="font-size:0.95rem; color:var(--text-muted)">${m.desc}</div>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(mastery);

        // Section 4: Lessons
        const lessons = document.createElement('div');
        lessons.className = 'section-container';
        lessons.innerHTML = `
            <div class="section-label" style="margin-bottom:8px">◬ Wisdom</div>
            <h2 class="section-title section-heading-italic">Key Lessons & Learnings</h2>
            <div>
                ${profData.lessons.map(l => `
                    <div class="lesson-card" style="border-left-color: ${p.color}">
                        <div class="italic-quote lesson-quote">"${l.quote}"</div>
                        <div class="lesson-meta">— ${l.meta}</div>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(lessons);
    } else {
        const noData = document.createElement('p');
        noData.className = "field-desc";
        noData.textContent = "Full profile data coming soon. Please view Jobs, Gates, or Musk.";
        container.appendChild(noData);
    }

    // Footer Nav
    const footer = document.createElement('div');
    footer.className = 'profile-footer';

    const prevLegend = legends[state.selectedLegendIndex - 1];
    const prevBtn = document.createElement('button');
    prevBtn.className = 'nav-btn';
    if (prevLegend) {
        prevBtn.innerHTML = `
            <span class="nav-direction">Previous</span>
            <span class="nav-legend-name">${prevLegend.name}</span>
        `;
        prevBtn.addEventListener('click', () => {
            state.selectedLegendIndex--;
            render();
            window.scrollTo(0, 0);
        });
    } else {
        prevBtn.style.visibility = 'hidden';
    }

    const nextLegend = legends[state.selectedLegendIndex + 1];
    const nextBtn = document.createElement('button');
    nextBtn.className = 'nav-btn next';
    if (nextLegend) {
        nextBtn.innerHTML = `
            <span class="nav-direction">Next</span>
            <span class="nav-legend-name">${nextLegend.name}</span>
        `;
        nextBtn.addEventListener('click', () => {
            state.selectedLegendIndex++;
            render();
            window.scrollTo(0, 0);
        });
    } else {
        nextBtn.style.visibility = 'hidden';
    }

    footer.appendChild(prevBtn);
    footer.appendChild(nextBtn);
    container.appendChild(footer);

    return container;
}

// Start App
init();
