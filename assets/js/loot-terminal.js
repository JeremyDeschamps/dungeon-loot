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
            "id": "arena-stunt",
            "name": "Arena Stunt Crate",
            "summary": "Ring tricks, crowd work & showpiece moves",
            "color": "#e2a486",
            "pools": [
                [
                    {"catalog": "ability", "ref": "bone-deft-maneuvers"},
                    {"catalog": "ability", "ref": "bone-untouchable"},
                    {"catalog": "ability", "ref": "bone-i-see-it-coming"},
                    {"catalog": "ability", "ref": "valor-forceful-push"},
                    {"catalog": "adventurerItem", "ref": "Woven Net"},
                    {"catalog": "adventurerConsumable", "ref": "Vial of Featherfall"},
                    {"id": "arena-stunt-heel-spark-cleats", "name": "Heel-Spark Cleats", "type": "Boots", "tags": ["footwork", "showmanship", "mobility"], "effect": "Once per short rest, when you succeed on an Agility roll to cross a moving obstacle in an arena, slide to an unoccupied point within Very Close range that you can reach along the same surface. Resolve the slide immediately.", "description": "Brass studs leave red stars on the boards. The stars fade before the sweepers can complain."},
                    {"id": "arena-stunt-chalk-of-the-called-shot", "name": "Chalk of the Called Shot", "type": "Consumable", "tags": ["showmanship", "precision", "hope"], "effect": "Before rolling an attack in front of spectators, spend 1 Hope and crumble a stick of this single-use chalk. Name a visible part of your target and add +1 to the attack roll. The bonus applies to that roll only.", "description": "The powder floats into an arrow and points at whatever you just promised to hit."}
                ],
                [
                    {"catalog": "ability", "ref": "blade-scramble"},
                    {"catalog": "ability", "ref": "bone-boost"},
                    {"catalog": "ability", "ref": "bone-redirect"},
                    {"catalog": "ability", "ref": "valor-goad-them-on"},
                    {"catalog": "zergit", "ref": "item-zergit-spring-loaded-boots"},
                    {"catalog": "adventurerConsumable", "ref": "Jumping Root"},
                    {"id": "arena-stunt-rebound-corset", "name": "Rebound Corset", "type": "Equipment", "tags": ["positioning", "defense", "stress"], "effect": "Once per short rest, when a collision forcibly moves you into a solid surface, mark 1 Stress to rebound to a point within Very Close range that you can physically reach. Resolve the collision’s other effects normally.", "description": "A row of copper ribs folds flat on impact and springs back with a bicycle-bell ring."},
                    {"id": "arena-stunt-bleacher-tambourine", "name": "Bleacher Tambourine", "type": "Equipment", "tags": ["showmanship", "support", "hope"], "effect": "Once per short rest, when a willing ally within Close range completes a risky stunt in front of an audience, spend 1 Hope. They gain +2 on their next Presence roll directed at that audience before the scene ends.", "description": "The jingles somehow make a handful of spectators sound like a sold-out lower bowl."}
                ],
                [
                    {"catalog": "ability", "ref": "bone-signature-move"},
                    {"catalog": "ability", "ref": "bone-rapid-riposte"},
                    {"catalog": "ability", "ref": "blade-glancing-blow"},
                    {"catalog": "adventurerItem", "ref": "Knockback Bracelets"},
                    {"catalog": "adventurerItem", "ref": "Force Disc"},
                    {"catalog": "adventurerItem", "ref": "Airblade Charm"},
                    {"id": "arena-stunt-breakaway-throne", "name": "Breakaway Throne", "type": "Consumable", "tags": ["props", "defense", "stress"], "effect": "When an adversary within Melee range hits you, mark 1 Stress to shatter this single-use folding chair. Move to an unoccupied point you can reach within Very Close range after the attack resolves. The adversary has disadvantage on its next attack against you this scene as loose wooden slats orbit your old position, then dissolve.", "description": "The seat snaps like a dry branch. The varnished splinters turn under the lights like falling confetti."},
                    {"id": "arena-stunt-two-performer-rig", "name": "Two-Performer Rig", "type": "Equipment", "tags": ["teamwork", "aerial", "mobility", "hope"], "effect": "Once per long rest, before you jump, spend 1 Hope and name a willing ally within Melee range. If you succeed on the jump’s Agility roll, they travel with you to the same destination or a free space within Melee range of it. If you fail, the ally stays at the starting point.", "description": "Two braided loops feel slack right up to the moment both your feet leave the floor."}
                ],
                [
                    {"catalog": "ability", "ref": "bone-deathrun"},
                    {"catalog": "ability", "ref": "bone-swift-step"},
                    {"catalog": "ability", "ref": "valor-ground-pound"},
                    {"catalog": "ability", "ref": "grace-notorious"},
                    {"id": "arena-stunt-grandstand-pull-line", "name": "Grandstand Pull-Line", "type": "Equipment", "tags": ["rescue", "mobility", "hope"], "effect": "Once per long rest, when a willing ally you can see within Far range would be knocked off a platform, spend 2 Hope. Catch them as they leave the edge and pull them to an unoccupied point you can see within Very Close range of the edge that has firm footing. Damage and other effects still apply.", "description": "A gold cord races out as the crowd draws one collective breath. The reel pays out to a drumroll."},
                    {"id": "arena-stunt-finale-cue", "name": "Finale Cue", "type": "Consumable", "tags": ["showmanship", "teamwork", "hope"], "effect": "Spend 2 Hope and break this single-use baton in front of spectators. Until the scene ends, the first two different allies within Close range who each succeed on an action roll to perform a distinct risky stunt may each give one willing ally within Close range of them +2 to that ally’s next non-attack action roll this scene. Each crawler can receive this bonus once.", "description": "Two luminous X marks appear on the floor. The orchestra knows where to look."}
                ]
            ]
        },
        {
            "id": "cartographer",
            "name": "Cartographer Crate",
            "summary": "Survey tools, routes & reconnaissance",
            "color": "#8ccfc3",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Collapsible Pole"},
                    {"catalog": "adventurerItem", "ref": "Self-Tying Rope"},
                    {"catalog": "adventurerItem", "ref": "Elven Spyglass"},
                    {"catalog": "adventurerItem", "ref": "Thief's Compass"},
                    {"catalog": "ability", "ref": "sage-gifted-tracker"},
                    {"catalog": "scroll", "ref": "arcana-wall-walk"},
                    {"id": "cartographer-copper-datum-pin", "name": "Copper Datum Pin", "type": "Equipment", "tags": ["surveying", "navigation", "tracking"], "effect": "Once per short rest, press the pin against a solid surface within Melee range to record a landmark. For the rest of the scene, the pin points in the direction of that landmark while you are within Far range of it. A new imprint replaces the earlier one.", "description": "A bead of green metal slides to the rim and stays there even if you turn the pin upside down."},
                    {"id": "cartographer-stepcount-hem", "name": "Stepcount Hem", "type": "Equipment", "tags": ["surveying", "investigation", "exploration"], "effect": "Once per short rest, after you travel a continuous route at walking pace, pinch this seam to produce a rough length reading. The reading covers the route you actually walked during this scene, including detours.", "description": "Tiny brass teeth tick inside the lining. The seam will count every stair twice if you pace on it."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Homing Compasses"},
                    {"catalog": "adventurerItem", "ref": "Glider"},
                    {"catalog": "scroll", "ref": "arcana-floating-eye"},
                    {"catalog": "scroll", "ref": "arcana-flight"},
                    {"catalog": "scroll", "ref": "grace-through-your-eyes"},
                    {"catalog": "scroll", "ref": "codex-reveal"},
                    {"id": "cartographer-contour-wax-tablet", "name": "Contour-Wax Tablet", "type": "Equipment", "tags": ["surveying", "navigation", "hope"], "effect": "Once per short rest, spend 1 Hope and trace a visible hillside or staircase within Far range. The wax shows its surface slopes and height changes as they are now. One crawler who studies the tablet gains advantage on their next navigation roll across that feature before the scene ends.", "description": "Warm wax rises in careful terraces. The top of a very steep slope feels sharp enough to cut."},
                    {"id": "cartographer-forkfinder-fuse", "name": "Forkfinder Fuse", "type": "Consumable", "tags": ["routing", "exploration", "stress"], "effect": "At a junction you can see within Close range, mark 1 Stress and light this single-use fuse. Ask the GM which open path drops fastest over the first Far range of travel, or whether they are tied. The answer describes elevation only.", "description": "The little flame skids downhill along the wall before going out."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Map of Revelation"},
                    {"catalog": "adventurerItem", "ref": "Portal Seed"},
                    {"catalog": "scroll", "ref": "sage-conjured-steeds"},
                    {"catalog": "scroll", "ref": "codex-pass-through"},
                    {"catalog": "scroll", "ref": "codex-teleport"},
                    {"catalog": "scroll", "ref": "codex-plane-gate"},
                    {"id": "cartographer-hollow-plate-survey", "name": "Hollow Plate Survey", "type": "Equipment", "tags": ["surveying", "detection", "hope"], "effect": "Once per long rest, spend 1 Hope and press the plate to a continuous stone wall or floor within Melee range. It shows the approximate size and position of any hollow spaces within Very Close range of that point for the rest of the scene. It reveals shapes and distance only.", "description": "Silver grit rattles across the face of the plate until it settles into a map of the empty rock."},
                    {"id": "cartographer-switchback-ribbon", "name": "Switchback Ribbon", "type": "Consumable", "tags": ["routing", "mobility", "teamwork"], "effect": "Tie this single-use ribbon at the start of a route you have personally traversed this scene. Until the scene ends, up to three willing crawlers can each follow it once to retrace the route without a navigation roll. Traversal time, movement rolls, and hazards still apply.", "description": "As soon as you knot it, the loose end stretches around the correct corner."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Warp Pendant"},
                    {"catalog": "adventurerItem", "ref": "Portal Frames"},
                    {"catalog": "scroll", "ref": "grace-astral-projection"},
                    {"catalog": "scroll", "ref": "arcana-sensory-projection"},
                    {"id": "cartographer-rendezvous-meridian", "name": "Rendezvous Meridian", "type": "Equipment", "tags": ["routing", "teamwork", "hope"], "effect": "Once per long rest, spend 2 Hope and choose up to three willing allies within Close range. Name the landmark you are touching. Until the next rest, you and those allies know its direction and approximate distance while on the same floor. Each can end their link at any time.", "description": "The brass circle folds into quarters. Each segment has the same small scratch."},
                    {"id": "cartographer-surveyors-missing-hour", "name": "Surveyor’s Missing Hour", "type": "Consumable", "tags": ["surveying", "navigation", "stress"], "effect": "After spending at least ten minutes walking around an accessible underground structure, mark 2 Stress and tear this single-use page. The GM draws a rough map of connected passages inside the surveyed perimeter, including up to two hidden openings. Areas already collapsed or protected against divination appear blank. The map stays readable until the next long rest.", "description": "The page prints your footsteps around the edge. A second set, still wet, runs through the middle."}
                ]
            ]
        },
        {
            "id": "mess-hall",
            "name": "Mess Hall Crate",
            "summary": "Crawl food, shared meals & enchanted cookware",
            "color": "#e2bf76",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Gourmet Granules"},
                    {"catalog": "adventurerConsumable", "ref": "Cupbearer's Bezoar"},
                    {"catalog": "adventurerConsumable", "ref": "Yakamel Milk"},
                    {"catalog": "adventurerConsumable", "ref": "Glowmoss Mushroom"},
                    {"catalog": "zergit", "ref": "consumable-zergit-endurance-ration"},
                    {"catalog": "zergit", "ref": "consumable-zergit-questionable-energy-drink"},
                    {"id": "mess-hall-thirty-second-croutons", "name": "Thirty-Second Croutons", "type": "Consumable", "tags": ["food", "recovery", "stress"], "effect": "At the start of a rest, eat this single-use serving to clear 1 Stress if you have not already eaten a serving of it during that rest.", "description": "The crust stays pleasantly warm for exactly thirty seconds. You have been warned."},
                    {"id": "mess-hall-trusty-tasting-spoon", "name": "Trusty Tasting Spoon", "type": "Equipment", "tags": ["food", "detection", "poison"], "effect": "Once per short rest, before a willing crawler consumes a prepared serving of food or drink, stir it with the spoon. The spoon shows whether the serving is spoiled or physically poisoned. Its verdict applies to that serving only.", "description": "The handle blushes green and curls away from an unsafe serving."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Dual Flask"},
                    {"catalog": "adventurerConsumable", "ref": "Jumping Root"},
                    {"catalog": "adventurerConsumable", "ref": "Mnemonic Potion"},
                    {"id": "mess-hall-queue-cutters-ladle", "name": "Queue-Cutter’s Ladle", "type": "Equipment", "tags": ["cookware", "support", "hope"], "effect": "Once per short rest, when you serve an actual meal to a willing crawler within Melee range, spend 1 Hope. That crawler gains +2 to their next Presence roll to bargain for food, shelter, or hospitality before the next rest.", "description": "The ladle is dented where someone once tried to serve a table of twelve with one scoop."},
                    {"id": "mess-hall-hungerproof-dumpling", "name": "Hungerproof Dumpling", "type": "Consumable", "tags": ["food", "fortitude", "stress"], "effect": "Before marching through an area that causes ordinary exertion, eat this single-use dumpling. Until the scene ends, the first time the environment would make you mark Stress solely from hunger or exertion, mark 1 less Stress.", "description": "The filling is hot enough to warm your fingers through your gloves."},
                    {"id": "mess-hall-borrowed-burner", "name": "Borrowed Burner", "type": "Equipment", "tags": ["cookware", "exploration", "stress"], "effect": "Once per short rest, mark 1 Stress to ignite a hand-sized, smokeless cooking flame on a stable solid surface within Melee range. It can heat one pot or pan and lasts until the meal is finished or the scene ends, whichever comes first.", "description": "The only ignition switch is a bell that calls somebody to dinner."},
                    {"id": "mess-hall-salt-of-second-servings", "name": "Salt of Second Servings", "type": "Consumable", "tags": ["food", "support", "recovery"], "effect": "Use this single-use pinch when a willing crawler within Melee range is already eating a mundane meal during a rest. They can share it with another willing crawler within Very Close range. Both clear 1 Stress once as they finish eating.", "description": "One pinch tastes like the first helping was always meant to feed two."},
                    {"id": "mess-hall-peelback-apron", "name": "Peelback Apron", "type": "Equipment", "tags": ["cookware", "defense", "hazards"], "effect": "Once per short rest, before rolling a reaction against a splash of boiling liquid, steam, or hot cooking oil, turn the apron over to gain advantage on that roll.", "description": "The dark side feels like oven cloth. The white side is always cool and slightly damp."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Cockerel Claw Tea"},
                    {"catalog": "adventurerConsumable", "ref": "Nightmare Mead"},
                    {"catalog": "adventurerConsumable", "ref": "Berserker's Brew"},
                    {"catalog": "adventurerConsumable", "ref": "Demiurge's Draught"},
                    {"catalog": "adventurerConsumable", "ref": "Sun Tree Sap"},
                    {"catalog": "ability", "ref": "sage-forager"},
                    {"id": "mess-hall-simmering-breadbox", "name": "Simmering Breadbox", "type": "Equipment", "tags": ["food", "support", "preparation", "hope"], "effect": "Once per long rest, spend 1 Hope while packing a mundane meal. Before your next long rest, one crawler who finishes the meal during a short rest can gain +2 to their next roll to resist an environmental hazard before their following rest.", "description": "Every hinge clicks at a different cooking temperature. The scent that comes out belongs to someone’s home."},
                    {"id": "mess-hall-cold-side-sorbet", "name": "Cold-Side Sorbet", "type": "Consumable", "tags": ["food", "defense", "heat"], "effect": "When a willing crawler in Melee range eats this single-use serving, they gain advantage on reaction rolls against extreme ambient heat and steam until the scene ends.", "description": "Melting frost trickles upward against the glass, too stubborn to drip."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Feast of Xuria"},
                    {"catalog": "adventurerConsumable", "ref": "Bonding Honey"},
                    {"catalog": "adventurerConsumable", "ref": "Dragonbloom Tea"},
                    {"catalog": "adventurerConsumable", "ref": "Godling's Pomelo"},
                    {"id": "mess-hall-communal-cauldron", "name": "Communal Cauldron", "type": "Equipment", "tags": ["cookware", "support", "recovery", "hope"], "effect": "Once per long rest, while preparing a meal during a rest, spend 2 Hope. At the end of the rest, up to three willing crawlers who finish a serving each clear up to 2 Stress. You need ordinary ingredients and time to cook.", "description": "The broth settles into three separate pools when the portions are equal. One always gets the crispy onions."},
                    {"id": "mess-hall-blackout-banquet-tart", "name": "Blackout Banquet Tart", "type": "Consumable", "tags": ["food", "rescue", "support", "stress"], "effect": "Divide this single-use tart among up to three willing crawlers during a rest. Until the next rest, the first time each diner would mark their last Stress from an adversary’s effect, they can delay marking that one Stress until the end of the scene. Each diner can defer only one mark, and any unused benefit expires at their next rest.", "description": "Its paper sleeve is printed with a little diagram of the lights that are supposed to stay on."}
                ]
            ]
        },
        {
            "id": "mirror-magic",
            "name": "Mirror Magic Crate",
            "summary": "Reflections, doubles & false appearances",
            "color": "#d9a9ec",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Arcane Cloak"},
                    {"catalog": "adventurerItem", "ref": "Glamour Stone"},
                    {"catalog": "scroll", "ref": "midnight-uncanny-disguise"},
                    {"catalog": "ability", "ref": "grace-deft-deceiver"},
                    {"catalog": "adventurerConsumable", "ref": "Morphing Clay"},
                    {"catalog": "adventurerConsumable", "ref": "Lyrebird Lozenge"},
                    {"id": "mirror-magic-wrong-hand-powder", "name": "Wrong-Hand Powder", "type": "Consumable", "tags": ["disguise", "illusion", "performance"], "effect": "Rub this single-use dust into a glove to make one willing crawler’s movements appear left- or right-handed, as you choose, until the scene ends. It changes the visible gestures, while keeping the crawler’s physical movement and actions normal.", "description": "Your fingerprints appear on the wrong side of the packet."},
                    {"id": "mirror-magic-persuaders-handglass", "name": "Persuader’s Handglass", "type": "Equipment", "tags": ["reflections", "investigation", "illusion"], "effect": "Once per short rest, inspect your reflection in a shiny surface within Melee range. The glass shows whether your current visible appearance is being altered by an active illusion. It shows your own appearance only.", "description": "Some days the reflection fixes its collar before you do."}
                ],
                [
                    {"catalog": "scroll", "ref": "codex-adjust-appearance"},
                    {"catalog": "scroll", "ref": "codex-illusion"},
                    {"catalog": "scroll", "ref": "grace-hypnotic-shimmer"},
                    {"catalog": "adventurerItem", "ref": "Escher's Mirrorball"},
                    {"catalog": "adventurerItem", "ref": "Enchanter's Loupe"},
                    {"catalog": "adventurerConsumable", "ref": "Replication Parchment"},
                    {"id": "mirror-magic-silverback-sleeve", "name": "Silverback Sleeve", "type": "Equipment", "tags": ["deception", "concealment", "hope"], "effect": "Once per short rest, spend 1 Hope to tuck a mundane object no larger than your palm into the sleeve. The object looks like an empty patch of cloth until you draw it or the scene ends. Touch still reveals it.", "description": "The inside of the cuff reflects the garment on the other side so neatly the seam seems to disappear."},
                    {"id": "mirror-magic-choral-looking-glass", "name": "Choral Looking Glass", "type": "Equipment", "tags": ["voice", "illusion", "stress"], "effect": "Once per short rest, mark 1 Stress while speaking into a mirror within Melee range. For one sentence, your voice seems to come from a second reflective surface you can see within Close range. Anyone at that surface hears the sentence clearly.", "description": "You can see the last word fog the far surface like breath, then peel away."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Soul-Twin Circlets"},
                    {"catalog": "scroll", "ref": "midnight-mass-disguise"},
                    {"catalog": "scroll", "ref": "midnight-vanishing-dodge"},
                    {"catalog": "scroll", "ref": "arcana-cloaking-blast"},
                    {"id": "mirror-magic-silver-wardrobe-ticket", "name": "Silver Wardrobe Ticket", "type": "Consumable", "tags": ["disguise", "infiltration", "hope"], "effect": "Spend 1 Hope and tear this single-use ticket while you and a willing ally within Melee range can see each other. Until the scene ends, each of you appears to wear the other’s outfit and visible gear. Your features and physical equipment remain your own, and touch can expose the illusion.", "description": "The ticket prints two coat numbers. You might want to check whose trousers you are wearing."},
                    {"id": "mirror-magic-misdirected-glint", "name": "Misdirected Glint", "type": "Equipment", "tags": ["illusion", "defense", "evasion", "stress"], "effect": "Once per long rest, when an adversary that can see your reflection targets you with an attack, mark 1 Stress before its roll to give the attack disadvantage. If it misses, the reflection cracks for the rest of the scene, leaving the surface intact.", "description": "Your grin stays in the glass for a heartbeat after you duck."},
                    {"id": "mirror-magic-opposite-side-tracing", "name": "Opposite-Side Tracing", "type": "Equipment", "tags": ["investigation", "reflections", "hope"], "effect": "Once per long rest, spend 1 Hope while touching a mundane mirror. For one minute, you can see the area within Very Close range on the other side of its backing if there is an open space there. The image stays anchored to the mirror and carries no sound.", "description": "Charcoal dust gathers on the back of the mirror as the picture comes in."},
                    {"id": "mirror-magic-dressing-room-splinter", "name": "Dressing-Room Splinter", "type": "Consumable", "tags": ["disguise", "support", "hope"], "effect": "Spend 1 Hope and snap this single-use splinter to give up to two willing crawlers within Very Close range the uniform of a visible NPC. The illusion changes clothing and equipment appearance until the scene ends or a crawler dismisses their own effect. The uniform supplies no credentials or functional equipment.", "description": "Two uniforms turn with nobody inside them, waiting for the wearers to step forward."}
                ],
                [
                    {"catalog": "scroll", "ref": "arcana-arcane-reflection"},
                    {"catalog": "scroll", "ref": "grace-copycat"},
                    {"catalog": "adventurerConsumable", "ref": "Mirror of Marigold"},
                    {"catalog": "adventurerConsumable", "ref": "Mask of the Echoed Self"},
                    {"id": "mirror-magic-window-of-the-other-witness", "name": "Window of the Other Witness", "type": "Equipment", "tags": ["reflections", "infiltration", "hope"], "effect": "Once per long rest, spend 2 Hope while looking into a mirror you can touch. Until the end of the scene, you can look and listen through one other reflective surface on the same floor that you touched since your last long rest, as though standing at that surface. Either mirror breaking ends the effect.", "description": "It is the only mirror in the building where both rooms need dusting."},
                    {"id": "mirror-magic-a-doubles-last-bow", "name": "A Double’s Last Bow", "type": "Consumable", "tags": ["illusion", "decoy", "defense", "stress"], "effect": "When an adversary that relies on sight targets you with a single-target attack, mark 2 Stress and break this single-use mirror sliver before it rolls. Move up to Very Close range to a reachable point and leave a reflection at the original point. If the adversary can still see that point, its attack hits and shatters the reflection instead. Area effects resolve normally.", "description": "The double stays behind and straightens its jacket, apparently determined to get the last word."}
                ]
            ]
        },
        {
            "id": "weather-witch",
            "name": "Weather Witch Crate",
            "summary": "Wind, thunder, frost & atmospheric magic",
            "color": "#a2bff0",
            "pools": [
                [
                    {"catalog": "scroll", "ref": "codex-ice-spike"},
                    {"catalog": "scroll", "ref": "codex-mysterious-mist"},
                    {"catalog": "adventurerConsumable", "ref": "Vial of Featherfall"},
                    {"catalog": "adventurerConsumable", "ref": "Verglasian Seed"},
                    {"id": "weather-witch-barometers-copper-tongue", "name": "Barometer’s Copper Tongue", "type": "Equipment", "tags": ["forecasting", "exploration", "air"], "effect": "Once per short rest, hold the tongue up to open air. The GM tells you whether local pressure is rising, steady, or falling and whether a natural storm is imminent here within the next hour.", "description": "The tongue tastes like a penny when a storm is coming. Wait for it to taste like two."},
                    {"id": "weather-witch-frost-stitch-collar", "name": "Frost-Stitch Collar", "type": "Equipment", "tags": ["cold", "defense", "weather"], "effect": "Once per short rest, when ambient cold would make you mark Stress, mark 1 less Stress. The collar protects against that single instance of exposure.", "description": "White thread crawls out to embroider the frost the collar just kept from your neck."},
                    {"id": "weather-witch-rainwick-match", "name": "Rainwick Match", "type": "Consumable", "tags": ["weather", "survival", "fire"], "effect": "Strike this single-use wick to produce a cooking-sized flame at a point within Melee range. The flame lasts for up to ten minutes and withstands rain. Immersion or smothering extinguishes it.", "description": "It flares brighter when a raindrop hits, with the smell of wet cedar."},
                    {"id": "weather-witch-fog-breath-flag", "name": "Fog-Breath Flag", "type": "Equipment", "tags": ["visibility", "scouting", "weather"], "effect": "Once per short rest, hold the flag in natural fog for a moment. For the rest of the scene it shows the strongest local air current as a pale twisting strand within Close range. The strand does not clear the fog.", "description": "The fabric hangs slack. The fog, apparently, has been carrying a flag of its own."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Zephyr's Jar"},
                    {"catalog": "adventurerConsumable", "ref": "Ciscan Fog Bottle"},
                    {"catalog": "scroll", "ref": "arcana-flight"},
                    {"catalog": "adventurerItem", "ref": "Glider"},
                    {"id": "weather-witch-crosswind-thimble", "name": "Crosswind Thimble", "type": "Equipment", "tags": ["wind", "positioning", "stress"], "effect": "Once per short rest, when strong wind would move one willing crawler within Very Close range, mark 1 Stress. They move half as far, rounded down to the nearest point where they can stand safely along the original path.", "description": "The thimble whistles whenever the weather has a better idea than you do."},
                    {"id": "weather-witch-hail-pocket", "name": "Hail Pocket", "type": "Consumable", "tags": ["cold", "terrain", "control"], "effect": "Crush this single-use pocketstone at a point within Melee range to spread slick hail across one area no larger than Very Close range. The loose hail makes movement difficult for all creatures until the scene ends or the ice is melted.", "description": "The whole hailstorm sounds like somebody dropping a drawer of cutlery."},
                    {"id": "weather-witch-static-feather-gauge", "name": "Static Feather Gauge", "type": "Equipment", "tags": ["forecasting", "lightning", "hope"], "effect": "Once per short rest, before a reaction roll against environmental lightning, spend 1 Hope. Choose yourself or one willing ally within Very Close range to gain advantage on that reaction roll.", "description": "The feathers stand on end. One keeps tugging toward trouble."},
                    {"id": "weather-witch-raincatch-spindle", "name": "Raincatch Spindle", "type": "Equipment", "tags": ["weather", "support", "exploration"], "effect": "Once per short rest, spin this tool for a minute in falling rain. It collects and purifies enough water for up to four crawlers to drink. Powder, fog, and conjured water cannot feed it.", "description": "The spindle twists the rain into a clear thread and winds it into a bottle."}
                ],
                [
                    {"catalog": "scroll", "ref": "arcana-chain-lightning"},
                    {"catalog": "adventurerConsumable", "ref": "Arcticite Shard"},
                    {"catalog": "adventurerConsumable", "ref": "Fulgurite Shard"},
                    {"catalog": "adventurerItem", "ref": "Airblade Charm"},
                    {"catalog": "adventurerConsumable", "ref": "Featherbone"},
                    {"catalog": "scroll", "ref": "dread-spectral-mist"},
                    {"id": "weather-witch-leeward-shroud", "name": "Leeward Shroud", "type": "Equipment", "tags": ["wind", "visibility", "hope"], "effect": "Once per long rest, spend 1 Hope and root the hem within Melee range. For the rest of the scene, a Very Close area on the other side of the fabric is sheltered from existing environmental wind, rain, or blowing grit. The shroud stays anchored to that point.", "description": "The bad weather stays visible through the weave, but the air behind it goes still."},
                    {"id": "weather-witch-pocket-of-blue-ice", "name": "Pocket of Blue Ice", "type": "Consumable", "tags": ["cold", "water", "mobility", "stress"], "effect": "Mark 1 Stress and cast this single-use ice into shallow water at a point within Close range. It creates a floating slab large enough to support two crawlers within Very Close range of the point for one minute. It melts or breaks under more than two crawlers’ weight.", "description": "Blue cracks swim out from the seed and pause to see what will step on them."}
                ],
                [
                    {"catalog": "scroll", "ref": "sage-tempest"},
                    {"catalog": "scroll", "ref": "arcana-falling-sky"},
                    {"catalog": "scroll", "ref": "midnight-eclipse"},
                    {"catalog": "adventurerConsumable", "ref": "Featherstep Potion"},
                    {"id": "weather-witch-thunderwrights-ground-wire", "name": "Thunderwright’s Ground Wire", "type": "Equipment", "tags": ["lightning", "defense", "support", "hope"], "effect": "Once per long rest, when environmental lightning would hit you or a willing ally within Close range, spend 2 Hope before damage resolves. The wire shunts the lightning from that one crawler into an unoccupied patch of earth within Very Close range of them. Other targets take the usual effects.", "description": "A white seam zips down the copper wire. For a moment the smell of summer rain fills the floor."},
                    {"id": "weather-witch-borrowed-weather-front", "name": "Borrowed Weather Front", "type": "Consumable", "tags": ["weather", "wind", "terrain", "hope"], "effect": "Spend 2 Hope and open this single-use flask at a point you can reach. Choose driving rain, heavy fog, or a strong wind blowing in one named direction. The weather fills a stationary area within Close range of that point until the scene ends or you dismiss it. It creates the ordinary visibility and movement effects of that weather, without dealing damage itself.", "description": "A miniature weather map on the glass sheds its first cloud when you turn the stopper."}
                ]
            ]
        },
        {
            "id": "greenhouse-keeper",
            "name": "Greenhouse Keeper Crate",
            "summary": "Seeds, grafts, and emergency horticulture",
            "color": "#95c887",
            "pools": [
                [
                    {"catalog": "adventurerConsumable", "ref": "Varik Leaves"},
                    {"catalog": "adventurerConsumable", "ref": "Verglasian Seed"},
                    {"catalog": "adventurerConsumable", "ref": "Glowmoss Mushroom"},
                    {"catalog": "adventurerConsumable", "ref": "Mossmantle Potion"},
                    {"catalog": "scroll", "ref": "sage-vicious-entangle"},
                    {"catalog": "ability", "ref": "sage-natures-tongue"},
                    {"id": "greenhouse-keeper-seedling-nightlight", "name": "Seedling Nightlight", "type": "Stake", "tags": ["scouting", "illumination"], "effect": "Once per scene, plant the stake in soil. For ten minutes its leaves light up in sequence toward the nearest source of daylight within Close range, including covered windows.", "description": "It wilts theatrically under a perfectly good lamp."},
                    {"id": "greenhouse-keeper-potbound-pea", "name": "Potbound Pea", "type": "Consumable", "tags": ["control", "containment"], "effect": "Crush this pea against a mundane vine or root you can touch. For one minute its nearest arm-length section curls into a tight coil, freeing anything tangled in that section.", "description": "The label depicts a trellis giving up."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Snapthorn Seed"},
                    {"catalog": "adventurerConsumable", "ref": "Gossip Flower"},
                    {"catalog": "adventurerConsumable", "ref": "Jumping Root"},
                    {"catalog": "scroll", "ref": "sage-towering-stalk"},
                    {"catalog": "scroll", "ref": "sage-death-grip"},
                    {"catalog": "adventurerItem", "ref": "Mandragorian Torch"},
                    {"id": "greenhouse-keeper-grafting-thumb", "name": "Grafting Thumb", "type": "Glove", "tags": ["utility", "repair"], "effect": "Once per short rest, pinch two broken ends of the same living plant together. They knit immediately and bear their former weight. Each end must fit in your grip.", "description": "A green thumbnail clicks shut like pruning shears."},
                    {"id": "greenhouse-keeper-pollinator-apron", "name": "Pollinator Apron", "type": "Apron", "tags": ["tracking", "scouting"], "effect": "Once per short rest, shake pollen onto a plant within Melee range. Until the scene ends you can see luminous tracks for the first Close distance traveled by the next creature that brushes it.", "description": "The pockets hum at sunrise."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Sun Tree Sap"},
                    {"catalog": "adventurerConsumable", "ref": "Redthorn Saliva"},
                    {"catalog": "scroll", "ref": "sage-thorn-skin"},
                    {"catalog": "scroll", "ref": "sage-wild-fortress"},
                    {"catalog": "ability", "ref": "sage-forager"},
                    {"catalog": "scroll", "ref": "sage-healing-field"},
                    {"id": "greenhouse-keeper-widow-fig-cutting", "name": "Widow Fig Cutting", "type": "Consumable", "tags": ["control", "stress"], "effect": "Snap the cutting and mark 1 Stress to grow a forked trunk under one loose object up to wagon size within Close range. It lifts the object one person's height for a minute, then slowly lowers it.", "description": "The price sticker charges by the inch."},
                    {"id": "greenhouse-keeper-transplanting-fork", "name": "Transplanting Fork", "type": "Tool", "tags": ["mobility", "support"], "effect": "Once per long rest, spend 1 Hope to exchange the positions of two willing grounded creatures within Close range of you. Both must stand on soil with room for the other. Roots carry them instantly.", "description": "A pair of muddy footprints is stamped on each tine."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Bridge Seed"},
                    {"catalog": "adventurerConsumable", "ref": "Sleeping Sap"},
                    {"catalog": "scroll", "ref": "sage-plant-dominion"},
                    {"catalog": "adventurerConsumable", "ref": "Wingsprout"},
                    {"id": "greenhouse-keeper-glasshouse-deed", "name": "Glasshouse Deed", "type": "Consumable", "tags": ["shelter", "defense"], "effect": "Bury the deed in soil and spend 2 Hope. A greenhouse surrounds you and up to five willing creatures within Very Close range for ten minutes. Its glass blocks smoke, water and projectiles from either side. Opening the door ends the effect.", "description": "The mortgage matures in ten minutes."},
                    {"id": "greenhouse-keeper-orchard-in-escrow", "name": "Orchard in Escrow", "type": "Charm", "tags": ["recovery", "hope"], "effect": "Once per long rest, spend 2 Hope and mark 1 Stress to plant the charm. Three pears ripen instantly. Before the scene ends three different creatures may each eat one to clear 2 HP. Uneaten pears drop as wooden receipts.", "description": "An accountant has initialed each pip."}
                ]
            ]
        },
        {
            "id": "vault-burglar",
            "name": "Vault Burglar Crate",
            "summary": "Locks, entry tools, and quiet getaways",
            "color": "#cbac81",
            "pools": [
                [
                    {"catalog": "ability", "ref": "midnight-pick-and-pull"},
                    {"catalog": "adventurerItem", "ref": "Thief's Compass"},
                    {"catalog": "adventurerItem", "ref": "Ball Bearings"},
                    {"catalog": "adventurerItem", "ref": "Grapnel"},
                    {"catalog": "scroll", "ref": "codex-magic-hand"},
                    {"catalog": "adventurerConsumable", "ref": "Morphing Clay"},
                    {"id": "vault-burglar-pin-choir", "name": "Pin Choir", "type": "Tool", "tags": ["scouting", "locks"], "effect": "Once per scene, press the fork against a mechanical lock. It plays one note per keyhole the same mechanism requires turned simultaneously. The notes are audible within Very Close range.", "description": "Most play solos. The locksmith fears a chord."},
                    {"id": "vault-burglar-telltale-felt", "name": "Telltale Felt", "type": "Consumable", "tags": ["detection", "security"], "effect": "Press this square across a door seam. Until the next rest its nap stands on end if the door opens, even if it closes again. Peel it away to read it by touch.", "description": "It always feels like stroking a cat backward."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Skeleton Key"},
                    {"catalog": "adventurerItem", "ref": "Ring of Silence"},
                    {"catalog": "adventurerItem", "ref": "Whisperstep Anklet"},
                    {"catalog": "ability", "ref": "midnight-stealth-expertise"},
                    {"catalog": "scroll", "ref": "codex-runic-lock"},
                    {"catalog": "adventurerConsumable", "ref": "Vial of Darksmoke"},
                    {"id": "vault-burglar-hinge-tick", "name": "Hinge Tick", "type": "Brooch", "tags": ["stealth", "entry"], "effect": "Once per short rest, clip it to a hinge you can reach. For a minute it eats all sound made by that hinge when the door moves.", "description": "Its belly swells at the first squeak."},
                    {"id": "vault-burglar-borrowed-tumbler", "name": "Borrowed Tumbler", "type": "Consumable", "tags": ["access", "utility"], "effect": "As you watch a mechanical lock being opened within Melee range, press this wax tooth to it. Before the scene ends, break the tooth in that same lock to unlock it once.", "description": "A surprisingly convincing temporary employee."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Acidpaste"},
                    {"catalog": "adventurerItem", "ref": "Infinite Bag"},
                    {"catalog": "scroll", "ref": "midnight-hush"},
                    {"catalog": "scroll", "ref": "codex-pass-through"},
                    {"catalog": "scroll", "ref": "grace-invisibility"},
                    {"id": "vault-burglar-listening-wedge", "name": "Listening Wedge", "type": "Tool", "tags": ["detection", "security"], "effect": "Once per long rest, press the wedge into a closed vault seam and spend 1 Hope. For a minute each working alarm on the far side within Very Close range makes a separate tooth vibrate. Touch a tooth to learn that alarm's trigger.", "description": "There is always room for one more tooth."},
                    {"id": "vault-burglar-dust-dividend", "name": "Dust Dividend", "type": "Pouch", "tags": ["stealth", "hope"], "effect": "Once per long rest, spend 1 Hope before crossing a dusty floor. Until you reach Close distance or stop, your footprints form on the ceiling directly above you instead.", "description": "Vault inspectors seldom look up."},
                    {"id": "vault-burglar-pressure-clerk", "name": "Pressure Clerk", "type": "Tool", "tags": ["defense", "traps"], "effect": "Once per short rest, mark 1 Stress as you lift an object from a pressure plate you can touch. The clerk supplies the exact missing weight for one minute. Its bell rings one turn before release.", "description": "The dial reads OCCUPIED in careful script."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Invisibility Potion"},
                    {"catalog": "adventurerItem", "ref": "Portal Frames"},
                    {"catalog": "adventurerItem", "ref": "Molepaw Mittens"},
                    {"catalog": "adventurerConsumable", "ref": "Featherstep Potion"},
                    {"id": "vault-burglar-overdraft-exit", "name": "Overdraft Exit", "type": "Consumable", "tags": ["escape", "mobility"], "effect": "Break this brass handle and spend 2 Hope against a wall at most an arm thick. For one round a person-sized exit opens to an unoccupied space on the far side. If there is no space the handle remains intact and the Hope is kept.", "description": "A plaque bills the masonry department."},
                    {"id": "vault-burglar-quiet-title", "name": "Quiet Title", "type": "Seal", "tags": ["stealth", "security"], "effect": "Once per long rest, spend 2 Hope to stamp one unattended chest you touch. For ten minutes opening it or removing contents cannot trigger alarms linked to that chest. Locks and harmful traps still function.", "description": "Even the alarm bell respects the paperwork."}
                ]
            ]
        },
        {
            "id": "undertaker",
            "name": "Undertaker Crate",
            "summary": "Funeral rites, burial gear, and restless dead",
            "color": "#b0a4ce",
            "pools": [
                [
                    {"catalog": "adventurerConsumable", "ref": "Warding Candle"},
                    {"catalog": "adventurerConsumable", "ref": "Deathseer's Powder"},
                    {"catalog": "adventurerConsumable", "ref": "Slayer's Salt"},
                    {"catalog": "scroll", "ref": "splendor-final-words"},
                    {"catalog": "scroll", "ref": "dread-umbral-veil"},
                    {"catalog": "ability", "ref": "splendor-reassurance"},
                    {"id": "undertaker-pallbearer-s-level", "name": "Pallbearer's Level", "type": "Tool", "tags": ["transport", "support"], "effect": "Once per scene, set the level on a stretcher or coffin. For ten minutes its contents stay level while the bearers climb or descend, provided someone holds each end.", "description": "The bubble wears a little black hat."},
                    {"id": "undertaker-mortuary-thimble", "name": "Mortuary Thimble", "type": "Thimble", "tags": ["identification", "scouting"], "effect": "Once per scene, touch the thimble to a corpse. It goes cold if that body was moved after death and stays warm otherwise.", "description": "It never comments on the workmanship."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Gravewarden's Bell"},
                    {"catalog": "adventurerItem", "ref": "Reliquary of the Sightless Saint"},
                    {"catalog": "scroll", "ref": "midnight-midnight-spirit"},
                    {"catalog": "scroll", "ref": "splendor-life-ward"},
                    {"id": "undertaker-viewing-glass", "name": "Viewing Glass", "type": "Lens", "tags": ["investigation", "burial"], "effect": "Once per short rest, hold this lens over a corpse. For one minute its last set of burial clothes appears over its body, including any crest or name sewn into them. Unburied bodies appear as they are.", "description": "Funeral tailors are very particular about hems."},
                    {"catalog": "ability", "ref": "grace-soothing-speech"},
                    {"id": "undertaker-wake-wick", "name": "Wake Wick", "type": "Consumable", "tags": ["detection", "spirits"], "effect": "Light the wick beside a corpse. For one minute its flame leans toward any incorporeal creature within Very Close range, pointing at the nearest if several are present.", "description": "It burns sideways at certain family reunions."},
                    {"id": "undertaker-last-address-label", "name": "Last Address Label", "type": "Consumable", "tags": ["tracking", "burial"], "effect": "Stick this label to a corpse or its container. Until the next dawn you know the direction to it while on the same floor. Removing the label ends the effect.", "description": "The forwarding fee is one black stamp."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Psychopomp's Shroud"},
                    {"catalog": "adventurerItem", "ref": "Ghoulskin Gloves"},
                    {"catalog": "adventurerItem", "ref": "Phoenix Feather"},
                    {"catalog": "scroll", "ref": "grace-share-the-burden"},
                    {"id": "undertaker-unfinished-eulogy", "name": "Unfinished Eulogy", "type": "Book", "tags": ["spirits", "support"], "effect": "Once per long rest, spend 1 Hope to read a truthful kindness aloud beside someone's remains. For one minute their willing spirit can move a fingertip-sized object within Melee range of the remains to point out a clue or give a sign.", "description": "The final line waits for an audience."},
                    {"catalog": "scroll", "ref": "midnight-dark-whispers"},
                    {"id": "undertaker-mourner-s-screen", "name": "Mourner's Screen", "type": "Veil", "tags": ["defense", "rescue"], "effect": "Once per short rest, spend 1 Hope when an ally within Close range falls unconscious. A black curtain hides the ally from sight until they move, someone touches them, or the scene ends.", "description": "The velvet draws itself without a whisper."},
                    {"id": "undertaker-casket-brake", "name": "Casket Brake", "type": "Fitting", "tags": ["control", "spirits"], "effect": "Once per long rest, mark 1 Stress to bar a closed, occupied coffin you touch. For one minute its occupant cannot leave by phasing or teleportation. The lid can still be broken or opened from outside.", "description": "Toothed wheels bite into empty air."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Necroprancer's Bell"},
                    {"catalog": "adventurerConsumable", "ref": "Death Tea"},
                    {"catalog": "adventurerConsumable", "ref": "Tears of the Undying Hero"},
                    {"catalog": "scroll", "ref": "splendor-resurrection"},
                    {"id": "undertaker-sixth-bearer-s-glove", "name": "Sixth Bearer's Glove", "type": "Glove", "tags": ["rescue", "mobility"], "effect": "Once per long rest, spend 2 Hope beside an unconscious willing ally. Six spectral bearers carry them and you to safe footing you can see within Far range, crossing gaps but passing through no barriers. The procession then disperses.", "description": "There are six shadows and only five sets of shoes."},
                    {"id": "undertaker-black-ribbon-reprieve", "name": "Black Ribbon Reprieve", "type": "Consumable", "tags": ["defense", "hope"], "effect": "Tie this ribbon to a willing living creature within Melee range and spend 2 Hope. Before the next rest, the first time they would mark their last HP, the ribbon frays and leaves that HP clear. The ribbon then dissolves.", "description": "The inscription leaves the date unfinished."}
                ]
            ]
        },
        {
            "id": "beast-handler",
            "name": "Beast Handler Crate",
            "summary": "Calls, harnesses, and creature care",
            "color": "#dba579",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Companion Case"},
                    {"catalog": "adventurerItem", "ref": "Piper Whistle"},
                    {"catalog": "adventurerItem", "ref": "Woven Net"},
                    {"catalog": "ability", "ref": "sage-gifted-tracker"},
                    {"catalog": "ability", "ref": "sage-natures-tongue"},
                    {"catalog": "scroll", "ref": "sage-natural-familiar"},
                    {"id": "beast-handler-kennel-tuning-fork", "name": "Kennel Tuning Fork", "type": "Tool", "tags": ["communication", "companions"], "effect": "Once per scene, strike the fork beside a willing beast. Choose hungry, hurting or frightened. It nudges your thumb if that condition applies now.", "description": "Veterinarians wipe the slobber off after each reading."},
                    {"id": "beast-handler-pawprint-blotter", "name": "Pawprint Blotter", "type": "Consumable", "tags": ["tracking", "scouting"], "effect": "Press this paper into one fresh animal track. A sketch immediately shows which of its feet left the track and whether it was favoring that limb.", "description": "The illustration always includes immaculate toenails."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Furball Bag"},
                    {"catalog": "adventurerItem", "ref": "Kingfisher's Net"},
                    {"catalog": "adventurerConsumable", "ref": "Bundle of Spiderlegs"},
                    {"catalog": "scroll", "ref": "sage-conjure-swarm"},
                    {"id": "beast-handler-scritch-counter", "name": "Scritch Counter", "type": "Glove", "tags": ["recovery", "companions"], "effect": "Once per short rest, spend a quiet minute grooming a willing animal companion within Melee range. Mark 1 Stress to let that companion clear 1 Stress.", "description": "The last finger keeps scratching after you stop."},
                    {"id": "beast-handler-first-foot-halter", "name": "First-Foot Halter", "type": "Harness", "tags": ["training", "mobility"], "effect": "Once per short rest, buckle it on a willing beast and walk a safe path up to Close distance. For a minute the beast sees your glowing footsteps and can follow them unaided, even in darkness.", "description": "The footprints always have hooves, regardless of the trainer."},
                    {"id": "beast-handler-fetch-spool", "name": "Fetch Spool", "type": "Harness", "tags": ["retrieval", "support"], "effect": "Once per short rest, clip the spool to a willing companion. For one minute it can send one unattended handheld item it picks up straight along the thread into your empty hand within Close range. An intervening barrier stops the transfer.", "description": "The thread winds to the sound of a wagging tail."},
                    {"id": "beast-handler-shedding-brush", "name": "Shedding Brush", "type": "Tool", "tags": ["concealment", "scent"], "effect": "Once per short rest, brush a willing beast and one willing crawler. For ten minutes the crawler smells like that beast to ordinary noses. Water washes the scent away.", "description": "Every handle eventually smells like wet dog."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Wildrider's Saddle"},
                    {"catalog": "adventurerConsumable", "ref": "Ogre Musk"},
                    {"catalog": "scroll", "ref": "sage-conjured-steeds"},
                    {"catalog": "ability", "ref": "bone-wrangle"},
                    {"id": "beast-handler-hatchery-sling", "name": "Hatchery Sling", "type": "Sling", "tags": ["defense", "companions"], "effect": "Once per short rest, catch a falling beast small enough to carry within Melee range. The sling inflates instantly, preventing falling damage to you both for that landing.", "description": "Its lining is printed with little cracked shells."},
                    {"id": "beast-handler-flock-marshal-s-pennant", "name": "Flock Marshal's Pennant", "type": "Flag", "tags": ["control", "herding"], "effect": "Once per long rest, plant this flag and spend 1 Hope. For a minute willing beasts within Close range see an illuminated lane leading to you. They can pass through each other's spaces along that lane without slowing.", "description": "The arrows are perfectly legible to geese."},
                    {"id": "beast-handler-burrow-blanket", "name": "Burrow Blanket", "type": "Blanket", "tags": ["shelter", "companions"], "effect": "Once per long rest, spend 1 Hope to tuck a willing companion under this blanket on soil. It rests in an air-filled pocket below the surface for up to ten minutes, emerging immediately if it chooses or the blanket is lifted.", "description": "A lump turns three circles underground."},
                    {"id": "beast-handler-lead-of-equal-stride", "name": "Lead of Equal Stride", "type": "Leash", "tags": ["mobility", "teamwork"], "effect": "Once per short rest, mark 1 Stress when a leashed willing beast within Melee range jumps a gap. If it lands safely, you follow instantly into a free space beside it. Release the lead to stay behind.", "description": "Its brass clasp has no patience for second thoughts."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Collar of Ascendancy"},
                    {"catalog": "adventurerItem", "ref": "Clay Companion"},
                    {"catalog": "adventurerConsumable", "ref": "Bonding Honey"},
                    {"id": "beast-handler-keeper-s-night-ladder", "name": "Keeper's Night Ladder", "type": "Ladder", "tags": ["rescue", "companions"], "effect": "Once per long rest, mark 2 Stress to unroll this ladder toward a willing stranded beast you see within Far range. For one minute it bridges the gap and provides footing shaped for that beast and one handler. It vanishes after both reach the near end.", "description": "The rungs have accommodated everything except a centipede on overtime."},
                    {"id": "beast-handler-menagerie-muster-bell", "name": "Menagerie Muster Bell", "type": "Bell", "tags": ["rescue", "companions"], "effect": "Once per long rest, spend 2 Hope and ring for up to three willing animal companions you can see within Far range. Each immediately appears in an empty space beside you with its worn gear.", "description": "The bell sounds like three different dinner bowls."},
                    {"id": "beast-handler-borrowed-hide-blanket", "name": "Borrowed Hide Blanket", "type": "Consumable", "tags": ["defense", "companions"], "effect": "Wrap a willing animal companion within Melee range and spend 1 Hope. Until the scene ends the first hit against it sheds a full-sized hollow pelt and deals no damage. Other effects of the hit still apply.", "description": "The empty coat trots three steps and sits."}
                ]
            ]
        },
        {
            "id": "dungeon-courier",
            "name": "Dungeon Courier Crate",
            "summary": "Parcel seals, dispatch riders, and express delivery",
            "color": "#80bddd",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Speaking Orbs"},
                    {"catalog": "adventurerItem", "ref": "Blackwing Quill"},
                    {"catalog": "adventurerItem", "ref": "Empty Chest"},
                    {"catalog": "adventurerItem", "ref": "Self-Tying Rope"},
                    {"catalog": "adventurerConsumable", "ref": "Stride Potion"},
                    {"catalog": "scroll", "ref": "codex-telepathy"},
                    {"id": "dungeon-courier-return-slip", "name": "Return Slip", "type": "Consumable", "tags": ["retrieval", "delivery"], "effect": "As you hand a willing creature a nonmagical handheld parcel, stick this slip to it. Within one minute that creature can tear the slip to return the parcel instantly to your empty hand within Close range.", "description": "The adhesive tastes faintly of regret."},
                    {"id": "dungeon-courier-signature-beetle", "name": "Signature Beetle", "type": "Brooch", "tags": ["verification", "delivery"], "effect": "Once per scene, show the beetle to a willing recipient. It records one spoken sentence in their voice and plays it once when you next tap its shell, then forgets it.", "description": "It insists on a middle initial."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Homing Compasses"},
                    {"catalog": "adventurerItem", "ref": "Returning Ring"},
                    {"catalog": "adventurerConsumable", "ref": "Replication Parchment"},
                    {"catalog": "adventurerConsumable", "ref": "Major Stride Potion"},
                    {"catalog": "adventurerItem", "ref": "Glider"},
                    {"catalog": "adventurerConsumable", "ref": "Displacement Token"},
                    {"id": "dungeon-courier-postman-s-elbow", "name": "Postman's Elbow", "type": "Brace", "tags": ["utility", "transport"], "effect": "Once per short rest, tap the brace while carrying a parcel in both hands. For one minute an invisible elbow operates ordinary unlocked latches within your Melee range while your hands remain full.", "description": "The hinge is polished from nudging doors marked PULL."},
                    {"id": "dungeon-courier-fragile-stamp", "name": "Fragile Stamp", "type": "Consumable", "tags": ["protection", "transport"], "effect": "Stamp one handheld container. Until the next rest, the first time it falls up to Far distance, it and its contents land gently. The stamp peels off on landing.", "description": "The letters bruise purple on impact."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Infinite Bag"},
                    {"catalog": "adventurerItem", "ref": "Gadiman's Backpack"},
                    {"catalog": "adventurerItem", "ref": "Stride Relic"},
                    {"catalog": "adventurerItem", "ref": "Portal Seed"},
                    {"catalog": "scroll", "ref": "codex-teleport"},
                    {"catalog": "scroll", "ref": "sage-conjured-steeds"},
                    {"id": "dungeon-courier-misroute-pigeon", "name": "Misroute Pigeon", "type": "Figurine", "tags": ["decoy", "stealth"], "effect": "Once per short rest, mark 1 Stress and whisper a destination within Far range you can see. A paper pigeon carries an illusory copy of your parcel there, visibly, then bursts into packing straw.", "description": "Its tiny cap reads TEMPORARY STAFF."},
                    {"id": "dungeon-courier-pneumatic-dispatch-cuff", "name": "Pneumatic Dispatch Cuff", "type": "Bracer", "tags": ["delivery", "support"], "effect": "Once per short rest, spend 1 Hope to send one handheld object through clear air to a willing creature you can see within Far range. They catch it immediately in an empty hand.", "description": "A soft thump is followed by the smell of hot envelopes."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Warp Pendant"},
                    {"catalog": "adventurerItem", "ref": "Portal Frames"},
                    {"catalog": "adventurerItem", "ref": "Gem of Alacrity"},
                    {"catalog": "adventurerConsumable", "ref": "Featherstep Potion"},
                    {"id": "dungeon-courier-dead-letter-window", "name": "Dead Letter Window", "type": "Badge", "tags": ["delivery", "rescue"], "effect": "Once per long rest, spend 2 Hope and name a willing creature on the same floor who previously accepted a parcel from you. For one minute a palm-sized window joins your hands. You may exchange one handheld object each, then it closes.", "description": "The clerk on the far side has your handwriting."},
                    {"id": "dungeon-courier-priority-overnight", "name": "Priority Overnight", "type": "Consumable", "tags": ["preservation", "transport"], "effect": "Seal one unattended nonliving object up to human size in this mail sack and spend 2 Hope. Until you open the sack or finish a long rest, the object weighs as much as a letter and time does not pass for it. The sack cannot hold another container with contents.", "description": "The delivery date is yesterday, crossed out."}
                ]
            ]
        },
        {
            "id": "lamplighter",
            "name": "Lamplighter Crate",
            "summary": "Flame tending, lamp glass & borrowed light",
            "color": "#ffc56d",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Alistair's Torch"},
                    {"catalog": "adventurerItem", "ref": "Fire Jar"},
                    {"catalog": "adventurerConsumable", "ref": "Warding Candle"},
                    {"catalog": "adventurerConsumable", "ref": "Glowmoss Mushroom"},
                    {"id": "lamplighter-wick-cricket", "name": "Wick Cricket", "type": "Tool", "tags": ["illumination", "detection"], "effect": "Once per scene, touch a cold wick. The cricket chirps once for each hour since it last burned, up to six.", "description": "It winters in matchboxes."},
                    {"id": "lamplighter-shy-mantle", "name": "Shy Mantle", "type": "Lantern", "tags": ["illumination", "stealth"], "effect": "Once per scene, hood a lamp you carry. For one minute its light is visible only within Melee range.", "description": "Moths queue around your boots."},
                    {"id": "lamplighter-smudge-ladder", "name": "Smudge Ladder", "type": "Consumable", "tags": ["illumination", "tracking"], "effect": "Rub this soot on one doorframe. Until the next rest, each creature crossing leaves one glowing tally on the frame.", "description": "The fifth stroke always slants."},
                    {"id": "lamplighter-pilot-pea", "name": "Pilot Pea", "type": "Consumable", "tags": ["illumination", "ignition"], "effect": "Crack the pea against one damp ordinary torch or candle in reach. It lights immediately and resists rain for ten minutes.", "description": "The pod rattles even when empty."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Mandragorian Torch"},
                    {"catalog": "adventurerConsumable", "ref": "Sunlight Orb"},
                    {"catalog": "adventurerItem", "ref": "Arcane Prism"},
                    {"id": "lamplighter-twinwick-snips", "name": "Twinwick Snips", "type": "Tool", "tags": ["illumination", "support"], "effect": "Once per short rest, cut a burning wick. Its severed tip lights one ally's fingertip within Close range for a scene. They can snuff it at will.", "description": "Their shadow wears a brass cap."},
                    {"id": "lamplighter-shutter-alphabet", "name": "Shutter Alphabet", "type": "Lantern", "tags": ["illumination", "communication"], "effect": "Once per scene, aim at a willing creature you see within Far range. Flash up to twelve words only they can read, instantly.", "description": "The lens blinks at punctuation."},
                    {"id": "lamplighter-amber-drip-tray", "name": "Amber Drip Tray", "type": "Tool", "tags": ["illumination", "detection"], "effect": "Once per short rest, hold the tray below a lit lamp. For one minute footprints in its light glow for three breaths after each step, including invisible feet.", "description": "Wax pools in the shape of toes."},
                    {"id": "lamplighter-comfort-wick", "name": "Comfort Wick", "type": "Consumable", "tags": ["illumination", "stress", "support"], "effect": "During a rest, burn the wick while a willing ally tells you what kept them awake. They clear 1 extra Stress when the wick burns out.", "description": "The smoke curls under the blanket."},
                    {"id": "lamplighter-sunspout-spanner", "name": "Sunspout Spanner", "type": "Tool", "tags": ["illumination", "utility"], "effect": "Once per scene, touch two ordinary lamps within Melee range. Transfer all remaining fuel between them without spilling any, up to the receiving lamp's capacity.", "description": "Its jaw is always oily."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Moonlight Orb"},
                    {"catalog": "adventurerConsumable", "ref": "Hopehold Flare"},
                    {"catalog": "scroll", "ref": "splendor-bolt-beacon"},
                    {"id": "lamplighter-spillglass-globe", "name": "Spillglass Globe", "type": "Lantern", "tags": ["illumination", "defense"], "effect": "Once per short rest, when a flame would deal damage to a creature within Close range, mark 1 Stress. The globe swallows the flame around that creature and reduces its damage severity by one step.", "description": "An orange fish swims behind the glass afterward."},
                    {"id": "lamplighter-fusewalk-lantern", "name": "Fusewalk Lantern", "type": "Lantern", "tags": ["illumination", "mobility", "hope"], "effect": "Once per short rest, spend 1 Hope beside a lit lamp. Step out beside a second lit lamp you see within Close range, extinguishing both immediately.", "description": "There is a brass door in every flame."},
                    {"id": "lamplighter-penny-dusk", "name": "Penny Dusk", "type": "Consumable", "tags": ["illumination", "concealment"], "effect": "Press this coin to a lamp. For one scene, light from that lamp conceals written words within Very Close range from everyone except the person holding the coin. The coin melts at scene end.", "description": "The mint struck it at sundown."},
                    {"id": "lamplighter-flare-guarantor", "name": "Flare Guarantor", "type": "Brooch", "tags": ["illumination", "rescue"], "effect": "Once per short rest, pin this to a willing ally. If they mark HP before the scene ends, a stationary beacon above them shows their location to you through intervening walls for one minute.", "description": "The sponsor charges by the lumen."},
                    {"id": "lamplighter-lens-of-lean-shadows", "name": "Lens of Lean Shadows", "type": "Lens", "tags": ["illumination", "reconnaissance"], "effect": "Once per short rest, shine a lamp through the lens at one closed door in reach. For three breaths, moving creatures within Very Close range on its far side cast silhouettes on your side.", "description": "The shadows lean in to listen."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Blinding Orb"},
                    {"catalog": "scroll", "ref": "splendor-stunning-sunlight"},
                    {"id": "lamplighter-lampwright-s-aurora", "name": "Lampwright's Aurora", "type": "Lantern", "tags": ["illumination", "support", "hope"], "effect": "Once per long rest, spend 2 Hope to hang this lamp. For one scene, up to four allies within Close range can each snuff one ribbon of light when marking Stress to mark 1 less Stress.", "description": "Each ribbon smells of a different street at dawn."},
                    {"id": "lamplighter-last-lamp-on-the-landing", "name": "Last Lamp on the Landing", "type": "Lantern", "tags": ["illumination", "rescue"], "effect": "Once per long rest, light this lamp and leave it standing. For one scene, the first willing ally within Far range who would fall into a pit appears beside it instead. The lamp goes dark.", "description": "There is a dent where somebody landed."},
                    {"id": "lamplighter-whiteout-hood", "name": "Whiteout Hood", "type": "Hood", "tags": ["illumination", "defense"], "effect": "Once per long rest, when a visible adversary targets you with a ranged attack, spend 1 Hope. Your hood flares and the attack automatically misses you. You shine visibly for the rest of the scene.", "description": "Its care label forbids polishing indoors."},
                    {"id": "lamplighter-borrowed-noon", "name": "Borrowed Noon", "type": "Consumable", "tags": ["illumination", "daylight"], "effect": "Break this sun ampoule above a fixed point. For one scene, mundane and magical darkness within Close range of that point recede and creatures there count as standing in sunlight.", "description": "The shadow of a clock hand sweeps across the floor."}
                ]
            ]
        },
        {
            "id": "pit-orchestra",
            "name": "Pit Orchestra Crate",
            "summary": "Cues, ensemble timing & enchanted instruments",
            "color": "#d8a6e8",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Piper Whistle"},
                    {"catalog": "adventurerItem", "ref": "Hollowbark Horn"},
                    {"catalog": "adventurerConsumable", "ref": "Lyrebird Lozenge"},
                    {"id": "pit-orchestra-rosin-mouse", "name": "Rosin Mouse", "type": "Tool", "tags": ["musicianship", "repair"], "effect": "Once per scene, stroke a broken ordinary instrument string with the mouse. It knots itself in tune for the rest of the scene.", "description": "It nibbles the frayed ends."},
                    {"id": "pit-orchestra-footnote-pedal", "name": "Footnote Pedal", "type": "Pedal", "tags": ["musicianship", "communication"], "effect": "Once per scene, tap a rhythm of up to eight beats. For one minute, a willing ally touching the same floor within Close range feels the rhythm repeat in their soles.", "description": "The pedal is stamped QUIET PLEASE."},
                    {"id": "pit-orchestra-page-turner-s-thumb", "name": "Page-Turner's Thumb", "type": "Ring", "tags": ["musicianship", "utility"], "effect": "Once per scene, point at an open book within Very Close range. For one minute, its pages turn in either direction each time you wink.", "description": "The brass nail is chewed flat."},
                    {"id": "pit-orchestra-hollow-reed-rest", "name": "Hollow Reed Rest", "type": "Reed", "tags": ["musicianship", "detection"], "effect": "Once per scene, blow across this reed beside a wall. A second note answers if there is an open space immediately beyond the wall within Melee range.", "description": "Masons hate the encore."},
                    {"id": "pit-orchestra-applause-mute", "name": "Applause Mute", "type": "Mute", "tags": ["musicianship", "stealth"], "effect": "Once per scene, cap an instrument in reach. For one minute only you hear its music, even if someone else plays it.", "description": "The velvet is embroidered with one tiny ear."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Traveler's Bell"},
                    {"catalog": "adventurerItem", "ref": "Ring of Silence"},
                    {"catalog": "adventurerItem", "ref": "Gravewarden's Bell"},
                    {"id": "pit-orchestra-upbeat-baton", "name": "Upbeat Baton", "type": "Baton", "tags": ["musicianship", "mobility"], "effect": "Once per short rest, when a willing ally within Close range hears your count of four, they may immediately stand from prone without using their spotlight.", "description": "It conducts the floorboards first."},
                    {"id": "pit-orchestra-split-lip-cornet", "name": "Split-Lip Cornet", "type": "Instrument", "tags": ["musicianship", "decoy"], "effect": "Once per scene, point at an unoccupied spot you see within Close range. One loud brass note sounds there instantly.", "description": "Its bell points left when you aim right."},
                    {"id": "pit-orchestra-cadence-cork", "name": "Cadence Cork", "type": "Consumable", "tags": ["musicianship", "support", "stress"], "effect": "When an ally within Very Close range marks Stress, pop the cork and match their breathing for one uninterrupted minute. They clear 1 Stress at the end.", "description": "The stopper taps the bottle in slow time."},
                    {"id": "pit-orchestra-tuning-spoon", "name": "Tuning Spoon", "type": "Tool", "tags": ["musicianship", "detection"], "effect": "Once per scene, strike an unattended metal object. For one minute the spoon hums louder as you approach any broken-off piece of it within Close range.", "description": "Its handle curls toward the missing note."},
                    {"id": "pit-orchestra-duet-pegs", "name": "Duet Pegs", "type": "Instrument", "tags": ["musicianship", "communication"], "effect": "Once per short rest, give one peg to a willing ally. For a scene, either holder can hum a pitch and the other hears it within Far range, through walls.", "description": "Each peg is half a semitone lonely."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Cacophonous Concoction"},
                    {"catalog": "scroll", "ref": "grace-encore"},
                    {"id": "pit-orchestra-downbeat-drum", "name": "Downbeat Drum", "type": "Instrument", "tags": ["musicianship", "control", "stress"], "effect": "Once per short rest, mark 1 Stress and strike the head while a moving adversary within Close range is on the ground. Its movement ends immediately at its current spot.", "description": "The drumhead is a retired dance floor."},
                    {"id": "pit-orchestra-fermata-fork", "name": "Fermata Fork", "type": "Tool", "tags": ["musicianship", "timing"], "effect": "Once per short rest, strike the fork as a touched mundane sound-producing object starts ringing. It sustains exactly that sound at the same volume for one minute, even if removed from its source.", "description": "The prongs refuse to take a breath."},
                    {"id": "pit-orchestra-emergency-bass-line", "name": "Emergency Bass Line", "type": "Instrument", "tags": ["musicianship", "rescue", "hope"], "effect": "Once per short rest, spend 1 Hope when an ally within Close range slips from a ledge. A vibrating string holds them at ledge height until the end of their next action.", "description": "The thickest string has finger-shaped dents."},
                    {"id": "pit-orchestra-triangle-of-places", "name": "Triangle of Places", "type": "Instrument", "tags": ["musicianship", "positioning"], "effect": "Once per short rest, three willing creatures within Very Close range each touch a corner. Ring it to rotate all three immediately into the next creature's space clockwise.", "description": "The invoice lists three standing tickets."},
                    {"id": "pit-orchestra-soundcheck-shell", "name": "Soundcheck Shell", "type": "Shell", "tags": ["musicianship", "reconnaissance"], "effect": "Once per short rest, place this shell against an opening in reach. For one minute, hear from the nearest space beyond it where a human voice could carry, up to Far range.", "description": "Someone has scratched GOOD ACOUSTICS inside."},
                    {"id": "pit-orchestra-ovation-cuff", "name": "Ovation Cuff", "type": "Cuff", "tags": ["musicianship", "teamwork", "hope"], "effect": "Once per short rest, after you Help an Ally and their roll succeeds with Hope, choose another ally who heard your accompaniment within Close range. They gain 1 Hope.", "description": "Its little silver hands clap for the understudy."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Jar of Lost Voices"},
                    {"catalog": "adventurerConsumable", "ref": "Necroprancer's Bell"},
                    {"id": "pit-orchestra-intermission-gong", "name": "Intermission Gong", "type": "Instrument", "tags": ["musicianship", "defense", "hope"], "effect": "Once per long rest, spend 2 Hope and ring the gong. Until your next action or anyone inside attacks, ranged attacks cannot cross a stationary circle of Very Close radius centered on the gong.", "description": "A velvet curtain falls out of the note."},
                    {"id": "pit-orchestra-second-chair-s-bow", "name": "Second Chair's Bow", "type": "Bow", "tags": ["musicianship", "support"], "effect": "Once per long rest, when a willing ally within Close range would mark 2 or more HP, draw the bow across your arm. Transfer 1 of those HP to yourself and let that ally clear 1 Stress immediately.", "description": "The wood carries scratches from both seats."},
                    {"id": "pit-orchestra-reprise-reel", "name": "Reprise Reel", "type": "Reel", "tags": ["musicianship", "mobility", "hope"], "effect": "Once per long rest, spend 2 Hope to record the positions of up to three willing allies within Close range. Before the scene ends, rewind once to return each willing ally within Close range to their recorded space if empty.", "description": "The tape spools backward to polite coughing."},
                    {"id": "pit-orchestra-final-rest-bar", "name": "Final Rest Bar", "type": "Consumable", "tags": ["musicianship", "silence"], "effect": "Snap this length of ivory. For one minute, sound cannot enter or leave a stationary Very Close radius around you. Sound within the area travels normally.", "description": "The inscription is a full measure of blank paper."}
                ]
            ]
        },
        {
            "id": "casino",
            "name": "Casino Crate",
            "summary": "Table stakes, crooked wagers & cashing out",
            "color": "#ed9c96",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Loaded Dice"},
                    {"id": "casino-buy-in-button", "name": "Buy-In Button", "type": "Token", "tags": ["wagering", "teamwork"], "effect": "Once per scene, two willing allies in reach each whisper a number from one to six into the button. If they match, both hear a chime only they can hear; otherwise the button stays silent.", "description": "The dealer calls this a conversation fee."},
                    {"id": "casino-sleeve-inspector", "name": "Sleeve Inspector", "type": "Cuff", "tags": ["wagering", "detection"], "effect": "Once per scene, deal one ordinary card to a willing creature in reach. Until it leaves their possession or the scene ends, your cuff tingles if they exchange it for another.", "description": "It took early retirement from the security desk."},
                    {"id": "casino-railbird-glass", "name": "Railbird Glass", "type": "Lens", "tags": ["wagering", "scouting"], "effect": "Once per scene, watch a mundane die roll through the glass. You learn whether weight, magnets or magic biased that roll, even if the die is now covered.", "description": "The lens has never blinked on a six."},
                    {"id": "casino-copper-ante", "name": "Copper Ante", "type": "Consumable", "tags": ["wagering", "distraction"], "effect": "Flick the chip onto an empty spot within Close range. It makes the sound of a purse spilling for ten seconds, then vanishes.", "description": "Every coin sounds slightly more valuable than the last."},
                    {"id": "casino-house-felt", "name": "House Felt", "type": "Cloth", "tags": ["wagering", "stealth"], "effect": "Once per scene, lay the cloth on a surface in reach. For one minute, handheld objects landing on it make no noise and cannot bounce off.", "description": "The pile always leans toward the dealer."},
                    {"id": "casino-marked-corner", "name": "Marked Corner", "type": "Consumable", "tags": ["wagering", "tracking"], "effect": "Tear the corner off this ticket and slip the rest into an unattended handheld object. For a scene the corner warms when pointed toward the object within Close range.", "description": "A punched star casts a crooked shadow."},
                    {"id": "casino-change-cage", "name": "Change Cage", "type": "Purse", "tags": ["wagering", "utility"], "effect": "Once per scene, place ordinary coins inside and shut the latch. They emerge in smaller denominations of the same currency and total value if such denominations exist.", "description": "A tiny clerk asks if you really need all those pennies."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Cheater's Coin"},
                    {"id": "casino-cold-table-rake", "name": "Cold Table Rake", "type": "Tool", "tags": ["wagering", "retrieval"], "effect": "Once per scene, point at one loose coin, die or token within Close range. It slides along an unobstructed surface to your hand immediately.", "description": "The tines are filed to fit a rigged wheel."},
                    {"id": "casino-side-pot", "name": "Side Pot", "type": "Cup", "tags": ["wagering", "hope", "support"], "effect": "Once per short rest, before an ally within Close range makes an action roll, spend 1 Hope and predict Hope or Fear. If the matching die is higher, the ally gains 1 Hope after the roll.", "description": "The cup sweats while the dice settle."},
                    {"id": "casino-split-stake", "name": "Split Stake", "type": "Token", "tags": ["wagering", "defense"], "effect": "Once per short rest, before you and a willing ally in reach face the same hazard, name one of you. That creature gains +2 to their next reaction roll against the hazard this scene; the other takes −1 to theirs.", "description": "The chip breaks into conspicuously unequal halves."},
                    {"id": "casino-burn-card", "name": "Burn Card", "type": "Consumable", "tags": ["wagering", "concealment"], "effect": "Tear this card after writing a sentence on it. For a minute, the sentence appears on the next blank playing card touched by the willing ally you name within Close range.", "description": "The ashes smell of clean linen."},
                    {"id": "casino-tip-tray", "name": "Tip Tray", "type": "Tool", "tags": ["wagering", "social"], "effect": "Once per scene, set a coin on the tray and ask a willing creature in reach a yes-or-no question. They may silently choose either face of the coin to answer; only you see the result.", "description": "The velvet hides more blushes than chips."},
                    {"id": "casino-blind-bid-bell", "name": "Blind Bid Bell", "type": "Bell", "tags": ["wagering", "negotiation"], "effect": "Once per scene, up to six willing bidders in Close range whisper an offer into their palms. Ring to announce the highest amount and bidder immediately without revealing the other offers.", "description": "It rings twice for a tie and names both."},
                    {"id": "casino-comp-slip", "name": "Comp Slip", "type": "Consumable", "tags": ["wagering", "recovery"], "effect": "During a rest, redeem the slip by handing an ally a ration you own. If they eat it and you forgo eating that ration, they clear 1 additional Stress.", "description": "Complimentary meals are billed to the nearest friend."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Eclipse Coin"},
                    {"id": "casino-all-in-plaque", "name": "All-In Plaque", "type": "Consumable", "tags": ["wagering", "risk"], "effect": "Break this plaque before rolling damage on your successful attack. Roll a d6. On 1–2 halve the total damage, rounding up; on 3–6 add 2d8 damage. Resolve only this attack.", "description": "The cheque is signed in pencil."},
                    {"id": "casino-bust-insurance", "name": "Bust Insurance", "type": "Brooch", "tags": ["wagering", "stress", "defense"], "effect": "Once per short rest, before your action roll, mark 1 Stress to insure it. If the roll fails, reduce the first damage severity you suffer as its immediate consequence by one step.", "description": "The claims agent lives in the clasp."},
                    {"id": "casino-double-zero-marble", "name": "Double-Zero Marble", "type": "Consumable", "tags": ["wagering", "mobility"], "effect": "Drop the marble and pick two empty spaces on the same floor within Close range. Roll a d6. On an odd result you instantly occupy the first; on even, the second.", "description": "Both pockets are painted green."},
                    {"id": "casino-cut-card-gate", "name": "Cut Card Gate", "type": "Card", "tags": ["wagering", "control"], "effect": "Once per short rest, slide the card beneath a closed ordinary door you touch. For a minute the door opens only after someone on either side names a suit. Post the winning suit on one side of your choice.", "description": "House odds favor reading the sign."},
                    {"id": "casino-payout-handle", "name": "Payout Handle", "type": "Tool", "tags": ["wagering", "hope", "stress"], "effect": "Once per short rest, spend 1 Hope and pull the lever. Roll a d6. On 1–2 mark 1 Stress; on 3–5 clear 1 Stress; on 6 you and an ally within Close range each clear 1 Stress.", "description": "The cherries have bags under their eyes."},
                    {"id": "casino-dealer-s-cutaway", "name": "Dealer's Cutaway", "type": "Sleeve", "tags": ["wagering", "retrieval"], "effect": "Once per short rest, tuck a handheld item into this sleeve and spend 1 Hope. Until scene end it occupies no space and can be drawn only by you. It drops at your feet when time expires.", "description": "The lining is green on both sides."},
                    {"id": "casino-stakeout-visor", "name": "Stakeout Visor", "type": "Visor", "tags": ["wagering", "detection"], "effect": "Once per short rest, observe a game of chance for one minute. Ask the GM which visible participant most recently tampered with its equipment, or learn that none did.", "description": "The brim is permanently stained with coffee."}
                ],
                [
                    {"id": "casino-cashier-s-last-window", "name": "Cashier's Last Window", "type": "Token", "tags": ["wagering", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope and give this chip to a willing ally in reach. Before scene end they may cash it in to appear beside you from Far range or nearer, provided there is an empty space.", "description": "The teller draws the blind behind them."},
                    {"id": "casino-veto-chip", "name": "Veto Chip", "type": "Token", "tags": ["wagering", "control", "stress"], "effect": "Once per long rest, when a visible adversary rolls damage against you, mark 2 Stress to remove its single highest damage die before totaling. Leave all flat modifiers in place.", "description": "The house reserves the right to refuse service."},
                    {"id": "casino-royal-flush-valve", "name": "Royal Flush Valve", "type": "Tool", "tags": ["wagering", "escape"], "effect": "Once per long rest, turn the handle on a mundane table you touch. For one minute, its underside opens into an empty booth for up to four willing creatures. When time expires they emerge beside the table.", "description": "The booth serves tap water and no questions."},
                    {"id": "casino-debt-collector-s-marker", "name": "Debt Collector's Marker", "type": "Token", "tags": ["wagering", "damage", "hope"], "effect": "Once per long rest, spend 2 Hope after an adversary within Close range marks HP from your attack. Before scene end, the next ally who hits that adversary may cash the marker for an extra 1d8 damage on that hit.", "description": "The chalk writes PAID across the target's shadow."},
                    {"id": "casino-jackpot-apron", "name": "Jackpot Apron", "type": "Apron", "tags": ["wagering", "support"], "effect": "Once per long rest, when you roll a critical success, shake the apron. Up to three allies within Close range may each immediately move to an empty spot within Very Close range of themselves.", "description": "The pockets empty with the noise of a small riot."},
                    {"catalog": "adventurerConsumable", "ref": "Gambler's Fallacy"}
                ]
            ]
        },
        {
            "id": "quarry",
            "name": "Quarry Crate",
            "summary": "Stone cutting, haulage & controlled cave-ins",
            "color": "#d6b083",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Grapnel"},
                    {"catalog": "adventurerItem", "ref": "Collapsible Pole"},
                    {"catalog": "adventurerItem", "ref": "Suspended Rod"},
                    {"catalog": "adventurerConsumable", "ref": "Morphing Clay"},
                    {"id": "quarry-seam-whisker", "name": "Seam Whisker", "type": "Gauge", "tags": ["stonework", "detection"], "effect": "Once per scene, run the wire across a stone block in reach. It bends toward the nearest natural crack in that block within Very Close range, or stays straight.", "description": "It came from a granite catfish."},
                    {"id": "quarry-dust-biscuit", "name": "Dust Biscuit", "type": "Consumable", "tags": ["stonework", "protection"], "effect": "Bite the biscuit. For ten minutes you can breathe airborne rock dust without coughing or choking. You still need air.", "description": "It tastes better after the first collapse."},
                    {"id": "quarry-wedge-choir", "name": "Wedge Choir", "type": "Tool", "tags": ["stonework", "communication"], "effect": "Once per scene, seat two wedges in the same rock face within Close range. For a minute, taps on one sound from the other at the same volume.", "description": "Apprentices learn to knock before cutting."},
                    {"id": "quarry-load-line-ink", "name": "Load Line Ink", "type": "Consumable", "tags": ["stonework", "safety"], "effect": "Trace a line across a touched stone support. Until your next rest it glows red whenever its current load is enough to crack it.", "description": "The label says to read before standing underneath."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Stonemason's Fortune"},
                    {"catalog": "adventurerItem", "ref": "Titan's Girdle"},
                    {"catalog": "adventurerItem", "ref": "Greatstone"},
                    {"id": "quarry-chip-catcher", "name": "Chip Catcher", "type": "Apron", "tags": ["stonework", "defense"], "effect": "Once per short rest, when flying stone fragments would hit you, turn out the apron to gain +2 on your reaction roll against that hazard.", "description": "The pockets sort gravel by insult."},
                    {"id": "quarry-gravity-skip", "name": "Gravity Skip", "type": "Cart", "tags": ["stonework", "transport"], "effect": "Once per short rest, load a stone up to human size into this handcart. For one scene one person can pull it across level ground as easily as an empty cart.", "description": "It squeaks only on payday."},
                    {"id": "quarry-chisel-of-quiet-hours", "name": "Chisel of Quiet Hours", "type": "Tool", "tags": ["stonework", "stealth"], "effect": "Once per scene, tap the chisel against ordinary stone. For one minute your stonecutting within Melee range is silent, though its marks and dust remain visible.", "description": "The night shift gave it a medal."},
                    {"id": "quarry-shale-shingles", "name": "Shale Shingles", "type": "Consumable", "tags": ["stonework", "shelter"], "effect": "Unwrap the stack against a wall. It fans into a sloped roof over two adjacent creatures for a scene, shielding them from falling gravel and rain.", "description": "Every tile bears a tiny union seal."},
                    {"id": "quarry-borehole-eye", "name": "Borehole Eye", "type": "Lens", "tags": ["stonework", "scouting"], "effect": "Once per scene, place the lens against a crack in stone. For one minute you see from any connected opening within Very Close range large enough for a grain of sand.", "description": "The view smells of wet slate."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Acidpaste"},
                    {"catalog": "scroll", "ref": "splendor-shape-material"},
                    {"catalog": "scroll", "ref": "arcana-earthquake"},
                    {"id": "quarry-face-jack", "name": "Face Jack", "type": "Tool", "tags": ["stonework", "control", "hope"], "effect": "Once per short rest, spend 1 Hope to jack up a contiguous patch of ordinary stone within Melee range. Raise an area big enough for two standing creatures by one body height for the scene.", "description": "The handle winds itself back at quitting time."},
                    {"id": "quarry-scree-skates", "name": "Scree Skates", "type": "Boots", "tags": ["stonework", "mobility"], "effect": "Once per short rest, on a rocky downhill slope, slide to a visible lower point within Far range without falling or rolling for unstable footing. Stop at the first obstruction.", "description": "Their brakes are two deeply pessimistic teeth."},
                    {"id": "quarry-benchman-s-braces", "name": "Benchman's Braces", "type": "Braces", "tags": ["stonework", "rescue", "stress"], "effect": "Once per short rest, mark 1 Stress when a stone ceiling starts collapsing within Close range. Hold a person-sized opening clear for one minute while you remain stationary beneath it.", "description": "They fasten with keystones instead of buckles."},
                    {"id": "quarry-fault-dividend", "name": "Fault Dividend", "type": "Consumable", "tags": ["stonework", "control"], "effect": "Press this wafer into exposed ordinary rock in reach. Once before scene end, snap your fingers to split off one marked slab up to door size. It falls according to gravity.", "description": "The quarry pays by the fracture."},
                    {"id": "quarry-ballast-dolly", "name": "Ballast Dolly", "type": "Tool", "tags": ["stonework", "positioning"], "effect": "Once per short rest, touch a loose boulder up to wagon size. For a minute, it rolls at walking speed along a level route you trace within Close range, stopping against any creature or obstruction.", "description": "The tiny iron wheels appear only underneath."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Molepaw Mittens"},
                    {"catalog": "adventurerItem", "ref": "Gem of Might"},
                    {"id": "quarry-keystone-dividend", "name": "Keystone Dividend", "type": "Keystone", "tags": ["stonework", "defense", "hope"], "effect": "Once per long rest, spend 2 Hope and fit the wedge into rocky ground. A stone arch rises over a Very Close area for one scene. Creatures underneath reduce overhead impact damage by one severity step.", "description": "The arch resembles two enormous clasped hands."},
                    {"id": "quarry-mountain-s-spare-rib", "name": "Mountain's Spare Rib", "type": "Consumable", "tags": ["stonework", "rescue"], "effect": "Break this stone strut inside a failing tunnel. For ten minutes the natural tunnel within Close range remains open and holds back loose debris. When it expires, normal gravity resumes.", "description": "It creaks a little louder every minute."},
                    {"id": "quarry-offcut-stair", "name": "Offcut Stair", "type": "Tool", "tags": ["stonework", "mobility", "hope"], "effect": "Once per long rest, spend 2 Hope and tap a bare cliff. For one scene a stair cuts itself along the surface to a point you see within Far range. The chips fold back into place afterward.", "description": "The top step has a lunch pail carved into it."},
                    {"id": "quarry-granite-overtime-bell", "name": "Granite Overtime Bell", "type": "Bell", "tags": ["stonework", "terrain"], "effect": "Once per long rest, ring against a natural stone wall. A person-wide tunnel opens straight through up to Close distance for one minute. When it closes, occupants slide safely to the nearer end.", "description": "The echo clocks out one breath late."}
                ]
            ]
        },
        {
            "id": "clockmaker",
            "name": "Clockmaker Crate",
            "summary": "Escapements, winding keys & stolen seconds",
            "color": "#97cad9",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Windup Toy"},
                    {"catalog": "adventurerItem", "ref": "Ball Bearings"},
                    {"id": "clockmaker-lunchbreak-watch", "name": "Lunchbreak Watch", "type": "Watch", "tags": ["horology", "perception"], "effect": "Once per scene, set a silent alarm for any interval up to one hour. At the chosen moment only you feel a tap, even if asleep.", "description": "The dial has a sandwich where twelve belongs."},
                    {"id": "clockmaker-backlash-gauge", "name": "Backlash Gauge", "type": "Gauge", "tags": ["horology", "detection"], "effect": "Once per scene, touch a mundane moving mechanism. The pointer shows which visible moving part will come to rest first if power is cut now.", "description": "Its needle is habitually ahead of itself."},
                    {"id": "clockmaker-secondhand-oil", "name": "Secondhand Oil", "type": "Consumable", "tags": ["horology", "repair"], "effect": "Oil a jammed mundane gear in reach. For one minute it can rotate freely despite rust or grit. Missing parts still need replacement.", "description": "Every drop falls one tick late."},
                    {"id": "clockmaker-mainspring-pin", "name": "Mainspring Pin", "type": "Tool", "tags": ["horology", "utility"], "effect": "Once per scene, insert the pin into a hand-sized mechanism and turn it once. The pin supplies ten more turns in the same direction over one minute.", "description": "The little handle develops a blister."},
                    {"id": "clockmaker-borrowed-tick", "name": "Borrowed Tick", "type": "Token", "tags": ["horology", "stealth"], "effect": "Once per scene, touch the token to a ticking mechanism. For one minute its ticking comes from the token instead, regardless of where you carry it.", "description": "Pocket it and your trousers sound expensive."},
                    {"id": "clockmaker-pendulum-bobbin", "name": "Pendulum Bobbin", "type": "Tool", "tags": ["horology", "precision"], "effect": "Once per scene, release the bobbin on its thread. For one minute, it hangs straight toward local gravity despite wind or sideways acceleration.", "description": "Its weight is stamped DOWN."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Enchanter's Loupe"},
                    {"id": "clockmaker-minute-minder", "name": "Minute Minder", "type": "Watch", "tags": ["horology", "support"], "effect": "Once per short rest, touch a willing ally and name an action they intend to take within a minute. Their wrist chimes immediately before the minute ends or when they start that action, whichever comes first.", "description": "The second hand points accusingly."},
                    {"id": "clockmaker-counterweight-cuff", "name": "Counterweight Cuff", "type": "Cuff", "tags": ["horology", "mobility"], "effect": "Once per short rest, attach the cuff to a fixed point above you within reach. It winches you and your worn gear straight up one body length immediately.", "description": "A brass acorn drops the same distance."},
                    {"id": "clockmaker-ratchet-stop", "name": "Ratchet Stop", "type": "Tool", "tags": ["horology", "control"], "effect": "Once per scene, fit the stop to one exposed wheel no taller than you. For one minute it can turn only in the direction you choose. Removing the stop ends the effect.", "description": "The teeth chatter when asked to reverse."},
                    {"id": "clockmaker-spare-hand-kit", "name": "Spare Hand Kit", "type": "Tool", "tags": ["horology", "utility"], "effect": "Once per short rest, wind a detached clock hand and place it on a surface. For one minute it holds one small stationary part firmly in place, freeing your hands.", "description": "It points to whatever you last dropped."},
                    {"id": "clockmaker-minute-glass-gum", "name": "Minute Glass Gum", "type": "Consumable", "tags": ["horology", "timing"], "effect": "Press this gum across an ordinary latch you touch and set a delay of up to ten minutes. It holds the latch shut until the time elapses or someone spends an action scraping it off.", "description": "The bubbles are numbered backward."},
                    {"id": "clockmaker-pocket-escapement", "name": "Pocket Escapement", "type": "Brooch", "tags": ["horology", "defense", "stress"], "effect": "Once per short rest, when moving machinery would pin you, mark 1 Stress. Its nearest moving part pauses for one breath, allowing you to step to an empty spot in Melee range.", "description": "The pin has slipped every safety inspection."},
                    {"id": "clockmaker-shift-dial", "name": "Shift Dial", "type": "Watch", "tags": ["horology", "communication"], "effect": "Once per short rest, mark two willing creatures' wrists in reach. For a scene either can set one silent countdown of up to a minute on both wrists at once.", "description": "Their pulse ticks in unison while it runs."}
                ],
                [
                    {"catalog": "scroll", "ref": "codex-time-lock"},
                    {"id": "clockmaker-late-fee-key", "name": "Late Fee Key", "type": "Key", "tags": ["horology", "timing", "hope"], "effect": "Once per short rest, spend 1 Hope and wind a visible ordinary countdown mechanism in reach. Delay its release by one minute. The floor clock and living creatures are unaffected.", "description": "The teeth spell out a surcharge."},
                    {"id": "clockmaker-pinion-harness", "name": "Pinion Harness", "type": "Harness", "tags": ["horology", "mobility"], "effect": "Once per short rest, when an exposed wheel within Very Close range turns, hook its motion. Move immediately up to Close range along a clear straight line as the harness unwinds.", "description": "It sounds like a bicycle coasting downhill."},
                    {"id": "clockmaker-pendulum-exchange", "name": "Pendulum Exchange", "type": "Tool", "tags": ["horology", "positioning"], "effect": "Once per short rest, swing the bob between two unattended handheld objects within Very Close range. They immediately exchange positions, retaining their original orientations.", "description": "It weighs precisely one swap."},
                    {"id": "clockmaker-hourglass-splint", "name": "Hourglass Splint", "type": "Brace", "tags": ["horology", "support", "stress"], "effect": "Once per short rest, before a willing ally in reach marks Stress, store 1 of that Stress in the glass. At scene end you or that ally must mark it; choose when the last grain falls.", "description": "Both bulbs are labeled LATER."},
                    {"id": "clockmaker-deadbeat-escapement", "name": "Deadbeat Escapement", "type": "Tool", "tags": ["horology", "control"], "effect": "Once per short rest, touch an active mundane machine up to wagon size. For one minute it advances only while you audibly count seconds within Close range. Stops between counts do not reset it.", "description": "It recognizes a surprising range of accents."},
                    {"id": "clockmaker-wound-up-exit", "name": "Wound-Up Exit", "type": "Boots", "tags": ["horology", "escape"], "effect": "Once per short rest, while standing still, wind the heel. Before scene end, when a nearby door begins closing, move up to Very Close range immediately toward either side of that door.", "description": "The heel ticks faster near closing time."},
                    {"id": "clockmaker-alarm-reserve", "name": "Alarm Reserve", "type": "Clock", "tags": ["horology", "rescue", "hope"], "effect": "Once per short rest, spend 1 Hope and balance the clock on a willing creature in reach. Until your next rest it wakes them instantly the first time an adversary enters Melee range while they sleep.", "description": "It rings inside the sleeper's dream."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Timekeeper's Pendant"},
                    {"catalog": "adventurerItem", "ref": "Temporal Sanctuary"},
                    {"catalog": "scroll", "ref": "codex-timejammer"},
                    {"id": "clockmaker-missing-tooth-calendar", "name": "Missing Tooth Calendar", "type": "Calendar", "tags": ["horology", "defense", "hope"], "effect": "Once per long rest, spend 2 Hope when a timed environmental hazard triggers within Close range. Skip this occurrence. The hazard resumes its ordinary schedule afterward. Floor collapse is exempt.", "description": "The brass date wheel has one intentional defect."},
                    {"id": "clockmaker-grandfather-s-service-hatch", "name": "Grandfather's Service Hatch", "type": "Clock", "tags": ["horology", "repair"], "effect": "Once per long rest, press the hatch to a broken mundane machine up to wagon size. Its parts return to their physical condition one hour ago. Fuel, contents and spent charges are unaffected.", "description": "A tiny pendulum sweeps up the filings."},
                    {"id": "clockmaker-hand-me-down-hour", "name": "Hand-Me-Down Hour", "type": "Watch", "tags": ["horology", "support", "hope"], "effect": "Once per long rest, spend 2 Hope and press the watch against one expended once-per-short-rest item carried by a willing ally in reach. That item regains one use immediately.", "description": "The face has two signatures and no maker's mark."}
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
