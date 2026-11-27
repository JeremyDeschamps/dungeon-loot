# Dungeon Loot Terminal

A game master web app for a **Dungeon Crawler Carl-inspired campaign using Daggerheart**, featuring randomized loot boxes, crawler spellbooks, Mana management and spell mastery.

**Current stable version:** v1.3.4  
**Play / GM console:** [Open Dungeon Loot Terminal](https://jeremydeschamps.github.io/dungeon-loot/)

## Features

- Weapon, Armor and Adventurer's loot boxes, with Bronze, Silver, Gold, Platinum and Legendary rarities.
- 612 loot entries across the three existing box types.
- No identical items in a single box; duplicates across boxes are allowed.
- Loot pools are independent of crawler level and dungeon floor.
- Arcane Codex: individual crawler profiles, Mana tracking, spellbooks and a searchable catalog of 138 spells.
- Spell Mastery progression from 1 to 100, with five mechanical brackets.
- Local browser storage, loot history and JSON backup/import for crawler data.

The application runs in a browser without a backend. Local data does not automatically synchronize between devices. SRD reference links require internet access. iPad/Safari compatibility has not yet been fully tested.

## Release history / patch notes

Versions are listed newest first. Preview iterations are included for development history; they were not necessarily separate GitHub commits or deployed releases.

### v1.3.4 — Arcane Codex (stable)
[Release commit](https://github.com/JeremyDeschamps/dungeon-loot/commit/b1954647f8e266c3edbde185e864ca499e54bf58)

- **UI:** Replaced the decimal Mana multiplier input with a percentage-based maximum Mana bonus (0% = normal, 50% = 1.5×, 100% = double).
- Retained compatibility with existing crawler data and the underlying Mana calculations.
- Consolidated v1.3 through v1.3.4 into one approved app update.

#### v1.3.3 — Spell catalog (preview)
- Added a centralized embedded JSON catalog of 138 individual spells, including Codex grimoire spells.
- Added searchable spell selection and domain/level filters.
- Automatically populated spell level and base Mana cost from the catalog.
- Added SRD references and duplicate-spell XP handling; retained custom spell entry.
- Established a shared catalog for a future Arcane Box.

#### v1.3.2 — Arcane Codex theme (preview)
- Introduced a dedicated purple, wizard-inspired Spell Management theme with arcane patterns, sigil and colored progress bars.
- Preserved the original Loot Box interface.
- Added theme switching between the two sections.

#### v1.3.1 — Crawler creation fix (preview)
- Replaced the browser prompt for adding a crawler with an inline form.
- Added name validation, Enter-key submission and cancellation.

#### v1.3 — Spell Management (preview)
- Added a separate Spell Management tab with individual crawler profiles and unlimited spellbooks.
- Added automatic Mana calculations using character level, Knowledge and equipment modifiers.
- Added Mana restoration and manual adjustments.
- Introduced per-spell mastery XP, levels 1–100, five cost-reduction brackets and duplicate spell rewards.
- Added local saving, spell activity history, manual XP corrections and JSON backup/import.
- Established the initial homebrew magic system described below.

### v1.2.1 — Adventurer's Box balance (stable)
[Release commit](https://github.com/JeremyDeschamps/dungeon-loot/commit/5af0da94969097fce1f4697f7955a6e185ad72b1)

- Reduced the odds of high-rarity Adventurer's loot to account for frequent rewards and larger box quantities.
- Adopted a d1000 roll internally to support fractional percentages.
- Kept the original Weapon and Armor Box probabilities unchanged.
- Consolidated the approved v1.2 and v1.2.1 previews.

| Box | Quantity | Common | Uncommon | Rare | Legendary | Reusable | Consumable |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Bronze | 1–2 | 98% | 2% | 0% | 0% | 30% | 70% |
| Silver | 2–3 | 85% | 14% | 1% | 0% | 40% | 60% |
| Gold | 2–4 | 60% | 34% | 5.5% | 0.5% | 50% | 50% |
| Platinum | 3–5 | 35% | 45% | 18% | 2% | 65% | 35% |
| Legendary | 4–6 | 10% | 30% | 45% | 15% | 80% | 20% |

#### v1.2 — Adventurer's Box (preview)
- Added 240 reusable and consumable loot entries from the Core Set and Hope & Fear tables.
- Divided the original table entries into four homebrew rarity groups.
- Added separate quantity and reusable/consumable distributions.
- Allowed overlap with future specialized loot boxes.

### v1.1 — Armor Box (stable)
[Original interface restoration commit](https://github.com/JeremyDeschamps/dungeon-loot/commit/1a1d0be9cf180d6110305dd43604653056fcdc96)

- Added 69 armor entries across four equipment tiers.
- Displayed base damage thresholds and Armor Score.
- Reused the Weapon Box rarity and quantity system.
- Kept shields in the secondary weapon pool rather than the armor pool.
- Published the original standalone interface on GitHub Pages after an initial simplified repository version.

### v1.0 — Weapon Box (initial standalone version)
- Established the shared loot box system and five currently supported box rarities.
- Added 303 weapon entries, including physical and magical primary weapons and secondary weapons.
- Added random reward quantities and tier probabilities, duplicate prevention, SRD references and loot history.
- Reserved Celestial Boxes for future exceptional rewards.

| Box | Quantity | Tier 1 | Tier 2 | Tier 3 | Tier 4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Bronze | 1 | 95% | 5% | 0% | 0% |
| Silver | 1–2 | 65% | 30% | 5% | 0% |
| Gold | 1–3 | 20% | 65% | 14% | 1% |
| Platinum | 2–3 | 0% | 30% | 60% | 10% |
| Legendary | 2–4 | 0% | 0% | 25% | 75% |

## Homebrew magic system

- Crawlers begin human and classless; class and species selection unlocks on **dungeon Floor 3**, not character level 3.
- Before class selection, the highest trait acts as the temporary Spellcast trait.
- Spells from any domain can be learned; future classes will provide specialization bonuses instead of restricting domains.
- Spells have no hard character-level requirement. Sufficient Mana and the spell's other applicable requirements determine whether it can be cast.
- Base Mana: `floor((20 + 5 × characterLevel²) × (1 + 0.15 × Knowledge))`, before equipment modifiers.
- Base Mana costs for spell levels 1–10: 8, 15, 30, 60, 100, 150, 220, 300, 400, 500.
- Hybrid casting resource system: Mana, with additional Hope or Stress costs where appropriate. Individual conversions remain to be decided.
- No spell limit or hotbar requirement for learned spells; physical items use the separate four-slot hotbar.
- Meaningful casts grant +1 mastery XP; duplicate learned spells grant +10 XP.
- Mastery level 1–100 uses increasing XP requirements. Brackets begin at levels 1, 20, 40, 60 and 80, providing 0%, 10%, 20%, 30% and 40% Mana cost reductions respectively. Unique level-100 enhancements are planned.

Rest recovery details, class specialization bonuses, passive ability rules and individual spell-specific adjustments remain open for future design.

## Roadmap

| Feature | Status |
| --- | --- |
| Weapon Box | Complete |
| Armor Box | Complete |
| Adventurer's Box | Complete |
| Arcane Codex / Spell Management | Complete (initial version) |
| Arcane Box | Next up |
| Skill and passive ability system | Planned |
| Medical Box | Planned |
| Treasure Box | Planned |
| Consumables Box | Planned |
| Custom items and spells | Planned |
| Celestial Boxes | Reserved for later |
| Offline installation / cross-device synchronization | Potential future work |

## Development workflow

1. Discuss rules and feature designs.
2. Build a local HTML preview and iterate without pushing experimental changes.
3. Test and obtain GM approval.
4. Commit the approved version to GitHub in one consolidated update, including its patch notes.
5. GitHub Pages deploys the updated application.

If the deployed UI looks outdated after an update, refresh the browser or open the URL with a new version query parameter (for example, `?v=1.3.4`).

## References

Unofficial homebrew tool, not affiliated with Darrington Press or Dungeon Crawler Carl. Game rules and item/spell references: [Daggerheart SRD](https://daggerheartsrd.com/).
