// Browsing groups are independent of loot tables. The key is the terminal's existing selection ID.
function buildCratePicker({core, specialized, themed, label, onSelect}) {
    const cards = {
        // Filter, accent, short description and 24 × 24 emblem.
        Boss: ['Core', '#ff8394', 'Trophies & survival gear',
            'M3 6l5 4 4-7 4 7 5-4-2 11H5zM6 20h12M12 11v2'],
        Weapon: ['Core', '#ffb563', 'Primary & secondary arms',
            'M3 3l5 1 10 10-4 4L4 8zM12 20l8-8m-4 4 5 5M14 6l2-2 5-1-1 5-3 3M7 13l-2 2 4 4 2-2m-8-5 9 9M7 17l-4 4'],
        Armor: ['Core', '#78bcff', 'Armor & protection',
            'M8 3l-5 2 2 6-1 7 8 3 8-3-1-7 2-6-5-2q-4 6-8 0ZM5 10l7 3 7-3M12 13v8M8 16l4 1 4-1'],
        Adventurer: ['Core', '#70dfb1', 'Tools & supplies',
            'M9 5V3h6v2M4 10q0-5 5-5h6q5 0 5 5v9q0 2-2 2H6q-2 0-2-2zM4 10l8 3 8-3M9 13v4h6v-4M2 14v4m20-4v4'],
        Arcane: ['Core', '#c199ff', 'Spells & Mana gear',
            'M10 3l2.3 7 6.7 2-6.7 2-2.3 7-2.3-7L1 12l6.7-2zM19 2v6m-3-3h6M18 17v4m-2-2h4'],
        Ability: ['Core', '#f1cd73', 'Techniques & talents',
            'M7 4h13v17H7zM4 17 2 5l2-.5M13.5 7l1.6 3.6L18 12l-2.9 1.4-1.6 3.6-1.6-3.6L9 12l2.9-1.4z'],
        Medical: ['Core', '#66edd1', 'First aid & healing',
            'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z'],
        Consumables: ['Core', '#ffab6f', 'Potions & temporary buffs',
            'M8 3h8M9 3v6L4 17q-2 4 2 4h12q4 0 2-4l-5-8V3M7 13q3-2 5 0t5 0M10 17h.1m4 1h.1'],
        Guardian: ['Playstyles', '#5ce4e4', 'Interception & wards',
            'M12 2l9 4v5q-1 7-9 11-8-4-9-11V6zM12 6v12M7 10h10'],
        Assassin: ['Playstyles', '#b49aff', 'Stealth & precision',
            'M18 3l3 3-5 5-3-3zM10 6l8 8M12 10L3 21l6-2 6-6M6 5H3m4 4H2'],
        Controller: ['Playstyles', '#52e0be', 'Restraint & positioning',
            'M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M12 7l5 5-5 5-5-5z'],
        Berserker: ['Playstyles', '#ff795f', 'Heavy blows & fury',
            'M3 21 18 3M13 5l6 5 3-2C21 13 18 16 13 16l2-3-6-5-3 2q0-6 7-8z'],
        Healer: ['Playstyles', '#8be496', 'Restoration & support',
            'M12 21 4 13C-2 5 7 1 12 7c5-6 14-2 8 6zM12 9v6m-3-3h6'],
        Endurance: ['Playstyles', '#b4df7e', 'Resilience & survival',
            'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M2 12h5l3-5 4 10 3-5h5'],
        Sadistic: ['Playstyles', '#ff657d', 'Bleeding & pain',
            'M5 15C-3 1 27 1 19 15l-3 2v4H8v-4zM7 11l3 1m7-1-3 1m-2 2v1m-1 4v2m2-2v2'],
        Goblin: ['Creatures', '#b3e765', 'Explosives & scrap traps',
            'M3 15a7 7 0 1 0 14 0 7 7 0 1 0-14 0M7 12l-1 2M12 8l2-3 4 3-2 3m0-5q3-4 4-1M20 1v1m3 2h-1m0 3-1-1'],
        apothecary: ['Playstyles', '#93e69b', 'Brewing, poisons & remedies',
            'M3 11h18q0 7-7 8v2h-4v-2q-7-1-7-8ZM11 11l7-8a2 2 0 0 1 3 3l-5 5M9 11Q9 4 3 4q0 6 6 7'],
        bard: ['Playstyles', '#ff8dcc', 'Performance & morale',
            'M7 4Q2 3 4 10t8 9q6-2 8-9t-3-6M6 8q6 2 12 0M9 9v6m3-6v10m3-10v6M7 21h10'],
        dragon: ['Creatures', '#ff805b', 'Dragonfire, flight & hoards',
            'M20 21q1-8-6-12l6-6-9 2-4-3 1 6-6 6 1 4 6-2 4-2q3 2-3 7M9 10l2-1M5 15h.1M18 12l4-1-2 5'],
        dream: ['Magic', '#ac9bff', 'Sleep & nightmares',
            'M12 3a9 9 0 1 0 9 10A8 8 0 0 1 12 3ZM18 2v6m-3-3h6M12 10v3m-1.5-1.5h3'],
        druid: ['Magic', '#79d584', 'Wild shapes & growth',
            'M3 21l13-13M6 18Q0 5 21 3q-1 20-15 15ZM11 13V8m0 5h5'],
        duelist: ['Playstyles', '#ffae7b', 'Ripostes & single combat',
            'M8 15 21 2l-2 5L10 17M5 12l7 7m-1-1q-6 5-6-5m3 4-5 5M4 5h5m-2-2v4'],
        fey: ['Creatures', '#f6a0fb', 'Glamours & bargains',
            'M12 11C3-2-1 6 6 13c-7 7 3 10 6 1 3 9 13 6 6-1 7-7 3-15-6-2ZM12 11V7M9 4l3 3 3-3M6 13l3-1m9 1-3-1'],
        frost: ['Magic', '#83e5ff', 'Ice, slows & cold resistance',
            'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M6 5v4L3 11m15 8v-4l3-2M6 19v-4l-3-2m15-8v4l3 2'],
        giant: ['Creatures', '#f6b578', 'Mighty blows & thrown rocks',
            'M3 11 12 2l7 7-9 9zM11 13l9 9 2-2-9-9M6 8l7 7M10 5l6 6M2 21l3-2M3 15l2 1'],
        illusionist: ['Magic', '#c38fff', 'Decoys & misdirection',
            'M2 12q10-14 20 0-10 14-20 0ZM8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 2v2m0 16v2M5 4l1 2m13-2-1 2'],
        knight: ['Playstyles', '#8bbaff', 'Shield walls & oaths',
            'M5 9a7 7 0 0 1 14 0v8l-7 5-7-5zM3 10l9 3 9-3M12 13v9M9 15v2m6-2v2M12 2v5'],
        mariner: ['Playstyles', '#5fd2f5', 'Navigation & water rescue',
            'M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5ZM12 7v15M7 10h10M3 14q0 5 9 8 9-3 9-8M2 18l1-4 4 2m10 0 4-2 1 4'],
        mycelium: ['Creatures', '#e5a2fe', 'Fungal spores & tracking',
            'M3 13a9 10 0 0 1 18 0zM10 13l-2 6q4 4 8 0l-2-6M7 9h1m4-3h.5m3 4h1'],
        necromancer: ['Magic', '#6de4bd', 'Bones, spirits & undead',
            'M12 2l8 5-2 9-6 6-6-6-2-9zM8 10l2 2m6-2-2 2m-2 2v4M4 7 2 3m18 4 2-4'],
        oracle: ['Magic', '#ce9cff', 'Divination & foresight',
            'M5 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0M8 16l-3 5h14l-3-5M10 7l-2 3m7-2v4m-2-2h4'],
        phoenix: ['Creatures', '#ff9766', 'Flame, rebirth & rescue',
            'M12 22C2 19 2 12 6 7q0 4 3 5Q8 6 13 2q0 5 4 8l1-3q7 10-6 15ZM12 22q-5-3 0-9 5 6 0 9'],
        runewright: ['Magic', '#aa99ff', 'Wards & enchanted sigils',
            'M12 2l8 5v10l-8 5-8-5V7zM12 6v12m0-12 4 4-8 4m4 0 4 3'],
        slime: ['Creatures', '#99ea6a', 'Acid, ooze & solvents',
            'M2 17c5-4 1-13 10-13s5 9 10 13q1 4-5 3l-5-1-5 1q-6 1-5-3ZM8 13v1m8-1v1M9 8l-1 1'],
        thief: ['Playstyles', '#ccabf7', 'Locks, stealth & escape',
            'M10 13a6 6 0 1 1 3 2L6 22H3v-4l3-1v-3zM15 7a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0']
    };

    const grid = document.getElementById('crateGrid');
    const filters = document.getElementById('crateFilters');
    const search = document.getElementById('crateSearch');
    const count = document.getElementById('crateCount');
    const expand = document.getElementById('expandCrates');
    const empty = document.getElementById('noCrates');
    const summary = document.getElementById('crateSummary');
    const entries = new Map();
    const groups = ['All', 'Core', 'Playstyles', 'Creatures', 'Magic'];
    const normalize = str => str.toLowerCase().replace(/[’']/g, '');
    let filter = 'All';

    function emblem(path) {
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        const drawing = document.createElementNS(ns, 'path');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        drawing.setAttribute('d', path);
        svg.append(drawing);
        return svg;
    }

    // New catalog entries stay usable before a custom emblem is drawn.
    const fallback = 'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 5l9 5v4';
    const keys = [...specialized.keys(), ...themed.keys()];
    keys.sort((a, b) => label(a).localeCompare(label(b), 'en'));
    for (const key of [...core, ...keys]) {
        const crate = themed.get(key) || specialized.get(key);
        const name = label(key);
        const details = crate?.summary || crate?.description;
        const shortName = name.replace(/(?:’s)? (?:Box|Crate)$/, '');
        const [group, color, subtitle, path] = cards[key] ||
            [groups.slice(1).includes(crate?.group) ? crate.group : 'Playstyles',
                crate?.color || '#eec47f', details, crate?.iconPath || fallback];
        const button = document.createElement('button');
        button.id = key.toLowerCase() + 'Type';
        button.className = 'category-card';
        button.type = 'button';
        button.style.setProperty('--category', color);
        button.innerHTML = '<span class="crate-emblem"></span><span class="crate-caption"><strong></strong><small></small></span><span class="category-check" aria-hidden="true">✓</span>';
        button.firstElementChild.append(emblem(path));
        button.querySelector('strong').textContent = shortName;
        button.setAttribute('aria-label', name + ' — ' + subtitle);
        button.querySelector('small').textContent = subtitle;
        button.addEventListener('click', () => onSelect(key));
        grid.append(button);
        entries.set(key, {
            button, group, summary: details || subtitle,
            search: normalize([shortName, name, subtitle, details, group].join(' '))
        });
    }

    function updateExpansion() {
        // Keep the control usable while expanded, even if the current filter has few results.
        expand.hidden = !grid.classList.contains('expanded') && grid.scrollHeight <= grid.clientHeight + 1;
    }
    function applyFilters() {
        const words = normalize(search.value.trim()).split(/\s+/).filter(word => !['box', 'crate'].includes(word));
        let matches = 0;
        for (const entry of entries.values()) {
            entry.button.hidden = (filter !== 'All' && entry.group !== filter) ||
                !words.every(word => entry.search.includes(word));
            if (!entry.button.hidden) matches++;
        }
        for (const button of filters.children) {
            button.setAttribute('aria-pressed', String(filter === button.textContent));
        }
        count.textContent = matches + (matches === 1 ? ' crate' : ' crates');
        grid.hidden = matches === 0;
        empty.hidden = matches !== 0;
        grid.scrollTop = 0;
        updateExpansion();
    }
    for (const group of groups) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = group;
        button.setAttribute('aria-controls', 'crateGrid');
        button.onclick = () => {
            filter = group;
            applyFilters();
        };
        filters.append(button);
    }
    expand.onclick = () => {
        const expanded = grid.classList.toggle('expanded');
        expand.setAttribute('aria-expanded', String(expanded));
        expand.querySelector('b').textContent = expanded ? 'Collapse' : 'Expand';
        expand.setAttribute('aria-label', expanded ? 'Collapse crate list' : 'Expand crate list');
        if (!expanded) {
            const active = grid.querySelector('.active:not([hidden])');
            grid.scrollTop = active ? active.offsetTop : 0;
        }
        updateExpansion();
    };
    search.addEventListener('input', applyFilters);
    search.addEventListener('keydown', event => {
        if (event.key !== 'Enter') return;
        const visible = grid.querySelectorAll('button:not([hidden])');
        if (visible.length === 1) visible[0].click();
        visible[0]?.focus();
    });
    empty.querySelector('button').onclick = () => {
        filter = 'All';
        search.value = '';
        applyFilters();
        search.focus();
    };
    new ResizeObserver(updateExpansion).observe(grid);
    applyFilters();
    return {
        has: key => entries.has(key),
        select(key) {
            for (const [id, {button}] of entries) {
                button.classList.toggle('active', key === id);
                button.setAttribute('aria-pressed', String(key === id));
            }
            summary.textContent = entries.get(key).summary;
        }
    };
}
