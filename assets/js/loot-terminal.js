const base = ['Broadsword|Katana|Longsword|Battleaxe|Brass Knuckles|Greatsword|Mace|Warhammer|Dagger|Quarterstaff|Cutlass|Rapier|Scimitar|Twisted Dagger|Halberd|Spear|Whipsword|Rope Dart|Shortbow|Crossbow|Longbow', 'Arcane Gauntlets|Brightsword|Hallowed Axe|Shadowblade|Glowing Rings|Hand Runes|Enchanted Chakram|Returning Blade|Casting Dagger|Shortstaff|Dualstaff|Scepter|Runelock Pistol|Wand|Arcane Rifle|Greatstaff', 'Hatchet|Shortsword|Offhand Brass Knuckles|Round Shield|Tower Shield|Small Dagger|Throwing Knives|Fighting Cloak|Rune Shield|Focus Runes|Whip|Grappler|Hand Crossbow'];
const extras = [
    ['', '', ''],
    ['Gilded Falchion|Knuckle Blades|War Pick|Cane Sword|Urok Broadsword|Bladed Fan|Cyrurgien’s Scalpel|Bladed Whip|Javelins|Steelforged Halberd|War Scythe|Lance|Blunderbuss|Greatbow|Finehair Bow', 'Ego Blade|Casting Sword|Enchanted Shillelagh|Devouring Dagger|Displacement Razor|Hammer of Exota|Spellbound Bangles|Fury Gem|Enchanted Lute|Splintershaft Bow|Yutari Bloodbow|Elder Bow|Scepter of Elias|Wand of Enthrallment|Keeper’s Staff', 'Collapsible Baton|Spiked Shield|Parrying Dagger|Eldritch Vambrace|Segmented Staff|Razor Wire|Returning Axe'],
    ['Flickerfly Blade|Blitz Hammer|Bravesword|Hammer of Wrath|Labrys Axe|Platinum Estoc|Meridian Cutlass|Retractable Saber|Double Flail|Soldier’s Pike|Chained Scythe|Singing Sword|Talon Blades|Bladed Star|Black Powder Revolver|Spiked Bow', 'Rocket Maul|Crystal Spear|Arc Wand|Rime Scepter|Gunblade|Staff of Augma', 'Buckler|Tinker’s Hammer|Vorpal Shard|Soul Chain|Powered Gauntlet|War Dart|Hand Sling'],
    ['Dual-Ended Sword|Impact Gauntlet|Sledge Axe|Curved Dagger|Severed Dragon Claw|Infinite Staff|Bec De Corbin|Extended Polearm|Swinging Ropeblade|Black Powder Serpentine|Ricochet Axes|Aantari Bow|Clockwork Crossbow|Arquebus|Hand Cannon', 'Starmetal Blade|Sword of Light & Flame|Adder’s Fang|Demon’s Edge|Siphoning Gauntlets|Midas Scythe|Storm God’s Greataxe|Ethereal Zweihänder|Floating Bladeshards|Bloodstaff|Thistlebow|Gravity Arbalest|Wand of Essek|Magus Revolver|Fusion Gloves', 'Braveshield|Knuckle Claws|Void Needle|Echo Blade|Möbius Orb|Primer Shard|Blackblood Tendril']
];
const pools = ['', 'Improved ', 'Advanced ', 'Legendary '].map((prefix, t) => base.flatMap((s, c) => [...s.split('|').map(n => prefix + n), ...extras[t][c].split('|').filter(Boolean)].map(name => ({ name, tier: t + 1, c }))));
const armorPools = [
    [
        { "name": "Mage Robes", "tier": 1, "c": 3, "thresholds": "4 / 10", "score": 2 },
        { "name": "Gambeson Armor", "tier": 1, "c": 3, "thresholds": "5 / 11", "score": 3 },
        { "name": "Brigandine Armor", "tier": 1, "c": 3, "thresholds": "6 / 12", "score": 3 },
        { "name": "Leather Armor", "tier": 1, "c": 3, "thresholds": "6 / 13", "score": 3 },
        { "name": "Scale Mail Armor", "tier": 1, "c": 3, "thresholds": "7 / 14", "score": 3 },
        { "name": "Chainmail Armor", "tier": 1, "c": 3, "thresholds": "7 / 15", "score": 4 },
        { "name": "Banded Armor", "tier": 1, "c": 3, "thresholds": "8 / 16", "score": 4 },
        { "name": "Full Plate Armor", "tier": 1, "c": 3, "thresholds": "8 / 17", "score": 4 }
    ],
    [
        { "name": "Improved Mage Robes", "tier": 2, "c": 3, "thresholds": "6 / 15", "score": 3 },
        { "name": "Improved Gambeson Armor", "tier": 2, "c": 3, "thresholds": "7 / 16", "score": 4 },
        { "name": "Improved Brigandine Armor", "tier": 2, "c": 3, "thresholds": "9 / 19", "score": 4 },
        { "name": "Improved Leather Armor", "tier": 2, "c": 3, "thresholds": "9 / 20", "score": 4 },
        { "name": "Improved Scale Mail Armor", "tier": 2, "c": 3, "thresholds": "11 / 23", "score": 4 },
        { "name": "Improved Chainmail Armor", "tier": 2, "c": 3, "thresholds": "11 / 24", "score": 5 },
        { "name": "Improved Banded Armor", "tier": 2, "c": 3, "thresholds": "13 / 27", "score": 5 },
        { "name": "Improved Full Plate Armor", "tier": 2, "c": 3, "thresholds": "13 / 28", "score": 5 },
        { "name": "Enchanter's Robes", "tier": 2, "c": 3, "thresholds": "9 / 20", "score": 4 },
        { "name": "Hawkguard's Mantle", "tier": 2, "c": 3, "thresholds": "9 / 20", "score": 4 },
        { "name": "Spidersilk Tunic", "tier": 2, "c": 3, "thresholds": "9 / 20", "score": 4 },
        { "name": "Stormthread Habit", "tier": 2, "c": 3, "thresholds": "9 / 20", "score": 4 },
        { "name": "Elundrian Chain Armor", "tier": 2, "c": 3, "thresholds": "9 / 21", "score": 4 },
        { "name": "Harrowbone Armor", "tier": 2, "c": 3, "thresholds": "9 / 21", "score": 4 },
        { "name": "Irontree Breastplate Armor", "tier": 2, "c": 3, "thresholds": "9 / 20", "score": 4 },
        { "name": "Runetan Floating Armor", "tier": 2, "c": 3, "thresholds": "9 / 20", "score": 4 },
        { "name": "Tyris Soft Armor", "tier": 2, "c": 3, "thresholds": "8 / 18", "score": 5 },
        { "name": "Wyrdwood Splint Armor", "tier": 2, "c": 3, "thresholds": "10 / 21", "score": 5 },
        { "name": "Rosewild Armor", "tier": 2, "c": 3, "thresholds": "11 / 23", "score": 5 },
        { "name": "Trollhide Cuirass", "tier": 2, "c": 3, "thresholds": "11 / 23", "score": 5 },
        { "name": "Gilded Sunplate", "tier": 2, "c": 3, "thresholds": "12 / 26", "score": 5 }
    ],
    [
        { "name": "Advanced Mage Robes", "tier": 3, "c": 3, "thresholds": "8 / 22", "score": 4 },
        { "name": "Advanced Gambeson Armor", "tier": 3, "c": 3, "thresholds": "9 / 23", "score": 5 },
        { "name": "Advanced Brigandine Armor", "tier": 3, "c": 3, "thresholds": "11 / 26", "score": 5 },
        { "name": "Advanced Leather Armor", "tier": 3, "c": 3, "thresholds": "11 / 27", "score": 5 },
        { "name": "Advanced Scale Mail Armor", "tier": 3, "c": 3, "thresholds": "13 / 30", "score": 5 },
        { "name": "Advanced Chainmail Armor", "tier": 3, "c": 3, "thresholds": "13 / 31", "score": 6 },
        { "name": "Advanced Banded Armor", "tier": 3, "c": 3, "thresholds": "15 / 34", "score": 6 },
        { "name": "Advanced Full Plate Armor", "tier": 3, "c": 3, "thresholds": "15 / 35", "score": 6 },
        { "name": "Granminster's Finery", "tier": 3, "c": 3, "thresholds": "11 / 27", "score": 2 },
        { "name": "Spiked Plate Armor", "tier": 3, "c": 3, "thresholds": "10 / 25", "score": 5 },
        { "name": "Astral Raiment", "tier": 3, "c": 3, "thresholds": "11 / 27", "score": 5 },
        { "name": "Bellamoi Fine Armor", "tier": 3, "c": 3, "thresholds": "11 / 27", "score": 5 },
        { "name": "Cloverweave Cloak", "tier": 3, "c": 3, "thresholds": "11 / 27", "score": 5 },
        { "name": "Dragonscale Armor", "tier": 3, "c": 3, "thresholds": "11 / 27", "score": 5 },
        { "name": "Skywarden's Lamellar", "tier": 3, "c": 3, "thresholds": "11 / 27", "score": 5 },
        { "name": "Bloodstone Plate Armor", "tier": 3, "c": 3, "thresholds": "13 / 35", "score": 6 },
        { "name": "Deep-Forged Coral Armor", "tier": 3, "c": 3, "thresholds": "13 / 35", "score": 6 },
        { "name": "Bladefare Armor", "tier": 3, "c": 3, "thresholds": "16 / 39", "score": 6 },
        { "name": "Monett's Cloak", "tier": 3, "c": 3, "thresholds": "16 / 39", "score": 6 },
        { "name": "Runes of Fortification", "tier": 3, "c": 3, "thresholds": "17 / 43", "score": 6 }
    ],
    [
        { "name": "Legendary Mage Robes", "tier": 4, "c": 3, "thresholds": "10 / 31", "score": 5 },
        { "name": "Legendary Gambeson Armor", "tier": 4, "c": 3, "thresholds": "11 / 32", "score": 6 },
        { "name": "Legendary Brigandine Armor", "tier": 4, "c": 3, "thresholds": "13 / 35", "score": 6 },
        { "name": "Legendary Leather Armor", "tier": 4, "c": 3, "thresholds": "13 / 36", "score": 6 },
        { "name": "Legendary Scale Mail Armor", "tier": 4, "c": 3, "thresholds": "15 / 39", "score": 6 },
        { "name": "Legendary Chainmail Armor", "tier": 4, "c": 3, "thresholds": "15 / 40", "score": 7 },
        { "name": "Legendary Banded Armor", "tier": 4, "c": 3, "thresholds": "17 / 43", "score": 7 },
        { "name": "Legendary Full Plate Armor", "tier": 4, "c": 3, "thresholds": "17 / 44", "score": 7 },
        { "name": "Full Fortified Armor", "tier": 4, "c": 3, "thresholds": "15 / 40", "score": 4 },
        { "name": "Channeling Armor", "tier": 4, "c": 3, "thresholds": "13 / 36", "score": 5 },
        { "name": "Darkweave Shroud", "tier": 4, "c": 3, "thresholds": "13 / 36", "score": 5 },
        { "name": "Emberwoven Armor", "tier": 4, "c": 3, "thresholds": "13 / 36", "score": 6 },
        { "name": "Godbound Laminar", "tier": 4, "c": 3, "thresholds": "13 / 36", "score": 6 },
        { "name": "Veritas Opal Armor", "tier": 4, "c": 3, "thresholds": "13 / 36", "score": 6 },
        { "name": "Circle-Forged Dreadplate", "tier": 4, "c": 3, "thresholds": "14 / 38", "score": 6 },
        { "name": "Rune-Forged Exosuit", "tier": 4, "c": 3, "thresholds": "12 / 39", "score": 7 },
        { "name": "Dunamis Silkchain", "tier": 4, "c": 3, "thresholds": "13 / 36", "score": 7 },
        { "name": "Hallowed Heroplate", "tier": 4, "c": 3, "thresholds": "13 / 35", "score": 7 },
        { "name": "Resonant Harness", "tier": 4, "c": 3, "thresholds": "15 / 40", "score": 7 },
        { "name": "Savior Chainmail", "tier": 4, "c": 3, "thresholds": "18 / 48", "score": 8 }
    ]
];
const adventurerItems = [
    { "name": "Premium Bedroll", "tier": 1, "c": 4, "source": "Core Set", "row": 1 },
    { "name": "Piper Whistle", "tier": 1, "c": 4, "source": "Core Set", "row": 2 },
    { "name": "Charging Quiver", "tier": 1, "c": 4, "source": "Core Set", "row": 3 },
    { "name": "Alistair's Torch", "tier": 1, "c": 4, "source": "Core Set", "row": 4 },
    { "name": "Speaking Orbs", "tier": 1, "c": 4, "source": "Core Set", "row": 5 },
    { "name": "Manacles", "tier": 1, "c": 4, "source": "Core Set", "row": 6 },
    { "name": "Arcane Cloak", "tier": 1, "c": 4, "source": "Core Set", "row": 7 },
    { "name": "Woven Net", "tier": 1, "c": 4, "source": "Core Set", "row": 8 },
    { "name": "Fire Jar", "tier": 1, "c": 4, "source": "Core Set", "row": 9 },
    { "name": "Suspended Rod", "tier": 1, "c": 4, "source": "Core Set", "row": 10 },
    { "name": "Glamour Stone", "tier": 1, "c": 4, "source": "Core Set", "row": 11 },
    { "name": "Empty Chest", "tier": 1, "c": 4, "source": "Core Set", "row": 12 },
    { "name": "Companion Case", "tier": 1, "c": 4, "source": "Core Set", "row": 13 },
    { "name": "Piercing Arrows", "tier": 1, "c": 4, "source": "Core Set", "row": 14 },
    { "name": "Valorstone", "tier": 1, "c": 4, "source": "Core Set", "row": 15 },
    { "name": "Skeleton Key", "tier": 2, "c": 4, "source": "Core Set", "row": 16 },
    { "name": "Arcane Prism", "tier": 2, "c": 4, "source": "Core Set", "row": 17 },
    { "name": "Minor Stamina Potion Recipe", "tier": 2, "c": 4, "source": "Core Set", "row": 18 },
    { "name": "Minor Health Potion Recipe", "tier": 2, "c": 4, "source": "Core Set", "row": 19 },
    { "name": "Homing Compasses", "tier": 2, "c": 4, "source": "Core Set", "row": 20 },
    { "name": "Corrector Sprite", "tier": 2, "c": 4, "source": "Core Set", "row": 21 },
    { "name": "Gecko Gloves", "tier": 2, "c": 4, "source": "Core Set", "row": 22 },
    { "name": "Lorekeeper", "tier": 2, "c": 4, "source": "Core Set", "row": 23 },
    { "name": "Vial of Darksmoke Recipe", "tier": 2, "c": 4, "source": "Core Set", "row": 24 },
    { "name": "Bloodstone", "tier": 2, "c": 4, "source": "Core Set", "row": 25 },
    { "name": "Greatstone", "tier": 2, "c": 4, "source": "Core Set", "row": 26 },
    { "name": "Glider", "tier": 2, "c": 4, "source": "Core Set", "row": 27 },
    { "name": "Ring of Silence", "tier": 2, "c": 4, "source": "Core Set", "row": 28 },
    { "name": "Calming Pendant", "tier": 2, "c": 4, "source": "Core Set", "row": 29 },
    { "name": "Dual Flask", "tier": 2, "c": 4, "source": "Core Set", "row": 30 },
    { "name": "Bag of Ficklesand", "tier": 3, "c": 4, "source": "Core Set", "row": 31 },
    { "name": "Ring of Resistance", "tier": 3, "c": 4, "source": "Core Set", "row": 32 },
    { "name": "Phoenix Feather", "tier": 3, "c": 4, "source": "Core Set", "row": 33 },
    { "name": "Box of Many Goods", "tier": 3, "c": 4, "source": "Core Set", "row": 34 },
    { "name": "Airblade Charm", "tier": 3, "c": 4, "source": "Core Set", "row": 35 },
    { "name": "Portal Seed", "tier": 3, "c": 4, "source": "Core Set", "row": 36 },
    { "name": "Paragon's Chain", "tier": 3, "c": 4, "source": "Core Set", "row": 37 },
    { "name": "Elusive Amulet", "tier": 3, "c": 4, "source": "Core Set", "row": 38 },
    { "name": "Hopekeeper Locket", "tier": 3, "c": 4, "source": "Core Set", "row": 39 },
    { "name": "Infinite Bag", "tier": 3, "c": 4, "source": "Core Set", "row": 40 },
    { "name": "Stride Relic", "tier": 3, "c": 4, "source": "Core Set", "row": 41 },
    { "name": "Bolster Relic", "tier": 3, "c": 4, "source": "Core Set", "row": 42 },
    { "name": "Control Relic", "tier": 3, "c": 4, "source": "Core Set", "row": 43 },
    { "name": "Attune Relic", "tier": 3, "c": 4, "source": "Core Set", "row": 44 },
    { "name": "Charm Relic", "tier": 3, "c": 4, "source": "Core Set", "row": 45 },
    { "name": "Enlighten Relic", "tier": 4, "c": 4, "source": "Core Set", "row": 46 },
    { "name": "Honing Relic", "tier": 4, "c": 4, "source": "Core Set", "row": 47 },
    { "name": "Flickerfly Pendant", "tier": 4, "c": 4, "source": "Core Set", "row": 48 },
    { "name": "Lakestrider Boots", "tier": 4, "c": 4, "source": "Core Set", "row": 49 },
    { "name": "Clay Companion", "tier": 4, "c": 4, "source": "Core Set", "row": 50 },
    { "name": "Mythic Dust Recipe", "tier": 4, "c": 4, "source": "Core Set", "row": 51 },
    { "name": "Shard of Memory", "tier": 4, "c": 4, "source": "Core Set", "row": 52 },
    { "name": "Gem of Alacrity", "tier": 4, "c": 4, "source": "Core Set", "row": 53 },
    { "name": "Gem of Might", "tier": 4, "c": 4, "source": "Core Set", "row": 54 },
    { "name": "Gem of Precision", "tier": 4, "c": 4, "source": "Core Set", "row": 55 },
    { "name": "Gem of Insight", "tier": 4, "c": 4, "source": "Core Set", "row": 56 },
    { "name": "Gem of Audacity", "tier": 4, "c": 4, "source": "Core Set", "row": 57 },
    { "name": "Gem of Sagacity", "tier": 4, "c": 4, "source": "Core Set", "row": 58 },
    { "name": "Ring of Unbreakable Resolve", "tier": 4, "c": 4, "source": "Core Set", "row": 59 },
    { "name": "Belt of Unity", "tier": 4, "c": 4, "source": "Core Set", "row": 60 },
    { "name": "Caltrops", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 1 },
    { "name": "Grapnel", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 2 },
    { "name": "Ball Bearings", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 3 },
    { "name": "Box of Dragon Dust", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 4 },
    { "name": "Nighthawker's Ring", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 5 },
    { "name": "Elven Spyglass", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 6 },
    { "name": "Gourmet Granules", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 7 },
    { "name": "Collapsible Pole", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 8 },
    { "name": "Blackwing Quill", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 9 },
    { "name": "Silee's Folding Knife", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 10 },
    { "name": "Windup Toy", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 11 },
    { "name": "Loaded Dice", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 12 },
    { "name": "Hollowbark Horn", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 13 },
    { "name": "Self-Tying Rope", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 14 },
    { "name": "Thief's Compass", "tier": 1, "c": 4, "source": "Hope & Fear", "row": 15 },
    { "name": "Traveler's Bell", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 16 },
    { "name": "Mandragorian Torch", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 17 },
    { "name": "Boots of Supple Mystique", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 18 },
    { "name": "Zephyr's Jar", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 19 },
    { "name": "Returning Ring", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 20 },
    { "name": "Kingfisher's Net", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 21 },
    { "name": "Titan's Girdle", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 22 },
    { "name": "Iron Veil", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 23 },
    { "name": "Furball Bag", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 24 },
    { "name": "Whisperstep Anklet", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 25 },
    { "name": "Enchanter's Loupe", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 26 },
    { "name": "Escher's Mirrorball", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 27 },
    { "name": "Cheater's Coin", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 28 },
    { "name": "Gravewarden's Bell", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 29 },
    { "name": "Reliquary of the Sightless Saint", "tier": 2, "c": 4, "source": "Hope & Fear", "row": 30 },
    { "name": "Map of Revelation", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 31 },
    { "name": "Dagginae's Obsidian Slate", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 32 },
    { "name": "Gadiman's Backpack", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 33 },
    { "name": "Eclipse Coin", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 34 },
    { "name": "Sorcerer's Hat", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 35 },
    { "name": "Ghoulskin Gloves", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 36 },
    { "name": "Gloves of Alacrity", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 37 },
    { "name": "Insomniac's Periapt", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 38 },
    { "name": "Wildrider's Saddle", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 39 },
    { "name": "Soul-Twin Circlets", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 40 },
    { "name": "Namer's Oracle", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 41 },
    { "name": "Crucible Frames", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 42 },
    { "name": "Two-Faced Aegis Brooch", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 43 },
    { "name": "Knockback Bracelets", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 44 },
    { "name": "Force Disc", "tier": 3, "c": 4, "source": "Hope & Fear", "row": 45 },
    { "name": "Molepaw Mittens", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 46 },
    { "name": "Timekeeper's Pendant", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 47 },
    { "name": "Iron Dagger Pendant", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 48 },
    { "name": "Collar of Ascendancy", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 49 },
    { "name": "Temporal Sanctuary", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 50 },
    { "name": "Hero's Helm", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 51 },
    { "name": "Rings of Friendship", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 52 },
    { "name": "Rings of Camaraderie", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 53 },
    { "name": "Rings of Alliance", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 54 },
    { "name": "Phobophage's Circlet", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 55 },
    { "name": "Quillshawl", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 56 },
    { "name": "Warp Pendant", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 57 },
    { "name": "Portal Frames", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 58 },
    { "name": "Communion Relic", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 59 },
    { "name": "Augur's Relic", "tier": 4, "c": 4, "source": "Hope & Fear", "row": 60 },
    { "name": "Stride Potion", "tier": 1, "c": 5, "source": "Core Set", "row": 1 },
    { "name": "Bolster Potion", "tier": 1, "c": 5, "source": "Core Set", "row": 2 },
    { "name": "Control Potion", "tier": 1, "c": 5, "source": "Core Set", "row": 3 },
    { "name": "Attune Potion", "tier": 1, "c": 5, "source": "Core Set", "row": 4 },
    { "name": "Charm Potion", "tier": 1, "c": 5, "source": "Core Set", "row": 5 },
    { "name": "Enlighten Potion", "tier": 1, "c": 5, "source": "Core Set", "row": 6 },
    { "name": "Minor Health Potion", "tier": 1, "c": 5, "source": "Core Set", "row": 7 },
    { "name": "Minor Stamina Potion", "tier": 1, "c": 5, "source": "Core Set", "row": 8 },
    { "name": "Grindletooth Venom", "tier": 1, "c": 5, "source": "Core Set", "row": 9 },
    { "name": "Varik Leaves", "tier": 1, "c": 5, "source": "Core Set", "row": 10 },
    { "name": "Vial of Moondrip", "tier": 1, "c": 5, "source": "Core Set", "row": 11 },
    { "name": "Unstable Arcane Shard", "tier": 1, "c": 5, "source": "Core Set", "row": 12 },
    { "name": "Potion of Stability", "tier": 1, "c": 5, "source": "Core Set", "row": 13 },
    { "name": "Improved Grindletooth Venom", "tier": 1, "c": 5, "source": "Core Set", "row": 14 },
    { "name": "Morphing Clay", "tier": 1, "c": 5, "source": "Core Set", "row": 15 },
    { "name": "Vial of Darksmoke", "tier": 2, "c": 5, "source": "Core Set", "row": 16 },
    { "name": "Jumping Root", "tier": 2, "c": 5, "source": "Core Set", "row": 17 },
    { "name": "Snap Powder", "tier": 2, "c": 5, "source": "Core Set", "row": 18 },
    { "name": "Health Potion", "tier": 2, "c": 5, "source": "Core Set", "row": 19 },
    { "name": "Stamina Potion", "tier": 2, "c": 5, "source": "Core Set", "row": 20 },
    { "name": "Armor Stitcher", "tier": 2, "c": 5, "source": "Core Set", "row": 21 },
    { "name": "Gill Salve", "tier": 2, "c": 5, "source": "Core Set", "row": 22 },
    { "name": "Replication Parchment", "tier": 2, "c": 5, "source": "Core Set", "row": 23 },
    { "name": "Improved Arcane Shard", "tier": 2, "c": 5, "source": "Core Set", "row": 24 },
    { "name": "Major Stride Potion", "tier": 2, "c": 5, "source": "Core Set", "row": 25 },
    { "name": "Major Bolster Potion", "tier": 2, "c": 5, "source": "Core Set", "row": 26 },
    { "name": "Major Control Potion", "tier": 2, "c": 5, "source": "Core Set", "row": 27 },
    { "name": "Major Attune Potion", "tier": 2, "c": 5, "source": "Core Set", "row": 28 },
    { "name": "Major Charm Potion", "tier": 2, "c": 5, "source": "Core Set", "row": 29 },
    { "name": "Major Enlighten Potion", "tier": 2, "c": 5, "source": "Core Set", "row": 30 },
    { "name": "Blood of the Yorgi", "tier": 3, "c": 5, "source": "Core Set", "row": 31 },
    { "name": "Homet's Secret Potion", "tier": 3, "c": 5, "source": "Core Set", "row": 32 },
    { "name": "Redthorn Saliva", "tier": 3, "c": 5, "source": "Core Set", "row": 33 },
    { "name": "Channelstone", "tier": 3, "c": 5, "source": "Core Set", "row": 34 },
    { "name": "Mythic Dust", "tier": 3, "c": 5, "source": "Core Set", "row": 35 },
    { "name": "Acidpaste", "tier": 3, "c": 5, "source": "Core Set", "row": 36 },
    { "name": "Hopehold Flare", "tier": 3, "c": 5, "source": "Core Set", "row": 37 },
    { "name": "Major Arcane Shard", "tier": 3, "c": 5, "source": "Core Set", "row": 38 },
    { "name": "Featherbone", "tier": 3, "c": 5, "source": "Core Set", "row": 39 },
    { "name": "Circle of the Void", "tier": 3, "c": 5, "source": "Core Set", "row": 40 },
    { "name": "Sun Tree Sap", "tier": 3, "c": 5, "source": "Core Set", "row": 41 },
    { "name": "Dripfang Poison", "tier": 3, "c": 5, "source": "Core Set", "row": 42 },
    { "name": "Major Health Potion", "tier": 3, "c": 5, "source": "Core Set", "row": 43 },
    { "name": "Major Stamina Potion", "tier": 3, "c": 5, "source": "Core Set", "row": 44 },
    { "name": "Ogre Musk", "tier": 3, "c": 5, "source": "Core Set", "row": 45 },
    { "name": "Wingsprout", "tier": 4, "c": 5, "source": "Core Set", "row": 46 },
    { "name": "Jar of Lost Voices", "tier": 4, "c": 5, "source": "Core Set", "row": 47 },
    { "name": "Dragonbloom Tea", "tier": 4, "c": 5, "source": "Core Set", "row": 48 },
    { "name": "Bridge Seed", "tier": 4, "c": 5, "source": "Core Set", "row": 49 },
    { "name": "Sleeping Sap", "tier": 4, "c": 5, "source": "Core Set", "row": 50 },
    { "name": "Feast of Xuria", "tier": 4, "c": 5, "source": "Core Set", "row": 51 },
    { "name": "Bonding Honey", "tier": 4, "c": 5, "source": "Core Set", "row": 52 },
    { "name": "Shrinking Potion", "tier": 4, "c": 5, "source": "Core Set", "row": 53 },
    { "name": "Growing Potion", "tier": 4, "c": 5, "source": "Core Set", "row": 54 },
    { "name": "Knowledge Stone", "tier": 4, "c": 5, "source": "Core Set", "row": 55 },
    { "name": "Sweet Moss", "tier": 4, "c": 5, "source": "Core Set", "row": 56 },
    { "name": "Blinding Orb", "tier": 4, "c": 5, "source": "Core Set", "row": 57 },
    { "name": "Death Tea", "tier": 4, "c": 5, "source": "Core Set", "row": 58 },
    { "name": "Mirror of Marigold", "tier": 4, "c": 5, "source": "Core Set", "row": 59 },
    { "name": "Stardrop", "tier": 4, "c": 5, "source": "Core Set", "row": 60 },
    { "name": "Warding Candle", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 1 },
    { "name": "Iridian Dust", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 2 },
    { "name": "Verglasian Seed", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 3 },
    { "name": "Cupbearer's Bezoar", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 4 },
    { "name": "Mossmantle Potion", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 5 },
    { "name": "Lyrebird Lozenge", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 6 },
    { "name": "Vial of Featherfall", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 7 },
    { "name": "Chimeric Saliva", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 8 },
    { "name": "Packet of Space Dust", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 9 },
    { "name": "Pipeweed", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 10 },
    { "name": "Deathseer's Powder", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 11 },
    { "name": "Slayer's Salt", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 12 },
    { "name": "Yakamel Milk", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 13 },
    { "name": "Glowmoss Mushroom", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 14 },
    { "name": "Red Ooze Oil", "tier": 1, "c": 5, "source": "Hope & Fear", "row": 15 },
    { "name": "Instant Camp", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 16 },
    { "name": "Bundle of Spiderlegs", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 17 },
    { "name": "Ciscan Fog Bottle", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 18 },
    { "name": "Snapthorn Seed", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 19 },
    { "name": "Sprite Bottle", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 20 },
    { "name": "Gravity Bomb", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 21 },
    { "name": "Gossip Flower", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 22 },
    { "name": "Displacement Token", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 23 },
    { "name": "Night Hag's Dust", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 24 },
    { "name": "Self-Sewing Thread", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 25 },
    { "name": "Stonemason's Fortune", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 26 },
    { "name": "Mnemonic Potion", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 27 },
    { "name": "Salamander Salve", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 28 },
    { "name": "Green Ooze Oil", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 29 },
    { "name": "Sunlight Orb", "tier": 2, "c": 5, "source": "Hope & Fear", "row": 30 },
    { "name": "Moonlight Orb", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 31 },
    { "name": "Midas Flask", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 32 },
    { "name": "Staff of Reversal", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 33 },
    { "name": "Berserker's Brew", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 34 },
    { "name": "Emberite Shard", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 35 },
    { "name": "Arcticite Shard", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 36 },
    { "name": "Fulgurite Shard", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 37 },
    { "name": "Demiurge's Draught", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 38 },
    { "name": "Cockerel Claw Tea", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 39 },
    { "name": "Potion of Vigilance", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 40 },
    { "name": "Cacophonous Concoction", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 41 },
    { "name": "Nightmare Mead", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 42 },
    { "name": "Stake of Abjuration", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 43 },
    { "name": "Psychopomp's Shroud", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 44 },
    { "name": "Phial of Deep Ink", "tier": 3, "c": 5, "source": "Hope & Fear", "row": 45 },
    { "name": "Mesmer's Tonic", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 46 },
    { "name": "Invisibility Potion", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 47 },
    { "name": "Formoid Serum", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 48 },
    { "name": "Steelskin Salve", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 49 },
    { "name": "Godling's Pomelo", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 50 },
    { "name": "Snakeskin Spirit", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 51 },
    { "name": "Magic-User's Malison", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 52 },
    { "name": "Quintessential Severant", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 53 },
    { "name": "Mask of the Echoed Self", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 54 },
    { "name": "Necroprancer's Bell", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 55 },
    { "name": "Drakemantle", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 56 },
    { "name": "Gambler's Fallacy", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 57 },
    { "name": "Lionheart Tonic", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 58 },
    { "name": "Tears of the Undying Hero", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 59 },
    { "name": "Featherstep Potion", "tier": 4, "c": 5, "source": "Hope & Fear", "row": 60 }
];
const adventurerPools = [1, 2, 3, 4].map(t => adventurerItems.filter(w => w.tier === t));
// Arcane Box: uses the same embedded catalog as the Arcane Codex.
const arcaneCategories = ['Spell scroll', 'Grimoire', 'Arcane equipment', 'Arcane consumable'];
const arcaneMix = [[55, 0, 10, 35], [60, 5, 10, 25], [65, 5, 15, 15], [60, 10, 20, 10], [55, 15, 25, 5]];
const spellOdds = [
    [85, 14, 1, 0, 0, 0, 0, 0, 0, 0],
    [50, 35, 12, 2.5, .5, 0, 0, 0, 0, 0],
    [25, 35, 25, 10, 4, .8, .2, 0, 0, 0],
    [5, 15, 25, 25, 15, 10, 4, .8, .2, 0],
    [1, 4, 10, 15, 25, 20, 12, 8, 4, 1]
];
const arcaneCatalog = JSON.parse(document.getElementById('spellCatalogData').textContent).spells;
const arcaneSpells = arcaneCatalog.map(s => ({ ...s, name: s.name, c: 6, tier: s.level }));
const grimoireMap = new Map();
for (const s of arcaneCatalog) {
    if (s.grimoire) {
        if (!grimoireMap.has(s.grimoire))
            grimoireMap.set(s.grimoire, { name: s.grimoire, id: 'grimoire:' + s.grimoire, c: 7, tier: s.level, level: s.level, source: s.source, spells: [] });
        grimoireMap.get(s.grimoire).spells.push(s);
    }
}
const arcaneGrimoires = [...grimoireMap.values()];
const arcaneItem = (c, tier, name, effect, homebrew = false) => ({ c, tier, name, effect, homebrew, id: 'arcane:' + c + ':' + name, source: homebrew ? null : 'https://daggerheartsrd.com/rules/' + (c === 8 ? 'loot' : 'consumables') + '/' });
const arcaneEquipment = [
    [1, 'Arcane Cloak', 'A spellcaster wearing it can change its size, texture and color at will.'],
    [1, 'Glamour Stone', 'Record a visible person’s appearance; spend 1 Hope to adopt it as an illusion.'],
    [2, 'Arcane Prism', 'While stationary and active, allies within Close range get +1 to Spellcast Rolls. Reactivates after a long rest.'],
    [2, "Enchanter’s Loupe", 'Reveals illusions and enchantments.'],
    [2, 'Calming Pendant', 'When marking your last Stress, a d6 result of 5–6 prevents it.'],
    [3, 'Ring of Resistance', 'Halve damage from a successful attack against you, once per long rest.'],
    [3, 'Soul-Twin Circlets', 'Spend 1 Hope to swap locations with the other wearer.'],
    [4, 'Enlighten Relic', '+1 Knowledge; only one relic can be carried.'],
    [4, 'Warp Pendant', 'Once per rest, mark 1 Stress to teleport to a visible location.'],
    [4, 'Ring of Unbreakable Resolve', 'Once per session, spend 4 Hope to negate the effects of a Fear spent by the GM.'],
    [1, 'Minor Mana Ring', '+10 maximum Mana.', true],
    [1, "Apprentice’s Pendant", '+10% maximum Mana.', true],
    [1, 'Lesser Arcane Focus', '5% reduced spell Mana cost.', true],
    [2, 'Greater Mana Ring', '+30 maximum Mana.', true],
    [2, "Channeler’s Pendant", '+25% maximum Mana.', true],
    [2, 'Arcane Focus', '10% reduced spell Mana cost.', true],
    [3, "Scholar’s Circlet", '+1 Knowledge while equipped; counts toward Mana calculation.', true],
    [3, 'Arcane Battery', '+100 maximum Mana.', true],
    [3, 'Mana Amplifier', '+50% maximum Mana.', true],
    [3, 'Greater Arcane Focus', '20% reduced spell Mana cost.', true],
    [4, "Archmage’s Crown", '+100% maximum Mana.', true],
    [4, 'Heart of the Arcane', '+250 maximum Mana.', true],
    [4, 'Staff of the Archmage', '30% reduced spell Mana cost. Casting accessory, not a weapon.', true],
    [4, 'Pendant of Enlightenment', 'Double Mastery XP from meaningful spell casts.', true]
].map(a => arcaneItem(8, ...a));
const arcaneConsumables = [
    [1, 'Minor Mana Potion', 'Restore 15 Mana, up to maximum.', true],
    [2, 'Mana Potion', 'Restore 50 Mana, up to maximum.', true],
    [3, 'Major Mana Potion', 'Restore 150 Mana, up to maximum.', true],
    [4, 'Superior Mana Potion', 'Restore 400 Mana, up to maximum.', true],
    [4, 'Supreme Mana Potion', 'Restore all Mana.', true],
    [1, 'Minor Mastery Tome', 'Grant 10 Mastery XP to one known spell.', true],
    [2, 'Mastery Tome', 'Grant 50 Mastery XP to one known spell.', true],
    [3, 'Greater Mastery Tome', 'Grant 100 Mastery XP to one known spell.', true],
    [4, 'Supreme Mastery Tome', 'Grant 500 Mastery XP to one known spell.', true],
    [1, 'Enlighten Potion', '+1 to the next Knowledge Roll.'],
    [1, 'Unstable Arcane Shard', 'Finesse Roll against enemies within Far range; 1d20 magic damage on success.'],
    [2, 'Improved Arcane Shard', 'Finesse Roll against enemies within Far range; 2d20 magic damage on success.'],
    [2, 'Major Enlighten Potion', '+1 Knowledge until the next rest (temporary, not a maximum Mana bonus).'],
    [3, 'Mythic Dust', 'Add 1d12 to the next damage roll with a magic-damage weapon.'],
    [3, 'Major Arcane Shard', 'Finesse Roll against enemies within Far range; 4d20 magic damage on success.'],
    [3, 'Circle of the Void', 'Mark 1 Stress to create a magic-nullifying zone out to Far range; creatures inside cannot take magic damage.'],
    [3, 'Staff of Reversal', 'Break it to undo one magical effect or transformation within Far range.'],
    [4, 'Mirror of Marigold', 'Spend 1 Hope to negate damage taken; the mirror then breaks.'],
    [4, 'Stardrop', 'Comet shower: 8d20 physical damage to every target within Very Far range.']
].map(a => arcaneItem(9, ...a));
const arcanePools = [arcaneSpells, arcaneGrimoires, arcaneEquipment, arcaneConsumables];
const arcaneCount = arcanePools.flat().length;
function weightedIndex(weights) {
    const sum = weights.reduce((a, b) => a + b, 0);
    if (sum <= 0)
        return -1;
    let r = Math.random() * sum;
    for (let i = 0; i < weights.length; i++) {
        r -= weights[i];
        if (r < 0 && weights[i] > 0)
            return i;
    }
    return weights.findLastIndex(x => x > 0);
}
function arcaneDraw(index, won) {
    const odds = arcanePools.map((_, c) => c < 2 ? spellOdds[index] : boxes[index][4]);
    const remaining = arcanePools.map((pool, c) => odds[c].map((_, t) => pool.filter(w => w.tier === t + 1 && !won.some(v => v.id === w.id))));
    const eligible = odds.map((arr, c) => arr.map((p, t) => remaining[c][t].length ? p : 0));
    const category = weightedIndex(arcaneMix[index].map((p, c) => eligible[c].some(x => x > 0) ? p : 0));
    if (category < 0)
        throw Error('No eligible arcane rewards');
    const tier = weightedIndex(eligible[category]), pool = remaining[category][tier];
    return pool[roll(pool.length) - 1];
}
function arcaneName(w) {
    return w.c === 6 ? 'Spell Scroll — ' + w.name : w.name;
}
function arcaneDescription(w) {
    if (w.c === 6)
        return `${w.domain} · Level ${w.level} · ${w.baseMana} base Mana`;
    if (w.c === 7)
        return `Codex · Level ${w.level} · Teaches ${w.spells.map(s => s.name + ' (' + s.baseMana + ' Mana)').join(', ')}`;
    return w.effect;
}
function arcaneReward(w) {
    const d = document.createElement('div');
    d.className = 'reward';
    d.style.setProperty('--tier', w.c <= 7 ? '#c49aff' : colors[w.tier - 1]);
    const title = document.createElement('strong');
    title.textContent = arcaneName(w);
    const meta = document.createElement('p');
    meta.className = 'muted';
    meta.textContent = (w.c <= 7 ? 'Spell level ' + w.level : lootRanks[w.tier - 1]) + ' • ' + arcaneCategories[w.c - 6] + (w.homebrew ? ' • Homebrew' : '');
    const desc = document.createElement('p');
    desc.textContent = arcaneDescription(w);
    d.append(title, meta, desc);
    if (w.c === 6) {
        const note = document.createElement('small');
        note.textContent = 'Learn manually in Arcane Codex; known spell grants +10 Mastery XP.';
        d.append(note);
    }
    if (w.source) {
        const p = document.createElement('p'), a = document.createElement('a');
        a.href = w.source;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = 'View original rules ↗';
        p.append(a);
        d.append(p);
    }
    return d;
}
function arcaneTable(title, headers, rows) {
    const wrap = document.createElement('div');
    wrap.style.overflowX = 'auto';
    const heading = document.createElement('h3');
    heading.textContent = title;
    const table = document.createElement('table');
    [headers, ...rows].forEach((row, i) => {
        const tr = document.createElement('tr');
        row.forEach(v => {
            const cell = document.createElement(i ? 'td' : 'th');
            cell.textContent = v;
            tr.append(cell);
        });
        table.append(tr);
    });
    wrap.append(heading, table);
    return wrap;
}
function renderArcaneRules() {
    const section = $('arcaneRules');
    section.hidden = kind !== 'Arcane';
    section.replaceChildren();
    if (section.hidden)
        return;
    const p = document.createElement('p');
    p.textContent = 'Arcane Box: first roll reward category, then spell level or item rarity. Spell and grimoire odds are conditional on that category. Grimoires only exist at certain levels; unavailable levels are removed and remaining weights normalized. Exact reward duplicates are excluded. If a pool is exhausted, remaining eligible weights are normalized. Scrolls and grimoires may overlap in spells taught. Rewards are not automatically assigned.';
    section.append(p, arcaneTable('Reward category odds', ['Box', 'Scroll', 'Grimoire', 'Equipment', 'Consumable'], boxes.map((b, i) => [b[0], ...arcaneMix[i].map(v => v + '%')])), arcaneTable('Spell level odds', ['Level', ...boxes.map(b => b[0])], Array.from({ length: 10 }, (_, t) => [t + 1, ...spellOdds.map(p => p[t] + '%')])));
}
function renderArcanePools() {
    const root = $('pool');
    root.replaceChildren();
    arcanePools.forEach((pool, c) => {
        const outer = document.createElement('details'), summary = document.createElement('summary');
        summary.textContent = arcaneCategories[c] + ' — ' + pool.length + ' entries';
        outer.append(summary);
        for (let t = 1; t <= (c < 2 ? 10 : 4); t++) {
            const subset = pool.filter(w => w.tier === t);
            if (!subset.length)
                continue;
            const d = document.createElement('details'), head = document.createElement('summary'), p = document.createElement('p');
            head.textContent = (c < 2 ? 'Level ' + t : lootRanks[t - 1]) + ' — ' + subset.length + ' entries';
            p.textContent = subset.map(w => c === 1 ? w.name + ' (' + w.spells.map(s => s.name).join(', ') + ')' : w.name).join(' • ');
            d.append(head, p);
            outer.append(d);
        }
        root.append(outer);
    });
    $('pooltitle').textContent = 'Browse ' + arcaneCount + ' arcane entries';
}
const rewardAbilityCatalog = JSON.parse(document.getElementById('abilityCatalogData').textContent);
const abilityLevelOdds = [
    [85, 14, 1, 0, 0, 0, 0, 0, 0, 0],
    [50, 35, 12, 2.5, .5, 0, 0, 0, 0, 0],
    [25, 35, 25, 10, 4, .8, .2, 0, 0, 0],
    [5, 15, 25, 25, 15, 10, 4, .8, .2, 0],
    [1, 4, 10, 15, 25, 20, 12, 8, 4, 1]
];
const abilityRewardPools = Array.from({length:10}, (_,i) => rewardAbilityCatalog.filter(a => a.level === i+1));
const abilityRewardColors = {Arcana:'#c39aff',Blade:'#f08b84',Bone:'#bfc7d3',Codex:'#83bafa',Dread:'#d193b9',Grace:'#f3bd78',Midnight:'#929cf4',Sage:'#91d29a',Splendor:'#f5dc7b',Valor:'#64c9ca'};
function abilityDraw(index, won) {
    const remaining = abilityRewardPools.map(pool => pool.filter(a => !won.some(w => w.id === a.id)));
    const level = weightedIndex(abilityLevelOdds[index].map((p,i) => remaining[i].length ? p : 0));
    if (level < 0) throw Error('No eligible ability rewards');
    return remaining[level][roll(remaining[level].length)-1];
}
function abilityRewardDescription(a) {
    return a.domain + ' · Level ' + a.level + ' · Tier ' + a.tier + ' · Recall ' + a.recallCost + ' Stress';
}
function abilityReward(a) {
    const d = document.createElement('div'); d.className='reward ability-reward';
    d.style.setProperty('--tier', abilityRewardColors[a.domain] || '#c6a16e');
    const meta=document.createElement('p'); meta.className='ability-meta'; meta.textContent=a.domain.toUpperCase()+' · ABILITY CARD · LEVEL '+a.level;
    const title=document.createElement('strong'); title.textContent=a.name;
    const info=document.createElement('p'); info.textContent='Tier '+a.tier+' · Recall cost: '+a.recallCost+' Stress';
    d.append(meta,title,info);
    if(a.domainAffinityRequirement){const p=document.createElement('p');p.textContent='Effect requires '+a.domainAffinityRequirement+' '+a.domain+' affinity while equipped.';d.append(p);}
    const note=document.createElement('p'); note.className='ability-note'; note.textContent='Learn manually in Ability Management. Unlearned cards may be traded or sold at the table. Known abilities cannot be learned twice.';
    d.append(note);
    if(a.source){const link=document.createElement('a');link.href=a.source;link.target='_blank';link.rel='noopener';link.textContent='View original ability rules ↗';d.append(link);}
    return d;
}
function renderAbilityRules(){
    const root=$('abilityRules');root.replaceChildren();
    const p=document.createElement('p');p.textContent='Exactly one Ability Card. Roll original ability level, then uniformly choose an ability at that level. All domains are eligible. No crawler-level scaling. Duplicate cards across boxes may be traded or sold; learning remains manual.';
    root.append(p,arcaneTable('Ability level odds — one card per box',['Level',...boxes.map(b=>b[0])],abilityRewardPools.map((_,i)=>[i+1,...abilityLevelOdds.map(row=>row[i]+'%')])));
}
function renderAbilityPools(){
    const root=$('pool');root.replaceChildren();
    abilityRewardPools.forEach((pool,i)=>{const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');s.textContent='Level '+(i+1)+' — '+pool.length+' abilities';p.textContent=pool.map(a=>a.name+' ('+a.domain+')').join(' • ');d.append(s,p);root.append(d);});
    $('pooltitle').textContent='Browse '+rewardAbilityCatalog.length+' ability cards';
}
const specializedData = JSON.parse(document.getElementById('specializedBoxData').textContent);
const specializedCatalog = [...rewardAbilityCatalog.map(a=>({...a,rewardType:'ability'})),...arcaneSpells.map(a=>({...a,rewardType:'spell'}))];
const spNorm=s=>s.replace(/[’‘]/g,"'").toLowerCase();
const spCategories=['technique','equipment','item','consumable'];
const spCategoryLabels=['Technique','Equipment','Reusable item','Consumable'];
const spPhysical=[...pools.flat(),...armorPools.flat()];
const spItems=adventurerItems.filter(w=>w.c===4), spConsumables=[...adventurerItems.filter(w=>w.c===5),...arcaneConsumables.filter(w=>w.homebrew)];
const spGear=[...spPhysical,...arcaneEquipment.filter(w=>w.homebrew)];
const materialRegistry=JSON.parse(document.getElementById('materialClassificationData').textContent);
const zergitLoot=JSON.parse(document.getElementById('zergitLootData').textContent);
const spRawByKind={weapon:[...pools.flat(),...zergitLoot.filter(w=>w.kind==='weapon')],armor:armorPools.flat(),item:[...spItems,...zergitLoot.filter(w=>w.kind==='item')],consumable:[...spConsumables,...zergitLoot.filter(w=>w.kind==='consumable')],'arcane-equipment':arcaneEquipment.filter(w=>w.homebrew)};
const spKindCategory={weapon:'equipment',armor:'equipment','arcane-equipment':'equipment',item:'item',consumable:'consumable'};
const spMaterialCatalog=materialRegistry.entries.map(m=>{const candidates=spRawByKind[m.kind].filter(w=>spNorm(w.name)===spNorm(m.name)&&w.tier===m.tier);if(candidates.length!==1)throw Error('Material catalog mismatch: '+m.id);return {...candidates[0],id:m.id,rewardType:spKindCategory[m.kind],classification:m};});
function spMatches(m,r){return (!r.anyTags||r.anyTags.some(t=>m.behaviourTags.includes(t)))&&(!r.allTags||r.allTags.every(t=>m.behaviourTags.includes(t)))&&(!r.anyArchetypes||r.anyArchetypes.some(t=>m.archetypeTags.includes(t)))&&(!r.kinds||r.kinds.includes(m.kind));}
function spMatch(w,b,c){if(w.origin)return w.origin===b.name?'primary':null;if(b.primaryTags?b.primaryTags.some(t=>w.classification.behaviourTags.includes(t)):w.classification.archetypeTags.includes(b.archetypeTag))return 'primary';if(b.compatibilityRules[c].some(r=>spMatches(w.classification,r)))return 'compatible';return null;}
const spTechniqueClassifications=[...JSON.parse(document.getElementById('abilityDiscoveryData').textContent).entries.map(x=>({...x,id:x.abilityId})),...JSON.parse(document.getElementById('spellDiscoveryData').textContent).entries.map(x=>({...x,id:x.spellId}))];
for(const b of specializedData.boxes){if(b.name==='Consumables'){for(const w of zergitLoot.filter(w=>w.kind==='consumable')){const g=b.resourceGroups.find(g=>g.label===w.consumableGroup)||b.resourceGroups.find(g=>g.label==='Food & miscellaneous');if(!b.resourceGroups.some(g=>g.ids.includes(w.id)))g.ids.push(w.id);}}}
const specializedBoxes=new Map(specializedData.boxes.map(b=>{const ids=new Set(spTechniqueClassifications.filter(x=>x.archetypeTags.includes(b.archetypeTag)||Object.hasOwn(b.additionalRewards,x.id)).map(x=>x.id));const materials=spCategories.slice(1).map(c=>spMaterialCatalog.filter(w=>w.rewardType===c).map(w=>({...w,match:spMatch(w,b,c)})).filter(w=>w.match));return [b.name,{...b,rewardIds:[...ids],pools:Array.from({length:10},(_,i)=>['ability','spell'].map(t=>specializedCatalog.filter(a=>ids.has(a.id)&&a.level===i+1&&a.rewardType===t))),materials:materials.map(pool=>Array.from({length:4},(_,i)=>pool.filter(w=>w.tier===i+1)))}]}));
const isSpecialized=()=>specializedBoxes.has(kind);
function spNormalize(weights,eligible){let w=weights.map((v,i)=>eligible[i]?v:0),total=w.reduce((a,b)=>a+b,0);return total?w.map(v=>100*v/total):w;}
function specializedOdds(index,b){return spNormalize(specializedData.levelOdds[index],b.pools.map(p=>p.some(x=>x.length)));}
function spMaterialOdds(index,b,c){return spNormalize((c===1?specializedData.equipmentTierOdds:specializedData.itemRarityOdds)[index],b.materials[c-1].map(x=>x.length));}
function spCategoryOdds(index,b){return spNormalize(spCategories.map(c=>b.categoryWeights[c]),[specializedOdds(index,b).some(Boolean),...b.materials.map((_,i)=>spMaterialOdds(index,b,i+1).some(Boolean))]);}
function resourceOptions(index,b,won=[]){const used=new Set(won.map(w=>w.id));return b.resourceGroups.map(g=>{const ids=new Set(g.ids),pool=spMaterialCatalog.filter(w=>ids.has(w.id)&&!used.has(w.id));const ranks=Array.from({length:4},(_,i)=>pool.filter(w=>w.tier===i+1));const odds=spNormalize(specializedData.itemRarityOdds[index],ranks.map(r=>r.length));return {...g,ranks,odds};});}
function resourceOdds(index,b,won=[]){const groups=resourceOptions(index,b,won);return spNormalize(groups.map(g=>g.weight),groups.map(g=>g.odds.some(Boolean)));}
function resourceDraw(index,b,won){const groups=resourceOptions(index,b,won),i=weightedIndex(resourceOdds(index,b,won));if(i<0)return null;const g=groups[i],pool=g.ranks[weightedIndex(g.odds)];return pool[roll(pool.length)-1];}
function specializedDraw(index,won=[]){const b=specializedBoxes.get(kind);if(b.resourceGroups)return resourceDraw(index,b,won);const c=weightedIndex(spCategoryOdds(index,b));if(c<0)throw Error('No eligible specialized reward');if(c===0){const level=weightedIndex(specializedOdds(index,b)),pools=b.pools[level],type=weightedIndex([b.abilityWeight,b.spellWeight].map((w,i)=>pools[i].length?w:0));return pools[type][roll(pools[type].length)-1];}const tier=weightedIndex(spMaterialOdds(index,b,c)),pool=b.materials[c-1][tier],groups=['primary','compatible'].map(m=>pool.filter(w=>w.match===m)),weights=['primary','compatible'].map((m,i)=>groups[i].length?specializedData.materialMatchWeights[m]:0),match=weightedIndex(weights),group=groups[match];return group[roll(group.length)-1];}
function specializedEffective(index,b){return specializedOdds(index,b).reduce((sum,v,i)=>{const [a,s]=b.pools[i];return sum+v*(a.length&&s.length?b.abilityWeight/100:a.length?1:0)},0);}
function spPrimaryPercent(index,b,c){return spMaterialOdds(index,b,c).reduce((sum,v,i)=>{const pool=b.materials[c-1][i],p=pool.some(w=>w.match==='primary'),q=pool.some(w=>w.match==='compatible');return sum+v*(p&&q?specializedData.materialMatchWeights.primary/100:p?1:0)},0);}
function spPercent(v){return Number(v.toFixed(2))+'%';}
function zergitMeta(w){return (w.kind==='weapon'?'Tier '+w.tier+' • '+w.trait+' • '+w.range+' • '+w.damage+' • '+w.burden:lootRanks[w.tier-1]+' • '+(w.kind==='item'?'Reusable / equipment':'Consumable'))+' • '+w.origin+' Box';}
function spRewardText(w){if(w.origin)return w.name+' ('+zergitMeta(w)+') — '+w.effect;if(w.rewardType==='ability')return w.name+' ('+abilityRewardDescription(w)+')';if(w.rewardType==='spell'||w.c>=8)return arcaneName(w)+' — '+arcaneDescription(w);return w.name+' ('+tierLabel(w)+' · '+types[w.c]+')';}
function spReward(w){if(w.origin){const d=document.createElement('div');d.className='reward';d.style.setProperty('--tier',colors[w.tier-1]);for(const [tag,value,cls] of [['strong',w.name,''],['p',zergitMeta(w),'muted'],['p',w.effect,'']]){const e=document.createElement(tag);e.textContent=value;e.className=cls;d.append(e);}return d;}if(w.rewardType==='ability')return abilityReward(w);if(w.rewardType==='spell'||w.c>=8)return arcaneReward(w);const d=document.createElement('div');d.className='reward';d.style.setProperty('--tier',colors[w.tier-1]);const title=document.createElement('strong'),meta=document.createElement('p'),a=document.createElement('a');title.textContent=w.name;meta.className='muted';meta.textContent=tierLabel(w)+' • '+types[w.c]+(w.c>=4?' • '+w.source+' #'+w.row:'');a.href=url(w);a.target='_blank';a.rel='noopener';a.textContent='View original '+(w.c>=4?'item effect':w.c===3?'armor statistics':'weapon statistics')+' ↗';d.append(title,meta);if(w.c===3){const p=document.createElement('p');p.textContent='Base thresholds: '+w.thresholds+' • Base Armor Score: '+w.score;d.append(p)}d.append(a);return d;}
function renderSpecializedRules(){const root=$('specializedRules'),b=specializedBoxes.get(kind);root.replaceChildren();if(b.resourceGroups){const p=document.createElement('p');p.textContent='Roll each reward independently; exclude already won rewards and renormalize eligible groups and rarity ranks. No automatic inventory assignment.';root.append(p,arcaneTable('Initial category probabilities',['Rarity',...b.resourceGroups.map(g=>g.label)],boxes.map((x,i)=>[x[0],...resourceOdds(i,b).map(spPercent)])),arcaneTable('Base rarity odds',['Rarity',...lootRanks],boxes.map((x,i)=>[x[0],...specializedData.itemRarityOdds[i].map(spPercent)])));return;}const p=document.createElement('p');p.textContent='One themed reward. Roll reward category first, then card level, equipment tier or item rarity. Technique rolls use '+b.abilityWeight+'% ability / '+b.spellWeight+'% spell when both are available at that level. Materials use 80% primary / 20% compatible when both are present at the rolled rank; otherwise use the available group. Empty ranks or categories are excluded and remaining odds normalized. No automatic learning or inventory assignment.';root.append(p,arcaneTable('Effective category probabilities',['Box',...spCategoryLabels],boxes.map((x,i)=>[x[0],...spCategoryOdds(i,b).map(spPercent)])),arcaneTable('Technique level odds (conditional)',['Level',...boxes.map(b=>b[0])],Array.from({length:10},(_,i)=>[i+1,...boxes.map((_,j)=>spPercent(specializedOdds(j,b)[i]))])),arcaneTable('Overall reward-type probabilities',['Rarity','Ability','Spell','Equipment','Item','Consumable'],boxes.map((x,i)=>{let c=spCategoryOdds(i,b),a=specializedEffective(i,b);return [x[0],spPercent(c[0]*a/100),spPercent(c[0]*(100-a)/100),...c.slice(1).map(spPercent)]})));for(let c=1;c<4;c++)root.append(arcaneTable(spCategoryLabels[c]+' rank odds (conditional)',['Rank',...boxes.map(b=>b[0])],Array.from({length:4},(_,i)=>[c===1?'Tier/rank '+(i+1):lootRanks[i],...boxes.map((_,j)=>spPercent(spMaterialOdds(j,b,c)[i]))])));root.append(arcaneTable('Effective primary material chance (conditional on category)',['Rarity',...spCategoryLabels.slice(1)],boxes.map((x,i)=>[x[0],...[1,2,3].map(c=>spPercent(spPrimaryPercent(i,b,c)))])));}
function renderSpecializedPools(){const root=$('pool'),b=specializedBoxes.get(kind);root.replaceChildren();if(b.resourceGroups){for(const g of b.resourceGroups){const d=document.createElement('details'),h=document.createElement('summary'),p=document.createElement('p'),ids=new Set(g.ids);h.textContent=g.label+' — '+g.ids.length+' rewards';p.textContent=spMaterialCatalog.filter(w=>ids.has(w.id)).map(w=>w.name+' ('+lootRanks[w.tier-1]+')').join(' • ')||'None';d.append(h,p);root.append(d);}$('pooltitle').textContent='Browse '+b.resourceGroups.reduce((n,g)=>n+g.ids.length,0)+' '+kind.toLowerCase()+' rewards';return;}function group(label,levels,describe){const outer=document.createElement('details'),h=document.createElement('summary');h.textContent=label+' — '+levels.flat().length+' rewards';outer.append(h);levels.forEach((pool,i)=>{const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');s.textContent=describe(i)+' — '+pool.length+' rewards';p.textContent=pool.map(w=>w.name+(w.rewardType==='ability'||w.rewardType==='spell'?' ('+w.rewardType+')':w.match?' ['+w.match+']':'')).join(' • ')||'None';d.append(s,p);outer.append(d)});root.append(outer);}group('Techniques',b.pools.map(p=>p.flat()),i=>'Level '+(i+1));b.materials.forEach((pool,i)=>group(spCategoryLabels[i+1],pool,j=>i===0?'Tier/rank '+(j+1):lootRanks[j]));$('pooltitle').textContent='Browse '+(b.rewardIds.length+b.materials.flat(2).length)+' '+kind.toLowerCase()+' rewards';}

const bossBoxData = {
  "tiers": [
    {
      "name": "Bronze",
      "grades": [
        "Silver",
        "Gold"
      ]
    },
    {
      "name": "Silver",
      "grades": [
        "Gold"
      ]
    },
    {
      "name": "Gold",
      "grades": [
        "Gold",
        "Platinum"
      ]
    },
    {
      "name": "Platinum",
      "grades": [
        "Platinum"
      ]
    },
    {
      "name": "Legendary",
      "grades": [
        "Platinum",
        "Legendary"
      ]
    }
  ],
  "rewardCountOdds": [
    80,
    15,
    5
  ],
  "slotOrder": [
    "main",
    "bonus",
    "main"
  ],
  "catalog": [
    {
      "name": "Gravewalker Boots",
      "type": "Boots",
      "effect": "While equipped, gain +1 Evasion.",
      "grade": "Silver",
      "slot": "main",
      "flavor": "A heel starts to skid on loose stone. The seams flash white, and the sole finds its grip just in time to get you out of the way."
    },
    {
      "name": "Ironroot Torque",
      "type": "Amulet",
      "effect": "While equipped, gain +1 maximum HP.",
      "grade": "Silver",
      "slot": "main",
      "flavor": "Fine bronze roots unfurl against your collarbones. On a hard hit, they pull taut and hold your chest steady through the impact."
    },
    {
      "name": "Warhound Band",
      "type": "Ring",
      "effect": "While equipped, add +1 to each damage roll for an attack you make.",
      "grade": "Silver",
      "slot": "main",
      "flavor": "The little hound carved into the band bares its teeth whenever you strike. You feel its jaw clamp down at the point of impact."
    },
    {
      "name": "Ashheart Brooch",
      "type": "Brooch",
      "effect": "While equipped, gain +1 maximum Stress.",
      "grade": "Silver",
      "slot": "main",
      "flavor": "A coal glows inside the brooch. When your hands start to shake, it takes on that tremor and rattles against its pin."
    },
    {
      "name": "Redleaf Tonic",
      "type": "Consumable",
      "effect": "Drink to clear up to 2 HP.",
      "grade": "Silver",
      "slot": "bonus",
      "flavor": "It tastes like crushed berries and pennies. Bright red threads race toward your wounds and draw their edges together."
    },
    {
      "name": "Boar’s Blood Salts",
      "type": "Consumable",
      "effect": "Until the end of the scene, add +2 to each damage roll for an attack you make.",
      "grade": "Silver",
      "slot": "bonus",
      "flavor": "The crystals fizz on your tongue. Each blow lands with the crack of tusks hitting a tree trunk."
    },
    {
      "name": "Galeskin Mantle",
      "type": "Cloak",
      "effect": "While equipped, gain +1 Evasion and +1 maximum Stress.",
      "grade": "Gold",
      "slot": "main",
      "flavor": "Air gathers under the hem just before you move, tugging your hips aside. The draft steadies your breathing even when you are running on fumes."
    },
    {
      "name": "Heartforge Rivet",
      "type": "Armor fitting",
      "effect": "While fitted to your armor, gain +1 Armor Score and +2 to your Major damage threshold.",
      "grade": "Gold",
      "slot": "main",
      "flavor": "Seat this rivet in your armor and a thin blue field hums a finger’s width from your skin. When a blow lands, it vibrates from the point of impact in bright concentric rings."
    },
    {
      "name": "Rubyfang Gauntlet",
      "type": "Glove",
      "effect": "While equipped, add +2 to each damage roll for an attack you make.",
      "grade": "Gold",
      "slot": "main",
      "flavor": "Rubies shaped like fangs light up along your knuckles. When your attack lands, a second set of jaws snaps shut in the red flash."
    },
    {
      "name": "Crownshard Ring",
      "type": "Ring",
      "effect": "Choose one trait when you first equip the ring. Gain +1 to that trait while wearing it.",
      "grade": "Gold",
      "slot": "main",
      "flavor": "A sliver of a broken crown settles into the band. When you first put it on, a single rune forms and takes the shape of the gift you ask of it."
    },
    {
      "name": "Brightblood Draught",
      "type": "Consumable",
      "effect": "Drink to clear 1d8 HP, up to your maximum.",
      "grade": "Gold",
      "slot": "bonus",
      "flavor": "The liquid glows gold through the glass. It goes down hot, and the same light briefly traces the edges of your wounds as they close."
    },
    {
      "name": "Silverhide Oil",
      "type": "Consumable",
      "effect": "Gain +2 Evasion until the end of the scene.",
      "grade": "Gold",
      "slot": "bonus",
      "flavor": "It beads on your skin like liquid silver. When a strike comes close, the silver pulls sideways a heartbeat before you do."
    },
    {
      "name": "Stormrunner’s Boots",
      "type": "Boots",
      "effect": "While equipped, gain +2 Evasion and +1 maximum Stress.",
      "grade": "Platinum",
      "slot": "main",
      "flavor": "Tiny arcs crawl between the buckles. When danger comes, the soles kick like a crack of thunder, and your feet move before you finish drawing breath."
    },
    {
      "name": "Dawnsteel Emblem",
      "type": "Armor fitting",
      "effect": "While fitted to your armor, gain +1 Armor Score and +2 to both your Major and Severe damage thresholds.",
      "grade": "Platinum",
      "slot": "main",
      "flavor": "The emblem casts overlapping plates of warm light across your armor. Heavy impacts buckle the light into glowing creases, like a shield worked on a forge."
    },
    {
      "name": "Sunstreak Seal",
      "type": "Signet",
      "effect": "Choose one trait when you first equip the seal. While equipped, gain +1 to that trait and add +2 to each damage roll for an attack you make.",
      "grade": "Platinum",
      "slot": "main",
      "flavor": "A line of sunlight burns the mark of your chosen trait into the seal. On a hit, that line flares through the strike and leaves a streak in your vision."
    },
    {
      "name": "Wyrmheart Pendant",
      "type": "Amulet",
      "effect": "While equipped, gain +2 maximum HP and +1 maximum Stress.",
      "grade": "Platinum",
      "slot": "main",
      "flavor": "A pulse starts inside the stone a fraction behind your own. When your breath turns ragged, the second heartbeat keeps its rhythm until you find yours."
    },
    {
      "name": "Iron Saint’s Salve",
      "type": "Consumable",
      "effect": "Restore up to 3 marked Armor Slots and clear up to 2 Stress.",
      "grade": "Platinum",
      "slot": "bonus",
      "flavor": "Rub the paste into a dent and it climbs into the seam in silver threads. The plates click back into place as the smell of hot iron fades."
    },
    {
      "name": "Giant’s Marrow",
      "type": "Consumable",
      "effect": "Until the end of the scene, add +4 to each damage roll for an attack you make.",
      "grade": "Platinum",
      "slot": "bonus",
      "flavor": "For a moment the vial feels too heavy to lift. After the first swallow, that weight moves into your shoulders and comes down with every blow."
    },
    {
      "name": "Ghostwind Mantle",
      "type": "Cloak",
      "effect": "While equipped, gain +3 Evasion.",
      "grade": "Legendary",
      "slot": "main",
      "flavor": "The inside of the cloak is lined with funeral silk. Every sudden step leaves a pale outline hanging where you stood."
    },
    {
      "name": "Titan’s Heartplate",
      "type": "Armor fitting",
      "effect": "While fitted to your armor, gain +2 Armor Score and +3 to both your Major and Severe damage thresholds.",
      "grade": "Legendary",
      "slot": "main",
      "flavor": "Each impact sends a deep toll through the fitting. Dark bands of force roll out around your armor, widening as they carry the shock away from the point of impact."
    },
    {
      "name": "Dreadstar Signet",
      "type": "Ring",
      "effect": "Choose two different traits when you first equip the signet. While equipped, gain +1 to each chosen trait and add +3 to each damage roll for an attack you make.",
      "grade": "Legendary",
      "slot": "main",
      "flavor": "Two stars ignite inside the black stone when you put it on. At the instant of a hit they flare together, and a second thud follows the first."
    },
    {
      "name": "Bloodstone Heart",
      "type": "Amulet",
      "effect": "While equipped, gain +3 maximum HP and +2 maximum Stress.",
      "grade": "Legendary",
      "slot": "main",
      "flavor": "The stone warms in your palm and starts to beat. Through the chain you feel it steady your breathing and pound harder when your own pulse falters."
    },
    {
      "name": "King’s Ichor",
      "type": "Consumable",
      "effect": "Drink to clear all marked HP and up to 3 Stress.",
      "grade": "Legendary",
      "slot": "bonus",
      "flavor": "The gold sediment rises when the cork comes out. Warmth spreads out from your ribs, and for a moment your newest scars shine like gilded seams."
    },
    {
      "name": "Sunscale Elixir",
      "type": "Consumable",
      "effect": "Gain +2 Evasion and +4 to both your Major and Severe damage thresholds until the end of the scene.",
      "grade": "Legendary",
      "slot": "bonus",
      "flavor": "Gold scales of light rise along your arms as you drink. They flex with each dodge and flash white where a blow catches you."
    }
  ],
  "equipmentRule": "Apply gear bonuses while the item is equipped. Track HP, Stress and Armor marks against the adjusted totals. Each named item grants its bonus once."
};
function bossCandidates(grade, slot) {
    return bossBoxData.catalog.filter(reward => reward.grade === grade && reward.slot === slot);
}
function drawBossReward(tier, won) {
    const slot = bossBoxData.slotOrder[won.length];
    const used = new Set(won.map(w => w.name));
    const grade = tier.grades[roll(tier.grades.length) - 1];
    const pool = bossCandidates(grade, slot).filter(w => !used.has(w.name));
    return pool[roll(pool.length) - 1];
}
function bossSummary(tier) {
    return tier.grades.map(grade => grade + ' ' + (100 / tier.grades.length) + '%').join(' / ');
}
function bossRewardText(w) {
    return w.name + ' (' + w.grade + ' · ' + w.type + ') — ' + w.effect;
}
function bossRewardCard(w) {
    const card = document.createElement('div');
    card.className = 'reward';
    const title = document.createElement('strong');
    const meta = document.createElement('p');
    const effect = document.createElement('p');
    const flavor = document.createElement('p');
    title.textContent = w.name;
    meta.className = 'muted';
    meta.textContent = [w.grade, w.type, 'Boss exclusive'].join(' · ');
    effect.textContent = w.effect;
    flavor.className = 'muted';
    flavor.textContent = w.flavor;
    card.append(title, meta, effect, flavor);
    return card;
}
function renderBossPools() {
    const root = $('pool');
    root.replaceChildren();
    $('pooltitle').textContent = 'Browse Boss Box rewards';
    const grades = new Set(bossBoxData.tiers.flatMap(tier => tier.grades));
    for (const grade of grades) {
        for (const slot of ['main','bonus']) {
            const details = document.createElement('details');
            const title = document.createElement('summary');
            const items = document.createElement('ol');
            const pool = bossCandidates(grade, slot);
            title.textContent = grade + ' · ' + slot + ' · d' + pool.length;
            for (const reward of pool) {
                const item = document.createElement('li');
                const flavor = document.createElement('p');
                item.textContent = bossRewardText(reward);
                flavor.className = 'muted';
                flavor.textContent = reward.flavor;
                item.append(flavor);
                items.append(item);
            }
            details.append(title, items);
            root.append(details);
        }
    }
}
// Runtime copy of data/themed-crates.json for the build-free terminal.
const themedCrateData = {
    "rewardCountOdds": [80, 15, 5],
    "rarityOdds": {
        "Bronze": [85, 15, 0, 0],
        "Silver": [60, 35, 5, 0],
        "Gold": [20, 55, 23, 2],
        "Platinum": [0, 25, 60, 15],
        "Legendary": [0, 0, 40, 60]
    },
    "crates": [
        {
            "id": "knight",
            "name": "Knight Crate",
            "summary": "Sworn service, shield walls and the tourney field",
            "color": "#b6cddd",
            "pools": [
                [
                    {"catalog": "ability", "ref": "valor-i-am-your-shield"},
                    {"catalog": "ability", "ref": "blade-a-soldiers-bond"},
                    {"catalog": "ability", "ref": "valor-bold-presence"},
                    {"catalog": "ability", "ref": "blade-get-back-up"},
                    {"catalog": "adventurerItem", "ref": "Valorstone"},
                    {"id": "knight-squire-s-third-buckle", "name": "Squire's Third Buckle", "type": "Clasp", "tags": ["chivalry", "support", "readiness"], "effect": "Once per scene, when a willing ally in reach is caught without their shield ready, pinch this buckle. Their carried shield immediately settles on their free arm.", "description": "The leather still shows the teeth marks of an impatient page."},
                    {"id": "knight-favor-of-the-muddy-road", "name": "Favor of the Muddy Road", "type": "Ribbon", "tags": ["chivalry", "hope", "support"], "effect": "Once per short rest, when you yield your mount or dry footing to a stranger who needs it, knot this favor to their sleeve. They gain 1 Hope if they are a crawler, otherwise you gain 1 Hope.", "description": "White silk shows every kindness in brown."},
                    {"id": "knight-blazon-wax", "name": "Blazon Wax", "type": "Consumable", "tags": ["chivalry", "heraldry", "identification"], "effect": "Press the wax against a coat of arms in reach. For one scene the impression shows the colors of the original design, even on bare carved stone.", "description": "Heralds can argue for hours over the precise shade of mud."}
                ],
                [
                    {"catalog": "ability", "ref": "bone-brace"},
                    {"catalog": "ability", "ref": "blade-fortified-armor"},
                    {"catalog": "ability", "ref": "valor-goad-them-on"},
                    {"catalog": "ability", "ref": "blade-versatile-fighter"},
                    {"catalog": "ability", "ref": "valor-lean-on-me"},
                    {"id": "knight-listsman-s-pennon", "name": "Listsman's Pennon", "type": "Pennon", "tags": ["chivalry", "control", "positioning"], "effect": "Once per short rest, plant the pennon and challenge one foe within Close range who understands you. Until your next action, if it willingly moves closer to you, one ally beside it may immediately step Very Close away.", "description": "Its embroidery depicts a remarkably smug hare."},
                    {"id": "knight-kneeling-spurs", "name": "Kneeling Spurs", "type": "Spurs", "tags": ["chivalry", "rescue", "mobility"], "effect": "Once per scene while mounted, offer a hand to one prone willing ally in reach. Your mount kneels and lifts them into the saddle behind you in one motion, if it can carry both.", "description": "The silver rowels turn only toward the ground."},
                    {"id": "knight-ransom-knot", "name": "Ransom Knot", "type": "Cord", "tags": ["chivalry", "custody", "alarm"], "effect": "Once per rest, bind a surrendered foe's hands with their consent. Until the next rest they can free themselves by saying your name aloud. You hear it within Far range.", "description": "The oldest knights keep the cords others untied."}
                ],
                [
                    {"catalog": "ability", "ref": "valor-armorer"},
                    {"catalog": "ability", "ref": "valor-rousing-strike"},
                    {"catalog": "ability", "ref": "blade-champions-edge"},
                    {"catalog": "ability", "ref": "bone-rapid-riposte"},
                    {"catalog": "ability", "ref": "blade-battle-hardened"},
                    {"catalog": "ability", "ref": "blade-glancing-blow"},
                    {"id": "knight-mantle-of-the-empty-saddle", "name": "Mantle of the Empty Saddle", "type": "Mantle", "tags": ["chivalry", "rescue", "hope"], "effect": "Once per short rest, spend 1 Hope when a willing rider within Close range falls from their mount. The mantle catches the rider and seats them behind you if your mount can carry them, or sets them standing beside you.", "description": "A ghostly stirrup has worn a hole in the hem."},
                    {"id": "knight-gatewatch-vambrace", "name": "Gatewatch Vambrace", "type": "Vambrace", "tags": ["chivalry", "defense", "stress"], "effect": "Once per short rest, mark 1 Stress and brace yourself in a doorway you fit. Until you move or take another action, a creature must beat your Strength reaction roll with its attack roll to push past you. On a tie you hold.", "description": "Its hinge once belonged to a postern gate."}
                ],
                [
                    {"catalog": "ability", "ref": "valor-hold-the-line"},
                    {"catalog": "ability", "ref": "valor-lead-by-example"},
                    {"catalog": "ability", "ref": "valor-unyielding-armor"},
                    {"catalog": "adventurerItem", "ref": "Hero's Helm"},
                    {"id": "knight-oathstone-of-the-last-crossing", "name": "Oathstone of the Last Crossing", "type": "Brooch", "tags": ["chivalry", "defense", "rescue"], "effect": "Once per long rest, spend 2 Hope while beside a bridge or threshold. Until you cross it or the scene ends, up to three allies who pass you there may each clear 1 Armor Slot. You must cross last to gain the same benefit.", "description": "Its face bears the names of those who got across."},
                    {"id": "knight-white-hart-s-mercy", "name": "White Hart's Mercy", "type": "Scabbard", "tags": ["chivalry", "mercy", "support"], "effect": "Once per long rest, when your melee hit would defeat a foe, sheath your blade and spare it at 1 HP. Up to three allies who witness the act within Close range each clear 1 Stress. The foe decides what mercy means to it.", "description": "The hart on the leather lowers its antlers."}
                ]
            ]
        },
        {
            "id": "oracle",
            "name": "Oracle Crate",
            "summary": "Omens, casting lots and questions with a price",
            "color": "#c3a9dd",
            "pools": [
                [
                    {"catalog": "scroll", "ref": "arcana-floating-eye"},
                    {"catalog": "scroll", "ref": "grace-tell-no-lies"},
                    {"catalog": "scroll", "ref": "codex-reveal"},
                    {"catalog": "adventurerConsumable", "ref": "Deathseer's Powder"},
                    {"id": "oracle-lots-of-the-narrow-mouth", "name": "Lots of the Narrow Mouth", "type": "Bones", "tags": ["divination", "exploration"], "effect": "Once per scene, cast the bones at two visible openings in reach. They clatter into the one through which a living creature passed most recently within the last day, or lie still if neither qualifies.", "description": "One bone always lands on its teeth."},
                    {"id": "oracle-dripreader-s-saucer", "name": "Dripreader's Saucer", "type": "Tool", "tags": ["divination", "tracking"], "effect": "Once per scene, catch a drop from a wet track less than an hour old. Ripples point in the direction its maker was moving at that spot for one minute.", "description": "The rim is crooked from kneeling in cart ruts."},
                    {"id": "oracle-black-fig-of-portents", "name": "Black Fig of Portents", "type": "Consumable", "tags": ["divination", "hazard"], "effect": "Break the fig over an unattended object in reach. Its seeds turn red if touching that object right now would trigger a trap, and pale otherwise.", "description": "Pickers wear mittens around the ripe ones."},
                    {"id": "oracle-ashwife-s-distaff", "name": "Ashwife's Distaff", "type": "Tool", "tags": ["divination", "reconnaissance"], "effect": "Once per scene, hold the distaff in the ashes of a cold hearth. Its thread draws a silhouette of the last thing deliberately burned there, then falls slack.", "description": "Some hearths remember letters better than logs."}
                ],
                [
                    {"catalog": "scroll", "ref": "splendor-divination"},
                    {"catalog": "scroll", "ref": "grace-through-your-eyes"},
                    {"catalog": "adventurerItem", "ref": "Reliquary of the Sightless Saint"},
                    {"id": "oracle-three-crow-beads", "name": "Three Crow Beads", "type": "Necklace", "tags": ["divination", "scouting"], "effect": "Once per short rest, face three visible routes and ask which would take you outdoors soonest on foot. One bead caws for the shortest passable route, or all stay silent if none reaches open sky on this floor.", "description": "The smallest crow has never liked tunnels."},
                    {"id": "oracle-tongue-of-the-weathervane", "name": "Tongue of the Weathervane", "type": "Charm", "tags": ["divination", "hazard", "timing"], "effect": "Once per scene, touch a moving mundane hazard and ask when it will next come to rest if left alone. The charm names the interval, or says never. Touching it still carries the ordinary risk.", "description": "It speaks with the voice of an old roof tiler."},
                    {"id": "oracle-hollow-plum-stone", "name": "Hollow Plum Stone", "type": "Consumable", "tags": ["divination", "insight", "social"], "effect": "Crush the stone after a willing creature in reach tells you a dream. Ask the GM which one detail echoes something the dreamer actually saw while awake. If none does, the stone tastes of water.", "description": "Some mornings the kernel rattles before dawn."},
                    {"id": "oracle-wax-eye-of-the-vigil", "name": "Wax Eye of the Vigil", "type": "Charm", "tags": ["divination", "alarm"], "effect": "Once per short rest, press the eye to an object and name a visible color. Until your next rest it weeps into your palm the first time a creature wearing that color touches the object within Far range.", "description": "Its painted lashes grow brittle in winter."},
                    {"id": "oracle-twin-yolk-omen", "name": "Twin Yolk Omen", "type": "Consumable", "tags": ["divination", "support", "hope"], "effect": "Before two willing allies within Close range attempt a shared task, break the egg. Name which ally will roll first. If that ally succeeds with Hope this scene, the other may clear 1 Stress immediately.", "description": "The yolks drift together even on a tilted plate."}
                ],
                [
                    {"catalog": "scroll", "ref": "arcana-premonition"},
                    {"catalog": "scroll", "ref": "grace-thought-delver"},
                    {"catalog": "adventurerItem", "ref": "Namer's Oracle"},
                    {"catalog": "adventurerItem", "ref": "Map of Revelation"},
                    {"catalog": "scroll", "ref": "codex-memory-delve"},
                    {"id": "oracle-shears-of-the-crooked-thread", "name": "Shears of the Crooked Thread", "type": "Shears", "tags": ["divination", "risk", "reaction"], "effect": "Once per short rest, after your failed reaction roll, mark 1 Stress and reroll it. Keep the new result. Until your next rest the GM may ask you to speak one true omen aloud at an inconvenient moment.", "description": "One blade cuts the thread you wanted to keep."},
                    {"id": "oracle-palmist-s-silver-moth", "name": "Palmist's Silver Moth", "type": "Brooch", "tags": ["divination", "insight"], "effect": "Once per short rest, spend 1 Hope and let the moth land on a willing creature in reach. Ask the GM what immediate danger that creature has sensed but cannot presently see. The wings spell the answer once, or fold if none exists.", "description": "It reads the lines people wear into their gloves."},
                    {"id": "oracle-seventh-guest-s-chair", "name": "Seventh Guest's Chair", "type": "Figurine", "tags": ["divination", "warning"], "effect": "Once per rest, sit the figure at a doorway and name a creature you have met. Until dawn it stands one minute before that creature would arrive by its current route within Far range. A changed route can foil the omen.", "description": "An untouched place setting is carved into its knees."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Augur's Relic"},
                    {"catalog": "scroll", "ref": "arcana-sensory-projection"},
                    {"catalog": "scroll", "ref": "grace-astral-projection"},
                    {"id": "oracle-goblet-of-two-dawns", "name": "Goblet of Two Dawns", "type": "Goblet", "tags": ["divination", "foresight", "hope"], "effect": "Once per long rest, spend 2 Hope and describe two immediate courses of action. The GM names one likely consequence of each based on the present situation. Drink before choosing; until you choose, the wine tastes of both futures.", "description": "The rim leaves two prints on the table."},
                    {"id": "oracle-widow-star-s-kerchief", "name": "Widow Star's Kerchief", "type": "Kerchief", "tags": ["divination", "rescue"], "effect": "Once per long rest, tie this cloth around a willing ally's wrist in reach and name one hazard you can see. The first time that hazard would cause them to mark HP this scene, they mark 1 fewer HP and the knot burns away.", "description": "The constellation on the cloth has one loose stitch."},
                    {"id": "oracle-unasked-question", "name": "Unasked Question", "type": "Consumable", "tags": ["divination", "revelation"], "effect": "Swallow the pearl beside a place where you failed an action this scene. Ask the GM one factual question about an obstacle there. Receive a truthful answer of up to twelve words. Until the scene ends you can speak only those words.", "description": "The oyster never opened of its own accord."}
                ]
            ]
        },
        {
            "id": "apothecary",
            "name": "Apothecary Crate",
            "summary": "Materia medica, salves and inconvenient cures",
            "color": "#a9c78a",
            "pools": [
                [
                    {"catalog": "adventurerConsumable", "ref": "Cupbearer's Bezoar"},
                    {"catalog": "adventurerConsumable", "ref": "Minor Health Potion"},
                    {"catalog": "adventurerConsumable", "ref": "Minor Stamina Potion"},
                    {"catalog": "adventurerConsumable", "ref": "Varik Leaves"},
                    {"catalog": "adventurerConsumable", "ref": "Grindletooth Venom"},
                    {"id": "apothecary-leechwife-s-porcelain-spoon", "name": "Leechwife's Porcelain Spoon", "type": "Tool", "tags": ["herbalism", "diagnosis"], "effect": "Once per scene, let a willing creature in reach breathe on the spoon. Its glaze shows whether poison, illness or neither is chiefly responsible for one symptom you name.", "description": "The painted leech rolls over when the patient lies."},
                    {"id": "apothecary-catkin-packing", "name": "Catkin Packing", "type": "Consumable", "tags": ["herbalism", "first-aid"], "effect": "Press the woolly catkins against a bleeding creature in reach. For one minute its blood leaves no scent or trail. The bleeding resumes leaving traces afterward unless treated.", "description": "Hounds sneeze and look personally betrayed."},
                    {"id": "apothecary-mortar-linnet", "name": "Mortar Linnet", "type": "Tool", "tags": ["herbalism", "identification"], "effect": "Once per scene, grind a pinch from a mundane plant sample. The carved bird sings if the plant is edible for you in this form, croaks if poisonous, and sleeps otherwise.", "description": "Apprentices have learned to distrust a quiet lunch."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Minor Health Potion Recipe"},
                    {"catalog": "adventurerItem", "ref": "Minor Stamina Potion Recipe"},
                    {"catalog": "adventurerConsumable", "ref": "Health Potion"},
                    {"catalog": "adventurerConsumable", "ref": "Gill Salve"},
                    {"catalog": "adventurerConsumable", "ref": "Mnemonic Potion"},
                    {"catalog": "adventurerConsumable", "ref": "Salamander Salve"},
                    {"id": "apothecary-bitterroot-troche", "name": "Bitterroot Troche", "type": "Consumable", "tags": ["herbalism", "stress", "speech"], "effect": "Dissolve this lozenge when fear would silence you. You may immediately speak one sentence of up to twelve words despite that fear. Mark 1 Stress if you address the source of the fear directly.", "description": "No patient has ever asked for a second flavor."},
                    {"id": "apothecary-bleeding-cup-of-saint-avra", "name": "Bleeding Cup of Saint Avra", "type": "Cup", "tags": ["herbalism", "support"], "effect": "Once per short rest, when a willing ally in reach would mark Stress from Bleed, apply the cup. You take that 1 Stress in their place. The underlying Bleed continues.", "description": "The saint's thumbprint fits equally well on either wrist."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Major Health Potion"},
                    {"catalog": "adventurerConsumable", "ref": "Major Stamina Potion"},
                    {"catalog": "adventurerConsumable", "ref": "Dripfang Poison"},
                    {"catalog": "adventurerConsumable", "ref": "Potion of Vigilance"},
                    {"catalog": "adventurerConsumable", "ref": "Cockerel Claw Tea"},
                    {"id": "apothecary-liar-s-rue-poultice", "name": "Liar's Rue Poultice", "type": "Consumable", "tags": ["herbalism", "antidote", "risk"], "effect": "Bind it to a poisoned creature in reach. Suppress one ongoing poison for this scene. At scene end the creature may mark 2 Stress to end that poison, otherwise it resumes for its remaining duration.", "description": "The herb promises the sting will be brief."},
                    {"id": "apothecary-thimble-still", "name": "Thimble Still", "type": "Tool", "tags": ["herbalism", "preservation"], "effect": "Once per long rest, spend ten minutes separating one nonmagical poison from a waterskin of liquid. The drink becomes safe from that poison and the venom collects in one labeled thimble with its original properties.", "description": "Its spout drips uphill only when the catch is bitter."},
                    {"id": "apothecary-briar-stitch-ointment", "name": "Briar Stitch Ointment", "type": "Consumable", "tags": ["herbalism", "healing", "support"], "effect": "When a willing ally in reach marks HP, smear ointment on yourself and clasp their hand. They immediately clear 1 HP and you mark 1 Stress as the briars stitch your palms together. The briars release immediately.", "description": "Its jar is wrapped in two matching gloves."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Mesmer's Tonic"},
                    {"catalog": "adventurerConsumable", "ref": "Steelskin Salve"},
                    {"catalog": "adventurerConsumable", "ref": "Lionheart Tonic"},
                    {"catalog": "adventurerConsumable", "ref": "Death Tea"},
                    {"id": "apothecary-abbess-s-travelling-physic", "name": "Abbess's Travelling Physic", "type": "Case", "tags": ["herbalism", "healing", "hope"], "effect": "Once per long rest, spend 2 Hope during a short rest and tend up to three willing creatures present. Each may end one mundane poison or clear 1 extra HP. The case grows exactly enough leaves for those you tend.", "description": "Its drawers open like the beds of a cloister garden."},
                    {"id": "apothecary-winter-under-the-tongue", "name": "Winter Under the Tongue", "type": "Consumable", "tags": ["herbalism", "rescue", "stasis"], "effect": "Place the pastille under the tongue of a willing or unconscious living creature in reach. For ten minutes it cannot act, take damage, heal or worsen from poison or bleeding. Moving it is safe. Removing the pastille ends the effect early.", "description": "A thin skin of frost keeps the shape of its last breath."}
                ]
            ]
        },
        {
            "id": "fey",
            "name": "Fey Crate",
            "summary": "Fairy hospitality, borrowed names and thorn bargains",
            "color": "#c7a1d4",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Glamour Stone"},
                    {"catalog": "scroll", "ref": "codex-slumber"},
                    {"catalog": "scroll", "ref": "grace-enrapture"},
                    {"catalog": "scroll", "ref": "midnight-uncanny-disguise"},
                    {"catalog": "scroll", "ref": "codex-illusion"},
                    {"id": "fey-bramble-guest-pin", "name": "Bramble Guest Pin", "type": "Brooch", "tags": ["fairy-lore", "hospitality"], "effect": "Once per scene, ask permission from a living hedge in reach. It parts just enough for one creature to pass and closes behind them if you leave a ribbon on its thorn. A magically commanded hedge may refuse.", "description": "The pin is covered in scraps of other people's best sleeves."},
                    {"id": "fey-milktooth-saucer", "name": "Milktooth Saucer", "type": "Dish", "tags": ["fairy-lore", "tracking"], "effect": "Once per scene, leave a spoonful of milk beside an ordinary entrance. For one hour, the next creature through leaves a tiny print of its foot, paw or hoof in the milk.", "description": "The wee folk collect the cream as rent."},
                    {"id": "fey-buttercap-courtesy", "name": "Buttercap Courtesy", "type": "Consumable", "tags": ["fairy-lore", "social"], "effect": "Eat the cap before entering a dwelling as an invited guest. The first time this scene you would unknowingly violate a local custom, your tongue tastes sour just before you act. Ask the GM which intended act caused it.", "description": "It blushes when held with the wrong fork."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Sprite Bottle"},
                    {"catalog": "adventurerItem", "ref": "Corrector Sprite"},
                    {"catalog": "scroll", "ref": "grace-hypnotic-shimmer"},
                    {"catalog": "scroll", "ref": "grace-invisibility"},
                    {"catalog": "adventurerConsumable", "ref": "Gossip Flower"},
                    {"id": "fey-button-for-a-borrowed-name", "name": "Button for a Borrowed Name", "type": "Button", "tags": ["fairy-lore", "concealment"], "effect": "Once per short rest, give a willing creature in reach a name invented on the spot. Until it returns the button or the scene ends, magic that must call it by its true name must use the invented one instead.", "description": "A pearly thread wiggles like a tongue behind the holes."},
                    {"id": "fey-toadstool-threshold", "name": "Toadstool Threshold", "type": "Consumable", "tags": ["fairy-lore", "shelter"], "effect": "Crumble the cap on the inner sill of a room. For one scene the first uninvited creature crossing the threshold must loudly announce its arrival in its own voice, or croak if it cannot speak.", "description": "Its spots resemble tiny door knockers."},
                    {"id": "fey-hare-s-supper-napkin", "name": "Hare's Supper Napkin", "type": "Cloth", "tags": ["fairy-lore", "mobility"], "effect": "Once per short rest, offer your ration to a wild creature in reach. If it takes a bite, you may follow its tracks across mud or snow for ten minutes without sinking or leaving prints of your own.", "description": "The corners have been nibbled perfectly round."}
                ],
                [
                    {"catalog": "scroll", "ref": "sage-thorn-skin"},
                    {"catalog": "scroll", "ref": "midnight-mass-disguise"},
                    {"catalog": "scroll", "ref": "sage-wild-fortress"},
                    {"catalog": "scroll", "ref": "sage-forest-sprites"},
                    {"catalog": "scroll", "ref": "sage-wild-surge"},
                    {"id": "fey-tithe-of-the-crooked-mile", "name": "Tithe of the Crooked Mile", "type": "Purse", "tags": ["fairy-lore", "mobility", "hope"], "effect": "Once per short rest, spend 1 Hope and give up one treasured trinket at a fork in a natural path. You and up to two companions reaching that fork may step directly to a visible spot on either branch within Far range. The purse keeps the trinket.", "description": "There is no seam along which to cut it open."},
                    {"id": "fey-elfshot-spindle", "name": "Elfshot Spindle", "type": "Spindle", "tags": ["fairy-lore", "control", "stress"], "effect": "Once per short rest, mark 1 Stress when a foe within Close range breaks a promise it knowingly made to you this scene. Its shoelace, hem or shadow knots to the ground. It is Restrained until it spends an action picking the knot apart.", "description": "Even bare feet have shadows worth spinning."},
                    {"id": "fey-sloe-king-s-invitation", "name": "Sloe King's Invitation", "type": "Consumable", "tags": ["fairy-lore", "social", "concealment"], "effect": "Eat the sloe and invite one willing creature in reach to dance. For a minute onlookers beyond Melee range perceive both of you as anonymous revelers. The glamour ends immediately if either dancer attacks or leaves the other's reach.", "description": "The pit wears a crown small enough to catch between two teeth."}
                ],
                [
                    {"catalog": "scroll", "ref": "sage-plant-dominion"},
                    {"catalog": "scroll", "ref": "codex-transform"},
                    {"catalog": "ability", "ref": "sage-fane-of-the-wilds"},
                    {"id": "fey-thirteenth-place-setting", "name": "Thirteenth Place Setting", "type": "Figurine", "tags": ["fairy-lore", "shelter", "hope"], "effect": "Once per long rest, spend 2 Hope while sharing a meal with up to four willing guests. For ten minutes, outsiders cannot perceive your table or anyone seated there. A guest who rises becomes visible and loses this protection.", "description": "There is always one more stool than anyone remembers bringing."},
                    {"id": "fey-thorn-queen-s-receivable", "name": "Thorn Queen's Receivable", "type": "Leaf", "tags": ["fairy-lore", "bargain", "defense"], "effect": "Once per long rest, when a willing ally within Close range would mark HP, pledge a favor to the thorn court and cancel 1 of those HP. Before your next long rest offer a possession you used this scene to a thorn bush, or mark 2 Stress.", "description": "The leaf curls into a fist until the debt is settled."},
                    {"id": "fey-hush-of-the-first-cuckoo", "name": "Hush of the First Cuckoo", "type": "Consumable", "tags": ["fairy-lore", "escape"], "effect": "Break the painted egg when up to four willing allies stand with you in a natural clearing. For one minute their departed footprints and yours walk on without you in a direction you choose, while the group leaves no tracks. The decoy makes ordinary footfall sounds.", "description": "Something inside is very good at counting boots."}
                ]
            ]
        },
        {
            "id": "dragon",
            "name": "Dragon Crate",
            "summary": "Hoard law, molten breath and the weight of wings",
            "color": "#dc967b",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Box of Dragon Dust"},
                    {"catalog": "scroll", "ref": "codex-wild-flame"},
                    {"catalog": "scroll", "ref": "arcana-cinder-grasp"},
                    {"id": "dragon-copper-wyrmling-s-worry-coin", "name": "Copper Wyrmling's Worry Coin", "type": "Coin", "tags": ["dragonlore", "detection"], "effect": "Once per scene, bury the coin under at least five other coins. Until you retrieve it or the scene ends, it squeals audibly the first time another creature takes a coin from that pile.", "description": "The dragon on its face counts with both claws."},
                    {"id": "dragon-shed-fang-needle", "name": "Shed Fang Needle", "type": "Needle", "tags": ["dragonlore", "craft"], "effect": "Once per scene, stitch one handspan of torn nonmagical leather or hide in reach. The seam sheds water and holds without thread until your next rest.", "description": "A milk fang will bite anything except its mother."},
                    {"id": "dragon-emberbelly-salt", "name": "Emberbelly Salt", "type": "Consumable", "tags": ["dragonlore", "survival"], "effect": "Lick one crystal before touching a hot mundane object. For ten seconds, one bare hand can handle it without burns. The object retains its heat and can still burn anything else.", "description": "The grains sparkle like banked coals between the teeth."},
                    {"id": "dragon-scale-of-the-nestling", "name": "Scale of the Nestling", "type": "Scale", "tags": ["dragonlore", "ward"], "effect": "Once per scene, tuck the scale under one fragile egg or glass vessel in reach. Until moved, it chirps if the temperature there would crack the shell or glass within the next minute.", "description": "It piped for three nights before anyone found the draft."},
                    {"id": "dragon-hoardmouse-whisker", "name": "Hoardmouse Whisker", "type": "Charm", "tags": ["dragonlore", "retrieval"], "effect": "Once per scene, touch the whisker to one coin and set it down. For one minute it scurries toward the nearest loose coin of the same mint within Very Close range, stopping at walls.", "description": "Dragons keep these mice for the coins that roll under their beds."}
                ],
                [
                    {"catalog": "scroll", "ref": "arcana-flight"},
                    {"catalog": "scroll", "ref": "codex-fireball"},
                    {"catalog": "scroll", "ref": "codex-wall-of-flame"},
                    {"id": "dragon-cowl-of-the-folded-frill", "name": "Cowl of the Folded Frill", "type": "Cowl", "tags": ["dragonlore", "defense"], "effect": "Once per short rest, when an audible roar would cause you to mark Stress, snap the frill shut. Mark 1 less Stress. Until your next action you cannot hear speech either.", "description": "The lining is stitched from a wyvern's least flattering portrait."},
                    {"id": "dragon-gullet-bellows", "name": "Gullet Bellows", "type": "Tool", "tags": ["dragonlore", "control"], "effect": "Once per short rest, inhale lingering ordinary smoke through these palm-sized bellows. Clear a Very Close area of smoke and hold it until the scene ends. You may release it once into another Very Close area in reach, where it disperses in one round.", "description": "The leather hiccups when full."},
                    {"id": "dragon-clutchmate-s-spur", "name": "Clutchmate's Spur", "type": "Clasp", "tags": ["dragonlore", "rescue", "mobility"], "effect": "Once per short rest, when a willing ally within Very Close range slips down a slope, hook their pack with the spur. Spectral wing-claws pull both of you sideways onto the nearest footing at that height within Very Close range, if any.", "description": "The little hooks are blunt on the side facing home."},
                    {"id": "dragon-wyrmbrand-slate", "name": "Wyrmbrand Slate", "type": "Slate", "tags": ["dragonlore", "communication"], "effect": "Once per scene, breathe onto the slate while touching a metal object. For an hour, the next person who warms the mark with their breath hears the six words you spoke into the slate.", "description": "Dragons sign letters with their lungs."},
                    {"id": "dragon-cinderpearl", "name": "Cinderpearl", "type": "Consumable", "tags": ["dragonlore", "hazard"], "effect": "Drop the pearl into a pool of ordinary water within reach. A dragon-shaped plume of steam obscures a Very Close area above it for one minute. It deals no damage.", "description": "Its skin peels away in one long translucent wing."}
                ],
                [
                    {"catalog": "scroll", "ref": "dread-darkfire"},
                    {"catalog": "adventurerConsumable", "ref": "Emberite Shard"},
                    {"id": "dragon-tax-of-the-brass-wyrm", "name": "Tax of the Brass Wyrm", "type": "Claw", "tags": ["dragonlore", "control", "hope"], "effect": "Once per short rest, spend 1 Hope and touch an unattended metal weapon to your hoard of ten or more coins. Until scene end, the first creature other than you to lift it must drop a coin into the pile or mark 1 Stress.", "description": "The claw scratches an exact inventory onto its own palm."},
                    {"id": "dragon-mantle-of-the-molting-drake", "name": "Mantle of the Molting Drake", "type": "Mantle", "tags": ["dragonlore", "escape"], "effect": "Once per short rest, when a creature has you Restrained by your clothing or body, shed the mantle's outer skin. End that restraint and move to a free spot within Very Close range. A hollow copy of your scales stays in its grip.", "description": "The empty skin looks mortified."},
                    {"id": "dragon-roosthook-gorget", "name": "Roosthook Gorget", "type": "Gorget", "tags": ["dragonlore", "mobility", "stress"], "effect": "Once per short rest, mark 1 Stress while jumping. Spectral talons fasten you to an exposed ledge or ceiling within Close range that you can see. Hang hands-free until you release them or the scene ends.", "description": "The smallest gargoyle in the courtyard wears one upside down."},
                    {"id": "dragon-bell-of-the-hoardfast", "name": "Bell of the Hoardfast", "type": "Bell", "tags": ["dragonlore", "tracking"], "effect": "Once per rest, ring the bell over up to three objects in reach. Until your next rest, name one of them to hear its direction while it is on the same floor. Each object answers only once.", "description": "Its clapper is a gold tooth worn smooth from counting."},
                    {"id": "dragon-red-brood-s-kiln-egg", "name": "Red Brood's Kiln Egg", "type": "Consumable", "tags": ["dragonlore", "terrain"], "effect": "Crack the egg against a person-sized patch of loose sand or gravel in reach. It fuses into one solid slab in the shape it already occupies. It cools after a minute and remains ordinary glassy stone.", "description": "The embryo was a furnace with nowhere to go."},
                    {"id": "dragon-sleepless-eyelid", "name": "Sleepless Eyelid", "type": "Lens", "tags": ["dragonlore", "scouting"], "effect": "Once per short rest, lay this dragon eyelid on a palm-sized treasure in reach. Until scene end you may close one eye to see from the treasure in any direction, provided it is within Far range. Your own closed eye sees nothing.", "description": "The gold lashes curl toward whichever hand is nearest."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Drakemantle"},
                    {"catalog": "adventurerConsumable", "ref": "Dragonbloom Tea"},
                    {"id": "dragon-mantle-of-the-broodmother", "name": "Mantle of the Broodmother", "type": "Mantle", "tags": ["dragonlore", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope when a single area attack hits you and allies within Very Close range. Wrap them in spectral wings. Up to three of those allies reduce their damage by one severity step. You take the attack at its original severity.", "description": "The red wing bones are threaded with much smaller blue scales."},
                    {"id": "dragon-miser-king-s-last-molar", "name": "Miser King's Last Molar", "type": "Tooth", "tags": ["dragonlore", "defense", "risk"], "effect": "Once per long rest, after seeing damage against you, feed the tooth a prized permanent item you own. It swallows the item and cancels that hit's damage to you. The item is permanently lost.", "description": "The enamel is veined with little streaks of other people's gold."},
                    {"id": "dragon-cloudscar-pinion", "name": "Cloudscar Pinion", "type": "Brooch", "tags": ["dragonlore", "mobility", "hope"], "effect": "Once per long rest, spend 2 Hope to spread spectral dragon wings beneath yourself and up to two willing creatures in reach. Fly together to one visible landing within Far range, then the wings vanish. You must land together.", "description": "The wingbeat sounds like a sail tearing over a cathedral."},
                    {"id": "dragon-chalice-of-the-first-breath", "name": "Chalice of the First Breath", "type": "Chalice", "tags": ["dragonlore", "control"], "effect": "Once per long rest, catch a visible creature's breath attack in the chalice as it targets you. Reduce your damage by one severity step. Before scene end, pour its afterimage onto a Close stretch of floor. Creatures crossing it must mark 1 Stress once each or turn back.", "description": "Its rim has been bitten into the shape of mountain peaks."}
                ]
            ]
        },
        {
            "id": "storm",
            "name": "Storm Crate",
            "summary": "Wind, hail and the bells that call down lightning",
            "color": "#90bfe8",
            "pools": [
                [
                    {"catalog": "adventurerConsumable", "ref": "Vial of Featherfall"},
                    {"catalog": "scroll", "ref": "codex-mysterious-mist"},
                    {"catalog": "scroll", "ref": "codex-ice-spike"},
                    {"id": "storm-eavesdrop-cup", "name": "Eavesdrop Cup", "type": "Cup", "tags": ["weathercraft", "scouting", "weather"], "effect": "Once per scene, catch a raindrop in this cup. For one minute it repeats the sound of the surface the rain is striking directly above you, even through a roof.", "description": "Thatched roofs snore."},
                    {"id": "storm-draftwife-s-hem", "name": "Draftwife's Hem", "type": "Ribbon", "tags": ["weathercraft", "detection", "exploration"], "effect": "Hold the hem against a closed door. While you hold it there, its fringe streams toward any gap admitting air, even a keyhole painted shut.", "description": "A blue skirt survived the whirlwind in strips."},
                    {"id": "storm-hail-penny", "name": "Hail Penny", "type": "Consumable", "tags": ["weathercraft", "distraction", "sound"], "effect": "Snap the penny and throw a half within Close range. For ten seconds hail drums on a shield-sized patch where it lands, masking quiet footfalls there.", "description": "The mint owes every farmer a roof tile."},
                    {"id": "storm-rain-thief-s-hood", "name": "Rain Thief's Hood", "type": "Hood", "tags": ["weathercraft", "survival", "utility"], "effect": "Once per scene, lower the hood over one open book or map in reach. Rain bends around the pages for ten minutes, even after you lift the hood.", "description": "The margins smell of wet sheep."},
                    {"id": "storm-weatherglass-cricket", "name": "Weatherglass Cricket", "type": "Brooch", "tags": ["weathercraft", "forecast", "exploration"], "effect": "Once per rest, set the cricket outdoors for a minute. It chirps once for each hour until the next natural downpour, up to six. Silence means a dry six hours.", "description": "A seventh chirp costs the harvest."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Zephyr's Jar"},
                    {"catalog": "adventurerConsumable", "ref": "Ciscan Fog Bottle"},
                    {"catalog": "adventurerItem", "ref": "Glider"},
                    {"catalog": "scroll", "ref": "arcana-flight"},
                    {"id": "storm-leeward-apron", "name": "Leeward Apron", "type": "Apron", "tags": ["weathercraft", "defense", "rescue"], "effect": "Once per short rest, face a gust and spread the apron. One creature directly behind you within Melee range ignores wind-driven movement while you stand still, up to one minute.", "description": "Wind has manners around a laundress."},
                    {"id": "storm-hailstone-heel", "name": "Hailstone Heel", "type": "Spur", "tags": ["weathercraft", "control", "terrain"], "effect": "Once per scene, stamp wet stone. A patch of hailstones fills a doorway in reach until your next action. The first creature to run across must stop on the far side or fall prone.", "description": "The cobbler sells bruises by the dozen."},
                    {"id": "storm-rainwheel-reed", "name": "Rainwheel Reed", "type": "Whistle", "tags": ["weathercraft", "utility", "mechanism"], "effect": "Once per short rest, blow across the reed in rain. One unattended wheel up to cart size within Close range turns at walking speed in either direction for a minute. A creature can stop it by bracing it.", "description": "Millers pray for rain through pursed lips."},
                    {"id": "storm-button-of-stolen-thunder", "name": "Button of Stolen Thunder", "type": "Button", "tags": ["weathercraft", "stealth", "sound"], "effect": "Once per short rest, twist this button before you strike a surface in reach. The impact sounds at the next clap of thunder or after one minute, whichever comes first.", "description": "A cooper's neighbors paid for the first one."}
                ],
                [
                    {"catalog": "scroll", "ref": "arcana-chain-lightning"},
                    {"catalog": "adventurerConsumable", "ref": "Fulgurite Shard"},
                    {"catalog": "adventurerConsumable", "ref": "Arcticite Shard"},
                    {"catalog": "adventurerItem", "ref": "Airblade Charm"},
                    {"id": "storm-squall-shepherd-s-crook", "name": "Squall Shepherd's Crook", "type": "Crook", "tags": ["weathercraft", "control", "visibility"], "effect": "Once per short rest, spend 1 Hope and hook a bank of ordinary mist, smoke or dust within Close range. Drag a wagon-sized portion to another spot within Close range, where it disperses normally.", "description": "The bell on the handle is for lost clouds."},
                    {"id": "storm-copper-ram-s-horn", "name": "Copper Ram's Horn", "type": "Horn", "tags": ["weathercraft", "defense", "lightning"], "effect": "Once per short rest, mark 1 Stress when lightning would strike a willing ally within Close range. Move the strike to yourself and reduce its damage to you by one severity step. Other targets resolve it normally.", "description": "Its maker was the tallest thing on the moor."},
                    {"id": "storm-gutterwake-clogs", "name": "Gutterwake Clogs", "type": "Boots", "tags": ["weathercraft", "mobility", "rescue"], "effect": "Once per short rest, step into flowing rainwater and take one willing ally's hand. Ride the runoff together up to Far range downhill to a visible space along its course, then step out.", "description": "Even a cathedral has a back way down."},
                    {"id": "storm-cloudburst-stopper", "name": "Cloudburst Stopper", "type": "Stopper", "tags": ["weathercraft", "water", "extinguish"], "effect": "Once per rest, uncork this flask above a mundane fire within Melee range. A private downpour quenches up to a wagon-sized blaze immediately and leaves the ground sodden.", "description": "Shake it and the cork grumbles."}
                ],
                [
                    {"catalog": "scroll", "ref": "sage-tempest"},
                    {"catalog": "scroll", "ref": "arcana-falling-sky"},
                    {"id": "storm-abbey-of-the-still-eye", "name": "Abbey of the Still Eye", "type": "Bell", "tags": ["weathercraft", "defense", "shelter"], "effect": "Once per long rest, spend 2 Hope and ring the bell outdoors. Until you move or the scene ends, creatures within Very Close range of you ignore wind, hail and lightning originating outside that circle. Anything can walk inside.", "description": "Cast from six bells the same storm broke."},
                    {"id": "storm-thunderhead-s-second-anvil", "name": "Thunderhead's Second Anvil", "type": "Anvil", "tags": ["weathercraft", "offense", "positioning"], "effect": "Once per long rest, after thunder damage is dealt within Far range, mark 2 Stress and strike this palm-sized anvil. Choose another visible foe within Close range of the first target. It takes the same damage roll as magic damage, capped at Severe.", "description": "Every thunderclap has an apprentice."},
                    {"id": "storm-hail-king-s-ransom", "name": "Hail King's Ransom", "type": "Consumable", "tags": ["weathercraft", "control", "escape"], "effect": "Crack the ice crown and spend 1 Hope. Hail entombs one unattended wagon-sized object within Close range for a scene. Moving or using it requires first dealing Severe damage to its icy shell. Living creatures are pushed gently clear.", "description": "A king once paid winter to keep his gate shut."},
                    {"id": "storm-banner-of-the-uphill-rain", "name": "Banner of the Uphill Rain", "type": "Banner", "tags": ["weathercraft", "mobility", "terrain"], "effect": "Once per long rest, plant the banner in falling rain and spend 2 Hope. Until scene end, rain rises in a column beside it. Any creature entering the column can float up or down to a visible landing within Far range.", "description": "The pole has roots where its finial belongs."}
                ]
            ]
        },
        {
            "id": "spider",
            "name": "Spider Crate",
            "summary": "Silk rigging, trapdoor ambushes and venom debts",
            "color": "#bd99cf",
            "pools": [
                [
                    {"catalog": "scroll", "ref": "arcana-wall-walk"},
                    {"catalog": "adventurerItem", "ref": "Woven Net"},
                    {"catalog": "adventurerConsumable", "ref": "Grindletooth Venom"},
                    {"catalog": "adventurerConsumable", "ref": "Improved Grindletooth Venom"},
                    {"id": "spider-widow-s-tack", "name": "Widow's Tack", "type": "Peg", "tags": ["arachnology", "alarm", "scouting"], "effect": "Once per scene, stretch a hair of silk from this tack across a doorway in reach. Until removed or scene end, your thumbnail twitches the first time a creature breaks it.", "description": "It tickles eight times regardless of how many legs crossed."},
                    {"id": "spider-orbweaver-s-bobbin", "name": "Orbweaver's Bobbin", "type": "Bobbin", "tags": ["arachnology", "repair", "utility"], "effect": "Once per scene, wind the bobbin around a tear in cloth within reach. Spider silk holds a handspan of torn fabric closed until soaked in water.", "description": "The weaver accepts payment in flies."},
                    {"id": "spider-dew-eye-monocle", "name": "Dew-Eye Monocle", "type": "Lens", "tags": ["arachnology", "detection", "exploration"], "effect": "Breathe on the lens. For one minute threads, tripwires and webs within Very Close range bead with phantom dew visible through it. Use once per scene.", "description": "There is always a fly somewhere in the glass."},
                    {"id": "spider-trapdoor-saucer", "name": "Trapdoor Saucer", "type": "Dish", "tags": ["arachnology", "concealment", "cache"], "effect": "Once per scene, press this hairy dish over a fist-sized hollow in soil. Its lid mimics the surrounding earth until lifted or sunrise. Touch reveals the rim.", "description": "The lid prefers to be knocked on."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Bundle of Spiderlegs"},
                    {"catalog": "scroll", "ref": "sage-conjure-swarm"},
                    {"catalog": "adventurerItem", "ref": "Gecko Gloves"},
                    {"catalog": "scroll", "ref": "midnight-shadowbind"},
                    {"id": "spider-nursery-sling", "name": "Nursery Sling", "type": "Sling", "tags": ["arachnology", "rescue", "mobility"], "effect": "Once per short rest, wrap a willing or unconscious creature in reach with silk. For one scene you can tow them up a wall you can climb, leaving both hands free. Cutting the sling releases them.", "description": "A thousand tiny feet carry the load."},
                    {"id": "spider-spindle-of-the-dinner-bell", "name": "Spindle of the Dinner Bell", "type": "Spindle", "tags": ["arachnology", "lure", "tracking"], "effect": "Once per scene, touch a continuous web. Pluck the spindle to imitate struggling prey at one point on that web within Close range for one minute. Its owner feels that point vibrating.", "description": "The instructions are written in fly."},
                    {"id": "spider-molted-fang-sleeve", "name": "Molted Fang Sleeve", "type": "Sheath", "tags": ["arachnology", "poison", "protection"], "effect": "Once per short rest, slip the sleeve over a venomous fang or dart in reach. The sleeve draws off one dose into itself. The next needle you sheath in it before scene end delivers that venom on a hit and empties the sleeve.", "description": "The little jaw opens for supper."},
                    {"id": "spider-gossamer-ferry", "name": "Gossamer Ferry", "type": "Spool", "tags": ["arachnology", "utility", "transport"], "effect": "Once per short rest, aim the spool at a fixed point within Close range. A silk strand walks one hand-sized object from your palm to that point or back. It parts after the delivery.", "description": "Its knot has eight marching feet."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Dripfang Poison"},
                    {"catalog": "scroll", "ref": "sage-death-grip"},
                    {"catalog": "scroll", "ref": "sage-corrosive-projectile"},
                    {"id": "spider-eightfold-bridle", "name": "Eightfold Bridle", "type": "Bridle", "tags": ["arachnology", "mobility", "beast"], "effect": "Once per rest, spend 1 Hope to harness a willing giant spider within reach. For a scene its rider and one passenger stay seated even when it moves upside down. Dismounting is voluntary.", "description": "Saddlers argue over which end takes the reins."},
                    {"id": "spider-widow-s-escrow", "name": "Widow's Escrow", "type": "Brooch", "tags": ["arachnology", "stress", "poison"], "effect": "Once per short rest when poison would make you mark HP, mark 1 Stress and seal the poison in this brooch. Delay those HP until scene end. Before then, a healer in reach can neutralize the dose with a successful Knowledge roll against 14.", "description": "A dark bead blooms under the glass."},
                    {"id": "spider-flyloft-pulley", "name": "Flyloft Pulley", "type": "Pulley", "tags": ["arachnology", "control", "capture"], "effect": "Once per short rest after you hit a foe standing under a ceiling within Close range, spend 1 Hope instead of dealing damage. Silk hauls the foe a body length upward. It is Restrained until it or a creature in reach spends an action cutting the line.", "description": "Dinner keeps better off the floor."},
                    {"id": "spider-webwife-s-survey-frame", "name": "Webwife's Survey Frame", "type": "Frame", "tags": ["arachnology", "scouting", "terrain"], "effect": "Once per rest, press the frame against a webbed surface. For ten minutes its silk traces all passages within Far range connected to it by unbroken web. Breaks show as loose ends.", "description": "A map that must be fed."},
                    {"id": "spider-booklung-gorget", "name": "Booklung Gorget", "type": "Gorget", "tags": ["arachnology", "survival", "air"], "effect": "Once per short rest, fold the gorget shut as you enter smoke or water. A silver bubble holds one minute of clean air for you and one willing creature touching your face. Separation ends their supply.", "description": "Two faces stare back from the bubble."}
                ],
                [
                    {"id": "spider-loom-of-the-brood-matron", "name": "Loom of the Brood Matron", "type": "Loom", "tags": ["arachnology", "defense", "interception"], "effect": "Once per long rest, spend 2 Hope and stretch silk across an opening within reach up to Close range wide. Until scene end it catches the first three nonmagical projectiles crossing from either direction, then falls in ribbons.", "description": "Each catch earns a bright glass fly."},
                    {"id": "spider-eighth-door-mantle", "name": "Eighth Door Mantle", "type": "Mantle", "tags": ["arachnology", "mobility", "ambush"], "effect": "Once per long rest, mark 2 Stress and crouch on bare earth. Emerge immediately from a loose patch of earth you can see within Far range. A silk trapdoor remains at each end until your next action, allowing one other creature to follow.", "description": "Seven doors are for guests."},
                    {"id": "spider-cocoon-of-the-pale-instar", "name": "Cocoon of the Pale Instar", "type": "Consumable", "tags": ["arachnology", "healing", "rescue"], "effect": "Wind the cocoon around a willing or unconscious living ally in reach and spend 2 Hope. If the cocoon remains intact for a minute, the ally clears 2 HP and emerges. Any damage to the cocoon ends the effect early without healing.", "description": "Someone has embroidered room to grow."},
                    {"id": "spider-ballooner-s-diadem", "name": "Ballooner's Diadem", "type": "Diadem", "tags": ["arachnology", "mobility", "group"], "effect": "Once per long rest in open air, loose the silk crown and spend 1 Hope. Up to four willing creatures within Very Close range drift together to a visible spot downwind within Far range, clearing gaps but unable to steer across the wind.", "description": "Each traveler trails a shimmering thread."},
                    {"id": "spider-mother-s-last-egg", "name": "Mother's Last Egg", "type": "Consumable", "tags": ["arachnology", "control", "terrain"], "effect": "Crack the egg on a surface in reach. For one scene a brood spins gauze over every open doorway within Close range. Each curtain holds the first creature to touch it Restrained until it uses an action to tear free, destroying that curtain.", "description": "The hatchlings work from a floor plan."},
                    {"id": "spider-sovereign-of-the-listening-web", "name": "Sovereign of the Listening Web", "type": "Ring", "tags": ["arachnology", "perception", "communication"], "effect": "Once per long rest, spend 2 Hope and touch a web. For one hour you can hear and speak through any point on the same unbroken web within Far range, one point at a time. You feel each creature touching it as a separate pulse.", "description": "One throne for every intersection."}
                ]
            ]
        },
        {
            "id": "pilgrim",
            "name": "Pilgrim Crate",
            "summary": "Roadside shrines, burdens shared and vows kept on foot",
            "color": "#ddbc86",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Premium Bedroll"},
                    {"catalog": "adventurerConsumable", "ref": "Warding Candle"},
                    {"catalog": "ability", "ref": "splendor-reassurance"},
                    {"catalog": "ability", "ref": "grace-inspirational-words"},
                    {"catalog": "scroll", "ref": "splendor-mending-touch"},
                    {"id": "pilgrim-scallop-of-the-last-well", "name": "Scallop of the Last Well", "type": "Shell", "tags": ["wayfaring", "water", "exploration"], "effect": "Once per scene, dip this shell into standing water. Its ridges turn green if the water would sicken an ordinary traveler who drank it, white otherwise.", "description": "Pilgrims count the green ridges before filling a skin."},
                    {"id": "pilgrim-beggar-s-hemweight", "name": "Beggar's Hemweight", "type": "Weight", "tags": ["wayfaring", "shelter", "utility"], "effect": "Once per scene, pin your cloak to bare ground with this weight. For an hour it stands as a windbreak long enough for two people to sleep behind. Removing it folds the cloak.", "description": "The pewter saint is wearing three coats."},
                    {"id": "pilgrim-roadside-votive", "name": "Roadside Votive", "type": "Consumable", "tags": ["wayfaring", "navigation", "signal"], "effect": "Light the wick and name a willing companion present. For one hour that companion sees its flame through mundane fog or darkness within Far range, as long as no solid barrier intervenes.", "description": "A tired foot sees farther than a fresh eye."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Traveler's Bell"},
                    {"catalog": "adventurerItem", "ref": "Reliquary of the Sightless Saint"},
                    {"catalog": "adventurerConsumable", "ref": "Instant Camp"},
                    {"catalog": "scroll", "ref": "splendor-healing-hands"},
                    {"catalog": "ability", "ref": "valor-lean-on-me"},
                    {"id": "pilgrim-crutch-of-the-third-mile", "name": "Crutch of the Third Mile", "type": "Crutch", "tags": ["wayfaring", "mobility", "support"], "effect": "Once per short rest, lend the crutch to a willing injured creature in reach. For a scene they walk at normal speed despite an injured leg. Running ends the blessing.", "description": "Its previous owners wore finger grooves all down the shaft."},
                    {"id": "pilgrim-almsbox-with-two-mouths", "name": "Almsbox With Two Mouths", "type": "Reliquary", "tags": ["wayfaring", "support", "hope"], "effect": "Once per rest, give away your last ration to a hungry stranger. Open the other mouth and take a copper wafer. One ally who eats it before dawn gains 1 Hope.", "description": "One mouth smiles only after the other has eaten."},
                    {"id": "pilgrim-kneeler-s-blue-tile", "name": "Kneeler's Blue Tile", "type": "Tile", "tags": ["wayfaring", "defense", "stability"], "effect": "Once per scene, lay the tile on a moving surface and kneel on it. Until you stand or the scene ends, you cannot slide off that surface even if it overturns.", "description": "The saint on the tile has decidedly practical knees."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Hopekeeper Locket"},
                    {"catalog": "scroll", "ref": "grace-share-the-burden"},
                    {"catalog": "scroll", "ref": "splendor-zone-of-protection"},
                    {"catalog": "scroll", "ref": "splendor-restoration"},
                    {"catalog": "adventurerConsumable", "ref": "Hopehold Flare"},
                    {"id": "pilgrim-milestone-of-the-carried-name", "name": "Milestone of the Carried Name", "type": "Stone", "tags": ["wayfaring", "rescue", "tracking"], "effect": "Once per rest, exchange names with a willing traveling companion in reach. Until your next rest the stone warms whenever that companion marks their last Stress and points toward them for one minute.", "description": "Names flake off when the travelers meet again."},
                    {"id": "pilgrim-mercy-at-the-ford", "name": "Mercy at the Ford", "type": "Staff", "tags": ["wayfaring", "mobility", "support"], "effect": "Once per short rest, spend 1 Hope and plant the staff in moving water. Until you let go or a minute passes, a Close stretch downstream becomes shallow enough to wade. The rest of the stream keeps its course.", "description": "Its ferrule is carved from a ferryman's unpaid oar."},
                    {"id": "pilgrim-vow-of-the-empty-sandal", "name": "Vow of the Empty Sandal", "type": "Sandal", "tags": ["wayfaring", "recovery", "stress"], "effect": "Once per rest, give the sandal to a willing ally in reach and travel barefoot for a scene. If you both reach a place of shelter on foot that scene, each clears 2 Stress. Putting on shoes ends the vow.", "description": "The sole only fits the person who receives it."}
                ],
                [
                    {"catalog": "scroll", "ref": "codex-safe-haven"},
                    {"catalog": "scroll", "ref": "splendor-resurrection"},
                    {"catalog": "adventurerItem", "ref": "Communion Relic"},
                    {"catalog": "adventurerItem", "ref": "Ring of Unbreakable Resolve"},
                    {"id": "pilgrim-shrine-on-a-donkey-s-back", "name": "Shrine on a Donkey's Back", "type": "Reliquary", "tags": ["wayfaring", "shelter", "recovery"], "effect": "Once per long rest, spend 2 Hope and unpack the shrine beside a road. Up to four willing travelers who spend ten uninterrupted minutes tending another traveler's feet here each clear 1 HP. The shrine then folds itself away.", "description": "A tiny donkey inside stamps when anyone rushes."},
                    {"id": "pilgrim-last-pilgrim-s-indulgence", "name": "Last Pilgrim's Indulgence", "type": "Consumable", "tags": ["wayfaring", "rescue", "death"], "effect": "Break the seal when a willing ally within Close range would make a death move. Spend 2 Hope. They stand with 1 HP unmarked instead and must name a shrine. Until they visit it they cannot benefit from another indulgence.", "description": "The space for the destination is larger than the one for the sin."}
                ]
            ]
        },
        {
            "id": "huntsman",
            "name": "Huntsman Crate",
            "summary": "The quarry's trail, the beaters' line and the right to call off the hunt",
            "color": "#a6bf85",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Charging Quiver"},
                    {"catalog": "adventurerItem", "ref": "Piercing Arrows"},
                    {"catalog": "ability", "ref": "sage-gifted-tracker"},
                    {"catalog": "adventurerItem", "ref": "Hollowbark Horn"},
                    {"catalog": "adventurerItem", "ref": "Elven Spyglass"},
                    {"catalog": "adventurerItem", "ref": "Woven Net"},
                    {"id": "huntsman-split-hoof-measure", "name": "Split-Hoof Measure", "type": "Calipers", "tags": ["venery", "tracking", "scouting"], "effect": "Once per scene, fit the calipers to an animal track. For one hour they click softly when placed over a track made by that same individual, even among a herd.", "description": "An old poacher filed off the duke's crest."},
                    {"id": "huntsman-quarry-s-courtesy", "name": "Quarry's Courtesy", "type": "Consumable", "tags": ["venery", "stealth", "scent"], "effect": "Break this pellet on your boot before approaching a wild animal. For one minute it smells only its own species on you. Sight and sound still give you away.", "description": "The fox on the wrapper is holding its nose."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Whisperstep Anklet"},
                    {"catalog": "adventurerItem", "ref": "Kingfisher's Net"},
                    {"catalog": "ability", "ref": "midnight-stealth-expertise"},
                    {"catalog": "ability", "ref": "sage-natures-tongue"},
                    {"catalog": "scroll", "ref": "sage-natural-familiar"},
                    {"id": "huntsman-beater-s-red-rag", "name": "Beater's Red Rag", "type": "Pennant", "tags": ["venery", "communication", "coordination"], "effect": "Once per scene, knot the rag to a branch. For ten minutes up to three willing allies who touched it can feel the direction of that branch whenever they close their eyes.", "description": "No one gets sent home for losing the line twice."},
                    {"id": "huntsman-houndwife-s-spur", "name": "Houndwife's Spur", "type": "Spur", "tags": ["venery", "tracking", "beast"], "effect": "Once per short rest, let a willing hound smell a quarry's track. For ten minutes you taste copper when the hound loses that scent, however far apart you are on this floor.", "description": "The dog gets a biscuit. You get pennies."},
                    {"id": "huntsman-blunt-of-the-velvet-hart", "name": "Blunt of the Velvet Hart", "type": "Arrowhead", "tags": ["venery", "capture", "mercy"], "effect": "Once per short rest, fit this velvet point before a ranged attack against a beast. On a hit deal no damage. The beast's antlers, horns or paws snag gently on nearby ground cover until it spends an action freeing itself.", "description": "Fawns use the velvet to line their beds."}
                ],
                [
                    {"catalog": "ability", "ref": "sage-forager"},
                    {"catalog": "ability", "ref": "bone-know-thy-enemy"},
                    {"catalog": "adventurerItem", "ref": "Wildrider's Saddle"},
                    {"catalog": "adventurerConsumable", "ref": "Potion of Vigilance"},
                    {"catalog": "adventurerConsumable", "ref": "Ogre Musk"},
                    {"id": "huntsman-blind-of-the-patient-aunt", "name": "Blind of the Patient Aunt", "type": "Cloak", "tags": ["venery", "concealment", "ambush"], "effect": "Once per short rest, spend 1 Hope and settle beside a tree with one willing ally. Your outlines match its bark until either of you moves, attacks or scene end. Noise and scent remain.", "description": "Patience runs on the mother's side."},
                    {"id": "huntsman-huntsman-s-borrowed-nose", "name": "Huntsman's Borrowed Nose", "type": "Whistle", "tags": ["venery", "tracking", "perception"], "effect": "Once per rest, mark 1 Stress and blow this silent whistle over a fresh kill. For ten minutes, you can smell its predator's trail through running water and over bare rock, up to Far range from the carcass.", "description": "The scent of supper stays with you all afternoon."},
                    {"id": "huntsman-fork-of-the-beaters-feast", "name": "Fork of the Beaters' Feast", "type": "Fork", "tags": ["venery", "recovery", "teamwork"], "effect": "Once per rest, share a meal of game your party tracked and brought down this day. Up to three participants who name another person's contribution clear 1 Stress each when the pot is empty.", "description": "The longest tine points to the quietest guest."}
                ],
                [
                    {"catalog": "ability", "ref": "midnight-shadowhunter"},
                    {"catalog": "ability", "ref": "bone-wrangle"},
                    {"catalog": "ability", "ref": "sage-fane-of-the-wilds"},
                    {"id": "huntsman-hind-of-the-white-pennant", "name": "Hind of the White Pennant", "type": "Pennant", "tags": ["venery", "lure", "rescue"], "effect": "Once per long rest, spend 2 Hope and raise the pennant as a beast pursues a creature within Far range. A white hind takes the quarry's scent and races away. The beast follows it until harmed or for one minute, whichever comes first.", "description": "The hind has survived every season."},
                    {"id": "huntsman-horn-of-the-unblooded-hunt", "name": "Horn of the Unblooded Hunt", "type": "Horn", "tags": ["venery", "control", "truce"], "effect": "Once per long rest, mark 2 Stress and sound the horn after a beast within Close range marks HP. Until your next action, attacks against that beast and attacks it makes deal no damage. Movement and rescue actions resolve normally.", "description": "The old king hated this call. His hounds adored it."},
                    {"id": "huntsman-keeper-of-the-king-s-glade", "name": "Keeper of the King's Glade", "type": "Badge", "tags": ["venery", "tracking", "terrain"], "effect": "Once per long rest, spend 2 Hope and mark one animal track within reach. Until dawn, whenever its maker crosses a natural boundary within Far range of you, the badge names the boundary and which way it crossed.", "description": "CREEK, it says on one side. FENCE, it mutters on the other."}
                ]
            ]
        },
        {
            "id": "gambler",
            "name": "Gambler Crate",
            "summary": "Tavern dice, crooked stakes and windfalls that come due",
            "color": "#d8a594",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Loaded Dice"},
                    {"catalog": "ability", "ref": "grace-deft-deceiver"},
                    {"catalog": "adventurerConsumable", "ref": "Unstable Arcane Shard"},
                    {"id": "gambler-stakekeeper-s-saucer", "name": "Stakekeeper's Saucer", "type": "Saucer", "tags": ["wagering", "social", "security"], "effect": "Once per scene, set two willing players' stakes on the saucer and name the game. Until they agree on the winner or one minute passes, the saucer rattles loudly if either stake is moved.", "description": "It once woke an inn over a pickled egg."},
                    {"id": "gambler-cup-of-the-silent-throw", "name": "Cup of the Silent Throw", "type": "Cup", "tags": ["wagering", "stealth", "gaming"], "effect": "Once per scene, shake up to six ordinary dice under this cup. Only creatures touching the same table hear the roll. The dice keep their results when revealed.", "description": "The felt inside is stitched from a cat's favorite chair."},
                    {"id": "gambler-loser-s-bread", "name": "Loser's Bread", "type": "Consumable", "tags": ["wagering", "survival", "social"], "effect": "After you lose a fair game with a real stake, break the crust. It becomes one full meal for the winner and one for you. The portions go stale in ten minutes.", "description": "The house butter costs extra."},
                    {"id": "gambler-false-bottom-farthing", "name": "False Bottom Farthing", "type": "Coin", "tags": ["wagering", "detection", "gaming"], "effect": "Once per scene, spin this farthing on a gaming surface. It balances upright if there is a concealed compartment directly beneath it, then falls flat after ten seconds.", "description": "Its edge is worn smoother than either face."},
                    {"id": "gambler-pipwright-s-ivory-file", "name": "Pipwright's Ivory File", "type": "File", "tags": ["wagering", "utility", "identification"], "effect": "Once per scene, touch the file to an ordinary die. For a minute its pips glow red if it is weighted and blue if it is fair. The file cannot predict the next throw.", "description": "The guild forbids filing teeth with it."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Cheater's Coin"},
                    {"catalog": "ability", "ref": "blade-reckless"},
                    {"catalog": "ability", "ref": "grace-troublemaker"},
                    {"id": "gambler-purse-of-exact-change", "name": "Purse of Exact Change", "type": "Purse", "tags": ["wagering", "social", "utility"], "effect": "Once per scene before a wager, put in up to ten ordinary coins of equal value. Until scene end, you may draw the same total value in smaller local denominations. Any still inside revert when the purse closes.", "description": "It charges interest in lint."},
                    {"id": "gambler-cutpurse-s-cut-card", "name": "Cutpurse's Cut Card", "type": "Card", "tags": ["wagering", "detection", "security"], "effect": "Once per short rest, slide the card into a shuffled deck in reach. Until the next deal ends, it pricks your thumb if anyone removes a card except from the top.", "description": "The previous owner had nine good fingers."},
                    {"id": "gambler-rabbit-s-third-foot", "name": "Rabbit's Third Foot", "type": "Charm", "tags": ["wagering", "mobility", "risk"], "effect": "Once per short rest, before crossing a visible gap within Very Close range, call odd or even and roll a d6. Correct, you land upright across it. Wrong, you remain on your side and mark 1 Stress.", "description": "Two feet were never quite enough."},
                    {"id": "gambler-boxman-s-chalk", "name": "Boxman's Chalk", "type": "Chalk", "tags": ["wagering", "support", "hope"], "effect": "Once per rest, lend 1 Hope to a willing ally in reach before their action roll by chalking a tally on their sleeve. Spend 1 Hope and they gain 1 Hope. If their roll is a critical success, you also gain 1 Hope.", "description": "Debts of kindness are recorded on the cuff."},
                    {"id": "gambler-bone-orchard-ante", "name": "Bone Orchard Ante", "type": "Consumable", "tags": ["wagering", "risk", "control"], "effect": "Bury this die in loose ground in reach and call high or low. Roll a d6. On a correct call (4–6 high), ankle bones snag the next creature to cross the spot this scene, ending its movement. Otherwise the bones snag your own ankle until your next action.", "description": "The crop is seldom what was sown."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Midas Flask"},
                    {"catalog": "adventurerConsumable", "ref": "Staff of Reversal"},
                    {"id": "gambler-pot-of-the-split-stake", "name": "Pot of the Split Stake", "type": "Pot", "tags": ["wagering", "defense", "risk"], "effect": "Once per short rest, touch a willing ally in reach and spend 1 Hope before either is hit. On the next hit to either this scene, you may split the HP it would mark between the two of you as you choose. Both must take at least 1 or the hit resolves normally.", "description": "Two handles. One crack straight down the middle."},
                    {"id": "gambler-dealer-s-spare-sleeve", "name": "Dealer's Spare Sleeve", "type": "Sleeve", "tags": ["wagering", "utility", "concealment"], "effect": "Once per short rest, mark 1 Stress and pass two palm-sized objects between your hands. Each appears to be the other until one is used or the scene ends. Weight and function stay true.", "description": "The tailor demands payment in advance."},
                    {"id": "gambler-red-queen-s-marker", "name": "Red Queen's Marker", "type": "Token", "tags": ["wagering", "risk", "offense"], "effect": "Once per short rest before your attack, predict the exact number of HP it will make one foe mark. If correct and at least 1 HP is marked, the foe also marks 2 Stress. Otherwise you mark 1 Stress.", "description": "Her Majesty hates vague estimates."},
                    {"id": "gambler-cup-of-the-last-caller", "name": "Cup of the Last Caller", "type": "Cup", "tags": ["wagering", "support", "reroll"], "effect": "Once per rest, before a willing ally within Close range rolls a damage die, stake 1 Hope. They may reroll that one die after seeing it and must keep the second result. If both faces match, recover the stake.", "description": "A double makes the bottom ring like silver."},
                    {"id": "gambler-pouch-of-borrowed-luck", "name": "Pouch of Borrowed Luck", "type": "Pouch", "tags": ["wagering", "stress", "recovery"], "effect": "Once per short rest, draw one of three ghost counters and roll a d6. On 1–2 mark 1 Stress, on 3–4 clear 1 Stress, on 5–6 give one willing ally in reach a counter that clears 2 Stress when crushed before scene end.", "description": "Only the green counter likes to travel."},
                    {"id": "gambler-house-mouse-dividend", "name": "House Mouse Dividend", "type": "Charm", "tags": ["wagering", "reconnaissance", "risk"], "effect": "Once per rest, stake a coin in a mouse hole in reach and name an adjoining room. If the mouse can reach it, it returns in one minute and scratches the number of creatures inside into the coin. Otherwise it keeps your stake.", "description": "The whiskers are a shareholder's privilege."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Gambler's Fallacy"},
                    {"id": "gambler-the-empty-seat-s-share", "name": "The Empty Seat's Share", "type": "Chair", "tags": ["wagering", "support", "risk"], "effect": "Once per long rest, spend 2 Hope and name a willing ally within Close range before they take an action roll. On a success, they may take an immediate movement to a visible safe spot within Close range. On failure, you switch places with them if both spaces fit you.", "description": "The house always seats the patron nearest the door."},
                    {"id": "gambler-last-copper-covenant", "name": "Last Copper Covenant", "type": "Coin", "tags": ["wagering", "rescue", "risk"], "effect": "Once per long rest, when an ally within Close range would mark their last HP, flip this coin and spend 2 Hope. Heads, they keep 1 HP unmarked. Tails, they keep 1 HP unmarked and you mark 2 HP. Resolve any resulting death move normally.", "description": "Both faces show the same patron at different ages."},
                    {"id": "gambler-siege-of-ninepins", "name": "Siege of Ninepins", "type": "Skittles", "tags": ["wagering", "control", "positioning"], "effect": "Once per long rest, spend 2 Hope and roll the wooden ball toward up to three visible foes standing within Very Close range of one another within Close range of you. Each must choose to fall prone or mark 2 Stress and remain standing.", "description": "The ninth pin always looks a little like the duke."},
                    {"id": "gambler-doubleblind-escutcheon", "name": "Doubleblind Escutcheon", "type": "Shield charm", "tags": ["wagering", "defense", "risk"], "effect": "Once per long rest before a foe within Close range deals damage to you, name physical or magic and mark 1 Stress. If the incoming damage matches, ignore that hit. Otherwise take the hit and lose 1 Hope if you have any.", "description": "The reverse bears the arms of an exceptionally poor knight."},
                    {"id": "gambler-jackpot-of-the-beggar-king", "name": "Jackpot of the Beggar King", "type": "Consumable", "tags": ["wagering", "terrain", "escape"], "effect": "Break the clay king on the floor in reach. A Close stretch of floor floods knee-deep with rolling copper. For one minute every creature there must either crawl or mark 1 Stress each time it moves. The coins turn to dust when removed.", "description": "The first handful always looks like a fortune."}
                ]
            ]
        }
    ]
};
const crateCatalogs = {
    ability: new Map(rewardAbilityCatalog.map(reward => [reward.id, { ...reward, rewardType: 'ability' }])),
    scroll: new Map(arcaneSpells.map(reward => [reward.id, { ...reward, rewardType: 'spell' }])),
    adventurerItem: new Map(adventurerItems.filter(reward => reward.c === 4).map(reward => [reward.name, reward])),
    adventurerConsumable: new Map(adventurerItems.filter(reward => reward.c === 5).map(reward => [reward.name, reward])),
    zergit: new Map(zergitLoot.map(reward => [reward.id, reward]))
};
const themedCrates = new Map(themedCrateData.crates.map(crate => {
    const pools = crate.pools.map((pool, index) => pool.map(reward => {
        if (reward.catalog) {
            const entry = crateCatalogs[reward.catalog].get(reward.ref);
            if (!entry) throw new Error('Missing crate reward: ' + reward.ref);
            return entry;
        }
        return { ...reward, tier: index + 1, c: reward.type === 'Consumable' ? 9 : 8,
            homebrew: true, crateSource: crate.name };
    }));
    return [crate.id, { ...crate, pools }];
}));
const themedCrateItems = [...themedCrates.values()].flatMap(crate => crate.pools.flat())
    .filter(reward => reward.crateSource);
function drawThemedReward(crate, odds, won) {
    const remaining = crate.pools.map(pool => pool.filter(reward => !won.includes(reward)));
    const eligible = odds.map((chance, index) => remaining[index].length ? chance : 0);
    const pool = remaining[weightedIndex(eligible)];
    return pool[roll(pool.length) - 1];
}
function themedRewardCard(reward) {
    if (!reward.crateSource) return spReward(reward);
    const card = arcaneReward(reward);
    card.querySelector('.muted').textContent = [
        lootRanks[reward.tier - 1], reward.type, reward.crateSource
    ].join(' • ');
    const flavor = document.createElement('p');
    flavor.className = 'muted';
    flavor.textContent = reward.description;
    card.append(flavor);
    return card;
}
function renderThemedPools(crate) {
    const root = $('pool');
    root.replaceChildren();
    crate.pools.forEach((pool, index) => {
        const group = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = lootRanks[index] + ' — ' + pool.length + ' rewards';
        const contents = document.createElement('ol');
        for (const reward of pool) {
            const row = document.createElement('li');
            row.textContent = reward.name + (reward.rewardType === 'ability' ? ' (Ability Card)'
                : reward.rewardType === 'spell' ? ' (Spell Scroll)' : '');
            contents.append(row);
        }
        group.append(summary, contents);
        root.append(group);
    });
    $('pooltitle').textContent = 'Browse ' + crate.name + ' rewards';
}
function buildThemedPicker() {
    const heading = document.createElement('div');
    heading.className = 'picker-label rarity-heading';
    const title = document.createElement('h3');
    title.textContent = 'Themed crates';
    heading.append(title);
    const group = document.createElement('div');
    group.className = 'box-categories specialized-categories';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', title.textContent);
    for (const crate of themedCrates.values()) {
        const button = document.createElement('button');
        button.type = 'button';
        button.id = crate.id + 'Type';
        button.className = 'category-card';
        button.style.setProperty('--category', crate.color);
        button.innerHTML = '<span aria-hidden="true">⬡</span><span><strong></strong><small></small></span><span class="category-check" aria-hidden="true">✓</span>';
        button.querySelector('strong').textContent = crate.name;
        button.querySelector('small').textContent = crate.summary;
        button.addEventListener('click', () => chooseType(crate.id));
        group.append(button);
    }
    document.querySelector('.specialized-categories').after(heading, group);
}

let kind = "Weapon";
const activeCrate = () => themedCrates.get(kind);
const activePools = () => kind === "Adventurer" ? adventurerPools : kind === "Armor" ? armorPools : pools;
const boxes = [
    ['Bronze', '#c58e60', 1, 1, [95, 5, 0, 0]],
    ['Silver', '#b8c4d3', 1, 2, [65, 30, 5, 0]],
    ['Gold', '#e4be55', 1, 3, [20, 65, 14, 1]],
    ['Platinum', '#77c4ed', 2, 3, [0, 30, 60, 10]],
    ['Legendary', '#c49aff', 2, 4, [0, 0, 25, 75]]
];
const bossRarities = bossBoxData.tiers.map((tier, index) => {
    return [tier.name, boxes[index][1], 1, bossBoxData.rewardCountOdds.length, []];
});
const adventurerQty = [[1, 2], [2, 3], [2, 4], [3, 5], [4, 6]], adventurerOdds = [[98, 2, 0, 0], [85, 14, 1, 0], [60, 34, 5.5, 0.5], [35, 45, 18, 2], [10, 30, 45, 15]], reusableOdds = [30, 40, 50, 65, 80], lootRanks = ['Common', 'Uncommon', 'Rare', 'Legendary'];
const themedRarities = boxes.map(([name, color]) =>
    [name, color, 1, themedCrateData.rewardCountOdds.length, themedCrateData.rarityOdds[name]]);
const activeBox = (i) => activeCrate() ? themedRarities[i] : kind === 'Boss' ? bossRarities[i] : isSpecialized() && specializedBoxes.get(kind).resourceGroups ? [boxes[i][0],boxes[i][1],i+1,i+2,adventurerOdds[i]] : isSpecialized() ? [boxes[i][0],boxes[i][1],1,1,specializedOdds(i,specializedBoxes.get(kind))] : kind === 'Ability' ? [boxes[i][0], boxes[i][1], 1, 1, abilityLevelOdds[i]] : kind === 'Adventurer' ? [boxes[i][0], boxes[i][1], ...adventurerQty[i], adventurerOdds[i]] : boxes[i];
const tierLabel = w => w.c >= 4 ? lootRanks[w.tier - 1] : 'Tier ' + w.tier;
const boxLabel = () => activeCrate()?.name || (kind === 'Adventurer' ? 'Adventurer’s' : kind) + ' Box';
const types = ['Physical primary', 'Magical primary', 'Secondary', 'Armor', 'Reusable item', 'Consumable'], colors = ['#aab5c2', '#71c998', '#79aaff', '#c49aff'];
const $ = id => document.getElementById(id);
let selected = 2, last = '', history = [];
try {
    history = JSON.parse(localStorage.getItem('zergit-loot-v1') || '[]');
    if (!Array.isArray(history))
        history = [];
}
catch { }
function save() {
    try {
        localStorage.setItem('zergit-loot-v1', JSON.stringify(history));
    }
    catch { }
}
function showHistory() {
    $('history').replaceChildren();
    if (!history.length)
        $('history').textContent = 'No boxes opened yet.';
    history.forEach(h => {
        let p = document.createElement('p');
        p.textContent = h;
        $('history').append(p);
    });
}
function choose(i) {
    selected = i;
    let [n, col, min, max, p] = activeBox(i);
    $('hero').style.setProperty('--accent', col);
    $('boxname').textContent = n + ' ' + boxLabel();
    $('playerQuantity').textContent = (min === max ? min : min + '–' + max) + ' reward(s)';
    $('odds').textContent = (min === max ? min : min + '–' + max) + ' reward(s) • ' + (isSpecialized() && specializedBoxes.get(kind).resourceGroups ? resourceOdds(i,specializedBoxes.get(kind)).map((v,j)=>specializedBoxes.get(kind).resourceGroups[j].label+': '+spPercent(v)).join(' / ') : isSpecialized() ? spCategoryOdds(i,specializedBoxes.get(kind)).map((v,j)=>spCategoryLabels[j]+': '+spPercent(v)).join(' / ') : kind === 'Ability' ? p.map((v,j)=>v ? 'L'+(j+1)+': '+v+'%' : '').filter(Boolean).join(' / ') : kind === 'Arcane' ? arcaneMix[i].map((v, j) => v ? arcaneCategories[j] + ': ' + v + '%' : '').filter(Boolean).join(' / ') : p.map((v, j) => v ? 'T' + (j + 1) + ': ' + v + '%' : '').filter(Boolean).join(' / ') + (kind === 'Adventurer' ? ' • ' + reusableOdds[i] + '% reusable / ' + (100 - reusableOdds[i]) + '% consumable' : ''));
    if (kind === 'Boss') $('odds').textContent = '1–3 rewards · ' + bossSummary(bossBoxData.tiers[i]) + ' · Guaranteed boss exclusive';
    if (activeCrate()) {
        const odds = p.flatMap((chance, index) => chance ? [lootRanks[index] + ' ' + chance + '%'] : []);
        $('odds').textContent = min + '–' + max + ' rewards · ' + odds.join(' / ');
    }
    [...$('choices').children].forEach((b, j) => {
        b.classList.toggle('active', j === i);
        b.setAttribute('aria-pressed', j === i);
    });
    $('open').textContent = 'OPEN ' + boxLabel().toUpperCase();
    $('results').hidden = true;
}
boxes.forEach(([n, col], i) => {
    let b = document.createElement('button');
    b.textContent = n;
    b.style.setProperty('--accent', col);
    b.style.color = col;
    b.onclick = () => choose(i);
    $('choices').append(b);
});
function renderRules() {
    if (kind === 'Boss') {
        $('rules').parentElement.hidden = true;
        for (const id of ['abilityRules','arcaneRules','adventurerRules','mixTable']) $(id).hidden = true;
        const root = $('specializedRules');
        root.hidden = false;
        root.replaceChildren();
        const quantity = document.createElement('p');
        quantity.textContent = bossBoxData.rewardCountOdds.map((chance, index) =>
            (index + 1) + (index === 0 ? ' reward ' : ' rewards ') + chance + '%'
        ).join(' · ');
        root.append(quantity);
        for (const tier of bossBoxData.tiers) {
            const row = document.createElement('p');
            row.textContent = tier.name + ' — ' + bossSummary(tier);
            root.append(row);
        }
        root.append('Draw a main reward first, then a bonus and another main reward if the box has extra slots. Roll quality independently for each slot. Each item in its table is equally likely. Reroll duplicates within the same box.')
        const equipment = document.createElement('p');
        equipment.textContent = bossBoxData.equipmentRule;
        root.append(equipment);;
        return;
    }
    const crate = activeCrate();
    $('rules').parentElement.hidden = kind === 'Ability' || isSpecialized();
    $('specializedRules').hidden = !isSpecialized() && !crate;
    if(isSpecialized()){ $('abilityRules').hidden=true; $('arcaneRules').hidden=true; $('adventurerRules').hidden=true; $('mixTable').hidden=true; renderSpecializedRules(); return; }
    if (crate) {
        const count = themedCrateData.rewardCountOdds.map((chance, index) => (index + 1) + ' reward(s) ' + chance + '%').join(' · ');
        $('specializedRules').textContent = count + '. Roll a rarity, then draw uniformly from its remaining rewards. Redistribute the odds if a rarity runs out. Learn cards and scrolls in their usual tabs and track original items at the table.';
    }
    $('abilityRules').hidden = kind !== 'Ability';
    if(kind === 'Ability'){
        $('arcaneRules').hidden=true;
        $('adventurerRules').hidden=true;
        $('mixTable').hidden=true;
        renderAbilityRules();
        return;
    }
    renderArcaneRules();
    $('rules').replaceChildren();
    const header = $('rules').parentElement.querySelector('thead tr');
    [...header.children].forEach((th, i) => {
        if (i >= 2)
            th.textContent = kind === 'Arcane' || kind === 'Adventurer' || crate ? lootRanks[i - 2] : 'T' + (i - 1);
    });
    if (kind === 'Arcane')
        header.children[0].textContent = 'Item rarity';
    else
        header.children[0].textContent = 'Box';
    boxes.forEach((_, i) => {
        let [n, col, min, max, p] = activeBox(i);
        let tr = document.createElement('tr');
        [n, min === max ? min : min + '–' + max, ...p.map(v => v + '%')].forEach(v => {
            let td = document.createElement('td');
            td.textContent = v;
            tr.append(td);
        });
        $('rules').append(tr);
    });
    let show = kind === 'Adventurer';
    $('adventurerRules').hidden = !show;
    $('mixTable').hidden = !show;
    $('mixTable').replaceChildren();
    if (show) {
        let table = document.createElement('table');
        [['Box', 'Reusable', 'Consumable'], ...boxes.map((b, i) => [b[0], reusableOdds[i] + '%', (100 - reusableOdds[i]) + '%'])].forEach((row, i) => {
            let tr = document.createElement('tr');
            row.forEach(v => {
                let cell = document.createElement(i ? 'td' : 'th');
                cell.textContent = v;
                tr.append(cell);
            });
            table.append(tr);
        });
        $('mixTable').append(table);
    }
}
function roll(n) {
    return Math.floor(Math.random() * n) + 1;
}
function url(w) {
    if (w.c >= 4)
        return 'https://daggerheartsrd.com/rules/' + (w.c === 4 ? 'loot' : 'consumables') + '/';
    if (w.c === 3)
        return 'https://daggerheartsrd.com/rules/armor-tables/';
    return 'https://daggerheartsrd.com/rules/' + (w.c === 2 ? 'secondary' : 'primary') + '-weapon-tables/';
}
$('open').onclick = () => {
    const [n, col, min, max, p] = activeBox(selected);
    const crate = activeCrate();
    const countOdds = crate ? themedCrateData.rewardCountOdds : kind === 'Boss' ? bossBoxData.rewardCountOdds : null;
    let count = countOdds ? weightedIndex(countOdds) + 1 : min + roll(max - min + 1) - 1;
    const won = [];
    for (let i = 0; i < count; i++) {
        if (kind === 'Boss') { won.push(drawBossReward(bossBoxData.tiers[selected], won)); continue; }
        if (crate) { won.push(drawThemedReward(crate, p, won)); continue; }
        if (isSpecialized()) { const reward=specializedDraw(selected,won);if(!reward)break;won.push(reward); continue; }
        if (kind === 'Ability') { won.push(abilityDraw(selected, won)); continue; }
        if (kind === 'Arcane') {
            won.push(arcaneDraw(selected, won));
            continue;
        }
        let scale = kind === 'Adventurer' ? 10 : 1, r = roll(100 * scale), sum = 0, t = p.findIndex(v => (sum += v * scale) >= r), category = kind === 'Adventurer' ? (roll(100) <= reusableOdds[selected] ? 4 : 5) : null, avail = activePools()[t].filter(w => (category === null || w.c === category) && !won.some(x => x.name === w.name));
        won.push({ ...avail[roll(avail.length) - 1], r });
    }
    count=won.length;
    $('results').hidden = false;
    $('resulttitle').textContent = 'Congratulations, Crawler! ' + count + ' reward' + (count === 1 ? '' : 's');
    $('rewards').replaceChildren();
    won.forEach(w => {
        if (kind === 'Boss') { $('rewards').append(bossRewardCard(w)); return; }
        if (crate) { $('rewards').append(themedRewardCard(w)); return; }
        if (isSpecialized()) { $('rewards').append(spReward(w)); return; }
        if (kind === 'Ability') { $('rewards').append(abilityReward(w)); return; }
        if (kind === 'Arcane') {
            $('rewards').append(arcaneReward(w));
            return;
        }
        let d = document.createElement('div');
        d.className = 'reward';
        d.style.setProperty('--tier', colors[w.tier - 1]);
        let title = document.createElement('strong');
        title.textContent = w.name;
        let meta = document.createElement('p');
        meta.className = 'muted';
        meta.textContent = tierLabel(w) + ' • ' + types[w.c] + ' • d' + (w.c >= 4 ? 1000 : 100) + ': ' + w.r + (w.c >= 4 ? ' • ' + w.source + ' #' + w.row : '');
        let a = document.createElement('a');
        a.href = url(w);
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = 'View ' + (w.c >= 4 ? 'item' : w.c === 3 ? 'armor' : 'weapon') + ' ' + (w.c >= 4 ? 'effect' : 'statistics') + ' ↗';
        d.append(title, meta);
        if (w.c === 3) {
            let stats = document.createElement('p');
            stats.textContent = 'Base thresholds: ' + w.thresholds + ' • Base Armor Score: ' + w.score;
            d.append(stats);
        }
        d.append(a);
        $('rewards').append(d);
    });
    last = n + ' ' + boxLabel() + ': ' + won.map(w => kind === 'Boss' ? bossRewardText(w) : crate || isSpecialized() ? spRewardText(w) : kind === 'Ability' ? w.name + ' (' + abilityRewardDescription(w) + ')' : kind === 'Arcane' ? arcaneName(w) + ' — ' + arcaneDescription(w) : w.name + ' (' + tierLabel(w) + (w.c >= 4 ? ', ' + types[w.c] : '') + ')').join(', ');
    history.unshift(new Date().toLocaleString() + ' — ' + last);
    history = history.slice(0, 100);
    save();
    showHistory();
    $('status').textContent = '';
};
$('copy').onclick = async () => {
    try {
        await navigator.clipboard.writeText(last);
        $('status').textContent = 'Copied!';
    }
    catch {
        let t = document.createElement('textarea');
        t.value = last;
        $('status').replaceChildren(t);
        t.select();
        $('status').append(' Select and copy the text.');
    }
};
$('clear').onclick = () => {
    if (confirm('Clear all saved box history?')) {
        history = [];
        save();
        showHistory();
    }
};
function renderPools() {
    if (kind === 'Boss') { renderBossPools(); return; }
    if (activeCrate()) { renderThemedPools(activeCrate()); return; }
    if(isSpecialized()){renderSpecializedPools();return;}
    if (kind === 'Ability') { renderAbilityPools(); return; }
    if (kind === 'Arcane') {
        renderArcanePools();
        return;
    }
    $('pool').replaceChildren();
    activePools().forEach((pool, t) => {
        let d = document.createElement('details'), s = document.createElement('summary'), p = document.createElement('p');
        s.textContent = (kind === 'Adventurer' ? lootRanks[t] : 'Tier ' + (t + 1)) + ' — ' + pool.length + ' entries';
        p.textContent = pool.map(w => w.name + (w.c >= 4 ? ' (' + types[w.c] + ')' : '')).join(' • ');
        d.append(s, p);
        $('pool').append(d);
    });
    $('pooltitle').textContent = 'Browse ' + activePools().flat().length + ' ' + kind.toLowerCase() + ' entries';
}
function chooseType(k) {
    kind = k;
    for (const v of ['Boss', 'Weapon', 'Armor', 'Adventurer', 'Arcane', 'Ability', ...specializedBoxes.keys(), ...themedCrates.keys()]) {
        let b = $(v.toLowerCase() + 'Type');
        b.classList.toggle('active', v === k);
        b.setAttribute('aria-pressed', v === k);
    }
    renderPools();
    renderRules();
    choose(selected);
}
$('bossType').onclick = () => chooseType('Boss');
$('weaponType').onclick = () => chooseType('Weapon');
$('armorType').onclick = () => chooseType('Armor');
$('adventurerType').onclick = () => chooseType('Adventurer');
$('abilityType').onclick = () => chooseType('Ability');
$('arcaneType').onclick = () => chooseType('Arcane');
for(const name of specializedBoxes.keys()) $(name.toLowerCase()+'Type').onclick=()=>chooseType(name);
buildThemedPicker();
chooseType('Weapon');
showHistory();
