# Dungeon Loot Terminal

A Daggerheart homebrew campaign tool for opening loot boxes, managing crawlers and companions, and preparing encounters for Zergit Dungeon.

**Current stable release:** v3.8 · Boss Box Survival Gear [Open the terminal](https://jeremydeschamps.github.io/dungeon-loot/)

## Features

- **Loot Boxes** offer Weapon, Armor, Adventurer’s, Arcane and Ability boxes, eight specialized boxes (Guardian, Assassin, Controller, Berserker, Healer, Endurance, Sadistic and Goblin), and Medical and Consumables boxes. Boss Boxes award stat-boosting gear and survival consumables. The Item Compendium has searchable custom gear and consumables.
- **Themed crates** each have 30 distinct rewards. Bard rewards performance and public wagers. Druid draws on grove rites and wild growth. Illusionist uses stagecraft and false appearances. Necromancer bargains with bones and shades. Duelist rewards formal challenges and measured bladework.
- **Crawler Profiles** track XP, progression across 100 crawler levels, and major Daggerheart milestones. Players manage Mana, spells, mastery, weighted ability loadouts, and Domain Affinity. Companion profiles track independent levels, combat stats, and growth. Each companion receives 50% of positive XP its owner earns.
- **DM encounter tools** search 302 monster templates across 16 families and generate encounters from 47 curated groups. Filter by family, group or level, hide 1-HP minions, customize the roster, and estimate per-crawler XP. The DM XP Reward Terminal awards combat, accomplishment and manual XP to selected crawlers.
- **DM Discovery Terminal** suggests rewards across 92 abilities and 138 spells using behavior tags and the selected crawler’s learned rewards and slot capacity.
- **Player and DM views** share the loot, crawler, companion, and spell tools. DM view exposes odds, loot pools, and encounter and reward controls. Browser storage keeps progress on the current device, and JSON backup/import transfers crawler data.

## Themed crates

| Crate | What fits the pool |
| --- | --- |
| Ratcatcher Crate | Pied pipes, spring traps and the rent owed to rats (search tag `vermincraft`) |
| Potter Crate | Living clay, borrowed heat and bargains struck in shards (search tag `kilncraft`) |
| Falconer Crate | Hooded hunters, jesses and the price of a royal recall (search tag `hawking`) |
| Camel Crate | The drovers' guild pays for delivering every last waterskin, including the leaking one. Search tag `caravanning`. |
| Glazier Crate | The cathedral pays by the saint installed and deducts for every holy nose broken in transit. Search tag `fenestration`. |
| Cricket Crate | The hearth crickets award a purse to any fiddler who can make a whole county miss a beat. Search tag `stridulation`. |
| Peacock Crate | The palace flock awards the best entrance. Leaving by the same door counts as a second entry. Search tag `courtship`. |
| Leech Crate | The marsh infirmary buys blood by the drop. An honest leech always offers a receipt. Search tag `hirudiculture`. |
| Mycelium Crate | Spore prints, nurse logs and news carried underfoot (search tag `fungal`) |
| Gargoyle Crate | Stone sentries, rain disputes and rescues from the eaves (search tag `roofwatch`) |
| Thief Crate | Burglars, cutpurses and the guild's share |
| Mason Crate | Quarry craft, keystones and stubborn mortar |
| Mariner Crate | Soundings, shipwrecks and bargains with the tide |
| Giant Crate | Hill feasts, hurled stones and enormous footsteps |
| Runewright Crate | Carved wards, copying errors and enchanted alphabets |
| Frost Crate | Rime, black ice and bargains with the winter court |
| Phoenix Crate | Ash nests, ember plumage and the price of a second life |
| Tailor Crate | Enchanted hems, royal fittings and debts paid by the yard |
| Slime Crate | Ooze husbandry, dungeon solvents and hungry living jelly |
| Dream Crate | Pillow prophets, wandering sleepers and nightmares bought on credit |
| Beekeeper Crate | Hive law, borrowed wings and the queen's share of the honey |
| Miller Crate | Millstones, disputed measures and the stream that turns the wheel |
| Scribe Crate | Palimpsests, marginal witnesses and the dangerous privilege of revision |
| Bellfounder Crate | Bell metal, cracked voices and civic alarms that demand an answer |
| Shepherd Crate | Fold gates, stubborn strays and the bargains of lambing night |
| Knight Crate | Sworn service, shield walls and the tourney field |
| Salt Crate | Pickling, salt roads and the price of crossing brine (search tag `halurgy`) |
| Mirror Crate | Reflected witnesses, borrowed faces and doors behind the glass (search tag `silvering`) |
| Troll Crate | Bridge tolls, spare limbs and bargains with the folk underneath (search tag `bridgecraft`) |
| Orchard Crate | Grafted branches, disputed windfalls and the last harvest (search tag `pomology`) |
| Chandler Crate | Borrowed fire, candle auctions and night watches paid in wax (search tag `wickcraft`) |
| Oracle Crate | Omens, casting lots and questions with a price |
| Apothecary Crate | Materia medica, salves and inconvenient cures |
| Fey Crate | Fairy hospitality, borrowed names and thorn bargains |
| Dragon Crate | Hoard law, molten breath and the weight of wings |

The [crate catalog](data/themed-crates.json) lists each pool by rarity, with full homebrew effects and references to existing rewards. Use `rimecraft`, `rebirth`, `needlework`, `oozecraft`, or `oneiromancy` in the Item Compendium to find the new gear.

Search the Item Compendium for `apiculture`, `grist`, `penmanship`, `campanology`, or `flockkeeping` to browse original rewards from these five trades. Each item also has functional tags such as `rescue` and `support`.

Each crate has 30 possible rewards across Common (8), Uncommon (8), Rare (8), and Legendary (6). Pools combine original items with thematic rewards already in the terminal, including Ability Cards and Spell Scrolls. A reward can appear in multiple crates. Its effect and learning rules stay the same.

Roll d100 for quantity. **01–80** gives one reward, **81–95** gives two, and **96–100** gives three. For each reward, roll item rarity and pick uniformly from the remaining rewards in that pool. Reroll a rarity if its pool runs out. DM mode lists the odds and all 30 possibilities for each crate. Homebrew items are searchable in the Item Compendium by name, source crate, and tags such as `chivalry`, `divination`, `herbalism`, `fairy-lore`, `dragonlore`, `burglary`, `stonework`, `seafaring`, `giantkin`, and `inscription`.

| Crate rarity | Common | Uncommon | Rare | Legendary |
| --- | ---: | ---: | ---: | ---: |
| Bronze | 85% | 15% | 0% | 0% |
| Silver | 60% | 35% | 5% | 0% |
| Gold | 20% | 55% | 23% | 2% |
| Platinum | 0% | 25% | 60% | 15% |
| Legendary | 0% | 0% | 40% | 60% |

Track original item effects and limits at the table. Copies of the same reusable item share its usage limit for each crawler. Each consumable is expended on use.

## Boss Box loot tables

Roll a d100 for the reward count. **01–80** gives one main reward, **81–95** gives one main and one bonus, and **96–100** gives one main, one bonus and another main.

| Box rarity | Quality per reward |
| --- | --- |
| Bronze | 50% Silver / 50% Gold |
| Silver | 100% Gold |
| Gold | 50% Gold / 50% Platinum |
| Platinum | 100% Platinum |
| Legendary | 50% Platinum / 50% Legendary |

Roll quality independently for each slot. On a split, use a d6. Results 1–3 give the lower quality and 4–6 give the higher quality. Then roll a d4 for a main reward or use odd/even on a d6 for a bonus (odd is 1, even is 2). Reroll duplicate items within the same box.

Apply gear bonuses while the item is equipped. Track HP, Stress and Armor marks against the adjusted totals. Each named item grants its bonus once.

### Silver quality

| Slot | Roll | Item | Effect | Description |
| --- | ---: | --- | --- | --- |
| Main | 1 | **Gravewalker Boots** · Boots | While equipped, gain +1 Evasion. | A heel starts to skid on loose stone. The seams flash white, and the sole finds its grip just in time to get you out of the way. |
| Main | 2 | **Ironroot Torque** · Amulet | While equipped, gain +1 maximum HP. | Fine bronze roots unfurl against your collarbones. On a hard hit, they pull taut and hold your chest steady through the impact. |
| Main | 3 | **Warhound Band** · Ring | While equipped, add +1 to each damage roll for an attack you make. | The little hound carved into the band bares its teeth whenever you strike. You feel its jaw clamp down at the point of impact. |
| Main | 4 | **Ashheart Brooch** · Brooch | While equipped, gain +1 maximum Stress. | A coal glows inside the brooch. When your hands start to shake, it takes on that tremor and rattles against its pin. |
| Bonus | 1 | **Redleaf Tonic** · Consumable | Drink to clear up to 2 HP. | It tastes like crushed berries and pennies. Bright red threads race toward your wounds and draw their edges together. |
| Bonus | 2 | **Boar’s Blood Salts** · Consumable | Until the end of the scene, add +2 to each damage roll for an attack you make. | The crystals fizz on your tongue. Each blow lands with the crack of tusks hitting a tree trunk. |

### Gold quality

| Slot | Roll | Item | Effect | Description |
| --- | ---: | --- | --- | --- |
| Main | 1 | **Galeskin Mantle** · Cloak | While equipped, gain +1 Evasion and +1 maximum Stress. | Air gathers under the hem just before you move, tugging your hips aside. The draft steadies your breathing even when you are running on fumes. |
| Main | 2 | **Heartforge Rivet** · Armor fitting | While fitted to your armor, gain +1 Armor Score and +2 to your Major damage threshold. | Seat this rivet in your armor and a thin blue field hums a finger’s width from your skin. When a blow lands, it vibrates from the point of impact in bright concentric rings. |
| Main | 3 | **Rubyfang Gauntlet** · Glove | While equipped, add +2 to each damage roll for an attack you make. | Rubies shaped like fangs light up along your knuckles. When your attack lands, a second set of jaws snaps shut in the red flash. |
| Main | 4 | **Crownshard Ring** · Ring | Choose one trait when you first equip the ring. Gain +1 to that trait while wearing it. | A sliver of a broken crown settles into the band. When you first put it on, a single rune forms and takes the shape of the gift you ask of it. |
| Bonus | 1 | **Brightblood Draught** · Consumable | Drink to clear 1d8 HP, up to your maximum. | The liquid glows gold through the glass. It goes down hot, and the same light briefly traces the edges of your wounds as they close. |
| Bonus | 2 | **Silverhide Oil** · Consumable | Gain +2 Evasion until the end of the scene. | It beads on your skin like liquid silver. When a strike comes close, the silver pulls sideways a heartbeat before you do. |

### Platinum quality

| Slot | Roll | Item | Effect | Description |
| --- | ---: | --- | --- | --- |
| Main | 1 | **Stormrunner’s Boots** · Boots | While equipped, gain +2 Evasion and +1 maximum Stress. | Tiny arcs crawl between the buckles. When danger comes, the soles kick like a crack of thunder, and your feet move before you finish drawing breath. |
| Main | 2 | **Dawnsteel Emblem** · Armor fitting | While fitted to your armor, gain +1 Armor Score and +2 to both your Major and Severe damage thresholds. | The emblem casts overlapping plates of warm light across your armor. Heavy impacts buckle the light into glowing creases, like a shield worked on a forge. |
| Main | 3 | **Sunstreak Seal** · Signet | Choose one trait when you first equip the seal. While equipped, gain +1 to that trait and add +2 to each damage roll for an attack you make. | A line of sunlight burns the mark of your chosen trait into the seal. On a hit, that line flares through the strike and leaves a streak in your vision. |
| Main | 4 | **Wyrmheart Pendant** · Amulet | While equipped, gain +2 maximum HP and +1 maximum Stress. | A pulse starts inside the stone a fraction behind your own. When your breath turns ragged, the second heartbeat keeps its rhythm until you find yours. |
| Bonus | 1 | **Iron Saint’s Salve** · Consumable | Restore up to 3 marked Armor Slots and clear up to 2 Stress. | Rub the paste into a dent and it climbs into the seam in silver threads. The plates click back into place as the smell of hot iron fades. |
| Bonus | 2 | **Giant’s Marrow** · Consumable | Until the end of the scene, add +4 to each damage roll for an attack you make. | For a moment the vial feels too heavy to lift. After the first swallow, that weight moves into your shoulders and comes down with every blow. |

### Legendary quality

| Slot | Roll | Item | Effect | Description |
| --- | ---: | --- | --- | --- |
| Main | 1 | **Ghostwind Mantle** · Cloak | While equipped, gain +3 Evasion. | The inside of the cloak is lined with funeral silk. Every sudden step leaves a pale outline hanging where you stood. |
| Main | 2 | **Titan’s Heartplate** · Armor fitting | While fitted to your armor, gain +2 Armor Score and +3 to both your Major and Severe damage thresholds. | Each impact sends a deep toll through the fitting. Dark bands of force roll out around your armor, widening as they carry the shock away from the point of impact. |
| Main | 3 | **Dreadstar Signet** · Ring | Choose two different traits when you first equip the signet. While equipped, gain +1 to each chosen trait and add +3 to each damage roll for an attack you make. | Two stars ignite inside the black stone when you put it on. At the instant of a hit they flare together, and a second thud follows the first. |
| Main | 4 | **Bloodstone Heart** · Amulet | While equipped, gain +3 maximum HP and +2 maximum Stress. | The stone warms in your palm and starts to beat. Through the chain you feel it steady your breathing and pound harder when your own pulse falters. |
| Bonus | 1 | **King’s Ichor** · Consumable | Drink to clear all marked HP and up to 3 Stress. | The gold sediment rises when the cork comes out. Warmth spreads out from your ribs, and for a moment your newest scars shine like gilded seams. |
| Bonus | 2 | **Sunscale Elixir** · Consumable | Gain +2 Evasion and +4 to both your Major and Severe damage thresholds until the end of the scene. | Gold scales of light rise along your arms as you drink. They flex with each dodge and flash white where a blow catches you. |

## Data reference files

The [data/](data/) directory contains readable JSON snapshots of the game data used by the application. The browser reads the runtime catalogs embedded in `index.html` and the JavaScript in `assets/js/`. When changing a catalog, update its runtime copy and the corresponding reference snapshot together.

| File | Contents |
| --- | --- |
| [weapons.json](data/weapons.json) | 303 weapons: name, equipment tier, category and SRD reference |
| [armor.json](data/armor.json) | 69 armor sets with thresholds and armor scores |
| [loot-items.json](data/loot-items.json) | 120 reusable Adventurer's Box items |
| [consumables.json](data/consumables.json) | 120 Adventurer's Box consumables |
| [spells.json](data/spells.json) | 138 spells, domain, level, Mana cost and references |
| [grimoires.json](data/grimoires.json) | 13 grimoires and their spells |
| [arcane-equipment.json](data/arcane-equipment.json) | 24 arcane equipment entries, including 14 custom items and effects |
| [arcane-consumables.json](data/arcane-consumables.json) | 19 arcane consumables, including 9 custom items and effects |
| [zergit-loot.json](data/zergit-loot.json) | 68 original Zergit rewards with effects, classifications and origins |
| [special-rewards.json](data/special-rewards.json) | Compendium-only, manually awarded homebrew equipment (not eligible for randomized boxes) |
| [loot-box-rules.json](data/loot-box-rules.json) | Reward quantities, probability distributions and the Boss Box catalog |
| [magic-rules.json](data/magic-rules.json) | Mana formulas, spell costs and all 100 mastery thresholds |
| [character-progression.json](data/character-progression.json) | Crawler level brackets and all 100 character XP thresholds |
| [abilities.json](data/abilities.json) | 92 SRD 2.0 Ability cards, level-weighted slot rules, automatic Domain Affinity and permanent-benefit claim rules |
| [ability-discovery-tags.json](data/ability-discovery-tags.json) | Canonical behaviour and archetype tags, definitions and search aliases |
| [ability-discovery.json](data/ability-discovery.json) | Discovery classifications and triggers for all 92 abilities |
| [spell-discovery.json](data/spell-discovery.json) | Discovery classifications and triggers for all 138 spells |
| [material-classification.json](data/material-classification.json) | Canonical material reward identities, mechanical classifications, tags and archetypes |
| [monster-compendium.json](data/monster-compendium.json) | Full adversary stats, features, source attribution, homebrew families and provisional monster levels |
| [encounter-xp-rules.json](data/encounter-xp-rules.json) | Monster XP formula, rank multipliers, overlevel penalties, sharing and encounter generation rules |
| [encounter-affinity.json](data/encounter-affinity.json) | 47 curated faction, theme and habitat groups plus 26 standalone monster groups |
| [specialized-loot-boxes.json](data/specialized-loot-boxes.json) | Specialized category weights, compatibility rules and generated pool snapshots |

These snapshots reproduce the app's current data, including any existing inaccuracies. Full weapon statistics and original spell/loot effects are not present in the embedded catalog; refer to the source links for those details. No crawler profiles, spellbooks or personal session data are exported.

## Release history / patch notes

Versions are listed newest first. Preview iterations are included for development history; they were not necessarily separate GitHub commits or deployed releases.

### v3.8 — Boss Box Survival Gear

- Added Boss Boxes from Bronze through Legendary, with 24 rewards across four quality tiers. The gear grants bonuses to Evasion, HP, Stress, Armor, traits or attack damage. Bonus items offer recovery or scene-long buffs. Brightblood Draught clears 1d8 HP.
- Each box gives one main reward 80% of the time, a main reward and bonus 15% of the time, or two main rewards and a bonus 5% of the time. Roll quality independently for each reward and reroll duplicates within the same box.
- The loot browser and [manual tables](#boss-box-loot-tables) show each reward’s description and mechanical effect.
- Bleeding now lasts until removed. Crawlers mark 1 Stress after each action roll with Fear. Adversaries mark 1 Stress after each attack. The GM can spend 1 Fear to clear Bleeding from one adversary, and medical items can remove it. Repeated applications count as one condition.
- Updated Essence of Torment to list its temporary Vulnerable effect and Bleeding separately.

### v3.7 — Encounter and progression update

- Select **Goblin** as the monster family or **Embercap Goblin Camp** as the encounter group in Monster Search and the Encounter Generator. The camp has eight members, including Chief Rikka Nine-Sparks, a level-15 Borough Boss.
- Major advancements now unlock at crawler levels 7, 15, 24, 34, 45, 57, 70, 84 and 99. The same brackets determine internal Daggerheart level for Mana and ability loadouts.
- Boss XP is awarded per participating crawler before individual overlevel penalties. See [encounter XP rules](data/encounter-xp-rules.json) for the boss curve and rank multipliers.

### v3.7 — XP Reward Terminal

- Added DM-only XP Rewards tab with Combat, Accomplishment and Manual modes, selection of local crawler profiles, per-crawler previews, confirmation and batch awards.
- Raised monster base XP to floor(75 × 1.12^(monster level − 1)); retained rank multipliers, individual overlevel penalties and optional equal-share/full combat distribution.
- Accomplishment XP uses floor(100 × 1.12^(area level − 1)) multiplied by accomplishment type, floored again and awarded in full to each selected participant.
- Meaningful encounter resolution counts, not only killing. Player Profiles now accept final manual XP only. Advanced calculators are DM-only presentation controls, not authentication.
- Existing character and pet progression, advancement logging and cap rules remain intact. Batch awards persist locally; no cross-device synchronization.
- Reward balance is provisional. See encounter-xp-rules.json for the shared tables.

### v3.6.2 — Character XP multipliers

- Added a reward-type selector to Grant Character XP, sourced from the existing Encounter Builder rank table (Minion ×0.25 through Celestial Boss ×250).
- Displays the calculated integer XP reward before submission; floors fractional results and disables zero or invalid awards. Celestial Boss awards require confirmation.
- Normal / Manual XP (×1) is the default for direct or already-calculated rewards. Party sharing and overlevel penalties are not repeated here.
- Retains the base XP input and selected rank after each award; clears only the optional note. Records non-normal rank and multiplier in XP history.
- Existing character progression and pet XP sharing are unchanged: pets receive half of positive XP actually awarded to their owner.
- No data catalog changes.

### v3.6.1 — Polished Silver Hand

- Added an Uncommon prosthetic equipment item to the Item Compendium: fully functional replacement hand and +1 Presence while equipped.
- The bonus is tracked manually on the character sheet and removed when unequipped or replaced.
- Added a separate special-reward reference dataset; the prosthesis is not eligible for random loot boxes. Existing loot probabilities and catalogs are unchanged.

### v3.6 — Loot expansion

- Added the Endurance, Sadistic, Goblin, Medical and Consumables boxes, plus 68 original Zergit rewards.
- Medical and Consumables can grant several distinct rewards per opening. Endurance, Sadistic and Goblin use specialized single-reward pools.

### v3.5 — Dark Rose Companion Registry (stable)

- Added a player-facing Pets tab in both modes, linked to the active crawler, with multiple pets per owner, a simplified combat sheet, editable details, resource tracking and growth notes.
- Each registered pet gains exactly half of positive XP actually awarded to its owner, retaining fractional XP. Manual owner XP corrections do not grant pet XP. Pets use the existing 1–100 crawler XP curve; combat stats and abilities remain manually controlled. No automatic evolution or combat scaling.
- Includes optional Franky and Juvenile Earth Wraith starting templates, with unassigned levels and combat statistics. No pet profiles are created automatically.
- Pet records persist in the local crawler registry and are included in shared crawler JSON backups. No cross-device synchronization. Desktop and mobile Chromium preview tests passed; Safari/iPad and gameplay balance remain unverified.
- Dark plum, muted berry and dusty pink companion theme; existing ten embedded catalogs are unchanged.

### v3.4 — Faction-aware Encounter Builder & XP Calculator (stable)

- Added a DM-only crimson Encounter Builder, with template-based enemy customization, encounter roster, participant selection, manual or imported crawler levels and copyable XP summaries. Original stat blocks are preserved; rank and level overrides affect XP only.
- XP uses floor(25 × 1.12^(monster level − 1)), rank multipliers and per-crawler overlevel penalties. Equal sharing is the default; full XP per participant is optional. Six boss ranks: Neighborhood, Borough, City, Regional, Floor and Celestial. No Miniboss rank. Celestial requires explicit endgame opt-in (suggested Floor 18).
- Added mixed groups, packs, elite/boss escorts and solo boss generation, with automatic Battle Point planning or exact individual counts, explicit pack template selection, separate boss level bounds, and warnings rather than silently relaxing filters. Combat roles are secondary template preferences for bosses, not mandatory boss ranks.
- Default automatic coherence requires a shared encounter group. Added 41 curated faction/theme groups and 26 standalone groups covering all 264 monsters. Explicit group selection and unrestricted mode are optional. Associations are provisional homebrew suggestions, not canon alliances.
- Generating and rerolling do not mutate the roster until accepted. XP awards remain manual and encounter state is session-only. Difficulty estimates, XP balance and affiliations remain unplaytested; actual Safari/iPad behavior remains unverified.
- Regression tests include 36 randomized coherent encounters, strict group filters, three Dire Wolves versus three level-one crawlers, Neighborhood Boss generation on Floor 1, responsive layouts and all ten original loot boxes. All eight existing embedded catalogs are unchanged.

### v3.3 — Monster Compendium (stable)

- Imported all 264 adversary stat blocks and 914 feature descriptions from the SRD 2.0 archive (2026-08-25), cross-checked against its individual Markdown stat blocks. Preserved unusual published statistics and feature mechanics.
- Added 15 homebrew monster families and provisional levels 1–100, calculated within the original tier using weighted combat statistics. Levels do not modify stats and are not dungeon floors; XP and encounter balancing remain planned.
- Added a DM-only level-first bestiary with full-text search, family and sorting controls, a dual-handle level range selector and quick ranges. Original combat roles and tiers remain available as secondary rules metadata.
- Preserved the existing loot, crawler and discovery datasets. Chromium testing passed; actual Safari/iPad behavior and the provisional level balance remain unverified.
- Source: Daggerheart SRD 2.0, © 2026 Critical Role LLC. Public Game Content under the [Darrington Press Community Gaming License](https://www.darringtonpress.com/license). Imported from the [third-party SRD transcription](https://github.com/matthttam/daggerheart-srd-2.0/tree/5bf4cb55556f2565f9f1048f1d0443e4b4ae2f96). This homebrew tool is not an official Daggerheart product.

### v3.2 — Classification-driven specialized loot boxes (stable)

- Added Guardian, Assassin, Controller, Berserker and Healer boxes. Each grants exactly one technique, equipment piece, reusable item or consumable, using box-specific category weights and existing rank probabilities.
- Classified all 655 material catalog appearances as 635 unique material rewards. Preserved original equipment variants and merged overlapping Arcane/Adventurer identities for specialized rewards.
- Expanded the canonical registry to 145 behaviour tags while retaining 22 archetypes and all 230 original discovery classifications.
- Specialized pools are generated from archetype and compatibility tag rules, with seven documented Assassin technique exceptions. Material rewards use 80% primary / 20% compatible weighting when both groups exist at the selected rank, otherwise the available group. Healer equipment is compatible-only.
- DM Mode displays effective odds and eligible reward pools, including primary/compatible labels. Player Mode hides the pool details. No automatic inventory, learning, Mana or mastery changes.
- Preserved the original five boxes and Discovery Terminal. 250,000 simulated rewards, all 25 box/rarity combinations and 508 eligible rewards tested; Chromium layout and regression checks passed. Actual Safari/iPad behavior remains unverified.

### v3.1.3 — DM Discovery Terminal (stable)

- Added a DM-only Discovery tab covering all 92 abilities and 138 spells, with 128 shared behaviour tags, 22 archetypes, aliases and broad search groups such as Crowd Control.
- Browse tags by category, combine Any/All matches and filter by card type, domain, level, acquisition type, difficulty and archetype.
- Shared crawler selection, learned-card filtering, weighted slot costs, Mana context, individual discovery triggers, original rules links and copyable reward suggestions.
- Offline, deterministic search. Suggestions never automatically learn cards or change crawler data. Player Mode hides the Discovery tab (presentation only, not authorization).
- Preserved the existing loot boxes, catalogs and progression mechanics. Chromium testing passed; actual Safari/iPad behavior remains unverified.

### v3.1.2 — Spell Discovery metadata (data-only)

- Classified all 138 spells with individual discovery triggers, difficulty, acquisition type and shared behaviour/archetype tags; 230 discoveries in total.
- Expanded the existing canonical registry to 128 behaviour tags and 22 archetypes. Preserved original ability tag IDs and classifications. Added broader search groups such as Crowd Control.
- Physical behaviour can inspire magical discoveries, such as grappling leading to Shadowbind. No automatic learning or changes to existing Mana, mastery or loadout rules.
- Data-only release; standalone terminal remains v3.1 until the Discovery interface is approved.

### v3.1.1 — Ability Discovery metadata (data-only)

- Classified all 92 Ability cards with natural, specialized or reward-only acquisition, discovery triggers and difficulty, behaviour tags and archetype tags.
- Added a centralized registry of 96 canonical behaviour tags and 22 archetype tags, including search aliases. Reuse stable IDs; aliases are not separate tags.
- Metadata only: no runtime UI changes, no automatic learning, and no modifications to existing ability or spell mechanics. The standalone terminal remains v3.1 until the discovery interface is released.

### v3.1 — Ability Box (stable)

- Added the fifth loot category, Ability Box, with a walnut-and-brass category and domain-colored reward cards.
- Exactly one Ability Card per rarity; roll ability level first, then choose uniformly among eligible abilities of that level. All 92 cards are eligible across the five rarities. Ability odds are separate from spell odds.
- DM Mode reveals level probabilities and the complete ability reward pool; Player Mode hides them.
- Unlearned cards may be traded or sold at the table. Learning remains manual and consumes the card; known abilities cannot be learned twice. No automatic profile assignment, inventory, or currency tracking.
- Preserved the existing ability catalog, slot/affinity rules, spell systems and other loot boxes. Natural Ability Discovery remains a future feature.

### v3.0.4 — Arcane Codex integration (stable)

- Added domain-colored affinity contributions and next affinity milestones to learned spell cards.
- Added mastery-bracket notifications covering Mana cost reductions, affinity changes and Domain-Touched activation/deactivation.
- Separated spell acquisition from the owned spellbook, with independent catalog and learned-spell searches.
- Kept Mana Reserve as the strongest magical visual section; refined the acquisition panel to obsidian and deep violet and the spellbook to neutral dark tones.
- Preserved existing domain colors, shared crawler state, spell catalog and ability catalog.
- No gameplay formula changes or new data files.

### v3.0.3 — Domain Affinity (stable)

- Added a live Domain Affinity ledger to Ability Management, showing all ten domains and separate equipped ability and spell contributions.
- Each equipped ability grants one point, independent of weighted slot cost. Vaulted and permanently claimed abilities grant zero.
- Known catalog spells contribute 0–4 points according to Mastery brackets 1–19, 20–39, 40–59, 60–79 and 80–100. Unmatched custom spells contribute zero.
- Domain-Touched cards require four affinity in their own domain and must be equipped to activate. They may be equipped below the threshold and contribute their own point, but their effect remains inactive.
- Affinity is derived from the current crawler state, with no separate storage or XP system. Original effects remain manual at the table.
- Added distinct thematic domain colors to names, point totals, progress segments and ready-state borders while retaining the wood-and-brass interface.
- Arcane Codex per-spell affinity display remains planned for v3.0.4.

### v3.0.2 — Ability Management (stable)

Consolidates the approved ability loadout, balance and visual previews.

- Added a dedicated Ability Management tab, with a searchable 92-card catalog, domain and level filters, unlimited learned ability vault and shared crawler profiles.
- Replaced tier-based slot costs with `1 + max(0, abilityLevel - daggerheartLevel)`; base capacity remains `min(5, daggerheartLevel + 1)`. No hard restriction on learning abilities.
- A crawler at level 21 has four slots and needs eight slots for a level 10 ability; the earliest base-capacity opportunity to equip a level 10 ability is crawler level 51.
- Original Stress Recall Costs are shown for swaps outside rests; rest swaps are free. Apply Stress manually.
- Vitality and Master of the Craft must be equipped before claiming their original permanent benefits once per crawler; claimed cards are permanently vaulted and free their slots. Benefits are applied manually.
- Duplicate learning is blocked until duplicate reward rules are designed. Capacity reductions automatically vault the most recently equipped abilities until the loadout fits.
- Ability state and history are included in shared local storage and crawler backups.
- Added a distinct walnut-brown, wood and brass aesthetic, including a sword/shield crest, loadout indicators and themed navigation.
- Updated the ability reference database to match the new level-based formula.
- Domain-Touched requirements are displayed; automatic Domain Affinity calculation and enforcement remain pending in v3.0.3.

### Maintenance — HTML readability

- Reformatted the existing standalone HTML, CSS, JavaScript functions and data arrays with indentation and line breaks.
- Kept the single-file application, embedded datasets and existing storage keys; no new dependencies or gameplay changes intended.
- Approved preview tested against the previous version in Chromium; JavaScript and CSS syntax trees and embedded spell data matched, with pixel-identical desktop and mobile views. Native iPad/browser-storage behavior was not independently tested.
- No application version bump; file separation and a build workflow remain future maintenance options.

### v3.0.1 — Ability reference database

- Added 92 Ability cards across all ten Daggerheart SRD 2.0 domains, separate from the existing 138 spell entries.
- Recorded IDs, domains, original card levels, tiers, Recall Costs and SRD links. Full card effects remain in the linked rules.
- Documented unlimited learned abilities, weighted slot costs, base capacity and Domain Affinity requirements.
- Approved special handling for Vitality and Master of the Craft: equip with sufficient weighted capacity before claiming original permanent benefits once per crawler; permanently vault afterward, releasing the occupied slots. Apply benefits manually at the table.
- No runtime changes: the ability catalog and rules are reference data pending loadout implementation. The application remains v3.0.

### v3.0 — Crawler Profiles & Character Progression (stable)

The approved V3.0 previews are consolidated into this release. Ability acquisition and loadout management are planned for subsequent iterations, not included in this release.

#### Final UI refinement (preview)
- Renamed Permanent Knowledge to Knowledge for readability.
- Retained the entered XP amount after awarding XP, allowing repeated identical rewards without retyping.
- Kept the optional reward source/note reset after each award.

#### Navigation refresh (preview)
- Introduced a responsive desktop sidebar and compact navigation grid for smaller screens.
- Separated primary navigation, loot category cards and rarity selectors visually.
- Preserved the Arcane Codex theme and Player / DM mode.

#### Dedicated Crawler Profiles (preview)
- Moved profile creation, editing, deletion, XP management and backups into their own tab.
- Arcane Codex retains casting, Mana and spell mastery with a shared active crawler.
- Existing profiles migrate to the first crawler level in their original Daggerheart bracket.

#### Initial character progression (preview)
- Added crawler levels 1–100, with internal Daggerheart levels 1–10.
- Character XP uses floor(100 × 1.12^(crawlerLevel − 1)) for the next level; multiple level gains are supported.
- Added XP history, manual corrections and major advancement notifications.
- Major advancements at levels 11, 21, 31, 41, 51, 61, 71, 81 and 91 retain original Daggerheart progression; advancement choices are handled manually.
- Mana uses the internal Daggerheart level to preserve existing balancing.
- Base ability capacity is displayed for reference only; loadouts are not implemented.
- Added a JSON reference for character progression and clarified the Mana formula's level input in the magic rules.

| Crawler Level | DH Level | Tier | Base Proficiency | Base ability slots | Base Mana |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1–10 | 1 | 1 | 1 | 2 | 25 |
| 11–20 | 2 | 2 | 2 | 3 | 40 |
| 21–30 | 3 | 2 | 2 | 4 | 65 |
| 31–40 | 4 | 2 | 2 | 5 | 100 |
| 41–50 | 5 | 3 | 3 | 5 | 145 |
| 51–60 | 6 | 3 | 3 | 5 | 200 |
| 61–70 | 7 | 3 | 3 | 5 | 265 |
| 71–80 | 8 | 4 | 4 | 5 | 340 |
| 81–90 | 9 | 4 | 4 | 5 | 425 |
| 91–100 | 10 | 4 | 4 | 5 | 520 |

### v2.2 — Player / DM Mode (stable)

- Added a Player / DM selector to the existing terminal header.
- Player Mode is the default on first visit; the selected mode is remembered in local browser storage.
- Player Mode hides loot probability tables, inline reward odds and full loot pool browsing to avoid accidental spoilers.
- DM Mode restores those details.
- Both modes retain all four loot boxes, loot history, Arcane Codex, crawler profiles and the Item Compendium.
- Preserved existing gameplay rules, data catalogs and saved character information.
- No authentication, backend or digital dice roller: the mode selector is trust-based.
- Approved preview promoted to the stable version; no JSON reference datasets changed.

### v2.1.1 — Arcane Box & Item Compendium (stable)

**Repository maintenance:** Added readable JSON reference datasets without changing the application version or runtime behavior.

- Added the Item Compendium tab with a gold/brass archive theme, search, rarity/category filters, exact item effects and character-update guidance.
- Reuses the Arcane Box item data; 23 custom items are currently documented (14 equipment, 9 consumables).
- Character and inventory updates remain manual.
- Consolidated the approved v2.1 and v2.1.1 previews.
- Revised the previous Arcane Codex release numbering from v1.3.x to v2.0.x to reflect the addition of a major system; historical commits are unchanged.

#### v2.1 — Arcane Box (preview)

- Added 194 reward entries: 138 spell scrolls, 13 grimoires, 24 equipment items and 19 consumables.
- Shared the spell catalog with Arcane Codex; displays spell level, Mana cost and grimoire contents.
- Introduced 23 homebrew Mana and Mastery items alongside selected SRD rewards.
- Kept loot generation independent of crawler profiles; no automatic spell acquisition.
- Rolls for spell or grimoire levels use the approved ten-level distribution; unavailable grimoire levels are redistributed among eligible levels.
- Equipment and consumables use the original equipment rarity distribution.
- Preserved the existing loot and spell management interfaces.

| Box | Quantity | Scroll | Grimoire | Equipment | Consumable |
| --- | ---: | ---: | ---: | ---: | ---: |
| Bronze | 1 | 55% | 0% | 10% | 35% |
| Silver | 1–2 | 60% | 5% | 10% | 25% |
| Gold | 1–3 | 65% | 5% | 15% | 15% |
| Platinum | 2–3 | 60% | 10% | 20% | 10% |
| Legendary | 2–4 | 55% | 15% | 25% | 5% |

| Spell level | Bronze | Silver | Gold | Platinum | Legendary |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 85% | 50% | 25% | 5% | 1% |
| 2 | 14% | 35% | 35% | 15% | 4% |
| 3 | 1% | 12% | 25% | 25% | 10% |
| 4 | 0% | 2.5% | 10% | 25% | 15% |
| 5 | 0% | 0.5% | 4% | 15% | 25% |
| 6 | 0% | 0% | 0.8% | 10% | 20% |
| 7 | 0% | 0% | 0.2% | 4% | 12% |
| 8 | 0% | 0% | 0% | 0.8% | 8% |
| 9 | 0% | 0% | 0% | 0.2% | 4% |
| 10 | 0% | 0% | 0% | 0% | 1% |

### v2.0.4 — Arcane Codex (stable; originally v1.3.4)
[Release commit](https://github.com/JeremyDeschamps/dungeon-loot/commit/b1954647f8e266c3edbde185e864ca499e54bf58)

- **UI:** Replaced the decimal Mana multiplier input with a percentage-based maximum Mana bonus (0% = normal, 50% = 1.5×, 100% = double).
- Retained compatibility with existing crawler data and the underlying Mana calculations.
- Consolidated v2.0 through v2.0.4 into one approved app update.

#### v2.0.3 — Spell catalog (preview)
- Added a centralized embedded JSON catalog of 138 individual spells, including Codex grimoire spells.
- Added searchable spell selection and domain/level filters.
- Automatically populated spell level and base Mana cost from the catalog.
- Added SRD references and duplicate-spell XP handling; retained custom spell entry.
- Established a shared catalog for a Arcane Box introduced in v2.1.

#### v2.0.2 — Arcane Codex theme (preview)
- Introduced a dedicated purple, wizard-inspired Spell Management theme with arcane patterns, sigil and colored progress bars.
- Preserved the original Loot Box interface.
- Added theme switching between the two sections.

#### v2.0.1 — Crawler creation fix (preview)
- Replaced the browser prompt for adding a crawler with an inline form.
- Added name validation, Enter-key submission and cancellation.

#### v2.0 — Spell Management (preview)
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
- Base Mana: `floor((20 + 5 × daggerheartLevel²) × (1 + 0.15 × Knowledge))`, before equipment modifiers. Look up the internal Daggerheart level in [the crawler progression brackets](data/character-progression.json).
- Base Mana costs for spell levels 1–10: 8, 15, 30, 60, 100, 150, 220, 300, 400, 500.
- Hybrid casting resource system: Mana, with additional Hope or Stress costs where appropriate. Individual conversions remain to be decided.
- No spell limit or hotbar requirement for learned spells; physical items use the separate four-slot hotbar.
- Meaningful casts grant +1 mastery XP; duplicate learned spells grant +10 XP.
- Mastery level 1–100 uses increasing XP requirements. Brackets begin at levels 1, 20, 40, 60 and 80, providing 0%, 10%, 20%, 30% and 40% Mana cost reductions respectively. Unique level-100 enhancements are planned.

Rest recovery details, class specialization bonuses, passive ability rules and individual spell-specific adjustments remain open for future design.

## Roadmap

| Work | Status |
| --- | --- |
| Base loot boxes, Ability Box and specialized boxes | Released |
| Medical and Consumables boxes | Released in v3.6 |
| Crawler, spell, ability, companion and discovery tools | Released |
| DM Monster Compendium, Encounter Generator and XP Rewards | Released through v3.7 |
| Boss Box, Bronze through Legendary | Released in v3.8. Refine balance after playtesting. |
| Monster levels and encounter balance | Revisit after Boss Box tuning. |
| Celestial Boxes | Reserved for a later pass with custom endgame rewards. |
| Treasure Box | Future design |
| Spell-specific adjustments and mastery capstone effects | Future design |
| Offline installation and cross-device sync | Future consideration |

## Local development

Run this from the repository root with Python 3, then open `http://localhost:8000/` in your browser.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The terminal runs directly from static files. GitHub Pages serves `index.html` from the repository root using relative asset paths.

| Path | Purpose |
| --- | --- |
| [`index.html`](index.html) | Entry point, view markup, and embedded runtime catalogs |
| [`assets/css/`](assets/css/) | Shared styles and view-specific layout and themes |
| [`assets/js/`](assets/js/) | Feature scripts for loot, crawlers, compendiums, encounters, and mode switching |
| [`data/`](data/) | Readable JSON reference snapshots |

Script tags load in dependency order and stylesheet links follow the CSS cascade. After editing a feature, open its view in the browser and exercise the affected controls.

## Development workflow

1. Discuss rules and open questions.
2. Publish changes to the private preview and iterate there with the GM.
3. Verify the approved feature and update the relevant source files, data snapshots, and README.
4. Commit to GitHub’s `main` branch after explicit GM approval. GitHub Pages serves the stable release.

## References

Unofficial homebrew tool, not affiliated with Darrington Press or Dungeon Crawler Carl. Game rules and item/spell references: [Daggerheart SRD](https://daggerheartsrd.com/).


### Opening a themed crate

Choose a theme and box rarity in Loot Boxes. Each opening gives one, two, or three different rewards (80%, 15%, and 5%). Each draw rolls the item rarity shown in the DM odds, then selects uniformly from the remaining entries at that rank. Card and scroll entries keep their existing learning rules. Look up original items in the Item Compendium by crate, name, or tag, such as `minstrelsy`, `grovekeeping`, `glamourcraft`, `gravecraft`, or `swordplay`. Track spent items and limited uses at the table.
