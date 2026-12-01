(() => {
    'use strict';
    const by = id => document.getElementById(id), make = (tag, text, cls) => {
        const e = document.createElement(tag);
        if (text !== undefined)
            e.textContent = text;
        if (cls)
            e.className = cls;
        return e;
    };
    const catalog = JSON.parse(by('spellCatalogData').textContent), spellCatalog = catalog.spells, costs = catalog.manaCosts, thresholds = [0], names = ['Novice', 'Apprentice', 'Adept', 'Expert', 'Master'];
    for (let i = 1; i < 100; i++)
        thresholds.push(thresholds[i - 1] + Math.ceil(1.045 ** (i - 1)));
    const MAX_XP = thresholds[99], key = 'zergit-spellbooks-v1';
    const characterThresholds = [0];
    for (let l = 1; l < 100; l++)
        characterThresholds.push(characterThresholds[l - 1] + Math.floor(100 * 1.12 ** (l - 1)));
    const CHARACTER_MAX_XP = characterThresholds[99];
    const crawlerLevelFromXP = xp => characterThresholds.filter(t => xp >= t).length;
    const dhLevel = l => crawlerBracket(l).daggerheartLevel, characterTier = l => l === 1 ? 1 : l <= 4 ? 2 : l <= 7 ? 3 : 4;
    const syncProgression = c => {
        c.crawlerLevel = crawlerLevelFromXP(c.characterXP);
        c.level = dhLevel(c.crawlerLevel);
    };
    const fmt = n => n.toLocaleString('en-US');
    const int = (v, min, max, defaultValue = min) => Number.isFinite(Number(v)) && String(v).trim() !== '' ? Math.max(min, Math.min(max, Math.trunc(Number(v)))) : defaultValue;
    const num = (v, min, max, defaultValue = min) => Number.isFinite(Number(v)) && String(v).trim() !== '' ? Math.max(min, Math.min(max, Number(v))) : defaultValue;
    const norm = v => v.trim().replace(/\s+/g, ' ').toLocaleLowerCase();
    const catalogById = new Map(spellCatalog.map(s => [s.id, s]));
    const catalogByName = new Map(spellCatalog.map(s => [norm(s.name), s]));
    const catalogFor = s => catalogById.get(s.catalogId) || catalogByName.get(norm(s.name));
    const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    const natural = c => Math.max(0, Math.floor((20 + 5 * c.level * c.level) * (100 + 15 * c.knowledge) / 100));
    const maximum = c => Math.max(0, Math.floor(natural(c) * c.mult + c.flat));
    const mastery = s => thresholds.filter(t => s.xp >= t).length;
    const bracket = s => Math.min(4, Math.floor(mastery(s) / 20));
    const price = (c, s) => Math.max(1, Math.ceil((catalogFor(s)?.level === s.level ? catalogFor(s).baseMana : costs[s.level - 1]) * (100 - 10 * bracket(s)) * (100 - c.discount) / 10000));
    const abilityCatalog = JSON.parse(by('abilityCatalogData').textContent);
    const abilityById = new Map(abilityCatalog.map(a => [a.id, a]));
    const affinityDomains = [...new Set(abilityCatalog.map(a => a.domain))].sort();
    const affinityColors = {
        "Arcana": "#c39aff",
        "Blade": "#f08b84",
        "Bone": "#bfc7d3",
        "Codex": "#83bafa",
        "Dread": "#d193b9",
        "Grace": "#f3bd78",
        "Midnight": "#929cf4",
        "Sage": "#91d29a",
        "Splendor": "#f5dc7b",
        "Valor": "#64c9ca"
    };
    // Affinity is derived, never saved separately; every mutation uses the shared crawler state.
    function domainAffinity(c) {
        const result = Object.fromEntries(affinityDomains.map(domain => [domain, { abilities: 0, spells: 0 }]));
        for (const record of c.abilities) {
            const def = abilityById.get(record.id);
            if (record.equipped && !record.claimed && result[def?.domain]) result[def.domain].abilities += 1;
        }
        for (const spell of c.spells) {
            const domain = catalogFor(spell)?.domain;
            if (result[domain]) result[domain].spells += bracket(spell);
        }
        return result;
    }
    const affinityTotal = points => points.abilities + points.spells;
    const permanentAbility = a => a.specialRule === 'permanent-vault-after-benefit';
    const abilityCapacity = c => Math.min(5, c.level + 1);
    const abilityCost = (c, a) => 1 + Math.max(0, a.level - c.level);
    const abilityUsed = c => c.abilities.filter(a => a.equipped && !a.claimed).reduce((n,a) => n + abilityCost(c, abilityById.get(a.id)), 0);
    function normalizeAbilities(c) {
        c.abilities ??= [];
        c.abilityLog ??= [];
        // Most recently equipped cards are vaulted first if a level correction reduces capacity.
        while (abilityUsed(c) > abilityCapacity(c)) {
            const last = [...c.abilities].reverse().find(a => a.equipped);
            last.equipped = false;
            abilityLog(c, abilityById.get(last.id).name + ': returned to vault after capacity correction.');
        }
    }
    function abilityLog(c, message) {
        c.abilityLog.unshift(new Date().toLocaleString() + ' — ' + message);
        c.abilityLog = c.abilityLog.slice(0,100);
    }
    let state = { version: 1, active: null, crawlers: [] };
    function parse(raw) {
        const d = JSON.parse(raw);
        if (d?.version !== 1 || !Array.isArray(d.crawlers))
            throw Error('Invalid spellbook backup');
        const used = new Set();
        const crawlers = d.crawlers.map(x => {
            if (typeof x.name !== 'string' || !x.name.trim() || !Array.isArray(x.spells))
                throw Error('Invalid crawler');
            let id = typeof x.id === 'string' && x.id && !used.has(x.id) ? x.id : uid();
            used.add(id);
            const c = {
                id,
                name: x.name.trim().slice(0, 80),
                level: int(x.level, 1, 10),
                knowledge: int(x.knowledge, -6, 100, 0),
                flat: int(x.flat, 0, 1000000, 0),
                mult: num(x.mult, 0, 100, 1),
                discount: int(x.discount, 0, 99, 0),
                spells: [],
                log: Array.isArray(x.log) ? x.log.filter(v => typeof v === 'string').slice(0, 100) : []
            };
            c.characterXP = int(x.characterXP, 0, CHARACTER_MAX_XP, characterThresholds[crawlerBrackets[c.level - 1].minCrawlerLevel - 1]);
            c.progressLog = Array.isArray(x.progressLog) ? x.progressLog.filter(v => typeof v === 'string').slice(0, 100) : [];
            syncProgression(c);
            const spellNames = new Set();
            x.spells.forEach(s => {
                if (typeof s.name !== 'string' || !s.name.trim())
                    throw Error('Invalid spell name');
                const name = s.name.trim().slice(0, 100);
                if (spellNames.has(norm(name)))
                    throw Error('Duplicate spell in backup');
                spellNames.add(norm(name));
                c.spells.push({ id: uid(), name, level: int(s.level, 1, 10), xp: int(s.xp, 0, MAX_XP, 0), ...(catalogById.has(s.catalogId) ? { catalogId: s.catalogId } : {}) });
            });
            c.abilities = [];
            c.abilityLog = Array.isArray(x.abilityLog) ? x.abilityLog.filter(v => typeof v === 'string').slice(0,100) : [];
            if (x.abilities !== undefined && !Array.isArray(x.abilities)) throw Error('Invalid ability backup');
            for (const a of x.abilities || []) {
                const def = abilityById.get(a?.id);
                if (!def || c.abilities.some(v => v.id === a.id)) throw Error('Unknown or duplicate ability in backup');
                const claimed = permanentAbility(def) && a.claimed === true;
                c.abilities.push({id:a.id, equipped:!claimed && a.equipped === true, claimed});
            }
            normalizeAbilities(c);
            c.mana = int(x.mana, 0, maximum(c), maximum(c));
            c.pets = normalizePets(x.pets);
            return c;
        });
        return { version: 1, crawlers, active: crawlers.some(c => c.id === d.active) ? d.active : crawlers[0]?.id || null };
    }
    try {
        const raw = localStorage.getItem(key);
        if (raw)
            state = parse(raw);
    }
    catch (e) {
        by('backupStatus').textContent = 'Could not read saved crawler data. Import a backup if available.';
    }
    const active = () => state.crawlers.find(c => c.id === state.active);
    function persist() {
        try {
            localStorage.setItem(key, JSON.stringify(state));
        }
        catch (e) {
            by('backupStatus').textContent = 'Browser storage unavailable. Export your crawler data before closing.';
        }
    }
    function log(c, text) {
        c.log.unshift(new Date().toLocaleString() + ' — ' + text);
        c.log = c.log.slice(0, 100);
    }
    function status(text, target = 'spellStatus') {
        for (const id of ['spellStatus', 'learnStatus', 'manaStatus'])
            by(id).textContent = id === target ? text : '';
    }
    function changeTab(tab) {
        if((tab==='discovery'||tab==='monster'||tab==='encounter'||tab==='xpReward') && by('terminal').dataset.mode!=='dm')tab='loot';
        const spells = tab === 'spell';
        document.body.classList.toggle('discovery-theme',tab==='discovery');
        document.body.classList.toggle('spell-theme', spells);
        document.body.classList.toggle('ability-theme', tab === 'ability');
        for (const section of ['loot', 'crawler', 'spell', 'ability', 'compendium', 'discovery', 'monster', 'encounter', 'pet', 'xpReward']) {
            const on = tab === section;
            by(section + 'View').hidden = !on;
            by(section + 'Tab').classList.toggle('active', on);
            by(section + 'Tab').setAttribute('aria-selected', String(on));
        }
        if (spells || tab === 'crawler' || tab === 'ability')
            render();
        if(tab==='discovery')renderDiscovery();
        if(tab==='pet')renderPets();
        if(tab==='xpReward')renderXPRewards();
    }
    by('lootTab').onclick = () => changeTab('loot');
    by('crawlerTab').onclick = () => changeTab('crawler');
    by('spellTab').onclick = () => changeTab('spell');
    by('abilityTab').onclick = () => changeTab('ability');
    by('compendiumTab').onclick = () => changeTab('compendium');
    by('discoveryTab').onclick = () => changeTab('discovery');
    by('monsterTab').onclick = () => changeTab('monster');
    by('encounterTab').onclick = () => changeTab('encounter');
    by('petTab').onclick = () => changeTab('pet');
    by('xpRewardTab').onclick = () => changeTab('xpReward');
    document.addEventListener('encounter-request-roster',()=>document.dispatchEvent(new CustomEvent('encounter-roster',{detail:state.crawlers.map(c=>({name:c.name,level:c.crawlerLevel}))})));
    for (let i = 1; i <= 10; i++) {
        const o = make('option', `Level ${i} · ${costs[i - 1]} Mana`);
        o.value = i;
        by('spellLevel').append(o);
    }
    const catalogSelect = by('catalogSelect');
    for (const domain of [...new Set(spellCatalog.map(s => s.domain))]) {
        const o = make('option', domain);
        o.value = domain;
        by('catalogDomain').append(o);
    }
    for (let i = 1; i <= 10; i++) {
        const o = make('option', 'Level ' + i);
        o.value = i;
        by('catalogLevel').append(o);
    }
    function catalogDetails() {
        const id = catalogSelect.value, custom = id === 'custom', s = catalogById.get(id);
        by('customNameLabel').hidden = !custom;
        by('customLevelLabel').hidden = !custom;
        by('spellName').required = custom;
        by('learnSubmit').disabled = !custom && !s;
        const info = by('catalogInfo');
        info.replaceChildren();
        if (custom) {
            info.textContent = 'Enter a custom spell and its level. Default Mana cost comes from our campaign cost table.';
            return;
        }
        if (!s) {
            info.textContent = 'Select a spell to see its cost.';
            return;
        }
        const domainLabel = make('span', s.domain, 'spell-domain');
        domainLabel.style.color = affinityColors[s.domain] || '#c39aff';
        info.append(domainLabel, document.createTextNode(` · Spell level ${s.level} · ${s.baseMana} base Mana${s.grimoire ? ' · ' + s.grimoire : ''} · `));
        const a = make('a', 'Original spell rules ↗');
        a.href = s.source;
        a.target = '_blank';
        a.rel = 'noopener';
        info.append(a);
    }
    function filterCatalog() {
        const previous = catalogSelect.value, q = norm(by('catalogSearch').value), domain = by('catalogDomain').value, level = by('catalogLevel').value;
        const matching = spellCatalog.filter(s => (!domain || s.domain === domain) && (!level || String(s.level) === level) && norm([s.name, s.domain, s.grimoire || ''].join(' ')).includes(q));
        catalogSelect.replaceChildren();
        let placeholder = make('option', `Select a spell (${matching.length} matches)`);
        placeholder.value = '';
        catalogSelect.append(placeholder);
        for (const domain of [...new Set(matching.map(s => s.domain))]) {
            const group = make('optgroup');
            group.label = domain;
            group.style.color = affinityColors[domain] || '#c39aff';
            for (const s of matching.filter(s => s.domain === domain)) {
                const o = make('option', `${s.name} — Lv ${s.level} · ${s.baseMana} Mana${s.grimoire ? ' · ' + s.grimoire : ''}`);
                o.value = s.id;
                o.style.color = affinityColors[s.domain] || '#c39aff';
                group.append(o);
            }
            catalogSelect.append(group);
        }
        const custom = make('option', '+ Custom spell');
        custom.value = 'custom';
        catalogSelect.append(custom);
        catalogSelect.value = previous && [...catalogSelect.options].some(o => o.value === previous) ? previous : matching.length === 1 ? matching[0].id : '';
        catalogDetails();
    }
    by('catalogSearch').oninput = filterCatalog;
    by('catalogDomain').onchange = filterCatalog;
    by('catalogLevel').onchange = filterCatalog;
    catalogSelect.onchange = catalogDetails;
    filterCatalog();
    for (const [a, b, discount] of [[1, 19, 0], [20, 39, 10], [40, 59, 20], [60, 79, 30], [80, 100, 40]]) {
        const tr = make('tr');
        [`${a}–${b}`, thresholds[a - 1], discount + '%'].forEach(v => tr.append(make('td', v)));
        by('masteryTable').append(tr);
    }
    function roster() {
        const c = active();
        by('crawlerSelect').replaceChildren();
        state.crawlers.forEach(x => {
            const o = make('option', x.name);
            o.value = x.id;
            by('crawlerSelect').append(o);
        });
        by('crawlerSelect').disabled = !c;
        if (c)
            by('crawlerSelect').value = c.id;
        by('emptyCrawler').hidden = !!c;
        by('crawlerSetup').hidden = !c;
        by('spellWorkspace').hidden = !c;
        if (!c)
            return;
        for (const [id, k] of [['crawlerName', 'name'], ['crawlerLevel', 'crawlerLevel'], ['crawlerKnowledge', 'knowledge'], ['manaFlat', 'flat'], ['manaDiscount', 'discount']])
            by(id).value = c[k];
        by('manaMult').value = Number(((c.mult - 1) * 100).toFixed(8));
    }
    function renderMana() {
        const c = active();
        if (!c)
            return;
        const max = maximum(c);
        by('manaValue').textContent = `${c.mana} / ${max} Mana`;
        by('manaBreakdown').textContent = `Crawler level ${c.crawlerLevel} · Base ${20 + 5 * c.level * c.level} · with Knowledge ${natural(c)} · equipment ${c.mult >= 1 ? '+' : ''}${Number(((c.mult - 1) * 100).toFixed(8))}% Mana +${c.flat}`;
        by('manaFill').style.width = (max ? 100 * c.mana / max : 0) + '%';
    }
    // Capture the existing derived state before a spell changes; no new saved fields.
    function spellAffinitySnapshot(c, s) {
        const domain = catalogFor(s)?.domain;
        return { mastery: mastery(s), bracket: bracket(s), domain, total: domain ? affinityTotal(domainAffinity(c)[domain]) : 0 };
    }
    function spellAffinityChanges(c, s, previous, forgotten = false) {
        const next = forgotten ? { ...previous, bracket: 0, total: previous.domain ? affinityTotal(domainAffinity(c)[previous.domain]) : 0 } : spellAffinitySnapshot(c, s);
        const lines = [];
        if (!forgotten && next.bracket !== previous.bracket)
            lines.push(`Mana cost reduction (mastery): ${previous.bracket * 10}% → ${next.bracket * 10}%`);
        if (previous.domain && next.bracket !== previous.bracket)
            lines.push(`${previous.domain} Affinity contribution: +${previous.bracket} → +${next.bracket}`);
        if (previous.domain) {
            for (const record of c.abilities) {
                const def = abilityById.get(record.id);
                if (!record.equipped || record.claimed || def?.domain !== previous.domain || !def.domainAffinityRequirement) continue;
                const wasActive = previous.total >= def.domainAffinityRequirement;
                const isActive = next.total >= def.domainAffinityRequirement;
                if (wasActive !== isActive) lines.push(`${def.name} is now ${isActive ? 'ACTIVE' : 'INACTIVE'}.`);
            }
        }
        return lines;
    }
    function rewardXP(c, s, amount, why) {
        const previous = spellAffinitySnapshot(c, s);
        const before = previous.mastery;
        s.xp = int(s.xp + amount, 0, MAX_XP);
        const after = mastery(s);
        const msg = [`${s.name}: ${why}${after !== before ? ' · Mastery ' + before + ' → ' + after : ''}${after === 100 && before < 100 ? ' · GM enhancement unlocked!' : ''}`, ...spellAffinityChanges(c, s, previous)].join('\n');
        log(c, msg);
        return msg;
    }
    function renderSpells() {
        const c = active();
        if (!c)
            return;
        by('spellCount').textContent = `Known spells (${c.spells.length})`;
        const list = by('spellList');
        list.replaceChildren();
        const q = norm(by('spellSearch').value);
        const visible = c.spells.filter(s => norm(s.name).includes(q));
        if (!visible.length)
            list.append(make('p', q ? 'No matching spells.' : 'No spells learned yet.', 'muted'));
        visible.forEach(s => {
            const m = mastery(s), b = bracket(s), cost = price(c, s), d = make('article', undefined, 'reward spellcard');
            const head = make('div', undefined, 'spellhead');
            head.append(make('strong', s.name, 'spell-title'), make('span', cost + ' Mana', 'cost'));
            const definition = catalogFor(s);
            d.style.setProperty('--domain-color', affinityColors[definition?.domain] || '#c39aff');
            d.append(head, make('p', `${definition ? definition.domain : 'Custom spell'} · Spell level ${s.level}`, 'spell-domain'));
            if (definition) {
                const source = make('a', 'Original spell rules ↗', 'spell-rule-link');
                source.href = definition.source;
                source.target = '_blank';
                source.rel = 'noopener';
                d.append(source);
            }
            d.append(make('p', `Mastery ${m} / 100 — ${names[b]}`, 'spell-mastery'));
            const progress = make('div', undefined, 'xpTrack'), fill = make('div');
            fill.style.width = (m === 100 ? 100 : 100 * (s.xp - thresholds[m - 1]) / (thresholds[m] - thresholds[m - 1])) + '%';
            progress.append(fill);
            d.append(progress, make('p', m === 100 ? 'Maximum mastery · GM enhancement unlocked' : `${s.xp} total XP · ${thresholds[m] - s.xp} XP to level ${m + 1}`, 'muted'));
            d.append(make('p', `${b * 10}% Mana cost reduction from mastery`, 'rank'));
            const affinity = make('div', undefined, 'spell-affinity');
            if (definition) {
                const line = make('div', undefined, 'spellhead');
                line.append(make('span', `${definition.domain} Affinity`, 'affinity-label'), make('span', `+${b} ${b === 1 ? 'point' : 'points'}`, 'affinity-value'));
                affinity.append(line, make('p', b === 4 ? 'Maximum affinity contribution reached' : `Next affinity point at Mastery ${(b + 1) * 20}`, 'muted affinity-next'));
            } else {
                affinity.append(make('p', 'No catalog domain — no affinity contribution.', 'muted affinity-next'));
            }
            d.append(affinity);
            const actions = make('div', undefined, 'actions'), cast = make('button', `Cast (−${cost} Mana, +1 XP)`), duplicate = make('button', 'Duplicate (+10 XP)');
            cast.disabled = c.mana < cost;
            cast.onclick = () => {
                if (c.mana < price(c, s))
                    return;
                c.mana -= price(c, s);
                const message = rewardXP(c, s, 1, 'cast attempt');
                persist();
                render();
                status(message);
            };
            duplicate.disabled = s.xp >= MAX_XP;
            duplicate.onclick = () => {
                const message = rewardXP(c, s, 10, 'duplicate acquired');
                persist();
                render();
                status(message);
            };
            actions.append(cast, duplicate);
            d.append(actions);
            if (c.mana < cost)
                d.append(make('p', 'Not enough current Mana.', 'muted'));
            const more = make('details'), summary = make('summary', 'GM adjustments'), adjust = make('div', undefined, 'actions'), xp = make('input');
            xp.type = 'number';
            xp.min = 0;
            xp.max = MAX_XP;
            xp.value = s.xp;
            xp.setAttribute('aria-label', 'Total XP for ' + s.name);
            const set = make('button', 'Set total XP');
            set.onclick = () => {
                const previous = spellAffinitySnapshot(c, s);
                s.xp = int(xp.value, 0, MAX_XP, s.xp);
                const message = [`${s.name}: GM set XP to ${s.xp} · Mastery ${previous.mastery} → ${mastery(s)}`, ...spellAffinityChanges(c, s, previous)].join('\n');
                log(c, message);
                persist();
                render();
                status(message);
            };
            const remove = make('button', 'Forget spell', 'dangerbutton');
            remove.onclick = () => {
                if (!confirm('Remove ' + s.name + ' and its mastery progress?'))
                    return;
                const previous = spellAffinitySnapshot(c, s);
                c.spells = c.spells.filter(x => x.id !== s.id);
                const message = [`${s.name}: spell removed`, ...spellAffinityChanges(c, s, previous, true)].join('\n');
                log(c, message);
                persist();
                render();
                status(message);
            };
            adjust.append(xp, set, remove);
            more.append(summary, adjust);
            d.append(more);
            list.append(d);
        });
    }
    function renderHistory() {
        const c = active();
        const el = by('spellHistory');
        el.replaceChildren();
        if (c)
            c.log.forEach(t => el.append(make('p', t)));
        if (!c?.log.length)
            el.append(make('p', 'No activity yet.', 'muted'));
    }
    function render() {
        roster();
        renderMana();
        renderSpells();
        renderHistory();
        renderProgression();
        renderAbilities();
        renderDiscovery();
        renderPets();
    }
    function toggleNewCrawler(open) {
        by('newCrawlerForm').hidden = !open;
        by('newCrawler').setAttribute('aria-expanded', String(open));
        by('newCrawlerStatus').textContent = '';
        if (open) {
            by('newCrawlerName').focus();
        }
        else {
            by('newCrawlerForm').reset();
        }
    }
    by('newCrawler').onclick = () => toggleNewCrawler(by('newCrawlerForm').hidden);
    by('cancelNewCrawler').onclick = () => {
        toggleNewCrawler(false);
        by('newCrawler').focus();
    };
    by('newCrawlerForm').onsubmit = e => {
        e.preventDefault();
        const name = by('newCrawlerName').value.trim();
        if (!name) {
            by('newCrawlerStatus').textContent = 'Enter a crawler name.';
            by('newCrawlerName').focus();
            return;
        }
        const c = { id: uid(), name: name.slice(0, 80), level: 1, crawlerLevel: 1, characterXP: 0, progressLog: [], abilities: [], abilityLog: [], knowledge: 0, flat: 0, mult: 1, discount: 0, mana: 25, spells: [], log: [] };
        state.crawlers.push(c);
        state.active = c.id;
        by('spellSearch').value = '';
        toggleNewCrawler(false);
        persist();
        render();
        by('profileStatus').textContent = 'Crawler added.';
    };
    by('crawlerSelect').onchange = () => {
        state.active = by('crawlerSelect').value;
        by('spellSearch').value = '';
        status('');
        persist();
        render();
    };
    by('saveCrawler').onclick = () => {
        const c = active();
        if (!c)
            return;
        const old = maximum(c);
        const name = by('crawlerName').value.trim();
        if (!name) {
            by('profileStatus').textContent = 'Crawler name cannot be empty.';
            return;
        }
        c.name = name;
        syncProgression(c);
        c.knowledge = int(by('crawlerKnowledge').value, -6, 100, c.knowledge);
        c.flat = int(by('manaFlat').value, 0, 1000000, c.flat);
        c.mult = (100 + num(by('manaMult').value, -100, 9900, (c.mult - 1) * 100)) / 100;
        c.discount = int(by('manaDiscount').value, 0, 99, c.discount);
        c.mana = Math.min(c.mana, maximum(c));
        log(c, `Stats updated: maximum Mana ${old} → ${maximum(c)}`);
        persist();
        render();
        by('profileStatus').textContent = 'Crawler updated. Increasing maximum Mana does not refill it.';
    };
    by('deleteCrawler').onclick = () => {
        const c = active();
        if (!c || !confirm('Delete ' + c.name + ' and all their progression and spells?'))
            return;
        state.crawlers = state.crawlers.filter(x => x.id !== c.id);
        state.active = state.crawlers[0]?.id || null;
        persist();
        render();
        status('');
    };
    by('restMana').onclick = () => {
        const c = active();
        if (!c)
            return;
        c.mana = maximum(c);
        log(c, 'Full Mana restored');
        persist();
        render();
        status('Mana restored', 'manaStatus');
    };
    for (const [id, sign] of [['manaGain', 1], ['manaSpend', -1]])
        by(id).onclick = () => {
            const c = active();
            if (!c)
                return;
            const before = c.mana;
            c.mana = int(c.mana + sign * int(by('manaAmount').value, 1, 1000000, 1), 0, maximum(c));
            log(c, `Manual Mana adjustment: ${c.mana - before >= 0 ? '+' : ''}${c.mana - before}`);
            persist();
            render();
        };
    by('learnSpell').onsubmit = e => {
        e.preventDefault();
        const c = active(), definition = catalogById.get(catalogSelect.value), custom = catalogSelect.value === 'custom', name = definition?.name || (custom ? by('spellName').value.trim() : '');
        if (!c || !name)
            return;
        const existing = c.spells.find(s => norm(s.name) === norm(name) || (definition && s.catalogId === definition.id));
        let message;
        if (existing) {
            if (definition && !existing.catalogId)
                existing.catalogId = definition.id;
            message = rewardXP(c, existing, 10, 'duplicate acquired (original spell level retained)');
        }
        else {
            c.spells.push({ id: uid(), name, level: definition?.level || int(by('spellLevel').value, 1, 10), xp: 0, ...(definition ? { catalogId: definition.id } : {}) });
            message = `Learned ${name}`;
            log(c, message);
        }
        by('spellName').value = '';
        catalogSelect.value = '';
        catalogDetails();
        by('spellSearch').value = '';
        persist();
        render();
        status(message, 'learnStatus');
    };
    by('spellSearch').oninput = renderSpells;
    by('exportSpells').onclick = () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }), url = URL.createObjectURL(blob), a = make('a');
        a.href = url;
        a.download = 'zergit-crawlers.json';
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        by('backupStatus').textContent = 'Backup exported.';
    };
    by('importSpells').onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file)
            return;
        try {
            const imported = parse(await file.text());
            if (confirm('Replace all local crawler profiles, pets, progression, abilities and spellbooks with this backup?')) {
                state = imported;
                persist();
                render();
                by('backupStatus').textContent = 'Backup imported.';
            }
        }
        catch (err) {
            by('backupStatus').textContent = 'Import failed: ' + err.message;
        }
        finally {
            e.target.value = '';
        }
    };
    function renderProgression() {
        const c = active(), select = by('progressSelect');
        select.replaceChildren();
        for (const x of state.crawlers) {
            const opt = make('option', x.name);
            opt.value = x.id;
            select.append(opt);
        }
        select.disabled = !c;
        by('progressEmpty').hidden = !!c;
        by('progressWorkspace').hidden = !c;
        if (!c)
            return;
        select.value = c.id;
        const l = c.crawlerLevel, dh = c.level, t = characterTier(dh), cap = l === 100, start = characterThresholds[l - 1], need = cap ? 0 : characterThresholds[l] - start, have = c.characterXP - start, p = cap ? 100 : 100 * have / need;
        for (const [id, val] of Object.entries({
            progressName: c.name,
            progressLevel: l,
            progressDH: dh,
            progressTier: t,
            progressProf: t,
            progressSlots: Math.min(5, dh + 1),
            progressMana: fmt(maximum(c)),
            progressXPText: cap ? 'Maximum crawler level reached' : `${fmt(have)} / ${fmt(need)} XP`,
            progressPercent: `${p.toFixed(1)}%`,
            progressTotal: `Lifetime XP: ${fmt(c.characterXP)}${cap ? '' : ` · ${fmt(need - have)} XP remaining to level ${l + 1}`}`,
            progressNextMajor: dh === 10 ? 'All nine major Daggerheart advancements unlocked.' : `Next major advancement: crawler level ${crawlerBrackets[dh].minCrawlerLevel} · ${fmt(crawlerBrackets[dh].minimumLifetimeXP - c.characterXP)} XP remaining`
        }))
            by(id).textContent = val;
        by('progressFill').style.width = p + '%';
        by('progressBar').setAttribute('aria-valuenow', String(Math.round(p)));
        by('progressSetLevel').value = l;
        by('progressSetXP').value = c.characterXP;
        by('progressAmount').max = CHARACTER_MAX_XP;
        const logEl = by('progressHistory');
        logEl.replaceChildren();
        for (const text of c.progressLog)
            logEl.append(make('p', text));
        if (!c.progressLog.length)
            logEl.append(make('p', 'No character XP activity yet.', 'muted'));
    }
    function applyCharacterXP(target, reason, shareWithPets = false, c = active(), refresh = true) {
        if (!c)
            return;
        const before = c.crawlerLevel, oldDH = c.level, oldXP = c.characterXP, oldMana = maximum(c);
        c.characterXP = int(target, 0, CHARACTER_MAX_XP, oldXP);
        syncProgression(c);
        normalizeAbilities(c);
        c.mana = Math.min(c.mana, maximum(c));
        const delta = c.characterXP - oldXP;
        let msg = `${reason}: ${delta >= 0 ? '+' : ''}${fmt(delta)} character XP`;
        if (shareWithPets && delta > 0) for (const p of (c.pets || [])) {
            const previous=p.xp??(p.level?characterThresholds[p.level-1]:0),oldLevel=p.level;
            p.xp=Math.min(CHARACTER_MAX_XP,previous+delta/2);p.level=crawlerLevelFromXP(p.xp);
            const gain=p.xp-previous;
            if(gain>0){const line=p.name+': +'+fmt(gain)+' pet XP'+(oldLevel!==null&&oldLevel!==p.level?' · Level '+oldLevel+' → '+p.level:'');petLog(p,line);msg+='\n'+line;}
        }
        if (c.crawlerLevel !== before)
            msg += ` · Level ${before} → ${c.crawlerLevel}`;
        if (c.level > oldDH) {
            const milestones = [];
            for (let dh = oldDH + 1; dh <= c.level; dh++)
                milestones.push(crawlerBrackets[dh - 1].minCrawlerLevel);
            msg += `\n${c.level - oldDH} major advancement(s) unlocked at crawler level ${milestones.join(', ')}. Apply original Daggerheart benefits at the table.`;
            if (characterTier(c.level) > characterTier(oldDH))
                msg += ` Tier ${characterTier(oldDH)} → ${characterTier(c.level)}.`;
        }
        else if (c.level < oldDH)
            msg += '\nReview previous Daggerheart advancement choices manually.';
        if (maximum(c) !== oldMana)
            msg += `\nMaximum Mana ${fmt(oldMana)} → ${fmt(maximum(c))}; no automatic refill.`;
        c.progressLog.unshift(new Date().toLocaleString() + ' — ' + msg.replaceAll('\n', ' '));
        c.progressLog = c.progressLog.slice(0, 100);
        if(refresh){persist();render();by('progressStatus').textContent = msg;}
        return msg;
    }
    by('openProfiles').onclick = () => changeTab('crawler');
    by('progressSelect').onchange = () => {
        by('profileStatus').textContent = '';
        state.active = by('progressSelect').value;
        by('spellSearch').value = '';
        by('progressStatus').textContent = '';
        persist();
        render();
    };
    function updateProgressAwardTotal(){
        const xp=Number(by('progressAmount').value),valid=Number.isSafeInteger(xp)&&xp>0;
        by('progressAwardTotal').textContent='Total: '+fmt(valid?xp:0)+' XP';
        by('progressAward').querySelector('button[type="submit"]').disabled=!valid;
    }
    by('progressAmount').addEventListener('input',updateProgressAwardTotal);
    by('progressAward').onsubmit=e=>{
        e.preventDefault();const c=active(),xp=Number(by('progressAmount').value);
        if(!c||!Number.isSafeInteger(xp)||xp<=0)return;
        applyCharacterXP(c.characterXP+xp,by('progressReason').value.trim()||'XP reward',true);
        by('progressReason').value='';updateProgressAwardTotal();
    };
    let xpRules=null;
    const xpSelection=new Set();
    let xpSelectionInitialized=false;
    function xpModeChange(){
        if(!xpRules)return;
        const mode=by('xpMode').value,combat=mode==='combat',manual=mode==='manual';
        by('xpLevelFields').hidden=manual;
        by('xpCombatFields').hidden=!combat;
        by('xpManualFields').hidden=!manual;
        by('xpLevelLabel').textContent=combat?'Monster level':'Area / challenge level';
        const select=by('xpClassification');select.replaceChildren();
        for(const r of combat?xpRules.ranks:xpRules.accomplishment.types){
            const o=make('option',r.name+(r.perCrawler?' (×'+r.multiplier+' boss XP per crawler)':' (×'+r.multiplier+')')+(r.reserved?' — endgame only':''));o.value=r.id;select.append(o);
        }
        select.value=combat?'normal':'2';
        by('xpRuleHint').textContent=combat?'Combat XP uses monster level, rank, count, selected party size and individual overlevel penalties. Boss XP is awarded per crawler before overlevel penalties.':manual?'The same final XP amount is granted to each selected crawler.':'Accomplishments scale with area level. Every selected crawler receives the full reward; no party split.';
        renderXPRewards();
    }
    function xpPlan(){
        if(!xpRules)return [];
        const participants=state.crawlers.filter(c=>xpSelection.has(c.id)),mode=by('xpMode').value;
        const level=Number(by('xpLevel').value),count=Number(by('xpCount').value),manual=Number(by('xpManualAmount').value);
        const rank=(mode==='combat'?xpRules.ranks:xpRules.accomplishment.types).find(r=>r.id===by('xpClassification').value);
        const valid=mode==='manual'?Number.isSafeInteger(manual)&&manual>0:Number.isInteger(level)&&level>=1&&level<=100&&!!rank&&(mode!=='combat'||Number.isInteger(count)&&count>=1&&count<=1000);
        if(!valid)return [];
        const raw=mode==='manual'?manual:mode==='combat'?combatRewardXP(xpRules,rank,level)*count:Math.floor(100*Math.pow(1.12,level-1))*rank.multiplier;
        return participants.map(c=>{
            const diff=Math.max(0,c.crawlerLevel-level);
            const factor=mode==='combat'?(xpRules.overlevelFactors.find(x=>diff>=x.min&&diff<=x.max)?.factor??1):1;
            const split=mode==='combat'&&!rank.perCrawler&&by('xpSplit').value==='equal-share'?participants.length:1;
            const xp=Math.floor(raw*factor/split);
            const actual=Math.min(xp,Math.max(0,CHARACTER_MAX_XP-c.characterXP));
            return {c,xp,actual,factor,rank,mode,level};
        });
    }
    function renderXPRewards(){
        if(!xpRules)return;
        if(!xpSelectionInitialized&&state.crawlers.length){for(const c of state.crawlers)xpSelection.add(c.id);xpSelectionInitialized=true;}
        const plan=xpPlan(),list=by('xpParticipants');list.replaceChildren();
        if(!state.crawlers.length)list.append(make('p','No local crawler profiles. Create or import profiles first.','muted'));
        for(const c of state.crawlers){
            const row=make('div',undefined,'xp-person'),check=document.createElement('input');check.type='checkbox';check.checked=xpSelection.has(c.id);check.setAttribute('aria-label','Select '+c.name);
            check.onchange=()=>{if(check.checked)xpSelection.add(c.id);else xpSelection.delete(c.id);renderXPRewards();};
            const details=make('div');details.append(make('strong',c.name),make('div','Level '+c.crawlerLevel+' · '+(c.pets||[]).length+' pet(s)','muted'));
            const p=plan.find(x=>x.c.id===c.id),gain=make('div',undefined,'xp-gain');gain.append(make('div','+'+fmt(p?.actual||0)+' XP'));
            if(p&&p.actual<p.xp)gain.append(make('div','Level cap applied','muted'));
            if(p&&(c.pets||[]).length)gain.append(make('div','Up to '+fmt(p.actual/2)+' XP / pet','muted'));
            if(p&&p.factor<1)gain.append(make('div','Overlevel ×'+p.factor,'muted'));
            row.append(check,details,gain);list.append(row);
        }
        by('xpAwardTotal').textContent=fmt(plan.reduce((s,p)=>s+p.actual,0))+' XP';
        by('xpAwardSummary').textContent=state.crawlers.filter(c=>xpSelection.has(c.id)).length+' selected · '+plan.filter(p=>p.actual>0).length+' eligible for positive XP';
        by('xpAwardSubmit').disabled=!plan.some(p=>p.actual>0);
    }
    by('xpMode').onchange=xpModeChange;
    for(const id of ['xpLevel','xpClassification','xpCount','xpSplit','xpManualAmount'])by(id).addEventListener('input',renderXPRewards);
    by('xpSelectAll').onclick=()=>{for(const c of state.crawlers)xpSelection.add(c.id);renderXPRewards();};
    by('xpSelectNone').onclick=()=>{xpSelection.clear();renderXPRewards();};
    by('xpAwardSubmit').onclick=()=>{
        if(by('terminal').dataset.mode!=='dm')return;
        const plan=xpPlan().filter(p=>p.actual>0);if(!plan.length)return;
        const first=plan[0],note=by('xpNote').value.trim(),reason=(note?note+' · ':'')+(first.mode==='manual'?'Manual XP':first.rank.name+' · Level '+first.level);
        if(!confirm((first.rank?.reserved&&first.mode==='combat'?'Celestial Boss is reserved for endgame. ':'')+'Award '+fmt(plan.reduce((s,p)=>s+p.actual,0))+' XP to '+plan.length+' crawler(s)?'))return;
        const messages=[];
        for(const p of plan)messages.push(p.c.name+': '+applyCharacterXP(p.c.characterXP+p.actual,reason,true,p.c,false));
        persist();render();renderXPRewards();by('xpAwardStatus').textContent=messages.join('\n\n');by('xpNote').value='';
    };
    document.addEventListener('DOMContentLoaded',()=>{
        xpRules=JSON.parse(by('encounterRulesData').textContent);xpModeChange();updateProgressAwardTotal();
    },{once:true});
    by('progressApplyLevel').onclick = () => {
        const l = Number(by('progressSetLevel').value);
        if (!Number.isInteger(l) || l < 1 || l > 100) {
            by('progressStatus').textContent = 'Enter a level from 1 to 100.';
            return;
        }
        applyCharacterXP(characterThresholds[l - 1], 'Manual level correction');
    };
    by('progressApplyXP').onclick = () => {
        const raw = by('progressSetXP').value, xp = Number(raw);
        if (!raw.trim() || !Number.isSafeInteger(xp) || xp < 0 || xp > CHARACTER_MAX_XP) {
            by('progressStatus').textContent = 'Enter a total XP between 0 and ' + fmt(CHARACTER_MAX_XP) + '.';
            return;
        }
        applyCharacterXP(xp, 'Manual XP correction');
    };
    // Ability loadouts share the same state, persistence and backup as profiles and spells.
    function abilityStatus(message) { by('abilityStatus').textContent = message; }
    function abilityAction(c, record, action) {
        const def = abilityById.get(record.id);
        if (active() !== c) return;
        if (action === 'equip') {
            if (record.claimed || record.equipped || abilityUsed(c) + abilityCost(c,def) > abilityCapacity(c)) return;
            const stress = by('abilityContext').value === 'active' ? def.recallCost : 0;
            if (stress && !confirm(`Recall ${def.name} for ${stress} Stress? Mark the Stress on your character sheet.`)) return;
            record.equipped = true;
            c.abilities.splice(c.abilities.indexOf(record),1);
            c.abilities.push(record);
            abilityLog(c, `Equipped ${def.name}${stress ? ' · ' + stress + ' Stress paid manually' : ' · free recall'}.`);
        } else if (action === 'vault') {
            if (!record.equipped || record.claimed) return;
            record.equipped = false;
            abilityLog(c, `Vaulted ${def.name}.`);
        } else if (action === 'claim') {
            if (!permanentAbility(def) || !record.equipped || record.claimed || abilityUsed(c) > abilityCapacity(c)) return;
            if (!confirm(`Claim ${def.name}'s permanent benefits? Apply the original effects to your character sheet. This card will be permanently vaulted and cannot be claimed again.`)) return;
            record.claimed = true;
            record.equipped = false;
            abilityLog(c, `Claimed ${def.name}'s permanent benefit · permanently vaulted.`);
        }
        persist(); renderAbilities();
        abilityStatus(c.abilityLog[0]);
    }
    function abilityButton(text, handler, disabled=false, primary=false) {
        const b = make('button', text, primary ? 'ability-primary' : undefined);
        b.type = 'button'; b.disabled = disabled; b.onclick = handler; return b;
    }
    function abilityCard(c, def, record, catalogMode=false) {
        const card = make('article',undefined,'ability-card');
        card.dataset.abilityId = def.id;
        card.style.setProperty('--card-accent',['#b7bdc6','#78bc97','#82a8df','#bc96e6'][def.tier-1]);
        const slots = abilityCost(c,def), available = abilityCapacity(c)-abilityUsed(c);
        card.append(make('h3',def.name),make('p',`${def.domain} · Level ${def.level} · Tier ${def.tier} · ${slots} slot${slots===1?'':'s'} · Recall ${def.recallCost} Stress`,'muted'));
        const link = make('a','Original ability rules ↗'); link.href=def.source; link.target='_blank'; link.rel='noopener'; card.append(link);
        if (def.domainAffinityRequirement) {
            const required = def.domainAffinityRequirement;
            const total = affinityTotal(domainAffinity(c)[def.domain]);
            const equipped = !!record?.equipped && !record?.claimed;
            const enabled = equipped && total >= required;
            const prospective = total + (equipped ? 0 : 1);
            const label = enabled ? 'ACTIVE — Domain-Touched effect available.'
                : equipped ? `INACTIVE — ${required-total} more affinity needed. Do not apply this effect.`
                : `Not equipped — would have ${prospective} / ${required} affinity if equipped.`;
            card.append(make('p', `${def.domain} Affinity: ${total} / ${required} · ${label}`, 'affinity-state'+(enabled?' active':'')));
        }
        if (permanentAbility(def)) card.append(make('p',record?.claimed?'Permanent benefit claimed — cannot equip again.':'One-time permanent benefit. Equip first, apply original benefits manually, then claim to permanently vault.','ability-warning'));
        if (def.specialRule === 'may-return-to-vault-on-use') card.append(make('p','May return to the vault when used; use Vault when the original rules require it.','ability-warning'));
        const buttons = make('div',undefined,'actions');
        if (catalogMode) {
            buttons.append(abilityButton(record?'Already learned':'Learn to vault',()=>{
                if(active()!==c || c.abilities.some(a=>a.id===def.id)) return;
                c.abilities.push({id:def.id,equipped:false,claimed:false});
                abilityLog(c,`Learned ${def.name}.`); persist(); renderAbilities(); abilityStatus(`Learned ${def.name}.`);
            },!!record,true));
        } else if (record.claimed) {
            buttons.append(make('span','Permanently vaulted','muted'));
        } else if (record.equipped) {
            buttons.append(abilityButton('Vault',()=>abilityAction(c,record,'vault')));
            if (permanentAbility(def)) buttons.append(abilityButton('Claim permanent benefit',()=>abilityAction(c,record,'claim'),false,true));
        } else {
            const stress=by('abilityContext').value==='active'?def.recallCost:0;
            buttons.append(abilityButton(slots>available?`Equip — need ${slots} free slots`:`Equip${stress?' · '+stress+' Stress':''}`,()=>abilityAction(c,record,'equip'),slots>available,true));
        }
        card.append(buttons); return card;
    }
    function renderAffinity(c) {
        const grid = by('affinityGrid'), affinity = domainAffinity(c);
        grid.replaceChildren();
        for (const domain of affinityDomains) {
            const points = affinity[domain], total = affinityTotal(points);
            const item = make('article', undefined, 'affinity-domain'+(total >= 4 ? ' ready' : ''));
            item.style.setProperty('--domain-color', affinityColors[domain] || '#d2a471');
            item.dataset.domain = domain;
            const head = make('div', undefined, 'affinity-head');
            head.append(make('strong',domain),make('span',`${total} / 4`,'affinity-points'));
            const track = make('div',undefined,'affinity-track');
            track.setAttribute('aria-hidden','true');
            for(let i=0;i<4;i++) track.append(make('span',undefined,i<total?'filled':''));
            item.append(head,track,make('small',`${points.abilities} ability + ${points.spells} spell points`,'affinity-breakdown'));
            grid.append(item);
        }
    }
    function renderAbilities() {
        const c = active(), select=by('abilityCrawler');
        select.replaceChildren();
        for (const x of state.crawlers) { const o=make('option',x.name); o.value=x.id; select.append(o); }
        select.disabled=!c; by('abilityEmpty').hidden=!!c; by('abilityWorkspace').hidden=!c;
        if (!c) return;
        if (by('abilityWorkspace').dataset.crawler !== c.id) { abilityStatus(''); by('abilityWorkspace').dataset.crawler=c.id; }
        select.value=c.id; normalizeAbilities(c);
        const used=abilityUsed(c), cap=abilityCapacity(c);
        by('abilityName').textContent=c.name;
        by('abilityCapacity').textContent=`${used} / ${cap}`;
        by('abilityTier').textContent=characterTier(c.level);
        by('abilityCount').textContent=c.abilities.length;
        renderAffinity(c);
        const slots=by('abilitySlots'); slots.replaceChildren();
        for(let i=0;i<cap;i++) slots.append(make('span',undefined,'ability-slot'+(i<used?' used':'')));
        const equipped=by('abilityEquipped'); equipped.replaceChildren();
        const equippedCards=c.abilities.filter(a=>a.equipped);
        for(const a of equippedCards) equipped.append(abilityCard(c,abilityById.get(a.id),a));
        if(!equippedCards.length) equipped.append(make('p','No abilities equipped. Learn an ability and equip it from your vault.','muted'));
        const vault=by('abilityVault'), vaulted=c.abilities.filter(a=>!a.equipped), query=norm(by('abilityVaultSearch').value);
        vault.replaceChildren(); by('abilityVaultCount').textContent=`(${vaulted.length})`;
        for(const a of vaulted) { const def=abilityById.get(a.id); if(norm(def.name+' '+def.domain).includes(query)) vault.append(abilityCard(c,def,a)); }
        if(!vault.childElementCount) vault.append(make('p',vaulted.length?'No matching abilities.':'Vault is empty.','muted'));
        const history=by('abilityHistory'); history.replaceChildren();
        for(const entry of c.abilityLog) history.append(make('p',entry,'muted'));
        if(!c.abilityLog.length) history.append(make('p','No ability activity yet.','muted'));
        renderAbilityCatalog();
    }
    function renderAbilityCatalog() {
        const c=active(); if(!c)return;
        const q=norm(by('abilitySearch').value), d=by('abilityDomain').value, l=by('abilityLevel').value;
        const filtered=abilityCatalog.filter(a=>(!d||a.domain===d)&&(!l||String(a.level)===l)&&norm(a.name+' '+a.domain).includes(q));
        const root=by('abilityCatalog'); root.replaceChildren();
        by('abilityCatalogCount').textContent=`${filtered.length} of ${abilityCatalog.length} abilities`;
        for(const a of filtered) root.append(abilityCard(c,a,c.abilities.find(v=>v.id===a.id),true));
        if(!filtered.length) root.append(make('p','No matching abilities.','muted'));
    }
    for(const domain of [...new Set(abilityCatalog.map(a=>a.domain))]) { const o=make('option',domain); o.value=domain; by('abilityDomain').append(o); }
    for(let l=1;l<=10;l++) { const o=make('option','Level '+l); o.value=l; by('abilityLevel').append(o); }
    by('abilityProfiles').onclick=()=>changeTab('crawler');
    by('abilityCrawler').onchange=()=>{state.active=by('abilityCrawler').value; abilityStatus(''); persist(); render();};
    by('abilityContext').onchange=renderAbilities;
    by('abilityVaultSearch').oninput=renderAbilities;
    by('abilitySearch').oninput=renderAbilityCatalog;
    by('abilityDomain').onchange=renderAbilityCatalog;
    by('abilityLevel').onchange=renderAbilityCatalog;

    // V3.1.3 — read-only discovery suggestions; existing acquisition stays manual.
    const discoveryRegistry=JSON.parse(by('discoveryTagData').textContent);
    discoveryRegistry.behaviourTags=discoveryRegistry.behaviourTags.filter(t=>(t.abilityCount||0)+(t.spellCount||0)>0);
    const discoveries=[...JSON.parse(by('abilityDiscoveryData').textContent).entries.map(x=>({...x,kind:'ability',id:x.abilityId})),...JSON.parse(by('spellDiscoveryData').textContent).entries.map(x=>({...x,kind:'spell',id:x.spellId}))];
    const discoveryTags=new Map(discoveryRegistry.behaviourTags.map(x=>[x.id,x]));
    const discoveryArchetypes=new Map(discoveryRegistry.archetypeTags.map(x=>[x.id,x]));
    const discoveryGroups=discoveryRegistry.searchGroups||[];
    const discoveryNorm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
    const discoveryLex=[...discoveryRegistry.behaviourTags.map(t=>({...t,ids:[t.id]})),...discoveryGroups.map(t=>({...t,ids:t.behaviourTagIds}))].flatMap(t=>[t.id,t.label,...t.aliases].map(a=>({phrase:discoveryNorm(a),ids:t.ids,label:t.label}))).sort((a,b)=>b.phrase.length-a.phrase.length);
    let discoverySelected=new Set(), discoveryLimit=24;
    const discoveryTypeLabels={natural:'Natural',specialized:'Specialized','reward-only':'Reward-only'};
    const discoveryDifficultyLabels={spontaneous:'Spontaneous',behavioural:'Behavioural',exceptional:'Exceptional',none:'Not applicable','reward-only':'Reward-only'};
    function discoveryOption(id,value,label){const o=make('option',label);o.value=value;by(id).append(o);}
    for(const d of affinityDomains)discoveryOption('discoveryDomain',d,d);
    for(let l=1;l<=10;l++)discoveryOption('discoveryLevel',l,'Level '+l);
    for(const t of discoveryRegistry.archetypeTags)discoveryOption('discoveryArchetype',t.id,t.label);
    for(const g of [...new Set(discoveryRegistry.behaviourTags.map(t=>t.category))])discoveryOption('discoveryCategory',g,g);
    function discoveryQuery(q){
        let rest=' '+discoveryNorm(q)+' ', matches=[];
        for(const item of discoveryLex){const key=' '+item.phrase+' ';if(rest.includes(key)){matches.push(item);rest=rest.split(key).join(' ');}}
        return {matches,words:rest.trim().split(/\s+/).filter(w=>w&&!['a','an','the','to','of','and','or','with','i','he','she','they','my','player','crawler','enemy','enemies','target','targets','someone','something','repeatedly','constantly','keeps','keep','did','does','is','was','in','on','at','for','using','really','very'].includes(w))};
    }
    function discoveryKnown(c,a){return !!c&&(a.kind==='ability'?c.abilities.some(x=>x.id===a.id):c.spells.some(x=>catalogFor(x)?.id===a.id));}
    function discoveryTagButton(t,selected=false){const b=make('button',t.label,'discovery-chip');b.type='button';b.title=t.description;b.setAttribute('aria-pressed',String(selected));b.onclick=()=>{if(discoverySelected.has(t.id))discoverySelected.delete(t.id);else discoverySelected.add(t.id);discoveryRefresh();};return b;}
    function discoveryRefresh(){discoveryLimit=24;renderDiscovery();}
    function renderDiscovery(){
        if(by('discoveryView').hidden)return;
        const c=active(), select=by('discoveryCrawler');select.replaceChildren();
        if(!c)discoveryOption('discoveryCrawler','','No crawler selected');
        for(const x of state.crawlers)discoveryOption('discoveryCrawler',x.id,x.name);
        select.disabled=!c;if(c)select.value=c.id;
        by('discoveryContext').textContent=c?`Crawler level ${c.crawlerLevel} · DH level ${c.level} · ${abilityCapacity(c)-abilityUsed(c)} / ${abilityCapacity(c)} free ability slots · ${c.mana} / ${maximum(c)} Mana`:'Browse all discoveries without a crawler. Select a profile to see learned status and slot costs.';
        by('discoveryUnknown').disabled=!c;by('discoveryFit').disabled=!c;
        const q=discoveryQuery(by('discoverySearch').value),query=discoveryNorm(by('discoverySearch').value),kind=by('discoveryKind').value,domain=by('discoveryDomain').value,level=Number(by('discoveryLevel').value)||10,type=by('discoveryType').value,difficulty=by('discoveryDifficulty').value,archetype=by('discoveryArchetype').value,category=by('discoveryCategory').value,mode=by('discoveryMatch').value;
        const groups=[...q.matches.map(m=>m.ids),...[...discoverySelected].map(id=>[id])];
        const chosen=by('discoverySelected');chosen.replaceChildren();for(const id of discoverySelected)chosen.append(discoveryTagButton(discoveryTags.get(id),true));
        by('discoveryRecognized').textContent=q.matches.length?'Recognized: '+[...new Set(q.matches.map(x=>x.label))].join(' · '):'';
        const tagList=by('discoveryTagList');tagList.replaceChildren();
        const tagSearch=discoveryNorm(by('discoveryTagSearch').value);
        const tags=discoveryRegistry.behaviourTags.filter(t=>(!category||t.category===category)&&(!tagSearch||discoveryNorm([t.label,t.id,...t.aliases].join(' ')).includes(tagSearch)));
        for(const t of tags)tagList.append(discoveryTagButton(t,discoverySelected.has(t.id)));
        if(!tags.length)tagList.append(make('span','No matching tags.','muted'));
        const results=[];
        for(const a of discoveries){
            if(kind&&a.kind!==kind||domain&&a.domain!==domain||a.level>level||type&&a.discoveryType!==type||difficulty&&a.discoveryDifficulty!==difficulty||archetype&&!a.archetypeTags.includes(archetype))continue;
            if(c&&by('discoveryUnknown').checked&&discoveryKnown(c,a))continue;
            if(c&&by('discoveryFit').checked&&a.kind==='ability'&&abilityCost(c,a)>abilityCapacity(c)-abilityUsed(c))continue;
            const matched=groups.filter(g=>g.some(id=>a.behaviourTags.includes(id))).length;
            const hay=discoveryNorm([a.name,a.domain,a.discoveryTrigger,...a.behaviourTags.flatMap(id=>{const t=discoveryTags.get(id);return [t.label,t.id,...t.aliases];}),...a.archetypeTags].join(' '));
            const words=q.words.filter(w=>hay.includes(w)).length;
            const exactName=query&&discoveryNorm(a.name).includes(query);
            if(groups.length&&(mode==='all'?matched!==groups.length:matched===0)&&!(exactName&&!discoverySelected.size))continue;
            if(q.words.length&&!words&&!matched&&!exactName)continue;
            results.push({a,score:(exactName?100:0)+matched*10+words});
        }
        results.sort((x,y)=>y.score-x.score||x.a.level-y.a.level||x.a.name.localeCompare(y.a.name));
        by('discoveryCount').textContent=`${results.length} of ${discoveries.length} discoveries · ${results.filter(x=>x.a.kind==='ability').length} abilities / ${results.filter(x=>x.a.kind==='spell').length} spells`;
        const list=by('discoveryResults');list.replaceChildren();
        for(const {a} of results.slice(0,discoveryLimit)){
            const card=make('article',undefined,'discovery-card '+a.kind);card.dataset.discoveryId=a.id;card.style.setProperty('--domain-color',affinityColors[a.domain]);
            const head=make('div',undefined,'discovery-card-head');head.append(make('span',`${a.domain.toUpperCase()} · LEVEL ${a.level}`,'discovery-domain'),make('span',a.kind==='spell'?'SPELL':'ABILITY','discovery-kind'));
            card.append(head,make('h3',a.name),make('p',`${discoveryTypeLabels[a.discoveryType]||a.discoveryType} · ${discoveryDifficultyLabels[a.discoveryDifficulty]||a.discoveryDifficulty||'Not applicable'}`,'discovery-meta'));
            card.append(make('p',a.discoveryTrigger,'discovery-trigger'));
            const chiprow=make('div',undefined,'discovery-card-tags');for(const id of a.behaviourTags){const b=discoveryTagButton(discoveryTags.get(id),discoverySelected.has(id));chiprow.append(b);}card.append(chiprow);
            card.append(make('p',a.archetypeTags.map(id=>discoveryArchetypes.get(id).label).join(' · '),'muted'));
            const def=a.kind==='ability'?abilityById.get(a.id):catalogById.get(a.id);
            let info=a.kind==='ability'?`Recall ${def.recallCost} Stress${c?' · '+abilityCost(c,a)+' slot(s)':''}`:`${def.baseMana} base Mana${def.grimoire?' · '+def.grimoire:''}`;
            if(c){if(discoveryKnown(c,a))info+=' · Already learned';else if(a.kind==='ability'&&abilityCost(c,a)>abilityCapacity(c)-abilityUsed(c))info+=' · Learn now, equip later';else info+=' · Not learned';}
            card.append(make('p',info,'discovery-cost'));
            const link=make('a','Original card rules ↗');link.href=a.source;link.target='_blank';link.rel='noopener';card.append(link);
            const actions=make('div',undefined,'actions');const copy=make('button','Copy reward');copy.type='button';copy.onclick=async()=>{const text=`${a.name} — ${a.domain} ${a.kind}, level ${a.level}. ${a.source}`;try{await navigator.clipboard.writeText(text);by('discoveryStatus').textContent='Copied '+a.name+'.';}catch{by('discoveryStatus').textContent=text;}};actions.append(copy);card.append(actions);list.append(card);
        }
        if(!results.length)list.append(make('p','No matches. Try another action, Any selected tag, or clear a filter.','muted'));
        by('discoveryMore').hidden=results.length<=discoveryLimit;
    }
    for(const id of ['discoverySearch','discoveryTagSearch'])by(id).addEventListener('input',discoveryRefresh);
    for(const id of ['discoveryKind','discoveryDomain','discoveryLevel','discoveryType','discoveryDifficulty','discoveryArchetype','discoveryCategory','discoveryMatch','discoveryUnknown','discoveryFit'])by(id).addEventListener('change',discoveryRefresh);
    by('discoveryCrawler').onchange=()=>{state.active=by('discoveryCrawler').value;persist();render();};
    by('discoveryMore').onclick=()=>{discoveryLimit+=24;renderDiscovery();};
    by('discoveryReset').onclick=()=>{for(const id of ['discoverySearch','discoveryTagSearch','discoveryKind','discoveryDomain','discoveryLevel','discoveryType','discoveryDifficulty','discoveryArchetype','discoveryCategory'])by(id).value='';by('discoveryMatch').value='any';by('discoveryUnknown').checked=false;by('discoveryFit').checked=false;discoverySelected.clear();by('discoveryStatus').textContent='';discoveryRefresh();};
    for(const b of by('discoveryQuick').querySelectorAll('button'))b.onclick=()=>{by('discoverySearch').value=b.textContent;discoveryRefresh();};


    // Companion records live inside the shared crawler backup. Optional stats remain null until approved.
    function normalizePets(raw) {
      if(raw===undefined)return [];
      if(!Array.isArray(raw)||raw.length>100)throw Error('Invalid companion backup');
      const ids=new Set();
      return raw.map(x=>{if(!x||typeof x.name!=='string'||!x.name.trim())throw Error('Invalid companion name');const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';const opt=(v,lo,hi)=>v===null||v===undefined||v===''?null:(Number.isFinite(Number(v))?Math.min(hi,Math.max(lo,Math.floor(Number(v)))):null);let id=clean(x.id,100)||uid();if(ids.has(id))id=uid();ids.add(id);const p={id,name:clean(x.name,80),species:clean(x.species,100),stage:clean(x.stage,100),size:clean(x.size,100),level:opt(x.level,1,100),xp:x.xp===null||x.xp===undefined||x.xp===''||!Number.isFinite(Number(x.xp))?null:Math.min(CHARACTER_MAX_XP,Math.max(0,Math.floor(Number(x.xp)*2)/2)),target:opt(x.target,1,1e9),condition:clean(x.condition,120),attacks:typeof x.attacks==='string'?clean(x.attacks,12000):[clean(x.attack,100),clean(x.range,80),clean(x.damage,100)].filter(Boolean).join(" · "),model:['companion','combatant','unassigned'].includes(x.model)?x.model:'unassigned',evasion:opt(x.evasion,0,100),stress:opt(x.stress,0,100),hp:opt(x.hp,0,100),major:opt(x.major,0,10000),severe:opt(x.severe,0,10000),attack:clean(x.attack,100),damage:clean(x.damage,100),range:clean(x.range,80),abilities:clean(x.abilities,12000),experiences:clean(x.experiences,4000),notes:clean(x.notes,8000),history:Array.isArray(x.history)?x.history.filter(v=>typeof v==='string').map(v=>v.slice(0,500)).slice(0,100):[]};if(p.level!==null&&p.xp===null)p.xp=characterThresholds[p.level-1];if(p.xp!==null){if(p.level!==null&&p.xp<characterThresholds[p.level-1])p.xp=characterThresholds[p.level-1];p.level=crawlerLevelFromXP(p.xp)}p.stressMarked=opt(x.stressMarked,0,p.stress??0)??0;p.hpMarked=opt(x.hpMarked,0,p.hp??0)??0;return p;});
    }
    let selectedPet=null;
    const petFields={Name:'name',Species:'species',Stage:'stage',Size:'size',Level:'level',XP:'xp',Evasion:'evasion',Stress:'stress',HP:'hp',Condition:'condition',Attacks:'attacks',Abilities:'abilities',Notes:'notes'};
    const petNumbers=new Set(['Level','XP','Evasion','Stress','HP']);
    const petList=()=>{const c=active();return c?(c.pets??=[]):[]};
    const currentPet=()=>petList().find(p=>p.id===selectedPet);
    function petLog(p,t){p.history.unshift(new Date().toLocaleString()+' — '+t);p.history=p.history.slice(0,100)}
    function petMessage(t){by('petStatus').textContent=t}
    function petSave(message){persist();renderPets();petMessage(message)}
    function renderPets(){
      const c=active(),owner=by('petOwner'),select=by('petSelect');owner.replaceChildren();for(const a of state.crawlers){const o=make('option',a.name+' · LV '+a.crawlerLevel);o.value=a.id;owner.append(o)}owner.disabled=!c;if(c)owner.value=c.id;
      const list=petList();if(!list.some(p=>p.id===selectedPet))selectedPet=list[0]?.id??null;select.replaceChildren();for(const p of list){const o=make('option',p.name+(p.level?' · LV '+p.level:''));o.value=p.id;select.append(o)}select.disabled=!list.length;if(selectedPet)select.value=selectedPet;
      const p=currentPet();by('petCreate').hidden=!c;by('petWorkspace').hidden=!p;by('petEmpty').textContent=!c?'Create or import a crawler profile first.':!p?'No companions registered for this crawler. Add one or use a quick-start template.':'';if(!p)return;
      by('petNameDisplay').textContent=p.name;by('petSpeciesDisplay').textContent=p.species||'UNASSIGNED SPECIES';by('petStageDisplay').textContent=[p.stage,p.size].filter(Boolean).join(' · ')||'Growth stage not assigned';by('petLevelDisplay').textContent=p.level??'—';
      const stats=by('petStats');stats.replaceChildren();for(const [label,val] of [['Evasion',p.evasion],['Status',p.condition||'Not assigned']]){const box=make('div',undefined,'pet-stat');box.append(make('small',label,'pet-muted'),make('strong',val??'—'));stats.append(box)}
      const resources=by('petResources');resources.replaceChildren();for(const [label,k] of [['Hit Points','hp'],['Stress','stress']]){const card=make('div',undefined,'pet-resource-card '+k);const head=make('div',undefined,'pet-top');head.append(make('strong',label),make('span',p[k]===null?'Unassigned':p[k+'Marked']+' / '+p[k]+' marked','pet-muted'));card.append(head);if(p[k]!==null){const pips=make('div',undefined,'pet-pips');pips.setAttribute('aria-hidden','true');for(let i=0;i<p[k];i++)pips.append(make('span',undefined,'pet-pip'+(i<p[k+'Marked']?' marked':'')));card.append(pips);const row=make('div',undefined,'pet-resource');for(const [txt,delta] of [['− Clear',-1],['+ Mark',1]]){const b=make('button',txt);b.type='button';b.disabled=delta<0?p[k+'Marked']===0:p[k+'Marked']>=p[k];b.onclick=()=>{p[k+'Marked']=Math.min(p[k],Math.max(0,p[k+'Marked']+delta));petSave(label+' updated.')};row.append(b)}card.append(row)}resources.append(card)}
      const level=p.level, xp=p.xp;const at=level?characterThresholds[level-1]:0,next=level&&level<100?characterThresholds[level]:null;by('petXPDisplay').textContent=xp===null?'XP not assigned':level===100?'Maximum level · '+fmt(xp)+' XP':fmt(xp-at)+' / '+fmt(next-at)+' XP to next level · '+fmt(xp)+' total';by('petProgressBar').style.width=(level===100?100:next!==null&&xp!==null?Math.min(100,(xp-at)/(next-at)*100):0)+'%';
      const attacks=by('petCombat');attacks.replaceChildren();for(const line of (p.attacks||'Attack not assigned.').split(/\n/).filter(Boolean))attacks.append(make('div',line,'pet-attack-row'));by('petAbilitiesDisplay').textContent=p.abilities;by('petNotesDisplay').textContent=p.notes;for(const [f,k] of Object.entries(petFields))by('pet'+f).value=p[k]??'';

    }
    function addPet(kind){const c=active();if(!c)return;const list=petList();if(list.length>=100){petMessage('Companion limit reached.');return}let data={name:'New companion'};if(kind==='franky')data={name:'Franky',species:'Cat',stage:'Growing',size:'Maine Coon / bobcat-sized',notes:'Gradually growing and becoming more useful. Combat stats and level await GM approval.',history:['Starting history — Franky grew to approximately Maine Coon / bobcat size.']};if(kind==='wraith')data={name:'Earth Wraith',species:'Earth Wraith',stage:'Juvenile',notes:'Formerly a snake. Rare transformation from an Enhanced Pet Biscuit; further growth expected. Name and combat stats await GM approval.',history:['Starting history — Snake transformed into a juvenile Earth Wraith after eating an Enhanced Pet Biscuit.']};const p=normalizePets([{...data,model:'unassigned'}])[0];petLog(p,'Companion registered.');list.push(p);selectedPet=p.id;petSave('Companion added. Edit its approved stats below.');by('petEditor').hidden=false;by('petName').focus()}
    by('petProfiles').onclick=()=>changeTab('crawler');by('petOwner').onchange=()=>{state.active=by('petOwner').value;selectedPet=null;by('petEditor').hidden=true;persist();render();petMessage('')};by('petSelect').onchange=()=>{selectedPet=by('petSelect').value;by('petEditor').hidden=true;renderPets();petMessage('')};by('petNew').onclick=()=>addPet('new');by('petFranky').onclick=()=>addPet('franky');by('petWraith').onclick=()=>addPet('wraith');by('petEditToggle').onclick=()=>{by('petEditor').hidden=!by('petEditor').hidden};by('petCancel').onclick=()=>{by('petEditor').hidden=true;renderPets()};
    by('petEdit').onsubmit=e=>{e.preventDefault();const p=currentPet();if(!p)return;const edited={...p};for(const [f,k] of Object.entries(petFields)){const v=by('pet'+f).value.trim();edited[k]=petNumbers.has(f)?(v===''?null:Number(v)):v}if(!edited.name){petMessage('A companion needs a name.');return}if(edited.xp!==p.xp){edited.level=edited.xp===null?null:crawlerLevelFromXP(Math.min(CHARACTER_MAX_XP,edited.xp))}else if(edited.level!==p.level){edited.xp=edited.level===null?null:characterThresholds[edited.level-1]}const n=normalizePets([edited])[0];petLog(n,'Companion sheet updated.');const list=petList();list[list.indexOf(p)]=n;by('petEditor').hidden=true;petSave('Companion saved.')};
    by('petDelete').onclick=()=>{const p=currentPet();if(p&&confirm('Delete '+p.name+' and their history from this crawler?')){const list=petList();list.splice(list.indexOf(p),1);selectedPet=null;petSave('Companion removed.')}};

    for (let dh = 1; dh <= 10; dh++) {
        const l = crawlerBrackets[dh - 1].minCrawlerLevel, tr = make('tr');
        for (const v of [l, dh, characterTier(dh), fmt(characterThresholds[l - 1])])
            tr.append(make('td', v));
        by('progressMilestones').append(tr);
    }
    render();
})();
