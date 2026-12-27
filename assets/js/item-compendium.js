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
    const ranks = ['Common', 'Uncommon', 'Rare', 'Legendary'], rarityColors = ['#aab5c2', '#71c998', '#79aaff', '#c49aff'];
    // Special rewards are compendium-only and never enter randomized loot pools.
    const specialRewards = [
        {
            "id": "item-zergit-polished-silver-hand",
            "name": "Polished Silver Hand",
            "tier": 2,
            "kind": "item",
            "c": 8,
            "homebrew": true,
            "source": "Special reward",
            "lootEligible": false,
            "effect": "Functional Prosthesis — Passive: Functions as a natural hand, allowing the wearer to wield weapons, manipulate objects and perform ordinary tasks without penalties related to the missing hand. Silver Elegance — Passive: Gain +1 Presence while this prosthesis is equipped.",
            "guidance": "Apply +1 Presence as an equipment modifier on the character sheet while the prosthesis is equipped. Remove the bonus if the prosthesis is replaced or unequipped. This is not a permanent trait increase.",
            "description": "An elegantly crafted prosthetic hand made of polished silver, with finely articulated fingers and an almost mirror-like finish."
        }
    ];
    const items = [...arcaneEquipment, ...arcaneConsumables, ...zergitLoot, ...specialRewards, ...themedCrateItems]
        .filter(w => w.homebrew).sort((a, b) => a.c - b.c || a.tier - b.tier || a.name.localeCompare(b.name));
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
    const search = by('compendiumSearch');
    search.placeholder = 'Name, effect, or tag…';
    const tagsFor = item => [...(item.tags || []), ...(item.behaviourTags || []), ...(item.archetypeTags || [])];
    function itemMeta(item) {
        if (item.origin) return zergitMeta(item);
        const type = item.type || (item.c === 8 ? 'Equipment' : 'Consumable');
        return ranks[item.tier - 1] + ' • ' + type;
    }
    function itemSource(item) {
        if (item.crateSource) return item.crateSource + (item.archivedSource ? ' (archived)' : '');
        if (item.source === 'Special reward') return 'Special reward (manual award)';
        return (item.origin || 'Arcane') + ' Box';
    }
    function guidance(w) {
        if (w.guidance) return w.guidance;
        const e = w.effect;
        if (w.c === 8) {
            if (/maximum Mana/.test(e))
                return 'Equipment modifiers → ' + (e.includes('%') ? 'Maximum Mana bonus (%)' : 'Flat Mana bonus') + '. Include this bonus in the approved total, then save crawler stats. Extra capacity does not refill Mana.';
            if (/reduced spell Mana cost/.test(e))
                return 'Equipment modifiers → Global spell cost reduction (%). Enter the GM-approved total and save crawler stats.';
            if (/Knowledge/.test(e))
                return 'Increase the crawler’s effective Knowledge by 1 while equipped; update Knowledge for Mana calculations. Remove the bonus when unequipped.';
            if (/Double Mastery XP/.test(e))
                return 'After each meaningful casting attempt, grant 1 additional XP using the spell’s GM adjustments (2 XP total). Duplicate rewards are unchanged.';
        }
        else if (w.c === 9) {
            if (/Restore all Mana/.test(e))
                return 'Use Full rest / restore Mana when consumed (rest time does not apply to the potion).';
            if (/Restore \d+ Mana/.test(e))
                return 'Enter the restored amount in Manual Mana adjustment and press + Restore when consumed.';
            if (/Grant \d+ Mastery XP/.test(e))
                return 'Choose a known spell, open GM adjustments and add the stated amount to its current total XP, up to the mastery cap.';
        }
        return 'Track this item manually on the character sheet.';
    }
    by('compendiumTotal').textContent = items.length;
    by('compendiumEquipment').textContent = items.filter(w => w.c === 8 || w.kind==='item' || w.kind==='weapon').length;
    by('compendiumConsumables').textContent = items.filter(w => w.c === 9 || w.kind==='consumable').length;
    function render() {
        const q = norm(search.value.trim()), type = by('compendiumType').value, rarity = by('compendiumRarity').value;
        const filtered = items.filter(w => {
            const filterType = w.origin ? ({ weapon: 'weapon', item: '8', consumable: '9' })[w.kind] : String(w.c);
            if ((type && filterType !== type) || (rarity && String(w.tier) !== rarity)) return false;
            const text = [w.name, w.effect, itemMeta(w), w.kind || (w.c === 8 ? 'equipment' : 'consumable'),
                guidance(w), w.description, itemSource(w), ...tagsFor(w)].join(' ');
            return norm(text).includes(q);
        });
        by('compendiumCount').textContent = filtered.length + ' of ' + items.length + ' items';
        const list = by('compendiumList');
        list.replaceChildren();
        if (!filtered.length) {
            list.append(make('p', 'No items match your filters.', 'compendium-empty'));
            return;
        }
        for (const w of filtered) {
            const card = make('article', undefined, 'compendium-item');
            card.style.setProperty('--item-rarity', rarityColors[w.tier - 1]);
            card.append(make('h3', w.name), make('div', itemMeta(w) + ' • Homebrew', 'compendium-meta'),
                make('p', w.effect), make('small', 'Source: ' + itemSource(w), 'muted'));
            if (w.description) card.insertBefore(make('p',w.description,'muted'),card.children[2]);
            if (w.tags?.length) card.append(make('p', 'Tags: ' + w.tags.join(', '), 'muted'));
            const apply = make('p', undefined, 'compendium-apply');
            apply.append(make('strong', 'Character update'), document.createTextNode(guidance(w)));
            card.append(apply);
            list.append(card);
        }
    }
    search.addEventListener('input', render);
    by('compendiumType').addEventListener('change', render);
    by('compendiumRarity').addEventListener('change', render);
    by('compendiumReset').onclick = () => {
        search.value = '';
        by('compendiumType').value = '';
        by('compendiumRarity').value = '';
        render();
    };
    render();
})();
