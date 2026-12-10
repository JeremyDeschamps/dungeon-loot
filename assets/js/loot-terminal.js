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
            "id": "ratcatcher",
            "name": "Ratcatcher Crate",
            "summary": "Pied pipes, spring traps and the rent owed to rats",
            "color": "#bfac8b",
            "pools": [
                [
                    {"id": "ratcatcher-cheese-jury", "name": "Cheese Jury", "type": "Tin dish", "tags": ["vermincraft", "detection"], "effect": "Once per scene, set a crumb on the dish beside a hole. For a minute its tooth marks show the size of the largest rodent that used the hole today.", "description": "The verdict always has bite marks."},
                    {"id": "ratcatcher-whisker-gauge", "name": "Whisker Gauge", "type": "Calipers", "tags": ["vermincraft", "scouting"], "effect": "Once per scene, hold the whiskers across a crack. They curl into the outline of the largest rigid object that could pass through its first arm's length.", "description": "Made to measure tenants who refuse inspection."},
                    {"id": "ratcatcher-pied-penny", "name": "Pied Penny", "type": "Coin", "tags": ["vermincraft", "distraction"], "effect": "Once per scene, spin the penny on the ground. Until it falls flat a breath later, mundane rats within Close range stand up to listen.", "description": "One side bears the piper. The rats scratched out the other."},
                    {"id": "ratcatcher-cagefinger", "name": "Cagefinger", "type": "Glove", "tags": ["vermincraft", "handling"], "effect": "Once per scene, reach into a rodent trap. Until you withdraw that hand, its teeth fold back against their springs.", "description": "The thumb is seasoned oak. The missing first model was pork."},
                    {"id": "ratcatcher-gutter-king-s-soap", "name": "Gutter King's Soap", "type": "Soap", "tags": ["vermincraft", "stealth"], "effect": "Once per scene, wash one pack in reach. For a scene rodents smell only wet stone on it, even if it holds food.", "description": "Unscented, according to everyone except cheese."},
                    {"id": "ratcatcher-ratwife-s-ribbon", "name": "Ratwife's Ribbon", "type": "Ribbon", "tags": ["vermincraft", "tracking"], "effect": "Once per scene, tie the ribbon beside a run. Until dawn it adds one black knot each time a rat passes, up to ten.", "description": "The knots come pre-nibbled for easy counting in the dark."},
                    {"id": "ratcatcher-crumb-skates", "name": "Crumb Skates", "type": "Tray", "tags": ["vermincraft", "delivery"], "effect": "Once per scene, put a palm-sized morsel on the tray. Tiny brass rats skate it along a flat surface to a point you can see within Close range.", "description": "Banquets belowstairs insist on table service."},
                    {"id": "ratcatcher-gnawer-s-almanac", "name": "Gnawer's Almanac", "type": "Tile", "tags": ["vermincraft", "investigation"], "effect": "Once per scene, press the tile to fresh gnaw marks. A clay tooth rises from it for a minute, matching the shape and size of the tooth that made them.", "description": "The entry for humans takes up most of the tile."}
                ],
                [
                    {"id": "ratcatcher-tenant-s-tail", "name": "Tenant's Tail", "type": "Cord", "tags": ["vermincraft", "mobility"], "effect": "Once per short rest, feed the cord into a rat hole. For one minute its other end pokes from the nearest connected exit within Close range, carrying a tied thread with it.", "description": "It has never met a wall with just one side."},
                    {"id": "ratcatcher-trapline-apron", "name": "Trapline Apron", "type": "Apron", "tags": ["vermincraft", "warning"], "effect": "Once per short rest, clip three of your set traps to the apron strings in turn. Until your next rest the matching string tugs when its trap springs.", "description": "The pocket closest to the heart is labeled Mum."},
                    {"id": "ratcatcher-ratter-s-redress", "name": "Ratter's Redress", "type": "Badge", "tags": ["vermincraft", "support"], "effect": "Once per short rest, show the badge to an ordinary rat you have just freed. It fetches one visible loose object smaller than its head within Close range, then leaves.", "description": "The little paw on the badge faces outward."},
                    {"id": "ratcatcher-bait-switch", "name": "Bait Switch", "type": "Box", "tags": ["vermincraft", "storage"], "effect": "Once per short rest, place a ration in the box and shut it. Until next dawn the ration looks and smells rotten to anyone except the creature who opens the lid.", "description": "To the cheese, this is witness protection."},
                    {"id": "ratcatcher-sewer-whist", "name": "Sewer Whist", "type": "Whistle", "tags": ["vermincraft", "communication"], "effect": "Once per short rest, whistle into a drain. A named ally listening beside a connected drain within Far range hears one sentence in a chorus of squeaks.", "description": "Good drains carry gossip both ways."},
                    {"id": "ratcatcher-gnawtithe", "name": "Gnawtithe", "type": "Buckle", "tags": ["vermincraft", "escape"], "effect": "Once per short rest, press the iron rat on the buckle to a mundane rope binding you. It bites through in one action and leaves a conspicuous pellet of iron filings.", "description": "The buckle has a worrying number of baby teeth."},
                    {"id": "ratcatcher-quietus-cage", "name": "Quietus Cage", "type": "Cage", "tags": ["vermincraft", "stealth"], "effect": "Once per short rest, shut the door around one noisy object that fits inside. Until the cage opens, its sound emerges only as a faint scratching at the latch.", "description": "Patented after the incident with the singing kettle."},
                    {"id": "ratcatcher-ratskin-parley", "name": "Ratskin Parley", "type": "Cap", "tags": ["vermincraft", "social"], "effect": "Once per short rest, offer a ration to a mundane rat colony within Close range. For a minute its members arrange scraps to answer one question about their nest with a picture.", "description": "The lining depicts three generations of distinguished whiskers."}
                ],
                [
                    {"id": "ratcatcher-gutter-census", "name": "Gutter Census", "type": "Slate", "tags": ["vermincraft", "scouting"], "effect": "Once per short rest, rub the slate against a burrow wall. For one scene warm dots show the number and positions of living bodies in the connected tunnels within Close range.", "description": "Sewers count their citizens by heat."},
                    {"id": "ratcatcher-rat-king-s-knot", "name": "Rat King's Knot", "type": "Cord", "tags": ["vermincraft", "control", "stress"], "effect": "Once per short rest, mark 1 Stress and throw the knotted tails between two foes in Melee of one another within Close range. Until either spends an action untying them, neither can move out of Melee of the other.", "description": "Fourteen tails. Thirteen rats. No one asks."},
                    {"id": "ratcatcher-piper-s-arrears", "name": "Piper's Arrears", "type": "Pipe", "tags": ["vermincraft", "lure"], "effect": "Once per short rest, play while walking for up to one minute. Loose bait you have touched within Close range follows in a noisy procession, pulling any mundane sprung trap attached to it.", "description": "The piper collects in kind."},
                    {"id": "ratcatcher-underfloor-courier", "name": "Underfloor Courier", "type": "Figurine", "tags": ["vermincraft", "delivery"], "effect": "Once per short rest, give the pewter rat a hand-sized object and name a willing ally within Far range. It follows a connected rat-sized passage to them in one minute and then goes inert.", "description": "He accepts buttons as tips."},
                    {"id": "ratcatcher-hearthrat-mortgage", "name": "Hearthrat Mortgage", "type": "Token", "tags": ["vermincraft", "risk", "stress"], "effect": "Once per short rest, offer a ration at an occupied rat hole. Clear 1 Stress. Until your next rest every mundane rat you pass squeaks your position to anyone within Close range.", "description": "A warm meal buys a very public friendship."},
                    {"id": "ratcatcher-borrowed-incisors", "name": "Borrowed Incisors", "type": "Bit", "tags": ["vermincraft", "breach"], "effect": "Once per short rest, bite a thumb-wide hole in mundane wood in reach. For a minute a visible spectral rat gnaws it wider until a person can crawl through or you remove the bit.", "description": "The bite marks look distinctly impatient."},
                    {"id": "ratcatcher-springwarden-s-clog", "name": "Springwarden's Clog", "type": "Clog", "tags": ["vermincraft", "defense"], "effect": "Once per short rest, when a pressure trap clicks beneath you, stamp down. Its trigger stays depressed for a minute after you step off, giving everyone time to cross.", "description": "In the guild portrait everyone wears just one clog."},
                    {"id": "ratcatcher-the-thirteenth-rat", "name": "The Thirteenth Rat", "type": "Counter", "tags": ["vermincraft", "diversion"], "effect": "Once per short rest, scatter the bone counters at a junction within reach. For one scene anyone following your footsteps sees twelve sets of rat prints branching away in different directions.", "description": "There was a thirteenth counter when you bought them."}
                ],
                [
                    {"id": "ratcatcher-king-beneath-the-boards", "name": "King Beneath the Boards", "type": "Crown", "tags": ["vermincraft", "mobility", "hope"], "effect": "Once per long rest, spend 2 Hope and open a rat hole with your thumb. Up to four willing creatures can squeeze through to a connected rat hole you have seen within Far range before it shuts in one minute.", "description": "The band fits a thumb or a very ambitious rat."},
                    {"id": "ratcatcher-rent-day-rattle", "name": "Rent Day Rattle", "type": "Rattle", "tags": ["vermincraft", "recovery", "hope"], "effect": "Once per long rest, spend 2 Hope and rattle at a nest. In a minute its tenants return one mundane handheld object the party lost on this floor, if rats can physically reach it. Pay one ration when it arrives.", "description": "The rats keep impeccable lost-property records."},
                    {"id": "ratcatcher-siege-of-little-teeth", "name": "Siege of Little Teeth", "type": "Standard", "tags": ["vermincraft", "breach", "hope"], "effect": "Once per long rest, spend 2 Hope and plant the standard against a wooden barricade. Spectral rats chew a person-wide doorway in three rounds. The din carries to Far range.", "description": "The embroidered defenders are all made of bread."},
                    {"id": "ratcatcher-ratcatcher-s-last-trap", "name": "Ratcatcher's Last Trap", "type": "Cage", "tags": ["vermincraft", "defense", "hope"], "effect": "Once per long rest, spend 2 Hope when a foe within Close range summons a creature no larger than you. A giant cage catches the arrival until its next action ends or someone opens the outside latch.", "description": "The latch is helpfully labeled GUEST EXIT on the outside."},
                    {"id": "ratcatcher-borough-of-one-coat", "name": "Borough of One Coat", "type": "Coat", "tags": ["vermincraft", "shelter", "hope"], "effect": "Once per long rest, spend 2 Hope and spread the coat over a rat hole. Up to four willing creatures can shelter in its dry nest for an hour. The coat hangs visibly outside and lifting it ends the refuge.", "description": "Furnished, warm, one rather conspicuous skylight."},
                    {"id": "ratcatcher-plaguecourt-appeal", "name": "Plaguecourt Appeal", "type": "Seal", "tags": ["vermincraft", "recovery", "hope"], "effect": "Once per long rest, spend 2 Hope and stamp one willing ally in reach suffering a disease. A wax rat carries its symptoms for one day. Breaking the rat returns the symptoms early.", "description": "The bailiff recommends keeping the patient and the evidence apart."}
                ]
            ]
        },
        {
            "id": "potter",
            "name": "Potter Crate",
            "summary": "Living clay, borrowed heat and bargains struck in shards",
            "color": "#dc9f85",
            "pools": [
                [
                    {"id": "potter-thumbprint-cup", "name": "Thumbprint Cup", "type": "Cup", "tags": ["kilncraft", "identification"], "effect": "Once per scene, offer the cup to a willing drinker. Until washed, its handle takes the shape of their thumbprint, which the holder can compare by touch.", "description": "The potter signed the first cup with a handshake."},
                    {"id": "potter-sliptrail-snail", "name": "Sliptrail Snail", "type": "Figurine", "tags": ["kilncraft", "mapping"], "effect": "Once per scene, place the clay snail at your feet. For one minute it follows you, leaving a bright slip line visible on dry ground.", "description": "Its trail includes tiny unnecessary flourishes."},
                    {"id": "potter-kiln-canary", "name": "Kiln Canary", "type": "Whistle", "tags": ["kilncraft", "warning"], "effect": "Once per scene, hold the whistle near a closed oven or door. It sings one note if the air on the other side is hot enough to burn skin.", "description": "The high note means the handle is hot too."},
                    {"id": "potter-supper-s-second-lip", "name": "Supper's Second Lip", "type": "Bowl", "tags": ["kilncraft", "utility"], "effect": "Once per scene, pinch the rim around a spoon. For a scene the bowl feeds a willing creature in reach at their own pace while their hands stay free.", "description": "Polite bowls pause between spoonfuls."},
                    {"id": "potter-wedging-board", "name": "Wedging Board", "type": "Board", "tags": ["kilncraft", "investigation"], "effect": "Once per scene, knead a handful of earth on the board. Hidden pins, coins and other solid inclusions rise to its surface in seconds.", "description": "Someone once kneaded a wedding ring out of a duke's pie."},
                    {"id": "potter-handle-mother-s-thimble", "name": "Handle Mother's Thimble", "type": "Thimble", "tags": ["kilncraft", "repair"], "effect": "Once per scene, press your thumb to a broken mundane vessel. A clay handle holds its weight until you set it down again.", "description": "The guild guarantees the handle for exactly one trip."},
                    {"id": "potter-glaze-blush", "name": "Glaze Blush", "type": "Tile", "tags": ["kilncraft", "survival"], "effect": "Once per scene, dip the tile into drinking water. For one minute its glaze darkens in proportion to the salt in that sample.", "description": "Sailors call the deepest blue goodbye."},
                    {"id": "potter-footring-of-still-water", "name": "Footring of Still Water", "type": "Saucer", "tags": ["kilncraft", "stability"], "effect": "Once per scene, set one vessel on the saucer. Until lifted or the scene ends it remains upright even if its supporting surface tilts sideways.", "description": "The potter's cat has lodged a formal complaint."}
                ],
                [
                    {"id": "potter-bisque-beaver", "name": "Bisque Beaver", "type": "Figurine", "tags": ["kilncraft", "containment"], "effect": "Once per short rest, press the beaver to a leaking cask or hull in reach. It packs a fist-sized leak with clay for one scene, then floats away.", "description": "Its front teeth are little wedges of red clay."},
                    {"id": "potter-lidded-whisper", "name": "Lidded Whisper", "type": "Jar", "tags": ["kilncraft", "communication"], "effect": "Once per short rest, whisper up to twelve words into the jar and seal it. The next creature to lift the lid before dawn hears them in your voice.", "description": "The lid has learned to keep a straight face."},
                    {"id": "potter-wheelboy-s-heel", "name": "Wheelboy's Heel", "type": "Pedal", "tags": ["kilncraft", "rotation"], "effect": "Once per short rest, set the pedal beside a loose object you can lift. While you tread, for up to a minute, the object spins in place at the pace of a potter's wheel.", "description": "A turner with tired wrists made the first one."},
                    {"id": "potter-blue-salt-stencil", "name": "Blue Salt Stencil", "type": "Stamp", "tags": ["kilncraft", "marking"], "effect": "Once per short rest, stamp one ceramic fragment. Until dawn a blue rim shines on matching fragments within Close range when held beside the stamp.", "description": "The mark looks like a potter waving at lost children."},
                    {"id": "potter-kiln-wash-shawl", "name": "Kiln Wash Shawl", "type": "Shawl", "tags": ["kilncraft", "defense"], "effect": "Once per short rest, wrap a willing ally in reach before they touch a hot surface. The shawl absorbs contact heat through their hands for one action, then sheds a layer of glaze.", "description": "Proper firing includes an allowance for burnt fingers."},
                    {"id": "potter-crock-of-the-lean-inch", "name": "Crock of the Lean Inch", "type": "Crock", "tags": ["kilncraft", "storage"], "effect": "Once per short rest, press a nonmagical item just too wide for the crock against its mouth. Its rim expands by a handspan for loading and unloading until your next rest.", "description": "The lip opens like someone about to object."},
                    {"id": "potter-porcelain-listener", "name": "Porcelain Listener", "type": "Ear", "tags": ["kilncraft", "investigation"], "effect": "Once per short rest, stick the ear to a clay pipe. For a minute it repeats the loudest sound currently entering the connected pipe within Far range.", "description": "The glaze inside the ear is sea green."},
                    {"id": "potter-firing-cone", "name": "Firing Cone", "type": "Charm", "tags": ["kilncraft", "timing"], "effect": "Once per short rest, set the cone beside a flame and name a duration up to one hour. It droops exactly when that much burning time has elapsed, pausing whenever the flame goes out.", "description": "Apprentices swear the last inch takes longest."}
                ],
                [
                    {"id": "potter-greenware-twin", "name": "Greenware Twin", "type": "Mould", "tags": ["kilncraft", "decoy"], "effect": "Once per short rest, press soft clay over a nonmagical handheld object for one minute. It takes the object's shape and painted appearance until dawn but breaks under firm pressure.", "description": "Buyers are advised against tapping the merchandise."},
                    {"id": "potter-lute-of-the-singing-crack", "name": "Lute of the Singing Crack", "type": "Fork", "tags": ["kilncraft", "detection"], "effect": "Once per short rest, tap a stone or earthen wall. For one scene its weakest person-wide patch within Close range rings like a chipped jug when touched.", "description": "The pots in the kiln all know which one is cracked."},
                    {"id": "potter-breather-s-amphora", "name": "Breather's Amphora", "type": "Amphora", "tags": ["kilncraft", "rescue"], "effect": "Once per short rest, upend the amphora over a willing ally's head in reach. Its air pocket lasts ten minutes underwater, but the wearer must hold it with both hands.", "description": "A spare mouth of air with two large handles."},
                    {"id": "potter-kilnshare-mitts", "name": "Kilnshare Mitts", "type": "Mitts", "tags": ["kilncraft", "support", "stress"], "effect": "Once per short rest, give one mitt to a willing ally in reach. The next time either wearer would mark Stress from heat this scene, the other may mark 1 Stress in their place.", "description": "The left thumb is labeled Your turn."},
                    {"id": "potter-potter-s-false-bottom", "name": "Potter's False Bottom", "type": "Urn", "tags": ["kilncraft", "concealment"], "effect": "Once per short rest, knock twice on the empty urn to hide one item that fits inside its base. Until dawn the interior looks and feels solid except to the creature who knocked.", "description": "The maker always collected double rent."},
                    {"id": "potter-spalling-plate", "name": "Spalling Plate", "type": "Plate", "tags": ["kilncraft", "defense"], "effect": "Once per short rest, when a ranged weapon hits you, crack the plate against your chest. Mark one fewer Armor Slot for a normal armor reduction on that hit, minimum zero. Its glaze reforms at rest.", "description": "It breaks where the potter painted the lightning."},
                    {"id": "potter-rimrunner-s-wheel", "name": "Rimrunner's Wheel", "type": "Wheel", "tags": ["kilncraft", "mobility"], "effect": "Once per short rest, roll the wheel upright toward a visible point within Close range. One willing rider balanced on its hub travels with it, including across soft mud, before it tips over.", "description": "The hub has the polish of a thousand anxious soles."},
                    {"id": "potter-clay-bailiff", "name": "Clay Bailiff", "type": "Figurine", "tags": ["kilncraft", "security"], "effect": "Once per short rest, set the bailiff beside a vessel you own. Until your next rest it clamps onto the first hand to remove anything. An action spent returning the item or breaking the clay releases it.", "description": "Its little badge reads Contents Department."}
                ],
                [
                    {"id": "potter-the-unfiring-kiln", "name": "The Unfiring Kiln", "type": "Kiln brick", "tags": ["kilncraft", "repair", "hope"], "effect": "Once per long rest, spend 2 Hope and frame the fragments of one mundane ceramic or glass object in reach with the brick. They soften and reunite over one minute, including broken inscriptions.", "description": "Each brick remembers when it was mud."},
                    {"id": "potter-kiln-dragon-s-supper", "name": "Kiln Dragon's Supper", "type": "Platter", "tags": ["kilncraft", "defense", "hope"], "effect": "Once per long rest, spend 2 Hope when fire crosses your space. The platter eats the fire in a Melee-sized pocket, sheltering everyone there from this one effect, then demands a whole sack of charcoal before reuse.", "description": "The maker lost a perfectly good kiln teaching it manners."},
                    {"id": "potter-potter-s-field-jug", "name": "Potter's Field Jug", "type": "Jug", "tags": ["kilncraft", "terrain", "hope"], "effect": "Once per long rest, spend 2 Hope and pour water from the jug onto soil. For one scene a Close stretch becomes soft clay or firm terracotta at your spoken command once each round.", "description": "The jug's foot is always muddy."},
                    {"id": "potter-market-of-empty-jars", "name": "Market of Empty Jars", "type": "Basket", "tags": ["kilncraft", "transport", "hope"], "effect": "Once per long rest, spend 2 Hope and set down the basket. Six knee-high jars walk beside you for one hour, each carrying one pack's load. At the first sound of smashing pottery they put everything down.", "description": "The littlest jar insists on marching first."},
                    {"id": "potter-masterpiece-on-credit", "name": "Masterpiece on Credit", "type": "Vase", "tags": ["kilncraft", "risk", "hope"], "effect": "Once per long rest, spend 2 Hope and smash the vase before a willing witness. They may immediately clear 2 Stress. They owe you the shards arranged in the original shape before either of you can use the vase again.", "description": "The back is inscribed Some assembly expected."},
                    {"id": "potter-dragonlip-crucible", "name": "Dragonlip Crucible", "type": "Crucible", "tags": ["kilncraft", "crafting", "hope"], "effect": "Once per long rest, spend 2 Hope and name a simple tool as you place a fistful of scrap metal inside. In one minute it emerges as that mundane tool. At dawn it slumps back into scrap.", "description": "A blacksmith's mark appears under the lip. It changes every firing."}
                ]
            ]
        },
        {
            "id": "falconer",
            "name": "Falconer Crate",
            "summary": "Hooded hunters, jesses and the price of a royal recall",
            "color": "#b5c78c",
            "pools": [
                [
                    {"id": "falconer-hood-of-the-quiet-mews", "name": "Hood of the Quiet Mews", "type": "Hood", "tags": ["hawking", "handling"], "effect": "Once per scene, hood a willing bird in reach. It can sleep through loud noises until the hood comes off or the bird is touched.", "description": "The lining is stitched with sleeping mice."},
                    {"id": "falconer-kestrel-s-fraction", "name": "Kestrel's Fraction", "type": "Plumb bob", "tags": ["hawking", "scouting"], "effect": "Once per scene, hold the kestrel by its chain over a ledge. For a minute its beak points to the nearest level perch within Close range that can hold your weight.", "description": "The chain measures how much the ground wants you back."},
                    {"id": "falconer-quarry-button", "name": "Quarry Button", "type": "Button", "tags": ["hawking", "tracking"], "effect": "Once per scene, rub the button on a feather. For a minute its painted eye matches the living bird's eye color and blinks if that bird is within Close range.", "description": "Falconers settle identification disputes by waiting for a blink."},
                    {"id": "falconer-moult-purse", "name": "Moult Purse", "type": "Pouch", "tags": ["hawking", "preservation"], "effect": "Once per scene, place one loose feather inside. Until next dawn it keeps the exact scent it carried when collected.", "description": "Even washed leather remembers the mews."},
                    {"id": "falconer-field-jess", "name": "Field Jess", "type": "Strap", "tags": ["hawking", "retrieval"], "effect": "Once per scene, loop the jess around a dropped handheld object in reach. The next time you whistle this scene, it hops back onto your glove from within Very Close range.", "description": "The brass swivel turns at the sound of pursed lips."},
                    {"id": "falconer-stooping-hoodpin", "name": "Stooping Hoodpin", "type": "Pin", "tags": ["hawking", "navigation"], "effect": "Once per scene, drop the pin from a height. It whistles just before striking the ground, audible to you within Far range even in fog.", "description": "Its maker had an understandable objection to looking down."},
                    {"id": "falconer-mewsman-s-nail", "name": "Mewsman's Nail", "type": "Nail", "tags": ["hawking", "utility"], "effect": "Once per scene, tap the nail into a surface in reach. A perch for one small bird unfolds until you pull it out or the scene ends.", "description": "Someone scratched Reserved beneath the crossbar."},
                    {"id": "falconer-tiercel-s-washer", "name": "Tiercel's Washer", "type": "Ring", "tags": ["hawking", "scouting"], "effect": "Once per scene, sight along the ring at a distant bird. For a minute you can tell whether it carries prey, wears jesses or flies empty.", "description": "The rim has a notch for a worried thumbnail."}
                ],
                [
                    {"id": "falconer-cadger-s-spare-fist", "name": "Cadger's Spare Fist", "type": "Glove", "tags": ["hawking", "delivery"], "effect": "Once per short rest, prop the glove where a trained bird can see it within Far range. For one scene the bird treats it as a familiar landing glove and deposits anything it carries there.", "description": "For the falconer who wishes they had a third hand."},
                    {"id": "falconer-hawkward-pennon", "name": "Hawkward Pennon", "type": "Pennon", "tags": ["hawking", "warning"], "effect": "Once per short rest, plant the pennon. Until your next rest it leans toward the first airborne creature approaching from beyond Close range and then falls limp.", "description": "The wind ignores it. That is the point."},
                    {"id": "falconer-lure-of-the-fat-mouse", "name": "Lure of the Fat Mouse", "type": "Lure", "tags": ["hawking", "distraction"], "effect": "Once per short rest, swing the lure at a bird hunting within Close range. Its next swoop this scene targets the lure if nobody attacks it first.", "description": "The mouse has been well paid for its likeness."},
                    {"id": "falconer-wingbeat-ledger", "name": "Wingbeat Ledger", "type": "Abacus", "tags": ["hawking", "investigation"], "effect": "Once per short rest, touch the beads to fresh perch marks. They count the birds that landed here since sunrise, up to twenty.", "description": "One bead is permanently shaped like a pigeon."},
                    {"id": "falconer-sightline-vambrace", "name": "Sightline Vambrace", "type": "Bracer", "tags": ["hawking", "communication"], "effect": "Once per short rest, offer the bracer to a willing bird. Until it next lands or a minute passes, you see the direction of its gaze as a moving shadow on the leather.", "description": "The leather darkens where the bird looks longest."},
                    {"id": "falconer-broken-jess-token", "name": "Broken Jess Token", "type": "Token", "tags": ["hawking", "escape"], "effect": "Once per short rest, snap the token shut on one mundane tether holding a creature in reach. Its knot becomes a slipknot that creature can open with a single tug this scene.", "description": "Its edges are worn smooth by grateful ankles."},
                    {"id": "falconer-rousewater-flask", "name": "Rousewater Flask", "type": "Flask", "tags": ["hawking", "recovery"], "effect": "Once per short rest, mist one willing bird in reach. It instantly sheds mud or sticky pitch from its wings and may take flight if otherwise able.", "description": "Proper mews smell of damp feathers before breakfast."},
                    {"id": "falconer-windhover-brooch", "name": "Windhover Brooch", "type": "Brooch", "tags": ["hawking", "mobility"], "effect": "Once per short rest, when you jump from a standstill, hover like a kestrel for one breath at the top of the jump. You may grip a ledge or pass an object before descending.", "description": "For one breath the sky accepts an idle tenant."}
                ],
                [
                    {"id": "falconer-mews-exchange", "name": "Mews Exchange", "type": "Paired bells", "tags": ["hawking", "support"], "effect": "Once per short rest, fasten the bells to two willing allies. Until scene end, once when either whistles the other hears their exact direction and distance within Far range, even underground.", "description": "The matched bells disagree by half a note."},
                    {"id": "falconer-redtail-s-stoop", "name": "Redtail's Stoop", "type": "Mantle", "tags": ["hawking", "offense", "stress"], "effect": "Once per short rest, mark 1 Stress when you drop from above onto an enemy within Close range. Fold the mantle to land in Melee beside them and add 1d6 damage to your next successful hit against them this action.", "description": "Seven red stitches mark the shoulders like folded primaries."},
                    {"id": "falconer-featherweight-austringer", "name": "Featherweight Austringer", "type": "Glove", "tags": ["hawking", "rescue"], "effect": "Once per short rest, catch a willing falling creature in reach on the glove. They weigh as little as a hawk until you set them down or your next action ends.", "description": "A white feather sticks to anything it catches."},
                    {"id": "falconer-high-mews-mirror", "name": "High Mews Mirror", "type": "Mirror", "tags": ["hawking", "scouting"], "effect": "Once per short rest, let a willing bird look into the mirror before flying. The next time it lands this scene, the mirror holds a still image of what lay directly below its flight's highest point.", "description": "The glass is polished on both sides by passing clouds."},
                    {"id": "falconer-cranehunter-s-anklet", "name": "Cranehunter's Anklet", "type": "Anklet", "tags": ["hawking", "control"], "effect": "Once per short rest, when a flying foe passes within Very Close range, fling a spectral jess from the anklet. Until it spends an action tearing free it may circle you but cannot gain altitude.", "description": "Traditionally issued to the bird in second place."},
                    {"id": "falconer-split-lure", "name": "Split Lure", "type": "Lure", "tags": ["hawking", "tactics"], "effect": "Once per short rest, cast the lure to a willing ally within Close range. A hawk-shaped shadow screens the first item they draw or stow this scene from all distant observers.", "description": "The shadow always reaches the glove first."},
                    {"id": "falconer-bell-of-the-lost-eyas", "name": "Bell of the Lost Eyas", "type": "Bell", "tags": ["hawking", "rescue"], "effect": "Once per short rest, ring beside a nest. For a scene anyone carrying one of that nest's young within Far range hears the mother bird's cry, and you hear their loudest reply.", "description": "The clapper is the size of a hatchling's heart."},
                    {"id": "falconer-falconer-s-blind", "name": "Falconer's Blind", "type": "Screen", "tags": ["hawking", "stealth"], "effect": "Once per short rest, unfold the screen overhead. For ten minutes creatures beneath its Melee-sized shade resemble bare ground to observers directly above so long as the screen stays still.", "description": "Old hawks recognize the stitching and look away."}
                ],
                [
                    {"id": "falconer-queen-s-sky-levy", "name": "Queen's Sky Levy", "type": "Seal", "tags": ["hawking", "risk", "hope"], "effect": "Once per long rest, spend 2 Hope and show the seal to an airborne ally within Far range. For one scene they can carry one extra willing passenger their size. When they land both must set down their packs for a minute.", "description": "The toll collector's own wings appear suspiciously small."},
                    {"id": "falconer-white-gyrfalcon-s-wager", "name": "White Gyrfalcon's Wager", "type": "Gauntlet", "tags": ["hawking", "offense", "hope"], "effect": "Once per long rest, spend 2 Hope and name a visible flying foe. The first ally to hit it before your next action chooses its landing spot on safe ground within Close range of it. A miss ends the wager.", "description": "A silver hare runs around the wrist when the wager opens."},
                    {"id": "falconer-hood-of-stolen-noon", "name": "Hood of Stolen Noon", "type": "Hood", "tags": ["hawking", "control", "hope"], "effect": "Once per long rest, spend 2 Hope and lift the hood toward a flying creature within Close range. A shadow covers its eyes until it lands or uses an action to tear the hood away.", "description": "It casts a shadow at noon on a moonless night."},
                    {"id": "falconer-the-thousand-perches", "name": "The Thousand Perches", "type": "Standard", "tags": ["hawking", "mobility", "hope"], "effect": "Once per long rest, spend 2 Hope and raise the standard. For one scene four falcon-shaped platforms hover at heights you choose within Close range. Each holds one creature and stays at its appointed height.", "description": "Each embroidered bird casts a solid shadow."},
                    {"id": "falconer-royal-mews-dispatch", "name": "Royal Mews Dispatch", "type": "Capsule", "tags": ["hawking", "delivery", "hope"], "effect": "Once per long rest, spend 2 Hope and seal a small object inside. A spectral gyrfalcon delivers it within one hour to a willing person you have met on this floor who stands beneath open sky, or returns it unopened.", "description": "Receipts come back with talon holes."},
                    {"id": "falconer-the-last-recall", "name": "The Last Recall", "type": "Whistle", "tags": ["hawking", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope when a willing airborne ally within Far range starts falling. A giant leather glove catches and delivers them upright beside you, taking a full round to return.", "description": "One blast for the bird. Two for the falconer."}
                ]
            ]
        },
        {
            "id": "mycelium",
            "name": "Mycelium Crate",
            "summary": "Spore prints, nurse logs and news carried underfoot",
            "color": "#ceb1d2",
            "pools": [
                [
                    {"id": "mycelium-chanterelle-compass", "name": "Chanterelle Compass", "type": "Pin", "tags": ["fungal", "navigation"], "effect": "Once per scene, press the pin into rotting wood. For a minute its golden gills point to the nearest other rotting wood within Close range.", "description": "The pin's yellow cap always smells faintly of apricot."},
                    {"id": "mycelium-shelfcap-spoon", "name": "Shelfcap Spoon", "type": "Spoon", "tags": ["fungal", "utility"], "effect": "Once per scene, tap damp bark with the spoon. A small bracket mushroom grows there as a shelf for one handheld object until dawn.", "description": "One spoon has furnished several very small inns."},
                    {"id": "mycelium-ghost-gills", "name": "Ghost Gills", "type": "Lens", "tags": ["fungal", "tracking"], "effect": "Once per scene, hold the lens over earth in reach. For one minute crushed fungi glow white under it, picking out recent disturbances.", "description": "The dead leave plenty of light if you know where to look."},
                    {"id": "mycelium-puffball-pacer", "name": "Puffball Pacer", "type": "Bead", "tags": ["fungal", "mapping"], "effect": "Once per scene, roll the bead along the ground. For one minute its puff of spores hangs above the first depression deep enough to hide your boot.", "description": "Each puff resembles a small indignant boot."},
                    {"id": "mycelium-morel-s-thirst", "name": "Morel's Thirst", "type": "Sponge", "tags": ["fungal", "survival"], "effect": "Once per scene, squeeze the sponge against wet stone. In a minute it draws out one mouthful of ordinary water, carrying any impurities already present.", "description": "It tastes exactly like the stone it came through."},
                    {"id": "mycelium-fairy-ring-fork", "name": "Fairy Ring Fork", "type": "Fork", "tags": ["fungal", "detection"], "effect": "Once per scene, stick the fork inside a mushroom ring. For a scene it hums whenever a foot crosses that ring, audible only within Melee range.", "description": "All four tines tremble when a giant crosses."},
                    {"id": "mycelium-inkcap-widower", "name": "Inkcap Widower", "type": "Stamp", "tags": ["fungal", "marking"], "effect": "Once per scene, press the stamp onto a discarded cap or leaf. A black message of up to six words appears and fades when the leaf or cap dries.", "description": "A clerk who only wrote in damp weather cut the first seal."},
                    {"id": "mycelium-rootcellar-taster", "name": "Rootcellar Taster", "type": "Pick", "tags": ["fungal", "investigation"], "effect": "Once per scene, pierce a stored ration. The pick sprouts a tiny matching mushroom if fungal rot has reached its center.", "description": "The pick's cap has spoiled many otherwise excellent dinners."}
                ],
                [
                    {"id": "mycelium-widow-s-spore-shawl", "name": "Widow's Spore Shawl", "type": "Shawl", "tags": ["fungal", "warning"], "effect": "Once per short rest, brush the shawl on a creature's trail. For ten minutes its gills shed yellow dust if a second creature crosses the trail within Close range of you.", "description": "The gills have no interest in the first passerby."},
                    {"id": "mycelium-truffle-clerk", "name": "Truffle Clerk", "type": "Figurine", "tags": ["fungal", "scouting"], "effect": "Once per short rest, plant the clerk in soil. In one minute it pushes a pinch of the contents of a buried container within Very Close range to the surface if the container has a crack.", "description": "Stamped by the Office of Buried Lunches."},
                    {"id": "mycelium-mycologist-s-hem", "name": "Mycologist's Hem", "type": "Hem weights", "tags": ["fungal", "mobility"], "effect": "Once per short rest, tap the hem to a rotten log. For a scene the fabric roots into its surface wherever you step on it, giving advantage to balance on that log.", "description": "The hem makes a quiet ripping noise with each step."},
                    {"id": "mycelium-gillbreath-scarf", "name": "Gillbreath Scarf", "type": "Scarf", "tags": ["fungal", "defense"], "effect": "Once per short rest, pull the scarf over a willing creature's mouth in reach. For one minute its gills catch airborne spores, after which they bloom visibly on the outside.", "description": "Growers sell the used scarves as portraits of local air."},
                    {"id": "mycelium-sporeprint-platter", "name": "Sporeprint Platter", "type": "Platter", "tags": ["fungal", "identification"], "effect": "Once per short rest, place a mushroom on the platter for one minute. Its spore print matches another print on the platter exactly if and only if both belong to the same species.", "description": "Collectors argue about names. The platter keeps its prints."},
                    {"id": "mycelium-tinder-conk-s-loan", "name": "Tinder Conk's Loan", "type": "Fungus pouch", "tags": ["fungal", "light"], "effect": "Once per short rest, lend a coal to the pouch. It produces a fist-sized glowing conk for one hour and returns the coal cold when the conk expires.", "description": "The conk keeps the shape of the flame that paid for it."},
                    {"id": "mycelium-oyster-stitch", "name": "Oyster Stitch", "type": "Needle", "tags": ["fungal", "repair"], "effect": "Once per short rest, run the needle through torn dead wood in reach. Fans of oyster mushrooms bind the split for one scene, holding up to one person's weight.", "description": "A repaired rail occasionally produces a fine breakfast."},
                    {"id": "mycelium-rot-feast-locket", "name": "Rot Feast Locket", "type": "Locket", "tags": ["fungal", "support"], "effect": "Once per short rest, place one spoiled ration inside the locket. In ten minutes edible caps emerge, feeding one person if the ration spoiled naturally.", "description": "The hinge smells reassuringly of onions."}
                ],
                [
                    {"id": "mycelium-threadbed-treaty", "name": "Threadbed Treaty", "type": "Braid", "tags": ["fungal", "communication"], "effect": "Once per short rest, press both ends into connected bare soil at points up to Far range apart. For one scene a tap on either end is felt at the other.", "description": "News travels through the dark at root speed."},
                    {"id": "mycelium-spore-debt", "name": "Spore Debt", "type": "Coin", "tags": ["fungal", "risk", "stress"], "effect": "Once per short rest, bury the coin in humus and clear 1 Stress. Until your next rest tiny caps bloom in each footprint you leave on earth, making your trail obvious.", "description": "The interest comes due one footprint at a time."},
                    {"id": "mycelium-mycelial-undertaker", "name": "Mycelial Undertaker", "type": "Shroud", "tags": ["fungal", "investigation"], "effect": "Once per short rest, wrap a dead plant in the shroud. Over one minute its last root system appears on the cloth at hand scale, showing buried structures it grew around.", "description": "Old orchards keep better maps than kings."},
                    {"id": "mycelium-lion-s-mane-knot", "name": "Lion's Mane Knot", "type": "Cord", "tags": ["fungal", "rescue"], "effect": "Once per short rest, throw the knot onto a falling ally within Close range beside a wall. White fungal threads pin them to the wall until they pull free or a minute passes.", "description": "The long pale threads cling like a frightened mane."},
                    {"id": "mycelium-witch-s-butter-salve", "name": "Witch's Butter Salve", "type": "Tin", "tags": ["fungal", "escape"], "effect": "Once per short rest, rub the salve on a willing creature in reach. The next mundane restraint fastened on them this scene slides off as their wrists turn briefly gelatinous.", "description": "Witch's butter is slippery even by mushroom standards."},
                    {"id": "mycelium-splitgill-jamb", "name": "Splitgill Jamb", "type": "Wedge", "tags": ["fungal", "control"], "effect": "Once per short rest, push the wedge under a shut door. For one scene it opens only wide enough for a hand unless someone spends an action hacking apart the growing shelves.", "description": "The wedge prefers damp doors and obstinate landlords."},
                    {"id": "mycelium-corpse-candle-cap", "name": "Corpse Candle Cap", "type": "Lantern", "tags": ["fungal", "detection"], "effect": "Once per short rest, feed the lantern dead wood. For a scene its green light casts two shadows from disguised undead within Close range, revealing their presence to observers.", "description": "Its green flame eats a shaving at a time."},
                    {"id": "mycelium-puffball-alibi", "name": "Puffball Alibi", "type": "Brooch", "tags": ["fungal", "diversion"], "effect": "Once per short rest, pin the brooch to a bootprint. The next pursuer to step on it this scene releases a running silhouette of spores that follows the trail backward for one round.", "description": "Witnesses always remember the runner's splendid hat."}
                ],
                [
                    {"id": "mycelium-council-underfoot", "name": "Council Underfoot", "type": "Mat", "tags": ["fungal", "scouting", "hope"], "effect": "Once per long rest, spend 2 Hope and kneel on soil for one minute. Ask where the largest living creature is touching the same patch of connected soil within Far range. The mat grows a raised model of its footprint and bearing.", "description": "It takes the council a minute to agree which end is north."},
                    {"id": "mycelium-the-walking-nurse-log", "name": "The Walking Nurse Log", "type": "Staff", "tags": ["fungal", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope and plant the staff in dead wood. For one hour the log walks beside you carrying up to two willing passengers on soft fungal shelves. It must keep one end on earth.", "description": "The smoothest shelf is reserved for sore feet."},
                    {"id": "mycelium-midnight-fruiting", "name": "Midnight Fruiting", "type": "Censer", "tags": ["fungal", "terrain", "hope"], "effect": "Once per long rest, spend 2 Hope and shake the censer over damp ground. For one scene waist-high mushroom caps fill a Close area. Creatures can use them as cover or pluck a cap as a one-hit shield against falling debris.", "description": "The spores smell of rain that hasn't fallen yet."},
                    {"id": "mycelium-crown-of-shared-roots", "name": "Crown of Shared Roots", "type": "Crown", "tags": ["fungal", "support", "hope"], "effect": "Once per long rest, spend 2 Hope at a rest and invite up to three willing allies to touch the crown. Until the next rest each may once transfer 1 Stress they would mark to another consenting participant within Close range.", "description": "Each crown fits several minds and only one head."},
                    {"id": "mycelium-the-hungry-door", "name": "The Hungry Door", "type": "Spore jar", "tags": ["fungal", "breach", "hope"], "effect": "Once per long rest, spend 2 Hope and scatter spores on a dead wooden barrier in reach. In a minute they consume a person-wide hole and leave the rest untouched. Their bright fruiting bodies mark the entrance until dawn.", "description": "The jar has a wooden stopper replaced every morning."},
                    {"id": "mycelium-ancestor-of-rings", "name": "Ancestor of Rings", "type": "Ring", "tags": ["fungal", "shelter", "hope"], "effect": "Once per long rest, spend 2 Hope and trace a ring in soil around four or fewer willing creatures. Until dawn or someone inside steps out, low caps bend the sound of voices inside the ring back toward its center, allowing private conversation.", "description": "The caps turn their little ears inward."}
                ]
            ]
        },
        {
            "id": "gargoyle",
            "name": "Gargoyle Crate",
            "summary": "Stone sentries, rain disputes and rescues from the eaves",
            "color": "#98b3c9",
            "pools": [
                [
                    {"id": "gargoyle-downspout-tongue", "name": "Downspout Tongue", "type": "Spout", "tags": ["roofwatch", "utility"], "effect": "Once per scene, fit the tongue over a trickle in reach. For ten minutes it spits the water sideways into a chosen vessel within Very Close range.", "description": "Carved for a cathedral with a very inconvenient well."},
                    {"id": "gargoyle-cornice-crumb", "name": "Cornice Crumb", "type": "Charm", "tags": ["roofwatch", "warning"], "effect": "Once per scene, set the stone tooth on a ledge. Until dawn it chatters when that ledge tilts under a new weight.", "description": "The smallest fang is always the first to chatter."},
                    {"id": "gargoyle-rainmask-chalk", "name": "Rainmask Chalk", "type": "Chalk", "tags": ["roofwatch", "marking"], "effect": "Once per scene, draw a grotesque face on stone. Until next dawn it smiles only while its marked surface is wet, showing damp even in a dim cellar.", "description": "One smile means damp. A grin means bring a bucket."},
                    {"id": "gargoyle-rooftop-grimace", "name": "Rooftop Grimace", "type": "Mask", "tags": ["roofwatch", "disguise"], "effect": "Once per scene, press the mask against your face while crouching on masonry. For one minute your face has the color and texture of the nearest carved stone.", "description": "Even its dimples have weather stains."},
                    {"id": "gargoyle-chin-gutter", "name": "Chin Gutter", "type": "Collar", "tags": ["roofwatch", "survival"], "effect": "Once per scene, wear the collar in rain. In ten minutes its tiny gargoyle mouths channel a cup of runoff into a container you hold.", "description": "The rain tastes faintly of the stonemason's chisel."},
                    {"id": "gargoyle-talus-toe", "name": "Talus Toe", "type": "Wedge", "tags": ["roofwatch", "mobility"], "effect": "Once per scene, press the toe into a cracked wall. Until you remove it or a minute passes it forms a foothold for one person.", "description": "The toe is worn smooth by grateful heels."},
                    {"id": "gargoyle-belfry-bat-s-blanket", "name": "Belfry Bat's Blanket", "type": "Cloth", "tags": ["roofwatch", "handling"], "effect": "Once per scene, spread the cloth below roosting bats. For one scene ordinary bats treat it as familiar stone and cling quietly when carried on it.", "description": "The embroidered bats hang upside down whichever way you fold it."},
                    {"id": "gargoyle-grin-of-the-north-eave", "name": "Grin of the North Eave", "type": "Tile", "tags": ["roofwatch", "navigation"], "effect": "Once per scene, stand the tile upright under open sky. For one minute the shadow of its longest fang points north, even without sunlight.", "description": "No gargoyle ever admitted needing directions."}
                ],
                [
                    {"id": "gargoyle-spoutward-s-ear", "name": "Spoutward's Ear", "type": "Earring", "tags": ["roofwatch", "scouting"], "effect": "Once per short rest, press the ear to a downspout. For one minute hear as though standing at its upper mouth, if within Far range.", "description": "It has heard every quarrel on the roof."},
                    {"id": "gargoyle-parapet-paw", "name": "Parapet Paw", "type": "Glove", "tags": ["roofwatch", "rescue"], "effect": "Once per short rest, clap the glove onto a masonry ledge when you slip. Its claws support you and your pack for one minute, leaving your other hand free.", "description": "The knuckles have been sharpened by generations of nervous thumbs."},
                    {"id": "gargoyle-pigeon-s-complaint", "name": "Pigeon's Complaint", "type": "Brooch", "tags": ["roofwatch", "warning"], "effect": "Once per short rest, pin the brooch onto a statue. Until your next rest it coos once in your ear when someone within Close range of you first moves the statue.", "description": "The coo sounds deeply put out."},
                    {"id": "gargoyle-grotesque-s-gargle", "name": "Grotesque's Gargle", "type": "Flask", "tags": ["roofwatch", "utility"], "effect": "Once per short rest, pour a cup of water into the flask. Its stone mouth spits a narrow jet that clears one clogged drain within Close range immediately.", "description": "Its cheeks bulge before it spits."},
                    {"id": "gargoyle-false-finial", "name": "False Finial", "type": "Figurine", "tags": ["roofwatch", "concealment"], "effect": "Once per short rest, seat the finial over an object no larger than a fist on a rooftop. Until dawn it looks like part of the roof. Twisting its left ear opens it.", "description": "Birds regard it as architecture at once."},
                    {"id": "gargoyle-weatherworn-brow", "name": "Weatherworn Brow", "type": "Visor", "tags": ["roofwatch", "defense"], "effect": "Once per short rest, lower the visor during driving rain or hail. For one scene water sheets sideways off your brow, keeping your vision clear.", "description": "There is a tiny gutter above each eyebrow."},
                    {"id": "gargoyle-slatewing-slipper", "name": "Slatewing Slipper", "type": "Slipper", "tags": ["roofwatch", "mobility"], "effect": "Once per short rest, tap a loose roof tile. For a minute it skims along adjoining roof tiles beneath your foot, carrying you up to Close distance without dislodging them.", "description": "The sole is marked This side toward the steeple."},
                    {"id": "gargoyle-drain-lion-s-supper", "name": "Drain Lion's Supper", "type": "Grate", "tags": ["roofwatch", "retrieval"], "effect": "Once per short rest, fit the grate below a running drain. Until scene end it catches the first solid object you describe that fits through the pipe and spits it into your hand in reach.", "description": "A lost wedding band taught it to spit gently."}
                ],
                [
                    {"id": "gargoyle-gargoyle-s-night-shift", "name": "Gargoyle's Night Shift", "type": "Eye", "tags": ["roofwatch", "scouting"], "effect": "Once per short rest, leave the carved eye on a stone figure. Until dawn it swivels toward the last moving creature that approached within Close range and holds that bearing until another approaches.", "description": "The eye gets no holidays, even on saints' days."},
                    {"id": "gargoyle-spirewing-cape", "name": "Spirewing Cape", "type": "Cape", "tags": ["roofwatch", "mobility", "stress"], "effect": "Once per short rest, mark 1 Stress and leap from a stone ledge. Glide to a visible lower stone perch within Far range, landing crouched. The cape folds as soon as you touch anything.", "description": "The lining shows how many steps you saved."},
                    {"id": "gargoyle-the-pointed-complaint", "name": "The Pointed Complaint", "type": "Horn", "tags": ["roofwatch", "control"], "effect": "Once per short rest, sound the horn beside a stone grotesque. Until scene end it loudly repeats the first command it hears each time someone passes directly beneath it.", "description": "The sculptor specialized in unpopular heralds."},
                    {"id": "gargoyle-eavesdropper-s-alms", "name": "Eavesdropper's Alms", "type": "Bowl", "tags": ["roofwatch", "investigation"], "effect": "Once per short rest, offer a coin to a gargoyle spout. Rainwater in its mouth repeats the last sentence spoken directly beneath it since the previous rain, then washes the coin away.", "description": "Gargoyles charge extra for gossip that stays dry."},
                    {"id": "gargoyle-knucklebone-parapet", "name": "Knucklebone Parapet", "type": "Knuckle", "tags": ["roofwatch", "defense"], "effect": "Once per short rest, set the knuckle on a stone ledge in reach. For one scene a crouching stone beast rises into cover for one creature. A solid hit aimed at the beast shatters it.", "description": "The beast's back is smooth from old arrows."},
                    {"id": "gargoyle-two-faces-of-the-belfry", "name": "Two Faces of the Belfry", "type": "Medallion", "tags": ["roofwatch", "support", "stress"], "effect": "Once per short rest, when an ally within Close range is frightened, turn the medallion's brave face outward. They may clear 1 Stress if you take a stone crouch and stay still until your next action.", "description": "The cowardly face has the kinder eyes."},
                    {"id": "gargoyle-chimney-devil-s-cowl", "name": "Chimney Devil's Cowl", "type": "Cowl", "tags": ["roofwatch", "stealth"], "effect": "Once per short rest, pull up the cowl beside a chimney. For one scene smoke from that chimney folds around you, hiding you from below as long as you remain beside it.", "description": "Chimney sweeps used to leave this one his half of the soot."},
                    {"id": "gargoyle-crowlease", "name": "Crowlease", "type": "Ring", "tags": ["roofwatch", "communication"], "effect": "Once per short rest, fit the ring into a gargoyle's nostril and name a rooftop within Far range. Stone crows carry one sentence there and caw it aloud a minute later.", "description": "The first crow always clears its throat."}
                ],
                [
                    {"id": "gargoyle-the-cathedral-blinks", "name": "The Cathedral Blinks", "type": "Eyestone", "tags": ["roofwatch", "scouting", "hope"], "effect": "Once per long rest, spend 2 Hope and seat the eye in a carved stone face. For one minute you may see in turn through three visible stone faces within Far range of that face, including around corners from their positions.", "description": "The mason left holes in the eyes for good reason."},
                    {"id": "gargoyle-rain-parliament", "name": "Rain Parliament", "type": "Gorget", "tags": ["roofwatch", "control", "hope"], "effect": "Once per long rest, spend 2 Hope during rain and point to a rooftop within Far range. For one scene its spouts all discharge toward a single Close patch below. Crossing that patch costs an action to push through the torrent.", "description": "Several spouts abstain in dry weather."},
                    {"id": "gargoyle-last-perch-of-the-saint", "name": "Last Perch of the Saint", "type": "Pedestal", "tags": ["roofwatch", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope when a willing ally within Close range would fall from masonry. A gargoyle carries them to your pedestal, then sits motionless with them shielded from falling rubble for one round.", "description": "The saint's name is gone. The perch still keeps its promise."},
                    {"id": "gargoyle-stoneward-s-relief", "name": "Stoneward's Relief", "type": "Mantle", "tags": ["roofwatch", "defense", "hope"], "effect": "Once per long rest, spend 2 Hope when a willing ally in reach would take physical damage. They turn to solid stone until their next action, ignoring that hit and remaining immobile and unable to act or speak until then.", "description": "Lichen blooms in the folds when the mantle wakes."},
                    {"id": "gargoyle-throat-of-the-drought", "name": "Throat of the Drought", "type": "Spout", "tags": ["roofwatch", "survival", "hope"], "effect": "Once per long rest, spend 2 Hope and fix the spout to a dry roof. For an hour it recalls one past rain, providing clean water for up to twenty creatures. The roof audibly drums throughout.", "description": "Inside the spout someone carved the date of a very wet summer."},
                    {"id": "gargoyle-procession-of-the-eaves", "name": "Procession of the Eaves", "type": "Standard", "tags": ["roofwatch", "transport", "hope"], "effect": "Once per long rest, spend 2 Hope and plant the standard on masonry. Up to four empty-handed stone grotesques within Far range walk for ten minutes and each carries one willing creature at walking pace before settling where they stand.", "description": "They tackle stairs sideways and with great dignity."}
                ]
            ]
        },
        {
            "id": "bard",
            "name": "Bard Crate",
            "summary": "Ballads, hecklers and the price of an encore",
            "color": "#dca7ce",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Piper Whistle"},
                    {"catalog": "adventurerItem", "ref": "Hollowbark Horn"},
                    {"catalog": "adventurerConsumable", "ref": "Lyrebird Lozenge"},
                    {"catalog": "ability", "ref": "grace-inspirational-words"},
                    {"catalog": "scroll", "ref": "grace-enrapture"},
                    {"id": "bard-tin-ear-of-the-front-row", "name": "Tin Ear of the Front Row", "type": "Earring", "tags": ["minstrelsy", "communication", "scouting"], "effect": "Once per scene, aim the cupped ear at a willing speaker you can see within Close range. For one minute you can hear their whispers over a crowd.", "description": "The cheapest seat in the hall came with the best ear."},
                    {"id": "bard-penny-chorus", "name": "Penny Chorus", "type": "Consumable", "tags": ["minstrelsy", "distraction", "sound"], "effect": "Flip this penny onto a surface within Close range. For ten seconds it sings your last line in a dozen voices from where it lands, then splits into worthless tin petals.", "description": "The tiny faces disagree on the tune."}
                ],
                [
                    {"catalog": "ability", "ref": "grace-soothing-speech"},
                    {"catalog": "ability", "ref": "splendor-voice-of-reason"},
                    {"catalog": "ability", "ref": "valor-critical-inspiration"},
                    {"catalog": "ability", "ref": "grace-troublemaker"},
                    {"catalog": "scroll", "ref": "grace-tell-no-lies"},
                    {"catalog": "adventurerConsumable", "ref": "Major Charm Potion"},
                    {"id": "bard-cobblebeat-clogs", "name": "Cobblebeat Clogs", "type": "Footwear", "tags": ["minstrelsy", "mobility", "support"], "effect": "Once per scene, dance a route through mundane rubble within Close range. One willing ally who follows your exact steps before your next action crosses it without stumbling or losing speed.", "description": "Their heels leave little quarter notes in the dust."},
                    {"id": "bard-ballad-of-the-empty-cup", "name": "Ballad of the Empty Cup", "type": "Songbook", "tags": ["minstrelsy", "hope", "social"], "effect": "Once per short rest, perform a verse naming another crawler's recent deed before a willing audience of three or more. The named crawler gains 1 Hope if present and gives the song its next line.", "description": "Every illustration shows somebody else buying the drinks."}
                ],
                [
                    {"catalog": "ability", "ref": "grace-never-upstaged"},
                    {"catalog": "ability", "ref": "grace-endless-charisma"},
                    {"catalog": "ability", "ref": "grace-grace-touched"},
                    {"catalog": "scroll", "ref": "grace-words-of-discord"},
                    {"catalog": "adventurerConsumable", "ref": "Cacophonous Concoction"},
                    {"catalog": "adventurerItem", "ref": "Charm Relic"},
                    {"id": "bard-heckler-s-handbell", "name": "Heckler's Handbell", "type": "Bell", "tags": ["minstrelsy", "stress", "interruption"], "effect": "Once per short rest, when a speaker within Close range orders a subordinate to act, mark 1 Stress and ring the bell. The subordinate hears a question in their own voice and must ask for the order a second time before acting on it.", "description": "Someone scratched “Pardon?” into the bronze."},
                    {"id": "bard-widow-s-spare-string", "name": "Widow's Spare String", "type": "Lute string", "tags": ["minstrelsy", "support", "recovery"], "effect": "Once per rest, when a willing ally within Close range marks their last Stress, snap the string during a song. They immediately clear 1 Stress. You lose your voice until the scene ends.", "description": "The lute plays the rest of the lament alone."}
                ],
                [
                    {"catalog": "ability", "ref": "grace-master-of-the-craft"},
                    {"catalog": "scroll", "ref": "grace-mass-enrapture"},
                    {"catalog": "scroll", "ref": "grace-encore"},
                    {"catalog": "adventurerConsumable", "ref": "Jar of Lost Voices"},
                    {"catalog": "ability", "ref": "grace-notorious"},
                    {"id": "bard-last-verse-of-the-bridge-troll", "name": "Last Verse of the Bridge Troll", "type": "Manuscript", "tags": ["minstrelsy", "travel", "hope"], "effect": "Once per long rest at a gap within Close range, spend 2 Hope and sing. A bridge of sheet music holds up to six willing travelers for one minute while you sing from either bank. The singer must cross last.", "description": "The toll is the last rhyme, and the troll always guesses wrong."},
                    {"id": "bard-patron-s-gilded-ovation", "name": "Patron's Gilded Ovation", "type": "Brooch", "tags": ["minstrelsy", "risk", "support"], "effect": "Once per long rest, before an ally within Close range rolls, pledge your own good name. On a success both gain 1 Hope. On a failure they may reroll both Duality Dice and must use the new result. You mark 2 Stress for the public embarrassment.", "description": "Two little golden gloves clap even when they ought to stop."}
                ]
            ]
        },
        {
            "id": "druid",
            "name": "Druid Crate",
            "summary": "Grove rites, wild shapes and the debts of spring",
            "color": "#8ac699",
            "pools": [
                [
                    {"catalog": "ability", "ref": "sage-natures-tongue"},
                    {"catalog": "ability", "ref": "sage-gifted-tracker"},
                    {"catalog": "scroll", "ref": "sage-vicious-entangle"},
                    {"catalog": "adventurerConsumable", "ref": "Verglasian Seed"},
                    {"catalog": "adventurerConsumable", "ref": "Mossmantle Potion"},
                    {"catalog": "adventurerConsumable", "ref": "Glowmoss Mushroom"},
                    {"id": "druid-rainroot-dibber", "name": "Rainroot Dibber", "type": "Tool", "tags": ["grovekeeping", "exploration", "survival"], "effect": "Once per scene, bury the tip in bare earth. After one minute it sprouts a leaf pointing toward the nearest drinkable surface water within Far range, or stays bare if there is none.", "description": "An old badger chewed the handle to fit a smaller hand."},
                    {"id": "druid-barkguest-button", "name": "Barkguest Button", "type": "Charm", "tags": ["grovekeeping", "shelter", "utility"], "effect": "Once per scene, press the button to a living tree. A dry hollow opens for one unattended hand-sized object until dawn. Only your touch reopens it before then.", "description": "Woodpeckers tap politely before approaching."}
                ],
                [
                    {"catalog": "scroll", "ref": "sage-conjure-swarm"},
                    {"catalog": "scroll", "ref": "sage-natural-familiar"},
                    {"catalog": "scroll", "ref": "sage-towering-stalk"},
                    {"catalog": "scroll", "ref": "sage-healing-field"},
                    {"catalog": "adventurerConsumable", "ref": "Snapthorn Seed"},
                    {"id": "druid-mistletoe-stirrup", "name": "Mistletoe Stirrup", "type": "Stirrup", "tags": ["grovekeeping", "mobility", "rescue"], "effect": "Once per short rest, touch a low living branch and name a willing creature beneath it. The branch lifts that creature to a stable fork within Close range and gently sets them down.", "description": "It creaks like an old groom bending a knee."},
                    {"id": "druid-hazel-jury", "name": "Hazel Jury", "type": "Twig bundle", "tags": ["grovekeeping", "tracking", "investigation"], "effect": "Once per scene, lay these twigs across fresh tracks on living soil. They grow one leaf per distinct creature that crossed this spot in the last hour, up to six.", "description": "A seventh witness has to wait outside."}
                ],
                [
                    {"catalog": "scroll", "ref": "sage-thorn-skin"},
                    {"catalog": "scroll", "ref": "sage-wild-fortress"},
                    {"catalog": "scroll", "ref": "sage-conjured-steeds"},
                    {"catalog": "scroll", "ref": "sage-wild-surge"},
                    {"catalog": "ability", "ref": "sage-forager"},
                    {"catalog": "ability", "ref": "sage-sage-touched"},
                    {"id": "druid-red-ant-covenant", "name": "Red Ant Covenant", "type": "Amber ring", "tags": ["grovekeeping", "support", "stress"], "effect": "Once per short rest, mark 1 Stress and point to a loose object no larger than a pack within Close range. A column of ants carries it to your feet in a minute if they have a continuous path along the ground.", "description": "Each ant collects a single grain of your breakfast."},
                    {"id": "druid-wintering-bud", "name": "Wintering Bud", "type": "Consumable", "tags": ["grovekeeping", "preservation", "healing"], "effect": "Feed the bud to one willing living creature in reach. For up to one hour they sleep, their breathing nearly stops, and ordinary poison or disease ceases to progress. They wake early if touched by an ally or harmed.", "description": "The petals close in the shape of folded hands."}
                ],
                [
                    {"catalog": "scroll", "ref": "sage-plant-dominion"},
                    {"catalog": "ability", "ref": "sage-fane-of-the-wilds"},
                    {"catalog": "scroll", "ref": "sage-force-of-nature"},
                    {"catalog": "scroll", "ref": "sage-forest-sprites"},
                    {"catalog": "adventurerConsumable", "ref": "Bridge Seed"},
                    {"id": "druid-coppice-crown", "name": "Coppice Crown", "type": "Crown", "tags": ["grovekeeping", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope and touch a living tree. Name a willing ally you can see touching another tree within Far range. You and that ally exchange places through the roots instantly, taking only worn and carried gear.", "description": "Each journey adds a fork to the antlers."},
                    {"id": "druid-acorn-of-the-borrowed-summer", "name": "Acorn of the Borrowed Summer", "type": "Consumable", "tags": ["grovekeeping", "terrain", "shelter"], "effect": "Bury the acorn in soil. Over one minute, a hollow oak grows large enough to shelter six people. Its bark blocks wind and ordinary rain for one night. At dawn it becomes a sapling again and lowers its guests to the ground.", "description": "Inside, someone has already carved a heart in the wall."}
                ]
            ]
        },
        {
            "id": "salt",
            "name": "Salt Crate",
            "summary": "Pickling, salt roads and the price of crossing brine",
            "color": "#d2bda7",
            "pools": [
                [
                    {"id": "salt-widow-s-pinch", "name": "Widow's Pinch", "type": "Enchanted tool", "tags": ["halurgy", "tracking"], "effect": "Dust one wet footprint. Its crystals point in the direction the maker was walking for one minute. Once per scene.", "description": "It clumps in the shape of a bare heel."},
                    {"id": "salt-whitecap-spoon", "name": "Whitecap Spoon", "type": "Enchanted tool", "tags": ["halurgy", "survival"], "effect": "Stir one cup of brackish water. Its salt falls out in a single cube, leaving fresh water. Once per scene.", "description": "A tiny tide laps its rim."},
                    {"id": "salt-dry-pocket", "name": "Dry Pocket", "type": "Enchanted tool", "tags": ["halurgy", "utility"], "effect": "Close one soaked handheld object inside the salt pouch. It dries in one minute. Once per scene.", "description": "The seams sweat so the contents needn't."},
                    {"id": "salt-cellar-taster", "name": "Cellar Taster", "type": "Enchanted tool", "tags": ["halurgy", "detection"], "effect": "Prick a serving of preserved food. The handle turns black if the serving is spoiled or poisoned. Once per scene.", "description": "The handle wrinkles at bad news."},
                    {"id": "salt-brinewife-s-button", "name": "Brinewife's Button", "type": "Enchanted tool", "tags": ["halurgy", "mobility"], "effect": "Twist the salt button while swimming. One object you hold, up to shield size, floats beside you for the scene. Once per scene.", "description": "A shipwreck survivor sewed it on upside down."},
                    {"id": "salt-lickstone-mule", "name": "Lickstone Mule", "type": "Enchanted tool", "tags": ["halurgy", "lure"], "effect": "Set the carved salt mule on the ground. For one minute, grazing beasts within Close can smell their favorite forage there. Once per scene.", "description": "Its chipped ears smell of clover."},
                    {"id": "salt-crust-lantern", "name": "Crust Lantern", "type": "Enchanted tool", "tags": ["halurgy", "exploration"], "effect": "Breathe on the salt pane. It lights damp surfaces within Very Close for one minute, revealing leaks and condensation. Once per scene.", "description": "It shines best on someone else's damp."},
                    {"id": "salt-saltpan-clogs", "name": "Saltpan Clogs", "type": "Enchanted tool", "tags": ["halurgy", "mobility"], "effect": "Stamp on mud. A strip within Very Close crusts over long enough for one person to cross. Once per scene.", "description": "Their soles remember the summer flats."}
                ],
                [
                    {"id": "salt-pickler-s-hourglass", "name": "Pickler's Hourglass", "type": "Enchanted tool", "tags": ["halurgy", "preservation"], "effect": "Turn it over a bucket of perishables. Their condition stays fixed until the next dawn. Once per short rest.", "description": "The grains swim upstream in vinegar."},
                    {"id": "salt-brine-bride-s-comb", "name": "Brine Bride's Comb", "type": "Enchanted tool", "tags": ["halurgy", "support", "stress"], "effect": "After an ally at Melee escapes drowning, comb the salt from their hair to let them clear 1 Stress. Once per short rest.", "description": "Each tooth tastes of a different sea."},
                    {"id": "salt-weeping-shaker", "name": "Weeping Shaker", "type": "Enchanted tool", "tags": ["halurgy", "tracking"], "effect": "Scatter salt across a doorway. For this scene each crossing leaves a separate tally on the lintel, even if the traveler is invisible. Once per short rest.", "description": "The holes were drilled by mourners."},
                    {"id": "salt-tithe-of-tears", "name": "Tithe of Tears", "type": "Enchanted tool", "tags": ["halurgy", "hope", "support"], "effect": "When a willing ally at Melee describes a loss, spend 1 Hope and catch a tear. They can immediately reroll one failed attempt to resist fear. Once per short rest.", "description": "The little pan accepts no coin."},
                    {"id": "salt-saltlick-spurs", "name": "Saltlick Spurs", "type": "Enchanted tool", "tags": ["halurgy", "mobility"], "effect": "Tap rock with one heel. For your next climb this scene, fingerholds of rock salt form along one Close stretch. Once per short rest.", "description": "A mountain goat wore these first."},
                    {"id": "salt-smuggler-s-salt-cod", "name": "Smuggler's Salt Cod", "type": "Enchanted tool", "tags": ["halurgy", "concealment"], "effect": "Put one palm-sized object inside the wooden fish. Until opened or scene end it smells and weighs as though packed with salted herring. Once per short rest.", "description": "Even the customs hound declined a second sniff."},
                    {"id": "salt-halite-hinge", "name": "Halite Hinge", "type": "Enchanted tool", "tags": ["halurgy", "control"], "effect": "Touch an unlocked hinge. Salt locks it at its current angle until someone at Melee spends an action washing or breaking the crust, or the scene ends. Once per short rest.", "description": "Every turning leaves a white ring."},
                    {"id": "salt-salter-s-receipt", "name": "Salter's Receipt", "type": "Enchanted tool", "tags": ["halurgy", "investigation"], "effect": "Touch the chit to a container of salt. Learn how much has been taken from it since dawn and whether any was returned. Once per short rest.", "description": "The last line is always a weight."}
                ],
                [
                    {"id": "salt-pillar-patent", "name": "Pillar Patent", "type": "Relic", "tags": ["halurgy", "defense", "hope"], "effect": "When forced movement would move you, spend 1 Hope to become a rooted salt pillar until your next action. Cancel the movement and give one ally directly behind you cover. Once per short rest.", "description": "Royal permission to stand quite still."},
                    {"id": "salt-brine-lung", "name": "Brine Lung", "type": "Relic", "tags": ["halurgy", "survival"], "effect": "Fill it with salt water and hold it to a willing creature's lips. It lets them breathe underwater for ten minutes while they keep hold of it. Once per short rest.", "description": "A conch coughs when it needs emptying."},
                    {"id": "salt-taxman-s-salt-road", "name": "Taxman's Salt Road", "type": "Relic", "tags": ["halurgy", "mobility"], "effect": "Spend 1 Hope and toss the tally across water. A crust causeway stretches to a visible bank within Close and holds three crossings before dissolving at scene end or the third crossing. Once per short rest.", "description": "Each plank bears a customs stamp."},
                    {"id": "salt-rime-of-the-dinner-bell", "name": "Rime of the Dinner Bell", "type": "Relic", "tags": ["halurgy", "control"], "effect": "Strike it beside a spilled salt line up to Close long. The first spirit crossing this scene must mark 1 Stress or stop on the near side until its next action. Once per short rest.", "description": "The rim is carved from pink halite."},
                    {"id": "salt-unpickling-fork", "name": "Unpickling Fork", "type": "Relic", "tags": ["halurgy", "support"], "effect": "Touch a willing ally newly petrified this scene and mark 1 Stress. They can speak and move one hand for the rest of the scene. Once per short rest.", "description": "The tines pull yesterday out of the jar."},
                    {"id": "salt-salt-march-drum", "name": "Salt March Drum", "type": "Relic", "tags": ["halurgy", "endurance"], "effect": "When allies within Close begin an overland march, salt their brows. Up to three ignore the first Stress each would mark from heat during that march before sunset. Once per short rest.", "description": "Its taut skin never quite stops sweating."},
                    {"id": "salt-wellwife-s-brine-reel", "name": "Wellwife's Brine Reel", "type": "Relic", "tags": ["halurgy", "rescue"], "effect": "Lower the spool into water. Pull one willing submerged creature within Close straight up to the surface immediately. Once per short rest.", "description": "Its white line comes back tasting of boots."},
                    {"id": "salt-blisterglass-flask", "name": "Blisterglass Flask", "type": "Relic", "tags": ["halurgy", "defense"], "effect": "When acid splashes a creature at Melee, uncork the flask and mark 1 Stress. Crystals absorb the splash and reduce its damage by one severity. Once per short rest.", "description": "A little salt lake boils behind the glass."}
                ],
                [
                    {"id": "salt-dead-sea-lease", "name": "Dead Sea Lease", "type": "Relic", "tags": ["halurgy", "control", "hope"], "effect": "Spend 2 Hope and name a stretch of water within Close. For this scene creatures you name can stand on it while all other creatures swim normally. Once per long rest.", "description": "Fine print reserves the right to sink."},
                    {"id": "salt-last-barrel-of-winter", "name": "Last Barrel of Winter", "type": "Relic", "tags": ["halurgy", "preservation"], "effect": "Seal a willing living creature inside and spend 1 Hope. Until the next dawn or the barrel opens, they need no air and ongoing poison or disease stops progressing. Once per long rest.", "description": "The cooper was paid by the century."},
                    {"id": "salt-salt-king-s-ransom", "name": "Salt King's Ransom", "type": "Relic", "tags": ["halurgy", "bargain"], "effect": "Offer the salt crown to an adversary within Close who agrees to release a captive. It becomes a fist of silver when the captive reaches you safely this scene. Once per long rest.", "description": "His portrait flakes whenever he smiles."},
                    {"id": "salt-lotwife-s-spare-shadow", "name": "Lotwife's Spare Shadow", "type": "Relic", "tags": ["halurgy", "rescue", "stress"], "effect": "When an ally within Close would be buried by falling debris, mark 2 Stress. A salt likeness takes their place and the ally appears in an empty space beside you. Once per long rest.", "description": "It always looks back."},
                    {"id": "salt-brinecourt-boundary", "name": "Brinecourt Boundary", "type": "Relic", "tags": ["halurgy", "ward", "hope"], "effect": "Spend 2 Hope to ring a camp up to Close across with salt. Until dawn or a gap is swept in the line, ghosts outside must ask permission to enter. Once per long rest.", "description": "The first line of every sea treaty is white."},
                    {"id": "salt-the-inland-tide", "name": "The Inland Tide", "type": "Relic", "tags": ["halurgy", "terrain"], "effect": "Empty the tin on dry ground. A knee-deep salt tide fills a Close area for one minute, floating loose cargo and extinguishing mundane ground fires before receding. Once per long rest.", "description": "A whole coast rattles inside a little tin."}
                ]
            ]
        },
        {
            "id": "mirror",
            "name": "Mirror Crate",
            "summary": "Reflected witnesses, borrowed faces and doors behind the glass",
            "color": "#acc4df",
            "pools": [
                [
                    {"id": "mirror-corner-shilling", "name": "Corner Shilling", "type": "Enchanted tool", "tags": ["silvering", "scouting"], "effect": "Roll the polished coin around a corner within Very Close. For one breath see what its face reflects. Once per scene.", "description": "The king's face looks sideways."},
                    {"id": "mirror-vanity-s-thumbprint", "name": "Vanity's Thumbprint", "type": "Enchanted tool", "tags": ["silvering", "tracking"], "effect": "Press the silver thumb to a mirror. The last handprint left on it since dawn appears for one minute. Once per scene.", "description": "It knows who touched up last."},
                    {"id": "mirror-leftward-razor", "name": "Leftward Razor", "type": "Enchanted tool", "tags": ["silvering", "precision"], "effect": "Look at writing in its polished blade. You can read reversed writing in a language you know for the scene. Once per scene.", "description": "Its reflection shaves the other cheek."},
                    {"id": "mirror-pocket-dawn", "name": "Pocket Dawn", "type": "Enchanted tool", "tags": ["silvering", "signal"], "effect": "Catch sunlight on its face. Release one silent flash visible from Far before sunset. Once per scene.", "description": "Morning fits inside if folded twice."},
                    {"id": "mirror-cobweb-silver", "name": "Cobweb Silver", "type": "Enchanted tool", "tags": ["silvering", "detection"], "effect": "Hold the mirror against a wall. Its face fogs where air passes through cracks within arm's reach. Once per scene.", "description": "Spiders refuse to hang portraits on it."},
                    {"id": "mirror-barber-s-other-ear", "name": "Barber's Other Ear", "type": "Enchanted tool", "tags": ["silvering", "communication"], "effect": "Point the silver ear at a visible speaking mouth within Close. Its mirror shows the words in the speaker's language for one sentence. Once per scene.", "description": "A reflection can read remarkably good lips."},
                    {"id": "mirror-makeup-moon", "name": "Makeup Moon", "type": "Enchanted tool", "tags": ["silvering", "disguise"], "effect": "Look into the disk after applying a disguise. It shows one detail that a familiar observer might recognize. Once per scene.", "description": "Powder clings to yesterday's smile."},
                    {"id": "mirror-backward-bead", "name": "Backward Bead", "type": "Enchanted tool", "tags": ["silvering", "navigation"], "effect": "Thread it while facing an exit. Until scene end its curved face reflects that exit whenever you stand where you threaded it. Once per scene.", "description": "The hole is drilled through a tiny horizon."}
                ],
                [
                    {"id": "mirror-two-chairs-glass", "name": "Two Chairs Glass", "type": "Enchanted tool", "tags": ["silvering", "communication"], "effect": "Angle its halves face up within Close of each other. Until either is moved or the scene ends, each displays what is above the other. Once per short rest.", "description": "The frame was half a wedding present."},
                    {"id": "mirror-giltwink-buckle", "name": "Giltwink Buckle", "type": "Enchanted tool", "tags": ["silvering", "defense"], "effect": "When a visible archer targets you from Far, spend 1 Hope to flash their eyes. Give that attack disadvantage if light reaches the buckle. Once per short rest.", "description": "The first arrow always checks its hair."},
                    {"id": "mirror-curator-s-black-cloth", "name": "Curator's Black Cloth", "type": "Enchanted tool", "tags": ["silvering", "concealment"], "effect": "Cover one mirror at Melee. For this scene it shows an empty room to anyone using that mirror for magical surveillance. Once per short rest.", "description": "Its hem has never seen its own face."},
                    {"id": "mirror-mudlark-s-looking-spoon", "name": "Mudlark's Looking Spoon", "type": "Enchanted tool", "tags": ["silvering", "exploration"], "effect": "Dip it into muddy water. A handspan of surface reflects the bottom clearly for a minute, to a depth of Very Close. Once per short rest.", "description": "It polishes puddles from below."},
                    {"id": "mirror-witness-locket", "name": "Witness Locket", "type": "Enchanted tool", "tags": ["silvering", "investigation"], "effect": "Open the locket facing a scene. Freeze one silent reflected instant until the next use. Anyone holding it can inspect the image. Once per short rest.", "description": "The glass takes the oath very seriously."},
                    {"id": "mirror-rearward-ruff", "name": "Rearward Ruff", "type": "Enchanted tool", "tags": ["silvering", "defense"], "effect": "When a creature behind you at Very Close would surprise you, mark 1 Stress to see its approach and act as an aware target. Once per short rest.", "description": "Seven cheap mirrors make a very smug collar."},
                    {"id": "mirror-false-bottom-sky", "name": "False Bottom Sky", "type": "Enchanted tool", "tags": ["silvering", "utility"], "effect": "Slide this mirror under a piece of furniture. Its face shows the underside with any mundane hidden compartments outlined for one minute. Once per short rest.", "description": "The frame thinks every ceiling is a floor."},
                    {"id": "mirror-looking-glass-pawn", "name": "Looking-Glass Pawn", "type": "Enchanted tool", "tags": ["silvering", "decoy"], "effect": "Set it before a mirror after posing. Your stationary reflection stays there until the glass moves or the scene ends. Once per short rest.", "description": "It takes your place at all the boring sittings."}
                ],
                [
                    {"id": "mirror-mercury-footfall", "name": "Mercury Footfall", "type": "Relic", "tags": ["silvering", "mobility", "hope"], "effect": "Spend 1 Hope while touching a mirror as tall as your boot. Step out beside a second such mirror you can see within Close. Once per short rest.", "description": "The cobbler silvered both soles by mistake."},
                    {"id": "mirror-duelist-s-second-opinion", "name": "Duelist's Second Opinion", "type": "Relic", "tags": ["silvering", "precision"], "effect": "After you miss a foe at Melee, turn the mirror on their stance. The next ally to attack that foe from the opposite side this scene gains advantage. Once per short rest.", "description": "The glass winces before you do."},
                    {"id": "mirror-cradle-of-shards", "name": "Cradle of Shards", "type": "Relic", "tags": ["silvering", "rescue"], "effect": "When glass breaks within Close, mark 1 Stress and point. All the shards land safely in one empty space at Melee instead of striking anyone. Once per short rest.", "description": "The nurse sang to all seven pieces."},
                    {"id": "mirror-frame-for-an-absent-door", "name": "Frame for an Absent Door", "type": "Relic", "tags": ["silvering", "scouting"], "effect": "Hold it against a closed mundane door. For one minute the empty frame reflects the opposite side as if a mirror hung there. Once per short rest.", "description": "The carpenter only charged for three sides."},
                    {"id": "mirror-silver-debt", "name": "Silver Debt", "type": "Relic", "tags": ["silvering", "hope", "support"], "effect": "When you gain Hope on a roll, catch your reflection beside a willing ally at Melee. Give that Hope to the ally instead. Once per short rest.", "description": "Two faces owe the same favor."},
                    {"id": "mirror-reflection-thimble", "name": "Reflection Thimble", "type": "Relic", "tags": ["silvering", "control"], "effect": "Press it over the image of a handheld object in a mirror. Until your next action the real object within Close cannot be moved from its spot. Once per short rest.", "description": "It catches the image by its sleeve."},
                    {"id": "mirror-parlor-of-one", "name": "Parlor of One", "type": "Relic", "tags": ["silvering", "concealment"], "effect": "Lean the panel against a recess. For this scene it reflects the opposite wall seamlessly over the recess until touched or moved. Once per short rest.", "description": "A narrow room rents for twice its width."},
                    {"id": "mirror-bride-s-unclouded-glass", "name": "Bride's Unclouded Glass", "type": "Relic", "tags": ["silvering", "support"], "effect": "When an ally at Melee fails to see through an illusion, show them the scene in the glass. They may immediately repeat that roll with advantage. Once per short rest.", "description": "There is room in its frame for one honest face."}
                ],
                [
                    {"id": "mirror-king-behind-the-silver", "name": "King Behind the Silver", "type": "Relic", "tags": ["silvering", "decoy", "hope"], "effect": "Spend 2 Hope and present the mirror. Your double walks a route you describe within Close for the scene. It copies your voice and appearance. Touch disperses it. Once per long rest.", "description": "He rehearsed your coronation for years."},
                    {"id": "mirror-gallery-of-escapes", "name": "Gallery of Escapes", "type": "Relic", "tags": ["silvering", "rescue"], "effect": "Mark 2 Stress while beside a person-sized mirror. Up to three willing allies at Melee can step through to a person-sized mirror you visited within Far this scene. Once per long rest.", "description": "Every frame has a fire exit."},
                    {"id": "mirror-looking-debt-collector", "name": "Looking Debt Collector", "type": "Relic", "tags": ["silvering", "defense"], "effect": "When a foe's gaze effect targets an ally within Close, spend 2 Hope and turn this mirror. The ally ignores it and the foe must resist its own effect using its normal rules. Once per long rest.", "description": "The collector accepts exact change only."},
                    {"id": "mirror-last-sitting", "name": "Last Sitting", "type": "Relic", "tags": ["silvering", "investigation"], "effect": "Hold the glass where a mirror was shattered within the past day. Replay its final minute of reflections once, silently, at normal speed. Once per long rest.", "description": "A sitter may leave. The chair remembers."},
                    {"id": "mirror-gilded-intermission", "name": "Gilded Intermission", "type": "Relic", "tags": ["silvering", "control"], "effect": "Spend 2 Hope and face a visible foe within Close. Until your next action it can move and speak but must mark 2 Stress to attack while its reflection remains visible. Once per long rest.", "description": "Even a riot pauses to admire the frame."},
                    {"id": "mirror-thirteen-years-kindly-lent", "name": "Thirteen Years Kindly Lent", "type": "Relic", "tags": ["silvering", "support", "stress"], "effect": "During a rest share the mirror with one willing ally. They clear all Stress. Mark 1 Stress for every two they cleared, rounding up. You must have room to pay. Once per long rest.", "description": "An old face smiles back with all its teeth."}
                ]
            ]
        },
        {
            "id": "troll",
            "name": "Troll Crate",
            "summary": "Bridge tolls, spare limbs and bargains with the folk underneath",
            "color": "#94b991",
            "pools": [
                [
                    {"id": "troll-tollknuckle", "name": "Tollknuckle", "type": "Enchanted tool", "tags": ["bridgecraft", "appraisal"], "effect": "Rap the token against a handful of coins. Learn whether any contain base metal. Once per scene.", "description": "The knuckle cracks at short measure."},
                    {"id": "troll-bridgebelly-spoon", "name": "Bridgebelly Spoon", "type": "Enchanted tool", "tags": ["bridgecraft", "survival"], "effect": "Dip it under a bridge. It hooks one edible morsel if anything edible lies within Very Close beneath the span. Once per scene.", "description": "Troll stew is mostly things fished out of rivers."},
                    {"id": "troll-lichen-bib", "name": "Lichen Bib", "type": "Enchanted tool", "tags": ["bridgecraft", "concealment"], "effect": "Tie the bib over a handheld object on natural rock. Until moved or scene end, it resembles lichen from beyond Very Close. Once per scene.", "description": "Troll children camouflage the stains."},
                    {"id": "troll-grumble-gut", "name": "Grumble Gut", "type": "Enchanted tool", "tags": ["bridgecraft", "signal"], "effect": "Squeeze the trollskin bladder under a floor. Creatures within Close hear a stomach growl precisely where you pressed it. Once per scene.", "description": "It sounds like breakfast is overdue."},
                    {"id": "troll-night-pier-chalk", "name": "Night Pier Chalk", "type": "Enchanted tool", "tags": ["bridgecraft", "navigation"], "effect": "Mark a pier. For this scene the mark shines only when viewed from below, even through murky water within Very Close. Once per scene.", "description": "Trolls sign their bridges underneath."},
                    {"id": "troll-toe-counting-cord", "name": "Toe Counting Cord", "type": "Enchanted tool", "tags": ["bridgecraft", "tracking"], "effect": "Lay it beside a fresh footprint. Its knots show the maker's number of toes, even in a boot. Once per scene.", "description": "The fifth knot is for impostors."},
                    {"id": "troll-boulder-napcap", "name": "Boulder Napcap", "type": "Enchanted tool", "tags": ["bridgecraft", "endurance"], "effect": "Pull it over your eyes while resting on stone. It wakes you if the stone shifts before your rest ends. Once per scene.", "description": "The tassel is real moss."},
                    {"id": "troll-billygoat-counter", "name": "Billygoat Counter", "type": "Enchanted tool", "tags": ["bridgecraft", "scouting"], "effect": "Hang it beneath a plank. It clicks once in your pocket for each hoofed animal crossing before scene end. Once per scene.", "description": "It counts up to three with obvious resentment."}
                ],
                [
                    {"id": "troll-second-supper-tooth", "name": "Second Supper Tooth", "type": "Enchanted tool", "tags": ["bridgecraft", "support"], "effect": "Chew a full ration immediately after taking Major damage. Clear 1 Stress as a second row of teeth works through the meal. Once per short rest.", "description": "A troll molar knows a meal worth repeating."},
                    {"id": "troll-underarch-hooks", "name": "Underarch Hooks", "type": "Enchanted tool", "tags": ["bridgecraft", "mobility"], "effect": "Hook both mitts beneath masonry. For this scene you can move up to Close along its underside while both hands remain engaged. Once per short rest.", "description": "Troll landlords never buy ladders."},
                    {"id": "troll-riverlord-s-pinky", "name": "Riverlord's Pinky", "type": "Enchanted tool", "tags": ["bridgecraft", "control"], "effect": "Wedge the carved troll finger beneath a portcullis as it falls. It holds a crawl gap until one creature passes or your next action ends. Once per short rest.", "description": "It still expects a handshake."},
                    {"id": "troll-tollwife-s-change-purse", "name": "Tollwife's Change Purse", "type": "Enchanted tool", "tags": ["bridgecraft", "bargain"], "effect": "Offer exact coin for safe passage. If the collector accepts, the purse rattles the first time that collector knowingly breaks the bargain this scene. Once per short rest.", "description": "There is always one coin too many."},
                    {"id": "troll-trollhide-suturing-stone", "name": "Trollhide Suturing Stone", "type": "Enchanted tool", "tags": ["bridgecraft", "repair"], "effect": "Press the pebble to both pieces of a recently broken mundane strap. They grow together over one minute. Once per short rest.", "description": "Two halves of a troll rarely stay strangers."},
                    {"id": "troll-granny-s-shade-hat", "name": "Granny's Shade Hat", "type": "Enchanted tool", "tags": ["bridgecraft", "defense"], "effect": "Unfold the hat over one willing creature at Melee. For the scene it casts enough shade to avoid direct sunlight while the target stands still beneath it. Once per short rest.", "description": "The brim fears dawn on your behalf."},
                    {"id": "troll-ford-sniffer", "name": "Ford Sniffer", "type": "Enchanted tool", "tags": ["bridgecraft", "exploration"], "effect": "Open it by a river. It snorts toward the shallowest crossing within Far, if one exists. Once per short rest.", "description": "The troll nose is pickled in a snuffbox."},
                    {"id": "troll-borrower-s-wart", "name": "Borrower's Wart", "type": "Enchanted tool", "tags": ["bridgecraft", "tracking"], "effect": "Press the wart onto an object you lend willingly. Until dawn you can tell whether the object is above or below you. Once per short rest.", "description": "Even severed, it yearns for its owner."}
                ],
                [
                    {"id": "troll-bogback-mantle", "name": "Bogback Mantle", "type": "Relic", "tags": ["bridgecraft", "defense", "stress"], "effect": "When knocked prone on wet ground, mark 1 Stress. Your mantle roots into the mud and gives cover against ranged attacks until you move. Once per short rest.", "description": "The shoulders are already growing reeds."},
                    {"id": "troll-third-goat-clause", "name": "Third Goat Clause", "type": "Relic", "tags": ["bridgecraft", "bargain", "hope"], "effect": "When two allies pay a toll, spend 1 Hope and present the brass clause. The same collector must let you follow this scene for their combined fare or return both payments. Once per short rest.", "description": "Every bridge troll learns to count eventually."},
                    {"id": "troll-bellybridge-sash", "name": "Bellybridge Sash", "type": "Relic", "tags": ["bridgecraft", "rescue"], "effect": "Brace between two ledges within Very Close. For one minute your sash bears two allies at once as they cross the gap. Once per short rest.", "description": "The embroidered troll has very long arms."},
                    {"id": "troll-troll-king-s-loose-elbow", "name": "Troll King's Loose Elbow", "type": "Relic", "tags": ["bridgecraft", "reach"], "effect": "Detach the wooden forearm and name an unattended object within Close. It crawls to fetch it and returns by your next action if the object fits its hand. Once per short rest.", "description": "It has signed for several parcels in your absence."},
                    {"id": "troll-stoneblood-scab", "name": "Stoneblood Scab", "type": "Relic", "tags": ["bridgecraft", "defense"], "effect": "When a foe at Melee draws your blood, mark 1 Stress. The scab hardens around their weapon until they release it or spend an action wrenching it free. Once per short rest.", "description": "It rasps like a whetstone under a sleeve."},
                    {"id": "troll-mossjaw-lozenge-box", "name": "Mossjaw Lozenge Box", "type": "Relic", "tags": ["bridgecraft", "communication"], "effect": "Speak into a bridge support. One creature you name touching the same bridge within Far hears your next sentence through the stone. Once per short rest.", "description": "Mountain trolls call this the polite register."},
                    {"id": "troll-troll-s-tolling-heel", "name": "Troll's Tolling Heel", "type": "Relic", "tags": ["bridgecraft", "control"], "effect": "Stamp on a wooden span. Up to two foes standing on it within Close must choose to drop prone or mark 1 Stress. Once per short rest.", "description": "No one sleeps through the landlord's rounds."},
                    {"id": "troll-spare-hide-ledger", "name": "Spare Hide Ledger", "type": "Relic", "tags": ["bridgecraft", "support", "hope"], "effect": "When an ally at Melee suffers a fresh mundane cut causing Bleed, spend 1 Hope. Transfer their Bleed to your ledger until scene end, then erase it. Once per short rest.", "description": "It lists every scar by its former address."}
                ],
                [
                    {"id": "troll-heart-under-the-bridge", "name": "Heart Under the Bridge", "type": "Relic", "tags": ["bridgecraft", "recovery"], "effect": "Bury it beneath a crossing before a rest. The first time you return wounded before dawn, dig it up and clear 2 HP. Once per long rest.", "description": "The little heart beats to the sound of footsteps."},
                    {"id": "troll-royal-right-of-underpass", "name": "Royal Right of Underpass", "type": "Relic", "tags": ["bridgecraft", "mobility"], "effect": "Spend 2 Hope beneath a bridge. Lead up to three willing companions into its shadow and emerge under another bridge you can see within Far. Once per long rest.", "description": "The crown is shaped like an upside-down arch."},
                    {"id": "troll-inheritance-of-knuckles", "name": "Inheritance of Knuckles", "type": "Relic", "tags": ["bridgecraft", "strength"], "effect": "Mark 2 Stress while lifting a fallen beam or boulder. Hold it overhead for one minute so creatures within Close can pass. Setting it down ends the effect. Once per long rest.", "description": "A family of trolls takes turns lending a hand."},
                    {"id": "troll-dawn-delay-deed", "name": "Dawn Delay Deed", "type": "Relic", "tags": ["bridgecraft", "ward"], "effect": "Spend 2 Hope at sunrise and stake the deed beside a creature at Melee. It delays that creature's sunlight-triggered transformation until the next sunset or the stake is pulled. Once per long rest.", "description": "The sun signed under protest."},
                    {"id": "troll-ransom-bridge-jaw", "name": "Ransom Bridge Jaw", "type": "Relic", "tags": ["bridgecraft", "control"], "effect": "Fit the jaw to a doorway within reach. For one scene it bites shut after one creature you name crosses, barring pursuit until someone spends two actions prying it open. Once per long rest.", "description": "A troll dentist built the first drawbridge."},
                    {"id": "troll-mountain-mother-s-broth", "name": "Mountain Mother's Broth", "type": "Relic", "tags": ["bridgecraft", "support", "stress"], "effect": "During a rest mark 2 Stress to feed a willing ally. One finger, toe, or ear lost since the previous dawn regrows by the end of that rest. Once per long rest.", "description": "Regrown fingers always curl around the spoon."}
                ]
            ]
        },
        {
            "id": "orchard",
            "name": "Orchard Crate",
            "summary": "Grafted branches, disputed windfalls and the last harvest",
            "color": "#e4ac82",
            "pools": [
                [
                    {"id": "orchard-windfall-bonnet", "name": "Windfall Bonnet", "type": "Enchanted tool", "tags": ["pomology", "utility"], "effect": "Open the bonnet under a tree. One ripe fruit you point to drops gently into it. Once per scene.", "description": "Its brim has a permanent apple dent."},
                    {"id": "orchard-grafting-nail", "name": "Grafting Nail", "type": "Enchanted tool", "tags": ["pomology", "investigation"], "effect": "Touch it to two cut branches. It warms if both came from the same tree. Once per scene.", "description": "The nail carries an applewood splinter as a pet."},
                    {"id": "orchard-russet-scale", "name": "Russet Scale", "type": "Enchanted tool", "tags": ["pomology", "appraisal"], "effect": "Weigh a basket of fruit. The worm points out one fruit containing an insect, hidden object, or rotten core. Once per scene.", "description": "The brass worm counts as the counterweight."},
                    {"id": "orchard-ladderman-s-pear", "name": "Ladderman's Pear", "type": "Enchanted tool", "tags": ["pomology", "mobility"], "effect": "Touch the wooden pear to a fruit tree. Its lowest branch bends within reach for one minute. Once per scene.", "description": "The stem hooks neatly over a rung."},
                    {"id": "orchard-cider-mouse", "name": "Cider Mouse", "type": "Enchanted tool", "tags": ["pomology", "tracking"], "effect": "Release it beside spilled juice or cider. It follows the spill trail for one minute, squeaking at the freshest end. Once per scene.", "description": "Its tail curls around a bung."},
                    {"id": "orchard-pit-whistle", "name": "Pit Whistle", "type": "Enchanted tool", "tags": ["pomology", "signal"], "effect": "Give an ally its paired cherry pit. Until scene end a puff on the whistle makes the pit chirp quietly within Far. Once per scene.", "description": "Only people who swallowed a cherry stone hear it right."},
                    {"id": "orchard-bruise-ribbon", "name": "Bruise Ribbon", "type": "Enchanted tool", "tags": ["pomology", "preservation"], "effect": "Tie it around a basket. Until scene end its contents stay unbruised through one fall from Close height. Once per scene.", "description": "The guild buys perfect fruit by the ribbon."},
                    {"id": "orchard-frost-watch-blossom", "name": "Frost Watch Blossom", "type": "Enchanted tool", "tags": ["pomology", "detection"], "effect": "Hang it outdoors. For the rest of this watch it chimes one minute before the first local frost or magical cold reaches it. Once per scene.", "description": "Its paper petals shiver too early."}
                ],
                [
                    {"id": "orchard-quince-hedge-shears", "name": "Quince Hedge Shears", "type": "Enchanted tool", "tags": ["pomology", "terrain"], "effect": "Clip a living hedge at Melee. Its branches curl back to form a narrow passage for one minute. Once per short rest.", "description": "The handles smell of an unattended pie."},
                    {"id": "orchard-applewife-s-pomander", "name": "Applewife's Pomander", "type": "Enchanted tool", "tags": ["pomology", "support", "stress"], "effect": "When a willing ally at Melee emerges from choking smoke, let them breathe the pomander's scent to clear 1 Stress. Once per short rest.", "description": "Every clove is a small promise of breakfast."},
                    {"id": "orchard-pip-compass", "name": "Pip Compass", "type": "Enchanted tool", "tags": ["pomology", "navigation"], "effect": "Plant a pip beside a fruit tree. Until dawn its brass case points toward the pip while you are within Far. Once per short rest.", "description": "The needle once grew in a pear."},
                    {"id": "orchard-orphan-scion", "name": "Orphan Scion", "type": "Enchanted tool", "tags": ["pomology", "repair"], "effect": "Bind it across a split living trunk or branch at Melee. For the scene the split bears its former load. Once per short rest.", "description": "It dreams in two kinds of sap."},
                    {"id": "orchard-wasps-rent-saucer", "name": "Wasps' Rent Saucer", "type": "Enchanted tool", "tags": ["pomology", "lure"], "effect": "Place a spoonful of jam in the saucer. Ordinary stinging insects within Close gather there for one minute unless disturbed. Once per short rest.", "description": "The orchard was theirs before the fence went up."},
                    {"id": "orchard-three-bite-plum", "name": "Three Bite Plum", "type": "Enchanted tool", "tags": ["pomology", "communication"], "effect": "Have two willing creatures bite the carved plum. The third bite before sunset lets its eater hear one sentence from each earlier biter, whispered into the plum. Once per short rest.", "description": "The pit stores gossip remarkably well."},
                    {"id": "orchard-pearskin-pouch", "name": "Pearskin Pouch", "type": "Enchanted tool", "tags": ["pomology", "concealment"], "effect": "Put a thumb-sized object inside. The pouch resembles a ripe pear until squeezed firmly or until dawn. Once per short rest.", "description": "It comes with a single decorative leaf."},
                    {"id": "orchard-harvestman-s-stilt", "name": "Harvestman's Stilt", "type": "Enchanted tool", "tags": ["pomology", "mobility"], "effect": "Plant the stilt in soil. It lifts you straight up to Close height over one action and lowers you when you whistle or after one minute. Once per short rest.", "description": "The heel sets out tiny roots at every step."}
                ],
                [
                    {"id": "orchard-ciderpress-collar", "name": "Ciderpress Collar", "type": "Relic", "tags": ["pomology", "control"], "effect": "Clamp it around a fallen wooden obstacle. Over one minute it squeezes the wood to half its width, leaving a gap until the scene ends. Once per short rest.", "description": "The screw turns with the weight of an autumn."},
                    {"id": "orchard-wedding-graft", "name": "Wedding Graft", "type": "Relic", "tags": ["pomology", "support", "hope"], "effect": "Tie twigs from two living trees together. Two willing allies touching the graft may immediately redistribute up to 2 Hope between them within their normal caps. Once per short rest.", "description": "The ribbon is traditionally borrowed from both families."},
                    {"id": "orchard-bitterroot-basket", "name": "Bitterroot Basket", "type": "Relic", "tags": ["pomology", "protection"], "effect": "When an ally at Melee eats poisoned food, place the remnants in the basket and mark 1 Stress. Pause the poison's effects until scene end. Once per short rest.", "description": "The apples keep the bitter half."},
                    {"id": "orchard-espalier-gloves", "name": "Espalier Gloves", "type": "Relic", "tags": ["pomology", "mobility"], "effect": "Press both hands to a fruit tree within Very Close of a wall. Its branches form a Close-high climbing lattice until sunset. Once per short rest.", "description": "The palms are latticed with pruning scars."},
                    {"id": "orchard-hailkeeper-s-net", "name": "Hailkeeper's Net", "type": "Relic", "tags": ["pomology", "defense"], "effect": "Spread the orchard net over a Very Close area. For one minute hail, falling nuts and loose stones up to fist size collect harmlessly overhead. Once per short rest.", "description": "It saves each stone for the next bad harvest."},
                    {"id": "orchard-keeper-s-last-bushel", "name": "Keeper's Last Bushel", "type": "Relic", "tags": ["pomology", "survival"], "effect": "At dusk put one sound fruit inside and mark 1 Stress. By dawn the basket holds enough fresh fruit to feed six for a day. Once per short rest.", "description": "Count the pears twice and the hungry once."},
                    {"id": "orchard-pome-jury", "name": "Pome Jury", "type": "Relic", "tags": ["pomology", "investigation"], "effect": "Bury an apple core where a fruit tree was cut this week. Its roots trace the direction in which the felled trunk first left the stump. Once per short rest.", "description": "Five elderly apples deliberate under the lid."},
                    {"id": "orchard-red-cider-dividend", "name": "Red Cider Dividend", "type": "Relic", "tags": ["pomology", "hope", "bargain"], "effect": "Before crossing a hazard, pour out a full ration of cider and name an ally within Close. If both of you cross this scene without marking HP, that ally gains 2 Hope. Once per short rest.", "description": "The guild rewards a public spill."}
                ],
                [
                    {"id": "orchard-thirteenth-harvest-key", "name": "Thirteenth Harvest Key", "type": "Relic", "tags": ["pomology", "shelter"], "effect": "Spend 2 Hope and turn the key against a fruit tree. A root cellar shelters up to six until dawn. Its single door remains visible and can be opened from either side. Once per long rest.", "description": "No orchard keeper remembers building the cellar."},
                    {"id": "orchard-walking-orchard-crown", "name": "Walking Orchard Crown", "type": "Relic", "tags": ["pomology", "terrain"], "effect": "Mark 2 Stress and name a living fruit tree within Close. It walks up to Close on its roots and replants itself, carrying willing passengers in its branches. Once per long rest.", "description": "Each leaf bears the name of a former tenant."},
                    {"id": "orchard-queen-s-reserve-pear", "name": "Queen's Reserve Pear", "type": "Relic", "tags": ["pomology", "recovery"], "effect": "When a willing ally at Melee at their last unmarked HP eats a slice, spend 2 Hope. They immediately clear 2 HP. Once per long rest.", "description": "The wax seal is harder than the fruit."},
                    {"id": "orchard-graft-of-four-seasons", "name": "Graft of Four Seasons", "type": "Relic", "tags": ["pomology", "control"], "effect": "Touch a living fruit tree and choose blossom, leaf, fruit, or bare bough. It takes that seasonal form until sunset. Picked fruit stays ripe for one scene. Once per long rest.", "description": "One branch wears four different coats."},
                    {"id": "orchard-harrowgate-rootstock", "name": "Harrowgate Rootstock", "type": "Relic", "tags": ["pomology", "rescue"], "effect": "Spend 2 Hope to bury its two ends beneath separate fruit trees within Close. Until scene end, one willing creature per action can travel between their roots. Once per long rest.", "description": "Its family trees all share a cellar."},
                    {"id": "orchard-last-ladder-of-autumn", "name": "Last Ladder of Autumn", "type": "Relic", "tags": ["pomology", "mobility"], "effect": "Hang it from a fruit tree and name a visible ledge within Far. A chain of interlocking boughs reaches that ledge for three crossings or until scene end. Once per long rest.", "description": "The topmost rung is always red."}
                ]
            ]
        },
        {
            "id": "chandler",
            "name": "Chandler Crate",
            "summary": "Borrowed fire, candle auctions and night watches paid in wax",
            "color": "#e8c87f",
            "pools": [
                [
                    {"id": "chandler-draftwick", "name": "Draftwick", "type": "Enchanted tool", "tags": ["wickcraft", "exploration"], "effect": "Light the wick inside a room. For one minute it leans toward the strongest current of moving air within Close. Once per scene.", "description": "The flame is always looking for a way out."},
                    {"id": "chandler-apprentice-s-candle-end", "name": "Apprentice's Candle End", "type": "Enchanted tool", "tags": ["wickcraft", "utility"], "effect": "Press the stub to a candle about to gutter. It supplies ten extra minutes of ordinary light. Once per scene.", "description": "The guild issues exactly one more inch."},
                    {"id": "chandler-wax-fingerstall", "name": "Wax Fingerstall", "type": "Enchanted tool", "tags": ["wickcraft", "repair"], "effect": "Pinch a leaking cup or waterskin with the fingerstall. A plug seals a finger-sized hole until the end of the scene. Once per scene.", "description": "It was sized for a very careful thief."},
                    {"id": "chandler-snuffer-s-quiet-cap", "name": "Snuffer's Quiet Cap", "type": "Enchanted tool", "tags": ["wickcraft", "stealth"], "effect": "Lower it over a candle at Melee. Its flame goes out without smoke, smell, or sound. Once per scene.", "description": "The cap eats the little farewell hiss."},
                    {"id": "chandler-penny-drip-pan", "name": "Penny Drip Pan", "type": "Enchanted tool", "tags": ["wickcraft", "investigation"], "effect": "Catch a candle's drips for one minute. Read how long that candle has burned since it was last lit. Once per scene.", "description": "The grooves are numbered in lost wages."},
                    {"id": "chandler-hearthwick-shuttle", "name": "Hearthwick Shuttle", "type": "Enchanted tool", "tags": ["wickcraft", "utility"], "effect": "Wind the shuttle through a flame at Melee. Unwind that same flame onto a wick at Melee within one minute, even in wind. Once per scene.", "description": "The wooden bobbin is black at both ends."},
                    {"id": "chandler-wake-candle-collar", "name": "Wake Candle Collar", "type": "Enchanted tool", "tags": ["wickcraft", "signal"], "effect": "Fasten it to a lit candle. When that candle goes out this scene the collar taps three times on the surface beneath it. Once per scene.", "description": "The widow preferred a soft knock."},
                    {"id": "chandler-tallowmaker-s-spectacles", "name": "Tallowmaker's Spectacles", "type": "Enchanted tool", "tags": ["wickcraft", "tracking"], "effect": "Peer through the lenses at a surface within Very Close. Candlewax traces left in the last day glow for one minute. Once per scene.", "description": "Everything looks a little greasy through them."}
                ],
                [
                    {"id": "chandler-guild-dipping-fork", "name": "Guild Dipping Fork", "type": "Enchanted tool", "tags": ["wickcraft", "support"], "effect": "Touch two unlit wicks with the fork. Until dawn, lighting either also lights the other if both are within Far. Once per short rest.", "description": "The twins were dipped on the same hook."},
                    {"id": "chandler-pilfered-minute-taper", "name": "Pilfered Minute Taper", "type": "Enchanted tool", "tags": ["wickcraft", "timing"], "effect": "Name a moment up to ten minutes away and light the taper. It burns down at that moment and drops a small object tied to its wick. Once per short rest.", "description": "The chandler used to bill by the hour."},
                    {"id": "chandler-mourner-s-black-snuffer", "name": "Mourner's Black Snuffer", "type": "Enchanted tool", "tags": ["wickcraft", "communication"], "effect": "Snuff a candle within Melee as a willing speaker whispers. The next person to relight the wick before dawn hears that whisper once. Once per short rest.", "description": "Its rim is worn thin from listening."},
                    {"id": "chandler-cresset-hook", "name": "Cresset Hook", "type": "Enchanted tool", "tags": ["wickcraft", "mobility"], "effect": "Hook it onto your lit candle's shadow on a wall. It bears one climber until the candle moves, goes out, or one minute passes. Once per short rest.", "description": "Climbing guilds pay extra for the soot."},
                    {"id": "chandler-waxwife-s-sealpot", "name": "Waxwife's Sealpot", "type": "Enchanted tool", "tags": ["wickcraft", "detection"], "effect": "Seal a closed container. Until dawn the seal records the number of times it opens, even if someone melts and replaces the seal. Once per short rest.", "description": "It records rude visitors in red."},
                    {"id": "chandler-taper-of-second-helpings", "name": "Taper of Second Helpings", "type": "Enchanted tool", "tags": ["wickcraft", "support", "hope"], "effect": "When you spend Hope to Help an Ally at Melee by candlelight, divide the flame. A second ally gains advantage on their next roll to assist the same task this scene. Once per short rest.", "description": "The flame divides like a generous host."},
                    {"id": "chandler-smoke-alphabet", "name": "Smoke Alphabet", "type": "Enchanted tool", "tags": ["wickcraft", "signal"], "effect": "Light its taper and name one word. The smoke spells that word above you for a minute, readable within Far in clear air. Once per short rest.", "description": "The chandler was paid by the letter."},
                    {"id": "chandler-gutter-bailiff", "name": "Gutter Bailiff", "type": "Enchanted tool", "tags": ["wickcraft", "control"], "effect": "Set it beside a melting candle. Until scene end it diverts dripping wax along a surface to gum one small moving part within Very Close. An action frees it. Once per short rest.", "description": "The little pewter man has a very long ladle."}
                ],
                [
                    {"id": "chandler-wax-effigy-s-raincoat", "name": "Wax Effigy's Raincoat", "type": "Relic", "tags": ["wickcraft", "defense"], "effect": "Dress a lit candle in the coat. Until scene end, ordinary wind and water cannot extinguish that flame, even underwater. Once per short rest.", "description": "Its miniature hood smells of storm tallow."},
                    {"id": "chandler-borrowed-vigil", "name": "Borrowed Vigil", "type": "Relic", "tags": ["wickcraft", "support", "stress"], "effect": "When you finish a watch beside a sleeping ally at Melee, mark 1 Stress and snuff the vigil candle. They clear 2 Stress on waking. Once per short rest.", "description": "The second wick stays awake for you."},
                    {"id": "chandler-flame-escrow", "name": "Flame Escrow", "type": "Relic", "tags": ["wickcraft", "ward"], "effect": "Spend 1 Hope to draw the fire from one mundane brazier into the candle. Return it to the same brazier by snapping the wick before dawn. Otherwise it dies at dawn. Once per short rest.", "description": "The wick is tied in a solicitor's knot."},
                    {"id": "chandler-sconce-of-separate-shadows", "name": "Sconce of Separate Shadows", "type": "Relic", "tags": ["wickcraft", "detection"], "effect": "Light it in an occupied room. For one minute each hidden creature within Very Close casts a distinct shadow toward the sconce if its light reaches them. Once per short rest.", "description": "The bracket has two little witness seats."},
                    {"id": "chandler-tallow-rung-mold", "name": "Tallow Rung Mold", "type": "Relic", "tags": ["wickcraft", "mobility"], "effect": "Pour hot wax from a candle into the mold against a wall. Six wax rungs rise up to Close height and hold one climber at a time until scene end. Once per short rest.", "description": "The mold has the proportions of an excellent boot."},
                    {"id": "chandler-wick-splice-ring", "name": "Wick Splice Ring", "type": "Relic", "tags": ["wickcraft", "rescue"], "effect": "When a lit candle within Close falls, twist the ring. The candle hangs upright in the air until someone takes it or the scene ends. Once per short rest.", "description": "The ring has survived five flooded chapels."},
                    {"id": "chandler-chandler-s-blind-auction", "name": "Chandler's Blind Auction", "type": "Relic", "tags": ["wickcraft", "hope", "bargain"], "effect": "Light the auction candle and spend 1 Hope to back a willing ally's next roll this scene. If they succeed they gain 2 Hope. On failure the stake burns away. Once per short rest.", "description": "The lot goes when the flame does."},
                    {"id": "chandler-procession-candleboard", "name": "Procession Candleboard", "type": "Relic", "tags": ["wickcraft", "terrain"], "effect": "Lay it on the ground and mark 1 Stress. For one minute its line of flames parts mundane smoke down a Close corridor as wide as one person. Once per short rest.", "description": "Its flames bow as the procession passes."}
                ],
                [
                    {"id": "chandler-the-longest-nightwick", "name": "The Longest Nightwick", "type": "Relic", "tags": ["wickcraft", "shelter"], "effect": "Spend 2 Hope to light it at camp. Until dawn, each sleeper within Close wakes one action before a hostile creature can touch them, while the wick burns. Once per long rest.", "description": "It was dipped in a year without dawn."},
                    {"id": "chandler-tithe-of-every-flame", "name": "Tithe of Every Flame", "type": "Relic", "tags": ["wickcraft", "control"], "effect": "Raise the gilt taper and mark 2 Stress. Every mundane candle or torch within Far goes out. For the scene you may rekindle any of them you can see with a gesture. Once per long rest.", "description": "The cathedral keeps its accounts in soot."},
                    {"id": "chandler-last-light-executor", "name": "Last Light Executor", "type": "Relic", "tags": ["wickcraft", "rescue"], "effect": "At rest designate one willing ally who holds its candle. Before your next long rest, if they would mark their last HP within Close, spend 2 Hope and extinguish it to leave that HP unmarked. Once per long rest.", "description": "A wax seal names the beneficiary."},
                    {"id": "chandler-waxen-standstill", "name": "Waxen Standstill", "type": "Relic", "tags": ["wickcraft", "terrain"], "effect": "Spend 2 Hope and spill the candle onto moving machinery at Melee. Wax holds one gate, lift, or wheel in its current position until scene end or the wax is heated for one action. Once per long rest.", "description": "The guild cast the mold during an earthquake."},
                    {"id": "chandler-the-wick-that-walked-home", "name": "The Wick That Walked Home", "type": "Relic", "tags": ["wickcraft", "navigation"], "effect": "Light it at a refuge. Before dawn snuff its twin within Far. A walking flame leads you along a physically passable route back for one hour if one exists. Once per long rest.", "description": "Its tiny shoes are made of hardened drips."},
                    {"id": "chandler-candlemas-guest-right", "name": "Candlemas Guest Right", "type": "Relic", "tags": ["wickcraft", "ward"], "effect": "Light the feast taper and spend 2 Hope. Until it goes out or scene end, a willing guest who eats beside it must mark 2 Stress before attacking another guest within Close. Once per long rest.", "description": "No blade has ever improved the centerpiece."}
                ]
            ]
        },
        {
            "id": "illusionist",
            "name": "Illusionist Crate",
            "summary": "False faces, stolen shadows and stage doubles",
            "color": "#b3a2ef",
            "pools": [
                [
                    {"catalog": "scroll", "ref": "midnight-uncanny-disguise"},
                    {"catalog": "ability", "ref": "grace-deft-deceiver"},
                    {"catalog": "adventurerItem", "ref": "Glamour Stone"},
                    {"catalog": "adventurerItem", "ref": "Arcane Cloak"},
                    {"catalog": "adventurerConsumable", "ref": "Iridian Dust"},
                    {"catalog": "scroll", "ref": "codex-mysterious-mist"},
                    {"id": "illusionist-buttonhole-audience", "name": "Buttonhole Audience", "type": "Brooch", "tags": ["glamourcraft", "distraction", "stealth"], "effect": "Once per scene, touch an empty seat. For one minute a silent silhouette seems to occupy it when viewed from behind. Touch or a view of its face reveals the trick.", "description": "Every performance deserves at least one paying customer."},
                    {"id": "illusionist-counterfeit-crack", "name": "Counterfeit Crack", "type": "Consumable", "tags": ["glamourcraft", "deception", "terrain"], "effect": "Draw the chalk once on stone within reach. For one hour the surface looks split by a deep fissure up to a pace long. Touch reveals sound stone, and water washes the line away.", "description": "The chalk squeals like a mason seeing his final bill."}
                ],
                [
                    {"catalog": "scroll", "ref": "codex-illusion"},
                    {"catalog": "scroll", "ref": "grace-hypnotic-shimmer"},
                    {"catalog": "scroll", "ref": "codex-adjust-appearance"},
                    {"catalog": "scroll", "ref": "grace-invisibility"},
                    {"catalog": "adventurerItem", "ref": "Escher's Mirrorball"},
                    {"id": "illusionist-sleeve-of-false-weight", "name": "Sleeve of False Weight", "type": "Sleeve", "tags": ["glamourcraft", "deception", "social"], "effect": "Once per scene, lift one object you can actually carry. For one minute, observers see your arms and stance as if the object were featherlight or ruinously heavy, your choice. Its weight feels normal to anyone who touches it.", "description": "The velvet biceps were stuffed by a jealous strongman."},
                    {"id": "illusionist-understudy-s-wooden-teeth", "name": "Understudy's Wooden Teeth", "type": "Mask", "tags": ["glamourcraft", "communication", "distraction"], "effect": "Once per short rest, spend 1 Hope and place the teeth within reach. Until the scene ends, you may speak through them while within Close range. Your own mouth moves silently and the teeth use your voice.", "description": "The incisors insist on excellent diction."}
                ],
                [
                    {"catalog": "scroll", "ref": "midnight-mass-disguise"},
                    {"catalog": "scroll", "ref": "midnight-phantom-retreat"},
                    {"catalog": "scroll", "ref": "midnight-vanishing-dodge"},
                    {"catalog": "scroll", "ref": "arcana-cloaking-blast"},
                    {"catalog": "adventurerItem", "ref": "Elusive Amulet"},
                    {"catalog": "adventurerItem", "ref": "Eclipse Coin"},
                    {"id": "illusionist-curtain-of-the-wrong-room", "name": "Curtain of the Wrong Room", "type": "Curtain", "tags": ["glamourcraft", "concealment", "scouting"], "effect": "Once per short rest, hang the curtain across a doorway in reach. For ten minutes one side shows a still, life-sized view of the room as it looked when hung. A creature passing through parts the image like cloth.", "description": "The embroidered maid is always dusting an invisible shelf."},
                    {"id": "illusionist-stolen-silhouette", "name": "Stolen Silhouette", "type": "Scissors", "tags": ["glamourcraft", "tracking", "misdirection"], "effect": "Once per rest, snip the shadow of a willing creature in reach. Pin it to a visible wall within Close range. Until scene end the ally casts no shadow and the pinned shadow copies their movements while they stay within Far range.", "description": "The scissors cut everything except the thread that holds them together."}
                ],
                [
                    {"catalog": "scroll", "ref": "arcana-confusing-aura"},
                    {"catalog": "scroll", "ref": "grace-copycat"},
                    {"catalog": "scroll", "ref": "midnight-specter-of-the-dark"},
                    {"catalog": "adventurerConsumable", "ref": "Mask of the Echoed Self"},
                    {"catalog": "adventurerConsumable", "ref": "Invisibility Potion"},
                    {"id": "illusionist-glasswright-s-false-horizon", "name": "Glasswright's False Horizon", "type": "Lens", "tags": ["glamourcraft", "defense", "hope"], "effect": "Once per long rest, when a ranged attack targets you or an ally within Close range, spend 2 Hope before the roll. A false horizon conceals the target's true position. The attack hits an empty image instead, and the lens clouds until dawn.", "description": "The sky in the lens has two sunsets."},
                    {"id": "illusionist-pageant-of-the-absent-host", "name": "Pageant of the Absent Host", "type": "Banner", "tags": ["glamourcraft", "deception", "terrain"], "effect": "Once per long rest, plant this banner and mark 2 Stress. For ten minutes, an illusory procession fills a visible road within Far range with riders, hoofbeats and dust. You direct its pace while holding the pole. Touch reveals the illusion to that observer.", "description": "The last rider always turns to count the audience."}
                ]
            ]
        },
        {
            "id": "necromancer",
            "name": "Necromancer Crate",
            "summary": "Grave debts, restless bones and borrowed voices",
            "color": "#a5baaa",
            "pools": [
                [
                    {"catalog": "scroll", "ref": "dread-blighting-strike"},
                    {"catalog": "scroll", "ref": "dread-voice-of-dread"},
                    {"catalog": "adventurerConsumable", "ref": "Deathseer's Powder"},
                    {"catalog": "adventurerConsumable", "ref": "Slayer's Salt"},
                    {"catalog": "adventurerConsumable", "ref": "Warding Candle"},
                    {"id": "necromancer-pallbearer-s-chalk", "name": "Pallbearer's Chalk", "type": "Consumable", "tags": ["gravecraft", "tracking", "undead"], "effect": "Draw a ring up to a pace wide on a floor in reach. The first undead creature to cross it before dawn leaves a luminous heelprint pointing in its direction of travel for one hour.", "description": "A barefoot ghost leaves the print of its last good shoe."},
                    {"id": "necromancer-mourner-s-marrow-spoon", "name": "Mourner's Marrow Spoon", "type": "Tool", "tags": ["gravecraft", "investigation", "necromancy"], "effect": "Once per scene, tap an exposed bone in reach. You hear the heartbeat its owner had in life for three beats, or silence if it was never alive. It cannot identify the owner.", "description": "The handle is worn thin where a thumb would check a pulse."}
                ],
                [
                    {"catalog": "scroll", "ref": "splendor-final-words"},
                    {"catalog": "scroll", "ref": "dread-siphon-essence"},
                    {"catalog": "scroll", "ref": "midnight-midnight-spirit"},
                    {"catalog": "adventurerItem", "ref": "Gravewarden's Bell"},
                    {"catalog": "adventurerItem", "ref": "Reliquary of the Sightless Saint"},
                    {"catalog": "scroll", "ref": "dread-chains-of-affliction"},
                    {"id": "necromancer-grave-rent-penny", "name": "Grave Rent Penny", "type": "Consumable", "tags": ["gravecraft", "control", "undead"], "effect": "Place the penny on the brow of a motionless corpse in reach. Until dawn, the first attempt to animate that corpse consumes the penny and fails. Further attempts work normally.", "description": "The date is always tomorrow."},
                    {"id": "necromancer-widowwax-wick", "name": "Widowwax Wick", "type": "Candle", "tags": ["gravecraft", "scouting", "undead"], "effect": "Once per short rest, light this wick and name one visible undead creature within Far range. For one minute the flame leans toward it, even behind ordinary walls. The flame dies if it leaves Far range.", "description": "Its wax falls upward like a tear being taken back."}
                ],
                [
                    {"catalog": "scroll", "ref": "dread-spectral-mist"},
                    {"catalog": "scroll", "ref": "dread-darkfire"},
                    {"catalog": "adventurerItem", "ref": "Ghoulskin Gloves"},
                    {"catalog": "adventurerConsumable", "ref": "Psychopomp's Shroud"},
                    {"catalog": "ability", "ref": "dread-dread-touched"},
                    {"catalog": "scroll", "ref": "dread-wall-of-hunger"},
                    {"id": "necromancer-ossuary-knucklebones", "name": "Ossuary Knucklebones", "type": "Dice", "tags": ["gravecraft", "control", "stress"], "effect": "Once per short rest, mark 1 Stress and roll these bones into the space of one skeletal creature within Close range. Choose one held object. Its fingers come apart and drop that object before reforming immediately.", "description": "Somewhere in the set is a thumb that cheats."},
                    {"id": "necromancer-epitaph-awl", "name": "Epitaph Awl", "type": "Tool", "tags": ["gravecraft", "communication", "investigation"], "effect": "Once per rest, spend 1 Hope to carve a question of up to seven words on a grave marker in reach. If the dead beneath knew the answer in life and wish to reply, up to seven words appear in lichen for one minute.", "description": "Spelling improves considerably after a century underground."}
                ],
                [
                    {"catalog": "scroll", "ref": "dread-dark-army"},
                    {"catalog": "scroll", "ref": "dread-eldritch-flesh"},
                    {"catalog": "scroll", "ref": "codex-eternal-enervation"},
                    {"catalog": "adventurerConsumable", "ref": "Necroprancer's Bell"},
                    {"catalog": "scroll", "ref": "splendor-resurrection"},
                    {"id": "necromancer-reliquary-of-the-second-burial", "name": "Reliquary of the Second Burial", "type": "Reliquary", "tags": ["gravecraft", "defense", "undead"], "effect": "Once per long rest, when an undead adversary within Close range is defeated, spend 2 Hope to close the lid on its departing shade. Until dawn it cannot reform, possess a body or return through its own features.", "description": "Two coffin nails turn inside the keyhole."},
                    {"id": "necromancer-executor-s-rib-cage", "name": "Executor's Rib Cage", "type": "Cage", "tags": ["gravecraft", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope at the body of a creature that died this scene. Its willing shade can carry a single object weighing at most a pound to a visible creature within Far range, then departs. The shade cannot fight or speak.", "description": "The bars open outward. That was the condition of the bequest."}
                ]
            ]
        },
        {
            "id": "duelist",
            "name": "Duelist Crate",
            "summary": "Measured steel, seconds and first blood",
            "color": "#dda78a",
            "pools": [
                [
                    {"catalog": "ability", "ref": "bone-deft-maneuvers"},
                    {"catalog": "ability", "ref": "bone-i-see-it-coming"},
                    {"catalog": "ability", "ref": "bone-untouchable"},
                    {"catalog": "ability", "ref": "blade-not-good-enough"},
                    {"catalog": "ability", "ref": "blade-whirlwind"},
                    {"id": "duelist-second-s-white-glove", "name": "Second's White Glove", "type": "Glove", "tags": ["swordplay", "initiative", "social"], "effect": "Once per scene, toss this glove between two willing opponents within Close range. Each secretly names blade, guard or step. The glove reveals both choices together, giving neither opponent time to change their declaration.", "description": "There are two signatures on every cuff."},
                    {"id": "duelist-button-of-first-blood", "name": "Button of First Blood", "type": "Brooch", "tags": ["swordplay", "training", "defense"], "effect": "Once per short rest, touch a willing sparring partner in reach. Until scene end, the first hit you would deal them becomes a red stain on their clothing and deals no damage. The mark washes out with water.", "description": "The oldest fencing school has never paid a laundry bill."}
                ],
                [
                    {"catalog": "ability", "ref": "blade-versatile-fighter"},
                    {"catalog": "ability", "ref": "blade-deadly-focus"},
                    {"catalog": "ability", "ref": "bone-redirect"},
                    {"catalog": "ability", "ref": "bone-strategic-approach"},
                    {"catalog": "ability", "ref": "blade-reckless"},
                    {"catalog": "ability", "ref": "bone-brace"},
                    {"id": "duelist-pacesetter-s-heel", "name": "Pacesetter's Heel", "type": "Boot fitting", "tags": ["swordplay", "mobility", "positioning"], "effect": "Once per scene, tap your heel opposite a willing opponent within Close range. Two glowing marks appear halfway between you, one sword-length apart, for a minute. While both stand on the marks neither can be pushed by spectators.", "description": "The brass clicks loudest at the tenth pace."},
                    {"id": "duelist-bindmaster-s-rosin", "name": "Bindmaster's Rosin", "type": "Consumable", "tags": ["swordplay", "control", "disarm"], "effect": "Rub this rosin on a melee weapon. Before scene end, after your first successful melee attack against an armed foe, you may deal no damage and bind their weapon to yours instead. Neither weapon can strike until either wielder lets go.", "description": "Its maker would rather lose a blade than an argument."}
                ],
                [
                    {"catalog": "ability", "ref": "bone-rapid-riposte"},
                    {"catalog": "ability", "ref": "bone-signature-move"},
                    {"catalog": "ability", "ref": "blade-glancing-blow"},
                    {"catalog": "ability", "ref": "bone-know-thy-enemy"},
                    {"catalog": "ability", "ref": "bone-cruel-precision"},
                    {"catalog": "ability", "ref": "blade-champions-edge"},
                    {"id": "duelist-scabbard-of-the-honest-draw", "name": "Scabbard of the Honest Draw", "type": "Scabbard", "tags": ["swordplay", "risk", "hope"], "effect": "Once per short rest, challenge a foe within Close range and leave your blade sheathed. If they attack you before your next action, gain 1 Hope and immediately draw your blade. If you attack first, mark 1 Stress instead.", "description": "The mouth of the scabbard smiles at a patient hand."},
                    {"id": "duelist-ribbon-of-the-narrow-measure", "name": "Ribbon of the Narrow Measure", "type": "Sash", "tags": ["swordplay", "mobility", "defense"], "effect": "Once per short rest, when a foe misses you in melee, mark 1 Stress. Circle to any open footing within their melee reach without crossing a barrier. Your next attack against them this scene gains advantage if you are now behind them.", "description": "The ribbon knots itself on the side your opponent forgot."}
                ],
                [
                    {"catalog": "ability", "ref": "bone-breaking-blow"},
                    {"catalog": "ability", "ref": "blade-onslaught"},
                    {"catalog": "ability", "ref": "bone-swift-step"},
                    {"catalog": "adventurerItem", "ref": "Gem of Precision"},
                    {"catalog": "adventurerItem", "ref": "Iron Dagger Pendant"},
                    {"id": "duelist-court-of-the-crossed-foils", "name": "Court of the Crossed Foils", "type": "Belt clasp", "tags": ["swordplay", "defense", "hope"], "effect": "Once per long rest, spend 2 Hope after you and a willing foe salute in melee. Until either leaves Close range of the other, or the scene ends, each reduces damage from outsiders by one severity step. Both remain free to break the duel.", "description": "A hundred tiny faces in the silver gallery turn their backs on interference."},
                    {"id": "duelist-last-touch-of-saint-ivara", "name": "Last Touch of Saint Ivara", "type": "Guard", "tags": ["swordplay", "risk", "precision"], "effect": "Once per long rest, after your successful melee attack, offer the foe a chance to yield. If they refuse, reroll any of your damage dice once and keep the new results. If they yield, deal no damage and both participants clear 1 Stress.", "description": "The saint's bronze thumb still presses gently against the blade."}
                ]
            ]
        },
        {
            "id": "thief",
            "name": "Thief Crate",
            "summary": "Burglars, cutpurses and the guild's share",
            "color": "#ad9bc6",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Thief's Compass"},
                    {"catalog": "adventurerItem", "ref": "Grapnel"},
                    {"catalog": "adventurerItem", "ref": "Caltrops"},
                    {"catalog": "ability", "ref": "midnight-pick-and-pull"},
                    {"catalog": "scroll", "ref": "midnight-uncanny-disguise"},
                    {"catalog": "ability", "ref": "grace-deft-deceiver"},
                    {"id": "thief-widowpick-s-listening-hat", "name": "Widowpick's Listening Hat", "type": "Cap", "tags": ["burglary", "scouting"], "effect": "Once per scene, put your ear to a closed door. The tassel knots once for each moving pair of feet within Very Close range on its far side, up to four.", "description": "Cats count twice. The guild learned this at considerable expense."},
                    {"id": "thief-pennyweight-purse", "name": "Pennyweight Purse", "type": "Purse", "tags": ["burglary", "concealment"], "effect": "Once per scene, slip a coin from this purse under an unattended object you lift with one hand. For a minute the coin presses down with the object's former weight.", "description": "Stamped with a rat balancing a cheese."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Skeleton Key"},
                    {"catalog": "adventurerItem", "ref": "Whisperstep Anklet"},
                    {"catalog": "adventurerItem", "ref": "Ring of Silence"},
                    {"catalog": "adventurerConsumable", "ref": "Vial of Darksmoke"},
                    {"catalog": "ability", "ref": "midnight-stealth-expertise"},
                    {"catalog": "scroll", "ref": "grace-invisibility"},
                    {"id": "thief-catchfinger-s-dummy", "name": "Catchfinger's Dummy", "type": "Glove", "tags": ["burglary", "escape"], "effect": "Once per short rest, when someone grabs your wrist, mark 1 Stress. Their hand closes on a stuffed glove and your hand slips free. Other restraints still hold.", "description": "Each fingertip has a little wooden nail."},
                    {"id": "thief-guildshare-scissors", "name": "Guildshare Scissors", "type": "Shears", "tags": ["burglary", "smuggling"], "effect": "Once per scene, snip a pocket in your own garment and touch a willing ally's pocket. Pass one palm-sized object between them while within Close range, then both seams mend.", "description": "The guild takes its cut in lint."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Infinite Bag"},
                    {"catalog": "adventurerItem", "ref": "Elusive Amulet"},
                    {"catalog": "adventurerItem", "ref": "Gloves of Alacrity"},
                    {"catalog": "scroll", "ref": "midnight-hush"},
                    {"catalog": "scroll", "ref": "midnight-vanishing-dodge"},
                    {"catalog": "scroll", "ref": "codex-pass-through"},
                    {"id": "thief-latch-louse", "name": "Latch Louse", "type": "Brooch", "tags": ["burglary", "sabotage"], "effect": "Once per short rest, set this brass insect inside an open mundane lock. For one scene the lock appears to latch normally, but opens whenever someone knocks your chosen rhythm.", "description": "A locksmith bred it out of spite."},
                    {"id": "thief-witness-tithe", "name": "Witness Tithe", "type": "Coin", "tags": ["burglary", "misdirection", "hope"], "effect": "Once per short rest, when spotted taking an object, spend 1 Hope and flip the coin to one witness within Close range. For one minute they remember the theft but cannot describe the stolen object.", "description": "The king's face keeps glancing away."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Invisibility Potion"},
                    {"catalog": "ability", "ref": "bone-swift-step"},
                    {"catalog": "ability", "ref": "grace-notorious"},
                    {"catalog": "adventurerConsumable", "ref": "Featherstep Potion"},
                    {"id": "thief-vault-of-the-ragpicker", "name": "Vault of the Ragpicker", "type": "Sack", "tags": ["burglary", "smuggling", "stress"], "effect": "Once per long rest, mark 2 Stress and cover an unattended nonmagical chest no larger than yourself with this sack. Carry it as a rag bundle weighing a pound until you uncover it or the scene ends. Locks and contents stay intact.", "description": "The best-dressed thief in town looks penniless."},
                    {"id": "thief-gallows-refund", "name": "Gallows Refund", "type": "Ring", "tags": ["burglary", "escape", "hope"], "effect": "Once per long rest, when you surrender a stolen possession to its owner, spend 2 Hope. You and one willing accomplice in reach vanish into the nearest unoccupied doorway you can see within Far range.", "description": "The inscription reads PAID IN FULL in a hangman's hand."}
                ]
            ]
        },
        {
            "id": "mason",
            "name": "Mason Crate",
            "summary": "Quarry craft, keystones and stubborn mortar",
            "color": "#ccab87",
            "pools": [
                [
                    {"catalog": "adventurerConsumable", "ref": "Morphing Clay"},
                    {"catalog": "adventurerItem", "ref": "Collapsible Pole"},
                    {"catalog": "adventurerItem", "ref": "Suspended Rod"},
                    {"catalog": "scroll", "ref": "arcana-wall-walk"},
                    {"id": "mason-tapstone", "name": "Tapstone", "type": "Hammer", "tags": ["stonework", "scouting"], "effect": "Once per scene, tap a stone surface in reach. A hollow space within one arm's depth answers with a second tap from its nearest point.", "description": "The handle is polished where apprentices hold it to an ear."},
                    {"id": "mason-grout-mouse", "name": "Grout Mouse", "type": "Figurine", "tags": ["stonework", "tracking"], "effect": "Once per scene, press the mouse into a damp wall joint. For a minute it follows the seep upstream, leaving a white stripe to the entry point if it lies within Close range.", "description": "It squeaks loudest at bad workmanship."},
                    {"id": "mason-coursekeeper", "name": "Coursekeeper", "type": "Cord", "tags": ["stonework", "navigation"], "effect": "Once per scene, stretch the cord between two stones in reach. For one hour a chalk line on each shows whether either stone has shifted since you tied it.", "description": "Its knots are older than the leaning tower."},
                    {"id": "mason-dustman-s-apron", "name": "Dustman's Apron", "type": "Apron", "tags": ["stonework", "cleanup"], "effect": "Once per scene, shake the apron beside a person-sized patch of loose masonry dust in reach. The dust folds into one compact brick of chalk until it gets wet.", "description": "No foreman has yet paid for the bricks."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Stonemason's Fortune"},
                    {"catalog": "adventurerItem", "ref": "Greatstone"},
                    {"catalog": "scroll", "ref": "codex-create-construct"},
                    {"catalog": "scroll", "ref": "codex-levitation"},
                    {"id": "mason-gargoyle-s-lunch-peg", "name": "Gargoyle's Lunch Peg", "type": "Wedge", "tags": ["stonework", "support"], "effect": "Once per scene, drive this peg into a stone joint in reach. It grows a seat that holds one person until they leave it or the scene ends.", "description": "Even gargoyles get sore knees."},
                    {"id": "mason-rentman-s-pointing-iron", "name": "Rentman's Pointing Iron", "type": "Trowel", "tags": ["stonework", "shelter"], "effect": "Once per short rest, sweep the iron along a cracked stone door or wall. A person-sized patch becomes watertight for one scene. Moving the door breaks the seal.", "description": "Mortar oozes out in little landlord faces."},
                    {"id": "mason-cairnmaker-s-mitt", "name": "Cairnmaker's Mitt", "type": "Glove", "tags": ["stonework", "rescue"], "effect": "Once per scene, name someone while clearing fallen stones by hand. The next loose stone in reach that bears their weight or pins them hums for a minute.", "description": "Its wool comes from sheep raised among ruins."},
                    {"id": "mason-frog-in-the-footing", "name": "Frog in the Footing", "type": "Plumb bob", "tags": ["stonework", "warning"], "effect": "Once per short rest, hang the bob from a stone arch in reach. Until removed or your next rest, it croaks loudly a heartbeat before the arch takes damage or gives way.", "description": "A cathedral once kept a whole choir."}
                ],
                [
                    {"catalog": "scroll", "ref": "codex-manifest-wall"},
                    {"catalog": "scroll", "ref": "splendor-shape-material"},
                    {"catalog": "scroll", "ref": "codex-pass-through"},
                    {"catalog": "adventurerItem", "ref": "Bag of Ficklesand"},
                    {"id": "mason-stairwright-s-comb", "name": "Stairwright's Comb", "type": "Comb", "tags": ["stonework", "mobility"], "effect": "Once per short rest, spend 1 Hope and rake a stone slope in reach. Treads rise along a Close stretch for one scene, wide enough for two abreast.", "description": "Each tooth is a tiny limestone boot."},
                    {"id": "mason-quarryman-s-truce", "name": "Quarryman's Truce", "type": "Mallet", "tags": ["stonework", "defense"], "effect": "Once per short rest, tap a loose boulder no larger than a wagon within reach. For one scene it refuses to roll or fall. Tap it again to release it early.", "description": "The head bears the quarry union's oldest seal."},
                    {"id": "mason-lintel-sister", "name": "Lintel Sister", "type": "Bracelet", "tags": ["stonework", "rescue", "stress"], "effect": "Once per short rest, mark 1 Stress and brace a collapsing stone opening in reach. It stays passable while you press both palms against it, up to one minute.", "description": "Two carved sisters hold up each other's sleeves."},
                    {"id": "mason-borrowed-buttress", "name": "Borrowed Buttress", "type": "Chisel", "tags": ["stonework", "terrain"], "effect": "Once per short rest, cut a notch in a standing wall in reach. A stone rib grows from its base up to Close range across the floor, making waist-high cover until scene end.", "description": "The guild charges by the running foot."}
                ],
                [
                    {"catalog": "scroll", "ref": "arcana-earthquake"},
                    {"catalog": "adventurerItem", "ref": "Molepaw Mittens"},
                    {"catalog": "adventurerItem", "ref": "Clay Companion"},
                    {"id": "mason-abbey-in-a-brick", "name": "Abbey in a Brick", "type": "Brick", "tags": ["stonework", "shelter", "hope"], "effect": "Once per long rest, spend 2 Hope and set the brick on bare ground. A stone shelter with one ordinary door encloses up to six willing creatures within Very Close range for an hour. It crumbles if any occupant attacks from inside.", "description": "The tiny bell tower still observes a vow of silence."},
                    {"id": "mason-keystone-of-saint-orra", "name": "Keystone of Saint Orra", "type": "Keystone", "tags": ["stonework", "repair"], "effect": "Once per long rest, fit this stone among the ruins of a mundane arch or bridge. Fallen stones within Far range return to their old positions for one scene, provided both original supports remain.", "description": "Pilgrims leave boot polish on its underside."},
                    {"id": "mason-last-wall-s-receipt", "name": "Last Wall's Receipt", "type": "Tablet", "tags": ["stonework", "defense", "risk"], "effect": "Once per long rest, when a hit would make you mark HP beside a free-standing masonry wall, spend 2 Hope. Transfer that hit to a doorway-sized section in reach. It crumbles and you mark no HP from the hit. The GM resolves what the opening exposes.", "description": "Signed by the mason who invented demolition."}
                ]
            ]
        },
        {
            "id": "mariner",
            "name": "Mariner Crate",
            "summary": "Soundings, shipwrecks and bargains with the tide",
            "color": "#76b8c1",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Grapnel"},
                    {"catalog": "adventurerItem", "ref": "Elven Spyglass"},
                    {"catalog": "adventurerItem", "ref": "Woven Net"},
                    {"catalog": "adventurerItem", "ref": "Self-Tying Rope"},
                    {"catalog": "adventurerItem", "ref": "Hollowbark Horn"},
                    {"id": "mariner-bilge-saint-s-crumb", "name": "Bilge Saint's Crumb", "type": "Consumable", "tags": ["seafaring", "scouting"], "effect": "Drop the crumb into water in reach. It floats toward the nearest leak in your vessel for one minute, then fish eat it.", "description": "Every ship's cook claims the saint was theirs."},
                    {"id": "mariner-knotted-fathom", "name": "Knotted Fathom", "type": "Line", "tags": ["seafaring", "navigation"], "effect": "Once per scene, wet the line at the water's edge. It ties one knot per body length of depth directly below you, up to ten. The knots loosen when dry.", "description": "The last knot has teeth marks."},
                    {"id": "mariner-wick-of-the-lee-shore", "name": "Wick of the Lee Shore", "type": "Lantern", "tags": ["seafaring", "signaling"], "effect": "Once per scene, shutter this lit lantern toward a willing creature you can see within Far range. For one minute only that creature sees the lamp's flashes.", "description": "Old smugglers spell terribly."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Gill Salve"},
                    {"catalog": "adventurerItem", "ref": "Kingfisher's Net"},
                    {"catalog": "adventurerItem", "ref": "Homing Compasses"},
                    {"catalog": "adventurerItem", "ref": "Zephyr's Jar"},
                    {"catalog": "adventurerConsumable", "ref": "Ciscan Fog Bottle"},
                    {"id": "mariner-widow-s-reef-needle", "name": "Widow's Reef Needle", "type": "Needle", "tags": ["seafaring", "navigation"], "effect": "Once per scene, float this needle in a cup of local water. For one minute it points to the closest submerged hazard within Far range, or spins if none lies there.", "description": "It is threaded with a drowned pilot's grey hair."},
                    {"id": "mariner-gunwale-button", "name": "Gunwale Button", "type": "Fastener", "tags": ["seafaring", "rescue"], "effect": "Once per short rest, when a creature falls overboard within Close range, unbutton your cuff. A canvas sling catches them at the waterline until they climb out or one minute passes.", "description": "Its maker lost three hats testing it."},
                    {"id": "mariner-tar-that-holds-a-grudge", "name": "Tar That Holds a Grudge", "type": "Consumable", "tags": ["seafaring", "repair"], "effect": "Smear the tar across a hull breach no wider than your arm span. It seals until the next sunrise or until someone aboard speaks the vessel's name aloud.", "description": "Boatwrights recommend nicknames."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Hopehold Flare"},
                    {"id": "mariner-crow-s-nest-eyecup", "name": "Crow's Nest Eyecup", "type": "Eyecup", "tags": ["seafaring", "scouting"], "effect": "Once per short rest while aloft, sight a vessel within Far range through the cup. Until scene end a reflection on the glass shows whether that vessel is closing or drawing away, even in fog.", "description": "A painted crow squints over the rim."},
                    {"id": "mariner-windlass-tooth", "name": "Windlass Tooth", "type": "Gear", "tags": ["seafaring", "rescue"], "effect": "Once per short rest, bite this wooden tooth and grasp a line in reach. For one minute you can pay it out safely under the weight of a loaded ship's boat, even one-handed.", "description": "No shipwright will take it back after the first use."},
                    {"id": "mariner-tidehook-capstan", "name": "Tidehook Capstan", "type": "Winch", "tags": ["seafaring", "mobility", "stress"], "effect": "Once per short rest, mark 1 Stress and hook a boat-sized floating object within Close range. Turn the capstan to draw it alongside your own footing over one minute unless it is anchored.", "description": "Its iron pawls click like a crab walking downstairs."},
                    {"id": "mariner-sounder-s-spare-breath", "name": "Sounder's Spare Breath", "type": "Flask", "tags": ["seafaring", "support"], "effect": "Once per short rest, breathe into the empty flask on dry land. Before your next rest, one submerged creature that uncorks it at its lips can breathe underwater for one scene.", "description": "Glassblowers charge extra for the bubble inside."},
                    {"id": "mariner-lanternfish-pennant", "name": "Lanternfish Pennant", "type": "Flag", "tags": ["seafaring", "scouting"], "effect": "Once per short rest, dip the pennant overboard. Until scene end, submerged objects within Close range beneath your vessel cast clear silhouettes on the underside of the cloth.", "description": "Children use it to count boots in the harbour."},
                    {"id": "mariner-mastwife-s-splice", "name": "Mastwife's Splice", "type": "Fid", "tags": ["seafaring", "rescue"], "effect": "Once per short rest, touch two severed ends of the same rope within reach. They knit together, hauling anything still tied to them up to Very Close toward the splice.", "description": "The handle wears a wedding band of braided hemp."},
                    {"id": "mariner-mutineer-s-sea-biscuit", "name": "Mutineer's Sea Biscuit", "type": "Consumable", "tags": ["seafaring", "support", "risk"], "effect": "Break the biscuit with one willing ally in reach while both stand aboard a vessel. Move up to 2 of their marked Stress to your sheet, within your remaining capacity. The crumbs shout your names across the deck.", "description": "The recipe won a very public prize."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Lakestrider Boots"},
                    {"catalog": "scroll", "ref": "sage-tempest"},
                    {"id": "mariner-keel-of-the-high-road", "name": "Keel of the High Road", "type": "Figurehead", "tags": ["seafaring", "mobility", "hope"], "effect": "Once per long rest, spend 2 Hope and lash the figurehead to a boat no longer than a wagon. Until scene end the boat can be rowed over dry land at walking speed, including uphill. It needs two rowers.", "description": "The keel leaves a wake of flattened grass."},
                    {"id": "mariner-anchor-of-yesterday-s-berth", "name": "Anchor of Yesterday's Berth", "type": "Anchor", "tags": ["seafaring", "escape"], "effect": "Once per long rest, drop the anchor and speak the name of this berth. Before your next rest, haul the anchor aboard to return this boat and its occupants to that berth if it is vacant, on the same water and within Far range.", "description": "The barnacles face home."},
                    {"id": "mariner-bell-of-the-unwrecked", "name": "Bell of the Unwrecked", "type": "Bell", "tags": ["seafaring", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope as a vessel you stand on sinks. Ring the bell to keep its deck just above water for one scene. The vessel can drift and still takes damage.", "description": "It tolls once for each soul still aboard."},
                    {"id": "mariner-leviathan-s-mooring-right", "name": "Leviathan's Mooring Right", "type": "Bollard", "tags": ["seafaring", "control"], "effect": "Once per long rest, plant the bollard at a water's edge and name a visible swimming creature within Far range. Until scene end it can swim closer or sideways but must mark 2 Stress each time it moves farther away. Uprooting the bollard ends the effect.", "description": "An old sea court upheld the claim by one vote."}
                ]
            ]
        },
        {
            "id": "giant",
            "name": "Giant Crate",
            "summary": "Hill feasts, hurled stones and enormous footsteps",
            "color": "#bc9676",
            "pools": [
                [
                    {"catalog": "ability", "ref": "valor-forceful-push"},
                    {"catalog": "ability", "ref": "valor-bare-bones"},
                    {"catalog": "adventurerConsumable", "ref": "Bolster Potion"},
                    {"catalog": "scroll", "ref": "codex-power-push"},
                    {"id": "giant-heelprint-porridge", "name": "Heelprint Porridge", "type": "Consumable", "tags": ["giantkin", "tracking"], "effect": "Pour one spoonful into a footprint larger than your boot. It steams if the track is less than an hour old and bubbles if its maker is still within Far range.", "description": "Breakfast should never catch up with the cook."},
                    {"id": "giant-hillwife-s-thimble", "name": "Hillwife's Thimble", "type": "Cup", "tags": ["giantkin", "survival"], "effect": "Once per scene, set the thimble upright in rain or running water. It catches a day's drinking water for one person in a minute and holds it without spilling until tipped by hand.", "description": "A whole farm once borrowed the matching kettle."},
                    {"id": "giant-giant-s-knucklebone-die", "name": "Giant's Knucklebone Die", "type": "Die", "tags": ["giantkin", "scouting"], "effect": "Once per scene, roll it along the ground. It comes to rest with its single pip facing the heaviest creature touching that ground within Close range, excluding you. On a tie it balances on edge.", "description": "One face shows a sheep in place of six dots."},
                    {"id": "giant-pebble-for-a-king-s-shoe", "name": "Pebble for a King's Shoe", "type": "Stone", "tags": ["giantkin", "distraction"], "effect": "Once per scene, toss the stone onto a hard surface within Close range. Three giant footfalls sound there, each louder than the last.", "description": "Every hill king blames his brother."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Titan's Girdle"},
                    {"catalog": "adventurerItem", "ref": "Greatstone"},
                    {"catalog": "ability", "ref": "valor-body-basher"},
                    {"catalog": "ability", "ref": "bone-brace"},
                    {"catalog": "adventurerConsumable", "ref": "Major Bolster Potion"},
                    {"id": "giant-cragkin-s-thumbstall", "name": "Cragkin's Thumbstall", "type": "Gauntlet", "tags": ["giantkin", "terrain"], "effect": "Once per scene, pinch two unattended objects in reach. For a minute you may grip and hold them together with one hand as tightly as a carpenter's clamp, provided each weighs less than you.", "description": "A thumbprint larger than your face runs down the leather."},
                    {"id": "giant-beanstalk-belt-loop", "name": "Beanstalk Belt Loop", "type": "Belt", "tags": ["giantkin", "support"], "effect": "Once per short rest, offer your belt loop to a willing ally in reach. For a scene they may ride weightlessly on your shoulder while seated, but must dismount before they attack.", "description": "It was first awarded for carrying the smallest guest home."},
                    {"id": "giant-goatherd-s-thunder-spoon", "name": "Goatherd's Thunder Spoon", "type": "Spoon", "tags": ["giantkin", "signaling"], "effect": "Once per scene, strike a stone with the spoon and name one willing creature you know. If they touch the same hillside within Far range they feel a tap in their heel and know your direction.", "description": "A giant calls this the indoor voice."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Knockback Bracelets"},
                    {"catalog": "ability", "ref": "valor-shrug-it-off"},
                    {"catalog": "scroll", "ref": "arcana-telekinesis"},
                    {"catalog": "adventurerItem", "ref": "Bolster Relic"},
                    {"id": "giant-oath-of-the-boulder-bride", "name": "Oath of the Boulder Bride", "type": "Ring", "tags": ["giantkin", "control", "hope"], "effect": "Once per short rest, spend 1 Hope and lift a stone in reach. Until your next action it weighs as little as bread in your hands. Set it down within reach to restore its weight. It regains weight before it can be thrown.", "description": "Carved inside is the promise to put things back."},
                    {"id": "giant-tablecloth-of-seven-places", "name": "Tablecloth of Seven Places", "type": "Cloth", "tags": ["giantkin", "support"], "effect": "Once per short rest, spread the cloth beneath one ordinary meal. It grows to feed up to seven for a sitting. Each diner must tell a different true tale before their portion appears. Leftovers vanish when folded.", "description": "The giant embroidered a smaller chair at every corner."},
                    {"id": "giant-mountain-cousin-s-cuff", "name": "Mountain Cousin's Cuff", "type": "Bracelet", "tags": ["giantkin", "defense"], "effect": "Once per short rest, when a blow would push you, hook the cuff into the ground. Stay in place and leave a waist-high ridge behind you until scene end. The hit still deals damage.", "description": "The buckle is a miniature milestone."},
                    {"id": "giant-steppingstone-clogs", "name": "Steppingstone Clogs", "type": "Clogs", "tags": ["giantkin", "mobility", "stress"], "effect": "Once per short rest, mark 1 Stress as you cross mud or shallow water. Each of your next six steps leaves a flat boulder large enough for one ally to stand on until scene end.", "description": "Mud between the toes becomes gravel."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Growing Potion"},
                    {"catalog": "adventurerItem", "ref": "Gem of Might"},
                    {"catalog": "ability", "ref": "valor-ground-pound"},
                    {"catalog": "ability", "ref": "bone-breaking-blow"},
                    {"id": "giant-cloudherd-s-yoke", "name": "Cloudherd's Yoke", "type": "Yoke", "tags": ["giantkin", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope and set the yoke across your shoulders. Lift one unattended object up to cottage size within reach for one minute. Both hands must stay on the yoke and you cannot walk or attack while lifting.", "description": "The owner's mark is a mountain wearing a hat."},
                    {"id": "giant-supper-horn-of-the-hill-moot", "name": "Supper Horn of the Hill Moot", "type": "Horn", "tags": ["giantkin", "control"], "effect": "Once per long rest, sound the horn and offer your whole day's rations. Creatures within Close range may sit at the spectral feast for one minute. Seated guests cannot harm one another. Any guest may leave freely and loses the protection on standing.", "description": "The smallest place setting is a washtub."}
                ]
            ]
        },
        {
            "id": "runewright",
            "name": "Runewright Crate",
            "summary": "Carved wards, copying errors and enchanted alphabets",
            "color": "#b293d7",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Blackwing Quill"},
                    {"catalog": "scroll", "ref": "arcana-rune-ward"},
                    {"catalog": "adventurerConsumable", "ref": "Warding Candle"},
                    {"id": "runewright-alphabet-flea", "name": "Alphabet Flea", "type": "Stamp", "tags": ["inscription", "decoding"], "effect": "Once per scene, press the stamp to an unfamiliar inscription in reach. Its little legs point to the start of the text and trace its reading order for one minute.", "description": "It learned to crawl before it learned to spell."},
                    {"id": "runewright-vowelbone", "name": "Vowelbone", "type": "Stylus", "tags": ["inscription", "communication"], "effect": "Once per scene, touch the stylus to a word you wrote. The next creature to touch that word within one hour hears you pronounce it once.", "description": "Novices use it to order soup abroad."},
                    {"id": "runewright-dry-scribe-s-bread", "name": "Dry Scribe's Bread", "type": "Consumable", "tags": ["inscription", "repair"], "effect": "Knead the bread against a waterlogged page in reach. It draws out the water and sets the surviving ink instantly. The text it saved appears backwards on the crust.", "description": "It tastes like the last thing written."},
                    {"id": "runewright-border-beetle", "name": "Border Beetle", "type": "Brooch", "tags": ["inscription", "scouting"], "effect": "Once per scene, set the beetle on one visible line of script. For one minute it walks around characters added in a different hand, leaving a dust outline.", "description": "It refuses to work on shopping lists."},
                    {"id": "runewright-slate-of-one-good-stroke", "name": "Slate of One Good Stroke", "type": "Slate", "tags": ["inscription", "signaling"], "effect": "Once per scene, mark one simple symbol on the slate and press it to a surface in reach. The symbol glows there for an hour or until you rub the slate clean.", "description": "Its reverse is covered in crossed-out apprentices' names."}
                ],
                [
                    {"catalog": "scroll", "ref": "codex-runic-lock"},
                    {"catalog": "scroll", "ref": "codex-rune-circle"},
                    {"catalog": "scroll", "ref": "midnight-glyph-of-nightfall"},
                    {"catalog": "adventurerConsumable", "ref": "Replication Parchment"},
                    {"catalog": "adventurerItem", "ref": "Enchanter's Loupe"},
                    {"id": "runewright-errant-full-stop", "name": "Errant Full Stop", "type": "Seal", "tags": ["inscription", "warning"], "effect": "Once per short rest, end a handwritten instruction with this seal. Until your next rest, the dot turns red if anyone erases or changes a preceding word on that page.", "description": "It dots the master's nose when he lies."},
                    {"id": "runewright-pilcrow-hook", "name": "Pilcrow Hook", "type": "Hook", "tags": ["inscription", "utility"], "effect": "Once per scene, hook a paragraph of mundane writing in reach. Lift it intact and lay it onto another blank surface in reach. Both surfaces retain the faint outline of the exchange.", "description": "A scholar once moved house one paragraph at a time."},
                    {"id": "runewright-hingescript-chalk", "name": "Hingescript Chalk", "type": "Consumable", "tags": ["inscription", "security"], "effect": "Draw a curling rune across a closed hinge in reach. Until scene end, each time the hinge moves the rune speaks a sentence of up to six words in your voice.", "description": "Frequently confiscated from monastery dormitories."}
                ],
                [
                    {"catalog": "scroll", "ref": "codex-sigil-of-retribution"},
                    {"catalog": "ability", "ref": "codex-codex-touched"},
                    {"catalog": "adventurerConsumable", "ref": "Stake of Abjuration"},
                    {"catalog": "adventurerConsumable", "ref": "Phial of Deep Ink"},
                    {"id": "runewright-palimpsest-lens", "name": "Palimpsest Lens", "type": "Lens", "tags": ["inscription", "investigation"], "effect": "Once per short rest, look through the lens at a palm-sized patch of scraped or erased writing in reach. Read its most recent erased layer for one minute, in its original language.", "description": "It is ground from a scribe's discarded spectacles."},
                    {"id": "runewright-marginal-hand", "name": "Marginal Hand", "type": "Glove", "tags": ["inscription", "support", "hope"], "effect": "Once per short rest, spend 1 Hope and draw a hand beside a willing ally's signature. For one scene while within Close range, that ally may tap your drawing once to pass a hand-sized object they hold into your empty palm.", "description": "The thumb always has an ink stain."},
                    {"id": "runewright-wordweight", "name": "Wordweight", "type": "Paperweight", "tags": ["inscription", "control"], "effect": "Once per short rest, pin a written name under the weight and read it aloud. One creature of that name within Close range must mark 1 Stress or stay silent until your next action. Lift the weight to release it early.", "description": "Iron letters rattle inside the lead shell."},
                    {"id": "runewright-inkbridge-nib", "name": "Inkbridge Nib", "type": "Nib", "tags": ["inscription", "mobility"], "effect": "Once per short rest, draw a line between two points on a sketch of a gap you can see. A narrow bridge of black letters spans that gap up to Close range for one crossing by one creature, then runs like wet ink.", "description": "Every crossing ends with a flourish."}
                ],
                [
                    {"catalog": "scroll", "ref": "codex-magic-immunity"},
                    {"id": "runewright-rune-eater-s-blotter", "name": "Rune Eater's Blotter", "type": "Blotter", "tags": ["inscription", "dispel", "hope"], "effect": "Once per long rest, spend 2 Hope and lay the blotter over a visible magical inscription no larger than a shield in reach. Its effect pauses while the blotter covers it, up to one scene. Removing the blotter restores the inscription.", "description": "An entire exorcism is trapped in one corner."},
                    {"id": "runewright-royal-writ-of-exception", "name": "Royal Writ of Exception", "type": "Scroll", "tags": ["inscription", "defense", "hope"], "effect": "Once per long rest, spend 2 Hope and write a willing creature's name on the writ. For one scene they may cross one visible magical ward within Close range once without triggering it. The ward continues to affect everyone else.", "description": "The signature is genuine. The king regrets it."},
                    {"id": "runewright-punctuation-of-the-deep-door", "name": "Punctuation of the Deep Door", "type": "Chisel", "tags": ["inscription", "terrain", "stress"], "effect": "Once per long rest, mark 2 Stress to carve a colon in an unwarded wall in reach no more than an arm thick. The two dots widen into a person-sized opening until scene end. Anyone inside is eased to the nearer side when it closes.", "description": "Dwarven masons insist on two spaces after it."},
                    {"id": "runewright-elder-rune-of-custody", "name": "Elder Rune of Custody", "type": "Signet", "tags": ["inscription", "protection"], "effect": "Once per long rest, stamp one unattended object in reach and name a willing keeper touching it. Until the next dawn, if anyone else carries the object beyond Close range of the keeper it returns to their feet once, ending the rune.", "description": "The first impression was made on a stolen crown."},
                    {"id": "runewright-sponsor-s-last-letter", "name": "Sponsor's Last Letter", "type": "Tile", "tags": ["inscription", "risk", "hope"], "effect": "Once per long rest before an ally within Close range makes an action roll, spend 2 Hope and carve the final letter of their name. On success they clear 2 Stress. On failure you mark 2 Stress and the tile loudly announces your sponsorship.", "description": "The back lists three patrons who demanded smaller print."}
                ]
            ]
        },
        {
            "id": "frost",
            "name": "Frost Crate",
            "summary": "Rime, black ice and bargains with the winter court",
            "color": "#a4dce8",
            "pools": [
                [
                    {"catalog": "scroll", "ref": "codex-ice-spike"},
                    {"catalog": "adventurerConsumable", "ref": "Verglasian Seed"},
                    {"id": "frost-widowpane", "name": "Widowpane", "type": "Lens", "tags": ["rimecraft", "scouting"], "effect": "Once per scene, breathe on the pane while facing a closed door in reach. For ten seconds frost silhouettes any heat source immediately behind it.", "description": "The glazier always knew who had come courting."},
                    {"id": "frost-rime-pick", "name": "Rime Pick", "type": "Tool", "tags": ["rimecraft", "access"], "effect": "Once per scene, touch a wet latch in reach. Ice turns it from the other side if it is unlocked.", "description": "Its handle wears a little woollen sock."},
                    {"id": "frost-skater-s-thimble", "name": "Skater's Thimble", "type": "Thimble", "tags": ["rimecraft", "mobility"], "effect": "Once per scene, trace a shoe-length line on level ground. Your next step there slides you silently an extra Very Close distance.", "description": "Worn on the big toe."},
                    {"id": "frost-snow-hare-s-napkin", "name": "Snow Hare's Napkin", "type": "Cloth", "tags": ["rimecraft", "concealment"], "effect": "Once per scene, wipe one set of tracks within Very Close range. Fresh powder fills them until someone disturbs it.", "description": "Two long ears poke out of the fold."},
                    {"id": "frost-white-pantry-key", "name": "White Pantry Key", "type": "Key", "tags": ["rimecraft", "preservation"], "effect": "Once per scene, tap a pack of provisions. Frost keeps its contents cold until dawn.", "description": "It smells faintly of the butcher's cellar."},
                    {"id": "frost-icicle-tuning-pin", "name": "Icicle Tuning Pin", "type": "Pin", "tags": ["rimecraft", "warning"], "effect": "Once per scene, stand the pin on ice. For a minute it hums when the surface under you is too thin to carry one person.", "description": "A high C has drowned several choirs."}
                ],
                [
                    {"id": "frost-hoarfrost-ruff", "name": "Hoarfrost Ruff", "type": "Collar", "tags": ["rimecraft", "defense"], "effect": "Once per short rest, when smoke or choking dust reaches you, freeze it into harmless flakes around your mouth for one minute.", "description": "The fur grows inward."},
                    {"id": "frost-crampons-of-the-inverted-tarn", "name": "Crampons of the Inverted Tarn", "type": "Boot fittings", "tags": ["rimecraft", "mobility"], "effect": "Once per short rest, stamp one boot against ice within reach. Walk on either face of that sheet for one minute, breathing normally beneath it.", "description": "Their smith stamped LEFT on both soles."},
                    {"id": "frost-meltwater-sister", "name": "Meltwater Sister", "type": "Flask", "tags": ["rimecraft", "tracking"], "effect": "Once per short rest, catch a drop from melting snow or ice. For one scene the flask tugs toward the spot it first froze while within Far range.", "description": "Both handles lean north when homesick."},
                    {"id": "frost-winter-wedge", "name": "Winter Wedge", "type": "Wedge", "tags": ["rimecraft", "control"], "effect": "Once per short rest, tap a moving wheel or hinge in reach. A collar of ice stops it until someone spends an action cracking it.", "description": "Millers keep it behind glass."},
                    {"id": "frost-snowball-of-safe-keeping", "name": "Snowball of Safe Keeping", "type": "Pouch", "tags": ["rimecraft", "storage"], "effect": "Once per short rest, pack snow around one hand-sized object. Until dawn it resembles ordinary snow and thaws at your touch.", "description": "The drawstring is a carrot fibre."},
                    {"id": "frost-frostbite-farthing", "name": "Frostbite Farthing", "type": "Coin", "tags": ["rimecraft", "support"], "effect": "Once per short rest, press the coin to a willing ally in reach before they cross ice. Their weight leaves no cracks until the end of their next action.", "description": "The queen's nose has fallen off."},
                    {"id": "frost-sleet-sieve", "name": "Sleet Sieve", "type": "Sieve", "tags": ["rimecraft", "water"], "effect": "Once per short rest, shake the sieve above a vessel. For a minute nearby falling snow gathers into it as clean drinking water, up to a bucket.", "description": "Its holes spell THIRSTY."},
                    {"id": "frost-shiver-stitch", "name": "Shiver Stitch", "type": "Needle", "tags": ["rimecraft", "repair"], "effect": "Once per short rest, pierce the broken ends of one rigid object in reach. A seam of ice holds them together until heated or scene end.", "description": "Tailors keep losing it in their teeth."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Arcticite Shard"},
                    {"id": "frost-rinkwright-s-adze", "name": "Rinkwright's Adze", "type": "Adze", "tags": ["rimecraft", "terrain"], "effect": "Once per short rest, strike level ground. A Close strip becomes slick until scene end. Anyone running across must stop at its far edge or slide Very Close beyond it.", "description": "A tiny audience claps at each fall."},
                    {"id": "frost-bailiff-of-snow", "name": "Bailiff of Snow", "type": "Figurine", "tags": ["rimecraft", "security"], "effect": "Once per short rest, set the bailiff beside an object. Until your next rest the first hand that moves it wears a conspicuous frost mitten for one scene.", "description": "Its warrant is written on a snowflake."},
                    {"id": "frost-glacier-s-blue-tooth", "name": "Glacier's Blue Tooth", "type": "Pendant", "tags": ["rimecraft", "defense", "stress"], "effect": "Once per short rest, when a creature in reach would shove you, mark 1 Stress. Freeze both sets of feet in place until either of you takes an action to break free.", "description": "The chain creaks like a frozen lake."},
                    {"id": "frost-thaw-ledger", "name": "Thaw Ledger", "type": "Book", "tags": ["rimecraft", "investigation"], "effect": "Once per short rest, press an open page to natural ice. It shows for one minute the last object or creature sealed inside that patch, at life size.", "description": "Water stains serve as page numbers."},
                    {"id": "frost-borrowed-winter", "name": "Borrowed Winter", "type": "Mantle", "tags": ["rimecraft", "stealth"], "effect": "Once per short rest, drape it around a willing creature in reach. For one scene it gives off no body heat and remains invisible to heat sense.", "description": "The lining is warm to everyone else."},
                    {"id": "frost-nineflake-comb", "name": "Nineflake Comb", "type": "Comb", "tags": ["rimecraft", "support", "stress"], "effect": "Once per short rest, comb sleet out of an ally's hair in reach. Each of you may clear 1 Stress if you tell each other what you miss about summer.", "description": "A tooth breaks every spring and grows back."},
                    {"id": "frost-crown-of-the-eaves", "name": "Crown of the Eaves", "type": "Circlet", "tags": ["rimecraft", "control"], "effect": "Once per short rest, tap an overhead surface within reach. Until scene end the first foe to pass beneath it must stop moving as a curtain of blunt icicles drops ahead of them.", "description": "The king once crowned a doorway by mistake."}
                ],
                [
                    {"id": "frost-ransom-of-the-thaw", "name": "Ransom of the Thaw", "type": "Sceptre", "tags": ["rimecraft", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope and touch an ally trapped in ice, stone or rubble. A hollow of snow forms around them with a crawlway to you, then melts after they exit.", "description": "The handle sweats when someone calls for help."},
                    {"id": "frost-first-lake-of-winter", "name": "First Lake of Winter", "type": "Bowl", "tags": ["rimecraft", "terrain", "hope"], "effect": "Once per long rest, spend 2 Hope and pour water on a nonmagical liquid within reach. A raft of ice forms under up to six creatures there and follows your pointing hand up to Far range for one scene.", "description": "A painted fisherman waits inside for spring."},
                    {"id": "frost-whiteout-jubilee", "name": "Whiteout Jubilee", "type": "Banner", "tags": ["rimecraft", "concealment", "hope"], "effect": "Once per long rest, spend 2 Hope and plant the banner. For one scene snow hides everyone within Close range from observers outside. Footprints remain visible at the boundary.", "description": "The prize for losing a parade."},
                    {"id": "frost-queen-under-glass", "name": "Queen Under Glass", "type": "Locket", "tags": ["rimecraft", "defense", "hope"], "effect": "Once per long rest, when an ally within Close range would mark HP, spend 2 Hope and encase them in ice. Reduce that hit by 2 HP. They cannot move or act until they break out on their next action.", "description": "The portrait wears your ally's face."},
                    {"id": "frost-last-breath-of-the-mammoth", "name": "Last Breath of the Mammoth", "type": "Horn", "tags": ["rimecraft", "mobility", "hope"], "effect": "Once per long rest, spend 2 Hope and blow across a gap up to Far range. An arched spine of ice carries your party across for a minute, then collapses behind the last walker.", "description": "One ivory rib is always missing."},
                    {"id": "frost-tax-on-fire", "name": "Tax on Fire", "type": "Seal", "tags": ["rimecraft", "protection", "hope"], "effect": "Once per long rest, spend 2 Hope and stamp a hearth shape on the ground. Until scene end the first fire hit against each of up to three allies inside Very Close range deals one damage severity less.", "description": "A red receipt curls from the wax."}
                ]
            ]
        },
        {
            "id": "phoenix",
            "name": "Phoenix Crate",
            "summary": "Ash nests, ember plumage and the price of a second life",
            "color": "#ed9e72",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Fire Jar"},
                    {"catalog": "scroll", "ref": "codex-wild-flame"},
                    {"id": "phoenix-cinder-chick", "name": "Cinder Chick", "type": "Figurine", "tags": ["rebirth", "light"], "effect": "Once per scene, feed the chick a pinch of ash. It hops beside you shedding candlelight for one scene.", "description": "It thinks burnt bread is cake."},
                    {"id": "phoenix-pinion-of-the-last-coal", "name": "Pinion of the Last Coal", "type": "Fan", "tags": ["rebirth", "survival"], "effect": "Once per scene, fan a cold firepit in reach. If a fire died there since dawn one coal rekindles.", "description": "The shaft feels like a beating heart."},
                    {"id": "phoenix-sootprint-slipper", "name": "Sootprint Slipper", "type": "Slipper", "tags": ["rebirth", "tracking"], "effect": "Once per scene, step in ashes. For one minute your next six steps leave feather prints visible only to someone you name in reach.", "description": "The seventh toe is embroidered shut."},
                    {"id": "phoenix-nest-ash-spoon", "name": "Nest Ash Spoon", "type": "Spoon", "tags": ["rebirth", "investigation"], "effect": "Once per scene, scoop ashes in reach. For ten seconds their smell returns to that of the material before it burned.", "description": "The cook who invented it was fired twice."},
                    {"id": "phoenix-eggshell-cowl", "name": "Eggshell Cowl", "type": "Hood", "tags": ["rebirth", "defense"], "effect": "Once per scene, when a spark or small flame touches your head, fold the shell shut to snuff that flame instantly.", "description": "The crack down the middle whistles."},
                    {"id": "phoenix-emberbill-awl", "name": "Emberbill Awl", "type": "Tool", "tags": ["rebirth", "utility"], "effect": "Once per scene, peck a cooled patch of pitch or wax within reach. It softens to clay until your next action.", "description": "Its beak opens for praise."}
                ],
                [
                    {"catalog": "scroll", "ref": "arcana-cinder-grasp"},
                    {"catalog": "scroll", "ref": "codex-fireball"},
                    {"catalog": "scroll", "ref": "codex-wall-of-flame"},
                    {"catalog": "adventurerConsumable", "ref": "Salamander Salve"},
                    {"id": "phoenix-ash-nest-brooch", "name": "Ash Nest Brooch", "type": "Brooch", "tags": ["rebirth", "support", "stress"], "effect": "Once per short rest, build a hand-sized nest of ash during a rest. The first ally to warm their hands over it clears 1 extra Stress.", "description": "The little twigs rearrange around cold fingers."},
                    {"id": "phoenix-fledgling-s-winnow", "name": "Fledgling's Winnow", "type": "Fan", "tags": ["rebirth", "rescue"], "effect": "Once per short rest, when a willing ally in reach falls, scatter a feather from the fan. They drift to the closest safe ledge within Very Close range.", "description": "The feathers grow back singed."},
                    {"id": "phoenix-hearth-orphan", "name": "Hearth Orphan", "type": "Charm", "tags": ["rebirth", "repair"], "effect": "Once per short rest, place a fire-damaged mundane object no bigger than a shield among its own ashes. In a minute it regains one missing nonmagical part until dawn.", "description": "It croons a lullaby to broken handles."},
                    {"id": "phoenix-cockcrow-wick", "name": "Cockcrow Wick", "type": "Wick", "tags": ["rebirth", "signaling"], "effect": "Once per short rest, light the wick and name a willing ally within Far range. Their shadow sprouts red wings for a heartbeat and they hear your next five words.", "description": "Dawn delivery costs double."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Phoenix Feather"},
                    {"catalog": "adventurerConsumable", "ref": "Emberite Shard"},
                    {"id": "phoenix-ashwing-appeal", "name": "Ashwing Appeal", "type": "Seal", "tags": ["rebirth", "risk", "hope"], "effect": "Once per short rest, press the seal into the ash of one item the fire destroyed this scene. Spend 1 Hope to recover one fitting, jewel or page from it intact. The recovered piece bears the patron’s flaming crest until dawn.", "description": "The form has a little box for acts of dragon."},
                    {"id": "phoenix-mourner-s-ember-egg", "name": "Mourner's Ember Egg", "type": "Egg", "tags": ["rebirth", "healing"], "effect": "Once per short rest, when an ally in reach marks HP, catch a spark in the egg. If they later take an action to hatch it this scene, they clear 1 HP.", "description": "The shell has room for a name and a date."},
                    {"id": "phoenix-pyre-tail-mantle", "name": "Pyre Tail Mantle", "type": "Mantle", "tags": ["rebirth", "mobility"], "effect": "Once per short rest, step into an unattended flame and out of a second visible unattended flame within Close range. Both fires go out.", "description": "Its red train trails up the chimney."},
                    {"id": "phoenix-ash-hen-s-spur", "name": "Ash Hen's Spur", "type": "Spur", "tags": ["rebirth", "counterattack", "stress"], "effect": "Once per short rest, after a foe deals fire damage to you in Melee range, kick the ground. A fledgling of sparks pursues that foe until it marks 1 Stress or leaves Close range.", "description": "It remembers who cracked the shell."},
                    {"id": "phoenix-second-hatching-bell", "name": "Second Hatching Bell", "type": "Bell", "tags": ["rebirth", "recovery"], "effect": "Once per short rest, ring over the fragments of one mundane consumable container used this scene. It reforms empty and shows the name of its last contents inside.", "description": "A sponsor once tried this on his wine."},
                    {"id": "phoenix-molting-torch", "name": "Molting Torch", "type": "Torch", "tags": ["rebirth", "defense", "stress"], "effect": "Once per short rest, mark 1 Stress when an ally within Close range catches fire. The burning layer peels away into this torch, ending ongoing fire on them immediately.", "description": "The handle smells of wet feathers."}
                ],
                [
                    {"catalog": "scroll", "ref": "splendor-resurrection"},
                    {"catalog": "scroll", "ref": "splendor-invigoration"},
                    {"id": "phoenix-crown-of-the-returning-sunbird", "name": "Crown of the Returning Sunbird", "type": "Circlet", "tags": ["rebirth", "rescue", "hope", "stress"], "effect": "Once per long rest, when a willing ally within Far range would fall unconscious from marking their last HP, spend 2 Hope and leave them at 1 unmarked HP and carry them to your side in a burst of feathers. You mark 2 Stress.", "description": "The jewels are unhatched sparks."},
                    {"id": "phoenix-ash-orchard-chalice", "name": "Ash Orchard Chalice", "type": "Chalice", "tags": ["rebirth", "restoration", "hope"], "effect": "Once per long rest, spend 2 Hope and water a burned clearing within Close range. For one scene its former canopy grows in luminous ash, granting cover and climbable branches.", "description": "Every leaf falls upward at dusk."},
                    {"id": "phoenix-great-nest-of-borrowed-hours", "name": "Great Nest of Borrowed Hours", "type": "Basket", "tags": ["rebirth", "shelter", "hope"], "effect": "Once per long rest, spend 2 Hope and set the basket in a dead hearth. Up to four willing creatures in reach shrink into eggs inside for ten minutes. Each may hatch early at full size.", "description": "The smallest egg snores."},
                    {"id": "phoenix-furnace-swan-s-train", "name": "Furnace Swan's Train", "type": "Cloak", "tags": ["rebirth", "mobility", "hope"], "effect": "Once per long rest, spend 2 Hope and spread the train when you leap. Carry one willing ally in reach up to Far range through open air and land together. Both leave glowing silhouettes at takeoff until scene end.", "description": "Its maker burned every feather twice."}
                ]
            ]
        },
        {
            "id": "tailor",
            "name": "Tailor Crate",
            "summary": "Enchanted hems, royal fittings and debts paid by the yard",
            "color": "#dda5cc",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Arcane Cloak"},
                    {"catalog": "scroll", "ref": "midnight-uncanny-disguise"},
                    {"id": "tailor-hem-mouse", "name": "Hem Mouse", "type": "Bodkin", "tags": ["needlework", "reconnaissance"], "effect": "Once per scene, slip the mouse into a sleeve in reach. It runs the seams and returns with one loose object smaller than a button from that garment.", "description": "It eats lint between commissions."},
                    {"id": "tailor-apprentice-s-bias-tape", "name": "Apprentice's Bias Tape", "type": "Tape", "tags": ["needlework", "measurement"], "effect": "Once per scene, throw the end toward a visible object within Close range. The marks report its height and girth before the tape reels back.", "description": "Three inches have been crossed out by hand."},
                    {"id": "tailor-patient-buttonhole", "name": "Patient Buttonhole", "type": "Button", "tags": ["needlework", "storage"], "effect": "Once per scene, sew it onto a garment in reach. Until dawn it holds a single coin flat inside the cloth, released by an agreed word.", "description": "It demands exact change."},
                    {"id": "tailor-inkproof-bib", "name": "Inkproof Bib", "type": "Collar", "tags": ["needlework", "protection"], "effect": "Once per scene, touch one garment in reach before entering a mess. For an hour stains on it gather into a neat heraldic badge instead.", "description": "Soup is represented by a rampant turnip."},
                    {"id": "tailor-dressmaker-s-ghost-hand", "name": "Dressmaker's Ghost Hand", "type": "Glove", "tags": ["needlework", "utility"], "effect": "Once per scene, pin the glove in place in reach. For ten minutes it holds up to a cloak's weight at that point, leaving both your hands free.", "description": "It drums its fingers at late customers."},
                    {"id": "tailor-selvedge-snail", "name": "Selvedge Snail", "type": "Spool", "tags": ["needlework", "navigation"], "effect": "Once per scene, set the spool against fabric in reach. For a minute its thread traces the shortest path along the cloth to a cut or opening.", "description": "Its shell is wound with last year's fashions."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Self-Sewing Thread"},
                    {"catalog": "adventurerConsumable", "ref": "Armor Stitcher"},
                    {"catalog": "scroll", "ref": "codex-adjust-appearance"},
                    {"id": "tailor-turncoat-s-lining", "name": "Turncoat's Lining", "type": "Lining", "tags": ["needlework", "disguise"], "effect": "Once per short rest, turn a willing wearer's coat inside out in reach. Until scene end it bears the colours and cut of a uniform you can see. Insignia must be supplied separately.", "description": "The pockets change sides out of spite."},
                    {"id": "tailor-running-stitch-shoes", "name": "Running Stitch Shoes", "type": "Shoes", "tags": ["needlework", "mobility"], "effect": "Once per short rest, touch two hanging lengths of cloth in reach and sew their edges together. The seam holds one climber at a time for one scene.", "description": "The heels click like shears."},
                    {"id": "tailor-basting-bee", "name": "Basting Bee", "type": "Needle", "tags": ["needlework", "repair", "stress"], "effect": "Once per short rest, pin two pieces of torn armour on a willing ally in reach. They may use one marked Armor Slot this scene, then mark 1 Stress when the stitches pull out.", "description": "The thread gives a warning buzz."},
                    {"id": "tailor-hemmer-s-bail", "name": "Hemmer's Bail", "type": "Clasp", "tags": ["needlework", "escape"], "effect": "Once per short rest, when your clothing catches on something, release the clasp. Your garment remains behind and you immediately step free into Melee range of it.", "description": "The guild pays for only one pair of trousers."},
                    {"id": "tailor-sleeve-of-the-loaned-hand", "name": "Sleeve of the Loaned Hand", "type": "Sleeve", "tags": ["needlework", "support"], "effect": "Once per short rest, fit it over a willing ally's arm in reach. Until scene end they can use your free hand through the sleeve for one delicate task while you remain within Close range.", "description": "Written references required."}
                ],
                [
                    {"catalog": "scroll", "ref": "midnight-mass-disguise"},
                    {"id": "tailor-needle-of-the-royal-train", "name": "Needle of the Royal Train", "type": "Needle", "tags": ["needlework", "mobility"], "effect": "Once per short rest, pin a cloak to a wall within reach. A stitched staircase unrolls up its face to Close height for one minute. After the last step the cloak falls free.", "description": "Each step bears a different cobbler’s mark."},
                    {"id": "tailor-silk-seam-allowance", "name": "Silk Seam Allowance", "type": "Sash", "tags": ["needlework", "defense", "stress"], "effect": "Once per short rest, when an attack hits you, unpick a fold and mark 1 Stress. Reduce the damage by 1d6 before checking thresholds.", "description": "Its lining is wider than the wearer."},
                    {"id": "tailor-gusset-of-hospitality", "name": "Gusset of Hospitality", "type": "Panel", "tags": ["needlework", "shelter"], "effect": "Once per short rest, stitch the panel into a tent or cloak in reach. Its interior fits three resting people for one scene while the exterior keeps its size.", "description": "The tailor charges rent by the elbow."},
                    {"id": "tailor-pattern-of-the-missing-guest", "name": "Pattern of the Missing Guest", "type": "Pattern", "tags": ["needlework", "investigation"], "effect": "Once per short rest, lay out a person's worn garment. Its outline holds their last posture before removing it for a minute, revealing where arms, knees and head rested.", "description": "Pins rattle when the pose is uncomfortable."},
                    {"id": "tailor-widow-s-long-train", "name": "Widow's Long Train", "type": "Train", "tags": ["needlework", "control"], "effect": "Once per short rest, unroll the train across a threshold in reach. The first creature to cross this scene drags it noisily and cannot move farther than Close until it spends an action unfastening it.", "description": "Someone has stitched in tiny wedding bells."},
                    {"id": "tailor-garter-of-the-perfect-fit", "name": "Garter of the Perfect Fit", "type": "Garter", "tags": ["needlework", "support"], "effect": "Once per short rest, fit the garter around a willing creature or its equipment in reach. One suit of armour resizes to fit them for the scene, retaining its usual stats.", "description": "Its measurements are a guild secret."},
                    {"id": "tailor-tailor-s-dummy-double", "name": "Tailor's Dummy Double", "type": "Mannequin", "tags": ["needlework", "deception"], "effect": "Once per short rest, hang a worn cloak on the dummy. For one scene it repeats the owner's last six walking steps in a loop and looks like them from Far range.", "description": "It bows even when the owner never did."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Quillshawl"},
                    {"id": "tailor-grand-hem-of-the-pavilion", "name": "Grand Hem of the Pavilion", "type": "Canopy", "tags": ["needlework", "shelter", "hope"], "effect": "Once per long rest, spend 2 Hope and raise a cloth in reach. For one scene it unfolds into a pavilion sheltering six creatures from weather and concealing them from outside sight while the entrance is closed.", "description": "The rent is embroidered on the roof."},
                    {"id": "tailor-seam-between-sisters", "name": "Seam Between Sisters", "type": "Shears", "tags": ["needlework", "mobility", "hope"], "effect": "Once per long rest, spend 2 Hope and snip matching cuts in two garments held by willing allies in reach. Until dawn either ally may pull a hand-sized object through to the other once while on the same floor.", "description": "The scissors have never agreed which blade is older."},
                    {"id": "tailor-coronation-fitting", "name": "Coronation Fitting", "type": "Mantle", "tags": ["needlework", "defense", "hope"], "effect": "Once per long rest, spend 2 Hope and fit a mantle on a willing ally in reach. The next time this scene they would mark Severe damage, the mantle tears off in royal tatters and reduces it to Minor.", "description": "The previous king left in his shirtsleeves."},
                    {"id": "tailor-hundred-pocket-waistcoat", "name": "Hundred Pocket Waistcoat", "type": "Waistcoat", "tags": ["needlework", "retrieval", "hope"], "effect": "Once per long rest, spend 2 Hope and open a pocket and name one unattended mundane item you stitched a label into today. If it is on this floor and fits in a pack, pull it into your hands.", "description": "The pockets are numbered in tiny pearls."},
                    {"id": "tailor-last-stitch-of-the-siege", "name": "Last Stitch of the Siege", "type": "Standard", "tags": ["needlework", "repair", "hope"], "effect": "Once per long rest, spend 2 Hope and raise the standard beside a torn sail, tent or rope bridge within Close range. Its entire fabric and cordage mend and hold until dawn, even if pieces are missing.", "description": "The mended sections display the guild's invoice."}
                ]
            ]
        },
        {
            "id": "slime",
            "name": "Slime Crate",
            "summary": "Ooze husbandry, dungeon solvents and hungry living jelly",
            "color": "#9dd77c",
            "pools": [
                [
                    {"catalog": "adventurerConsumable", "ref": "Red Ooze Oil"},
                    {"id": "slime-jelly-cellar-stopper", "name": "Jelly Cellar Stopper", "type": "Stopper", "tags": ["oozecraft", "utility"], "effect": "Once per scene, press the living bung against a leaking hole smaller than your palm in reach. It holds until dawn or until pulled free.", "description": "It quivers at the smell of cider."},
                    {"id": "slime-curdling-comb", "name": "Curdling Comb", "type": "Comb", "tags": ["oozecraft", "cleaning"], "effect": "Once per scene, draw the teeth through a handful of spilt slime in reach. It rolls into dry beads that can be swept up until wetted again.", "description": "One tooth has a tiny bite mark."},
                    {"id": "slime-jellymonger-s-saucer", "name": "Jellymonger's Saucer", "type": "Dish", "tags": ["oozecraft", "investigation"], "effect": "Once per scene, offer a drop of unknown fluid to the tame slime. If corrosive it eats the saucer's glaze, revealing a skull until dawn.", "description": "It prefers vinegar."},
                    {"id": "slime-puddle-pup", "name": "Puddle Pup", "type": "Figurine", "tags": ["oozecraft", "retrieval"], "effect": "Once per scene, send the pup through a gap within Very Close range. It returns with the first unattended coin or key it can engulf within that distance.", "description": "Praise makes it wobble."},
                    {"id": "slime-slugsilk-cuff", "name": "Slugsilk Cuff", "type": "Cuff", "tags": ["oozecraft", "escape"], "effect": "Once per scene, squeeze jelly over a willing hand in reach. For a minute it can slip out of any nonmagical loop wide enough for its wrist.", "description": "The cuff itself has no clasp."},
                    {"id": "slime-custard-heel", "name": "Custard Heel", "type": "Shoe insert", "tags": ["oozecraft", "stealth"], "effect": "Once per scene, press a heel into the pad. For one minute sticky jelly catches squeaks from that shoe and releases them when you remove it.", "description": "Available in left-foot raspberry."},
                    {"id": "slime-bubble-abacus", "name": "Bubble Abacus", "type": "Beads", "tags": ["oozecraft", "scouting"], "effect": "Once per scene, dip the beads into a pool in reach. One jelly bubble rises for each person-depth of liquid, up to ten.", "description": "Children cheat by pinching the bottom bead."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Green Ooze Oil"},
                    {"catalog": "scroll", "ref": "sage-corrosive-projectile"},
                    {"id": "slime-gelatinous-letterpress", "name": "Gelatinous Letterpress", "type": "Press", "tags": ["oozecraft", "copying"], "effect": "Once per short rest, spread the jelly on raised writing in reach. It keeps a flexible relief of that surface until your next rest.", "description": "The letters jiggle when insulted."},
                    {"id": "slime-oozeling-s-salt-lick", "name": "Oozeling's Salt Lick", "type": "Block", "tags": ["oozecraft", "lure"], "effect": "Once per short rest, place the lick on the floor. Mindless oozes within Close range smell it and move toward it for a minute unless attacked.", "description": "The farmer's initials are halfway digested."},
                    {"id": "slime-pudding-fork", "name": "Pudding Fork", "type": "Fork", "tags": ["oozecraft", "control"], "effect": "Once per short rest, touch two unattended objects together with the tines. Jelly glues them until someone takes an action to peel them apart or scene end.", "description": "All four tines droop after supper."},
                    {"id": "slime-cistern-jelly-scarf", "name": "Cistern Jelly Scarf", "type": "Scarf", "tags": ["oozecraft", "water"], "effect": "Once per short rest, wring the scarf over one bucket of muddy water. Its jelly strips out ordinary sediment and leaves a palm-sized map of the collected debris.", "description": "The fringe likes gravel."},
                    {"id": "slime-sluice-belly", "name": "Sluice Belly", "type": "Bottle", "tags": ["oozecraft", "transport"], "effect": "Once per short rest, feed the bottle one bucket of liquid. It keeps the liquid suspended as a solid lump until poured back out or dawn.", "description": "It hiccups if inverted."},
                    {"id": "slime-slime-shepherd-s-crook", "name": "Slime Shepherd's Crook", "type": "Crook", "tags": ["oozecraft", "support"], "effect": "Once per short rest, hook a willing ally's shadow in reach. A jelly cushion follows their feet and absorbs their next fall of up to Close distance this scene.", "description": "The crook leaves a damp croissant on the floor."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Acidpaste"},
                    {"id": "slime-abbey-cellar-mother", "name": "Abbey Cellar Mother", "type": "Jar", "tags": ["oozecraft", "terrain", "stress"], "effect": "Once per short rest, mark 1 Stress and pour a strip of mother jelly across a passage within Close range. For one scene anyone crossing must stop there and spend their next move wading clear.", "description": "Three monasteries claim the original culture."},
                    {"id": "slime-pewter-digestive", "name": "Pewter Digestive", "type": "Cup", "tags": ["oozecraft", "access"], "effect": "Once per short rest, feed a nonmagical metal fitting in reach to the cup. Over a minute it dissolves up to a fistful of metal and belches out the impurities.", "description": "A locksmith's worst tip."},
                    {"id": "slime-glassbelly-cloak", "name": "Glassbelly Cloak", "type": "Cloak", "tags": ["oozecraft", "concealment"], "effect": "Once per short rest, flatten yourself against a wall. Your jelly lining takes its colour, granting advantage on your next roll to remain unseen there this scene.", "description": "The maker's thumbprint is still visible."},
                    {"id": "slime-custodian-s-clear-cube", "name": "Custodian's Clear Cube", "type": "Cube", "tags": ["oozecraft", "containment"], "effect": "Once per short rest, touch one unattended object no larger than a chest. Jelly engulfs it and suspends decay, leaks and ticking mechanisms for ten minutes or until cut free.", "description": "Its job description says miscellaneous."},
                    {"id": "slime-leech-pudding", "name": "Leech Pudding", "type": "Poultice", "tags": ["oozecraft", "healing", "stress"], "effect": "Once per short rest, press the pudding to a willing creature in reach. It draws out one mundane ingested poison over a minute, turning its colour. You mark 1 Stress tending it.", "description": "The village healer keeps it in a gravy boat."},
                    {"id": "slime-fermenter-s-lung", "name": "Fermenter's Lung", "type": "Bladder", "tags": ["oozecraft", "rescue"], "effect": "Once per short rest, burst one bubble around a creature's head within reach. It provides clean breathable air for one scene or until deliberately pierced.", "description": "It smells appallingly of pears."},
                    {"id": "slime-ooze-wader-s-last", "name": "Ooze Wader's Last", "type": "Boot mould", "tags": ["oozecraft", "mobility"], "effect": "Once per short rest, step into shallow water or mud. A sliding skin of jelly carries you and one willing passenger up to Close range without sinking, then disperses.", "description": "The bootmaker measures by displacement."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Formoid Serum"},
                    {"id": "slime-saint-of-the-split-puddle", "name": "Saint of the Split Puddle", "type": "Reliquary", "tags": ["oozecraft", "scouting", "hope"], "effect": "Once per long rest, spend 2 Hope and shed a hand-sized ooze at your feet. For ten minutes you see through it while your body rests. It can squeeze through finger-wide gaps up to Far range and dissolves when struck.", "description": "Pilgrims bring it spoons."},
                    {"id": "slime-gel-regent-s-ransom", "name": "Gel Regent's Ransom", "type": "Diadem", "tags": ["oozecraft", "defense", "hope"], "effect": "Once per long rest, when an ally within Close range would mark HP from a physical blow, spend 2 Hope and encase them in jelly. Reduce the hit by 2 HP. They must spend their next move wriggling out.", "description": "The court applauds for a clean wobble."},
                    {"id": "slime-mirewright-s-living-mold", "name": "Mirewright's Living Mold", "type": "Mould", "tags": ["oozecraft", "construction", "hope"], "effect": "Once per long rest, spend 2 Hope and feed the mould a bucket of water and touch a mundane object up to cart size. It grows a jelly replica that bears the same weight for one scene, then liquefies.", "description": "Each copy smells of gooseberries."},
                    {"id": "slime-the-engulfing-apron", "name": "The Engulfing Apron", "type": "Apron", "tags": ["oozecraft", "rescue", "hope"], "effect": "Once per long rest, spend 2 Hope and scoop up as many as three willing creatures in reach. For one minute you carry them safely inside a translucent pocket as you move. Release them into adjacent free space at any time.", "description": "The hem is weighted with old ladles."},
                    {"id": "slime-patent-bottomless-jelly", "name": "Patent Bottomless Jelly", "type": "Crock", "tags": ["oozecraft", "terrain", "hope"], "effect": "Once per long rest, spend 2 Hope and tip the crock into a dry pit within reach up to Close distance deep and wide. Soft jelly fills it for one scene, cushioning falls and allowing creatures to swim out.", "description": "The sponsor guarantees a bottom on most varieties."}
                ]
            ]
        },
        {
            "id": "dream",
            "name": "Dream Crate",
            "summary": "Pillow prophets, wandering sleepers and nightmares bought on credit",
            "color": "#b0a0dc",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Premium Bedroll"},
                    {"catalog": "scroll", "ref": "codex-slumber"},
                    {"id": "dream-dozer-s-pewter-rooster", "name": "Dozer's Pewter Rooster", "type": "Token", "tags": ["oneiromancy", "warning"], "effect": "Once per scene, set the rooster beside a willing sleeper in reach and whisper a sound. Until dawn it wakes them immediately on hearing that sound within Close range.", "description": "Its beak is padded for daytime use."},
                    {"id": "dream-pillowcase-atlas", "name": "Pillowcase Atlas", "type": "Pillowcase", "tags": ["oneiromancy", "mapping"], "effect": "Once per scene, press a sleeper's pillow flat after a rest. For a minute a sketch shows one place they remember dreaming about, chosen by them.", "description": "Every road leads under the blanket."},
                    {"id": "dream-shepherd-s-sleep-tally", "name": "Shepherd's Sleep Tally", "type": "Tally", "tags": ["oneiromancy", "investigation"], "effect": "Once per scene, hold the tally toward a creature within Close range. A sheep jumps its notch if the creature is asleep.", "description": "Paint is missing from the top rail."},
                    {"id": "dream-yawn-thief-s-cup", "name": "Yawn Thief's Cup", "type": "Cup", "tags": ["oneiromancy", "social"], "effect": "Once per scene, catch a willing creature's yawn in reach. Release it before scene end to make your voice sound exactly as drowsy as theirs for ten seconds.", "description": "The handle stretches."},
                    {"id": "dream-nightcap-of-the-upright-guest", "name": "Nightcap of the Upright Guest", "type": "Cap", "tags": ["oneiromancy", "rest"], "effect": "Once per scene, pull the cap over your eyes while standing. For an hour you can sleep upright without falling until touched or moved.", "description": "A valet has ironed a crease down the front."},
                    {"id": "dream-bedside-pea", "name": "Bedside Pea", "type": "Bead", "tags": ["oneiromancy", "detection"], "effect": "Once per scene, roll the pea onto a bedroll or cushion in reach. It stops directly above a concealed object under that bedding, if any.", "description": "The guild rejects anything less than royal discomfort."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Night Hag's Dust"},
                    {"catalog": "scroll", "ref": "dread-horror"},
                    {"id": "dream-night-watchman-s-pillow", "name": "Night Watchman’s Pillow", "type": "Pillow", "tags": ["oneiromancy", "warning"], "effect": "Once per short rest, let a willing creature in reach fall asleep on the pillow. Until they wake or dawn, a chalk eye opens on its underside whenever they are having a nightmare.", "description": "The watchman bills by the wink."},
                    {"id": "dream-lucid-lace", "name": "Lucid Lace", "type": "Cord", "tags": ["oneiromancy", "communication"], "effect": "Once per short rest, tie the cord to a willing sleeper's wrist in reach and ask a yes-or-no question. They may answer by moving the cord without waking.", "description": "Two knots for yes."},
                    {"id": "dream-spindle-of-waking", "name": "Spindle of Waking", "type": "Spindle", "tags": ["oneiromancy", "support", "stress"], "effect": "Once per short rest, prick yourself and mark 1 Stress to wake a creature in reach from ordinary or magical sleep immediately.", "description": "The point is blunt on feast days."},
                    {"id": "dream-peddler-s-pocket-nightmare", "name": "Peddler's Pocket Nightmare", "type": "Box", "tags": ["oneiromancy", "distraction"], "effect": "Once per short rest, open the box beside an awake creature in reach. A tiny image of your own last nightmare scurries away noisily for a minute.", "description": "It wears a little price tag."},
                    {"id": "dream-mattress-ferry-ticket", "name": "Mattress Ferry Ticket", "type": "Ticket", "tags": ["oneiromancy", "mobility"], "effect": "Once per short rest, lay the ticket on an occupied bedroll. For one minute it floats a handspan off the floor and follows you at walking pace, carrying one sleeper.", "description": "Fare includes a blanket."},
                    {"id": "dream-unfinished-lullaby", "name": "Unfinished Lullaby", "type": "Music box", "tags": ["oneiromancy", "signaling"], "effect": "Once per short rest, leave the open box beside a sleeper. Until dawn you hear its final note if they wake while you are within Far range.", "description": "The composer has been waiting forty years."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Nightmare Mead"},
                    {"catalog": "adventurerItem", "ref": "Insomniac's Periapt"},
                    {"catalog": "scroll", "ref": "grace-thought-delver"},
                    {"catalog": "scroll", "ref": "dread-jump-scare"},
                    {"id": "dream-sleeper-s-stage-door", "name": "Sleeper's Stage Door", "type": "Handle", "tags": ["oneiromancy", "scouting"], "effect": "Once per short rest, set the handle beside a willing sleeper in reach. For one minute they can describe what you show them in their dream and reply aloud without waking.", "description": "The brass plate reads Artists Only."},
                    {"id": "dream-counterpane-jury", "name": "Counterpane Jury", "type": "Quilt", "tags": ["oneiromancy", "investigation"], "effect": "Once per short rest, cover a willing creature in reach. They choose a troubling memory. Three dream figures mime its sounds, smells and sights for a minute as they remember them.", "description": "One juror always dissents."},
                    {"id": "dream-sandman-s-overtime-glass", "name": "Sandman's Overtime Glass", "type": "Hourglass", "tags": ["oneiromancy", "support", "stress"], "effect": "Once per short rest, turn the glass when an ally within Close range wakes. They may clear 2 Stress, but you must spend your next action sitting still with closed eyes.", "description": "The bottom bulb wears a nightshirt."},
                    {"id": "dream-noonday-nightmare-bridle", "name": "Noonday Nightmare Bridle", "type": "Bridle", "tags": ["oneiromancy", "control", "stress"], "effect": "Once per short rest, show the bit to a foe within Close range. Until your next action they see a nightmare mount between you and must mark 1 Stress to move closer.", "description": "It chews shadows into foam."}
                ],
                [
                    {"catalog": "scroll", "ref": "midnight-night-terror"},
                    {"catalog": "scroll", "ref": "codex-memory-delve"},
                    {"catalog": "adventurerItem", "ref": "Phobophage's Circlet"},
                    {"catalog": "adventurerConsumable", "ref": "Sleeping Sap"},
                    {"id": "dream-featherbed-embassy", "name": "Featherbed Embassy", "type": "Bolster", "tags": ["oneiromancy", "communication", "hope"], "effect": "Once per long rest, spend 2 Hope and name a willing creature you know on this floor as you fall asleep. If they sleep before you wake, you share ten minutes in a dream parlour and both recall the conversation.", "description": "The tea always tastes like home."},
                    {"id": "dream-mortgage-on-tomorrow", "name": "Mortgage on Tomorrow", "type": "Deed", "tags": ["oneiromancy", "risk", "hope", "stress"], "effect": "Once per long rest, spend 2 Hope and offer the deed to a willing ally in reach just after a failed action roll. They may reroll both Duality Dice now and keep the result. If it fails again, both of you mark 2 Stress as their nightmare comes due.", "description": "The signature line is still warm from the pillow."}
                ]
            ]
        },
        {
            "id": "beekeeper",
            "name": "Beekeeper Crate",
            "summary": "Hive law, borrowed wings and the queen's share of the honey",
            "color": "#e4b953",
            "pools": [
                [
                    {"id": "beekeeper-veil-of-good-manners", "name": "Veil of Good Manners", "type": "Veil", "tags": ["apiculture", "defense", "travel"], "effect": "Once per scene, lower the veil before entering a natural swarm. Insects allow you to pass for one minute unless you disturb their nest.", "description": "The bees expect visitors to dress for dinner."},
                    {"id": "beekeeper-pollen-ledger", "name": "Pollen Ledger", "type": "Slate", "tags": ["apiculture", "tracking", "scouting"], "effect": "Once per scene, brush pollen from one creature's clothes onto the slate. It sketches the kind of flowering plant most recently visited.", "description": "The entries are mostly clover."},
                    {"id": "beekeeper-combwright-s-thumb", "name": "Combwright's Thumb", "type": "Thimble", "tags": ["apiculture", "repair", "utility"], "effect": "Once per scene, press a thumbful of wax into a leaking vessel. It holds water until heated or emptied.", "description": "Every patch bears six tiny fingerprints."},
                    {"id": "beekeeper-drone-on-a-string", "name": "Drone on a String", "type": "Charm", "tags": ["apiculture", "scouting", "airflow"], "effect": "Once per scene, release the wooden drone at a junction. For a minute it tugs toward the strongest outward draft within Close range.", "description": "Its wings were once maple keys."},
                    {"id": "beekeeper-breakfast-cell", "name": "Breakfast Cell", "type": "Consumable", "tags": ["apiculture", "supply", "support"], "effect": "Break this capped cell into a cup of water. It becomes one nourishing breakfast for a creature who drinks it. Single use.", "description": "The honey tastes of toast crusts."},
                    {"id": "beekeeper-gentle-smoke-spout", "name": "Gentle Smoke Spout", "type": "Tool", "tags": ["apiculture", "stealth", "utility"], "effect": "Once per scene, puff cool smoke onto a footprint. For a minute the print fills with wax so you can lift an intact cast.", "description": "The bellows breathe through a tiny veil."},
                    {"id": "beekeeper-queenright-button", "name": "Queenright Button", "type": "Button", "tags": ["apiculture", "detection", "social"], "effect": "Once per scene, touch a hive or nest. The button beats twice if its queen is alive inside, once if she is absent.", "description": "Beechwood makes a surprisingly good pulse."},
                    {"id": "beekeeper-waxwing-wick", "name": "Waxwing Wick", "type": "Consumable", "tags": ["apiculture", "light", "tracking"], "effect": "Light this taper beside a fresh bloodstain. Its flame shines amber on drops from the same trail within Very Close range for ten minutes. Single use.", "description": "A sting of light in the dark."}
                ],
                [
                    {"id": "beekeeper-propolis-jaw", "name": "Propolis Jaw", "type": "Clamp", "tags": ["apiculture", "repair", "defense"], "effect": "Once per scene, clamp two touching broken pieces of wood together. They bear one person's weight for a minute before the resin softens.", "description": "It opens for flowers alone."},
                    {"id": "beekeeper-danceboard-cuff", "name": "Danceboard Cuff", "type": "Bracelet", "tags": ["apiculture", "communication", "scouting"], "effect": "Once per scene, trace a known route on the cuff. One ally touching it feels its turns and distances for the next hour.", "description": "A waggle for left, two for run."},
                    {"id": "beekeeper-wax-effigy-of-the-intruder", "name": "Wax Effigy of the Intruder", "type": "Consumable", "tags": ["apiculture", "decoy", "defense"], "effect": "Pin a hair to this wax moth. For one minute nearby mundane biting insects pursue the moth instead of its hair donor. Single use.", "description": "The likeness is insulting."},
                    {"id": "beekeeper-nectar-bailiff", "name": "Nectar Bailiff", "type": "Brooch", "tags": ["apiculture", "support", "hope"], "effect": "Once per short rest, after an ally within Very Close shares their last ration with you, touch the brooch to their palm. They gain 1 Hope.", "description": "The guild audits generosity by weight."},
                    {"id": "beekeeper-hive-lifter-s-yoke", "name": "Hive-Lifter's Yoke", "type": "Harness", "tags": ["apiculture", "mobility", "rescue"], "effect": "Once per scene, slip the yoke under one willing prone creature. For your next move you can carry them up to Close range with both hands free.", "description": "A hundred feet take the weight."},
                    {"id": "beekeeper-amber-swarm-pot", "name": "Amber Swarm Pot", "type": "Consumable", "tags": ["apiculture", "control", "terrain"], "effect": "Throw the pot within Close range. Bees occupy a doorway until your next action. The first foe crossing must mark 1 Stress or halt before it. Single use.", "description": "The lid says livestock."},
                    {"id": "beekeeper-lantern-of-the-late-forager", "name": "Lantern of the Late Forager", "type": "Lantern", "tags": ["apiculture", "navigation", "rescue"], "effect": "Once per short rest, let a willing ally touch the wick. For an hour its light bends toward you whenever that ally carries it within Far range.", "description": "Evening smells of their doorstep."},
                    {"catalog": "scroll", "ref": "sage-conjure-swarm"}
                ],
                [
                    {"id": "beekeeper-bearer-s-royal-jelly", "name": "Bearer's Royal Jelly", "type": "Consumable", "tags": ["apiculture", "support", "recovery"], "effect": "Feed the jelly to a willing ally at Melee range after they mark HP. They clear 1 HP and may immediately crawl to Very Close range. Single use.", "description": "Reserved for workers having a royal day."},
                    {"id": "beekeeper-sting-mortgage", "name": "Sting Mortgage", "type": "Ring", "tags": ["apiculture", "risk", "damage"], "effect": "Once per short rest, before your melee attack, mark 1 Stress. On a hit, add 1d8 magic damage. On a miss a wax barb lodges in your hand and you drop the weapon.", "description": "The hive collects in advance."},
                    {"id": "beekeeper-skep-of-many-doors", "name": "Skep of Many Doors", "type": "Basket", "tags": ["apiculture", "shelter", "mobility"], "effect": "Once per short rest, set the skep over a natural hive entrance. For ten minutes you may see and hear from any opening to that same nest within Far range.", "description": "The rent is paid in flowers."},
                    {"id": "beekeeper-winter-cluster-mantle", "name": "Winter Cluster Mantle", "type": "Cloak", "tags": ["apiculture", "defense", "support"], "effect": "Once per short rest, when cold would deal damage to a willing ally touching you, fold them into the mantle. Reduce its severity by one threshold. You both stay warm for the scene.", "description": "Hundreds of wool bees shuffle to the outside."},
                    {"id": "beekeeper-wax-trial-seal", "name": "Wax Trial Seal", "type": "Seal", "tags": ["apiculture", "social", "detection"], "effect": "Once per short rest, seal an object with a willing witness's thumbprint. Until dawn the seal hums in that witness's hand if anyone else opens the object.", "description": "The hive takes tampering personally."},
                    {"id": "beekeeper-honeycomb-stair", "name": "Honeycomb Stair", "type": "Consumable", "tags": ["apiculture", "mobility", "rescue"], "effect": "Crush this slab against a wall. Hexagonal footholds bloom to Close height for one minute and hold three climbers at a time. Single use.", "description": "Each step is full of last summer."},
                    {"id": "beekeeper-forager-s-empty-chair", "name": "Forager's Empty Chair", "type": "Stool", "tags": ["apiculture", "scouting", "tracking"], "effect": "Once per short rest, leave honey beside the stool at a site with bees. After ten minutes their dance locates the nearest open water within a mile, if any.", "description": "The guild cartographer weighs less than a copper."},
                    {"id": "beekeeper-queen-s-piping-needle", "name": "Queen's Piping Needle", "type": "Pin", "tags": ["apiculture", "control", "sound"], "effect": "Once per short rest, strike the pin beside an insect swarm within Close range. It parts down the middle for one round, opening a safe path for anyone.", "description": "Its note is older than the crown."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Bonding Honey"},
                    {"id": "beekeeper-crown-of-the-swarming-year", "name": "Crown of the Swarming Year", "type": "Crown", "tags": ["apiculture", "mobility", "hope"], "effect": "Once per long rest, spend 2 Hope to dissolve into bees until your next action. Fly to a visible point within Far range through gaps wide enough for a bee. You cannot act until you reform.", "description": "No jeweler remembers setting all those eyes."},
                    {"id": "beekeeper-six-sided-hospitaller", "name": "Six-Sided Hospitaller", "type": "Reliquary", "tags": ["apiculture", "rescue", "stress"], "effect": "Once per long rest, when an ally within Very Close marks their final HP, mark 2 Stress to seal them in comb. Suspend their death move until your next action. If an ally clears their HP first they need no death move.", "description": "Air holes spell out the patient's name."},
                    {"id": "beekeeper-honey-tithe-bell", "name": "Honey Tithe Bell", "type": "Bell", "tags": ["apiculture", "risk", "support"], "effect": "Once per long rest, offer up to three of your Hope at a rest. Divide that many sealed cells among other crawlers. Before their next rest each may crush one to gain 1 Hope. Unused cells sour.", "description": "The crown keeps the sticky change."},
                    {"id": "beekeeper-apiarist-s-empty-sleeve", "name": "Apiarist's Empty Sleeve", "type": "Mantle", "tags": ["apiculture", "utility", "hope"], "effect": "Once per long rest, spend 1 Hope to send a swarm to lift one unattended object up to your weight within Far range. It carries the object back over one minute. Smoke scatters it and drops the load.", "description": "The uniform includes a thousand little porters."},
                    {"id": "beekeeper-great-brood-gate", "name": "Great Brood Gate", "type": "Hive frame", "tags": ["apiculture", "defense", "terrain"], "effect": "Once per long rest, plant the frame across a Close-wide opening. For one minute a wall of comb blocks passage. Each of its three sections breaks after one damaging hit, opening a person-wide gap.", "description": "The bees build the hinges last."}
                ]
            ]
        },
        {
            "id": "miller",
            "name": "Miller Crate",
            "summary": "Millstones, disputed measures and the stream that turns the wheel",
            "color": "#cbb381",
            "pools": [
                [
                    {"id": "miller-tattletale-sieve", "name": "Tattletale Sieve", "type": "Sieve", "tags": ["grist", "detection", "supply"], "effect": "Once per scene, sift a handful of flour or meal. Poisonous grains stay in the mesh and turn red. This tests only the sample.", "description": "It caught its maker cutting rye with sawdust."},
                    {"id": "miller-dustprint-sack", "name": "Dustprint Sack", "type": "Consumable", "tags": ["grist", "tracking", "scouting"], "effect": "Shake the sack over a Very Close patch of floor. For ten minutes new tracks there glow faintly, including those of invisible walkers. Single use.", "description": "One muddy boot can spoil a spotless alibi."},
                    {"id": "miller-honest-peck", "name": "Honest Peck", "type": "Measure", "tags": ["grist", "trade", "social"], "effect": "Once per scene, fill the measure with loose goods. Name a weight. Its handle knocks once if the contents weigh less and twice otherwise.", "description": "No merchant invites it back."},
                    {"id": "miller-millmouse-wedge", "name": "Millmouse Wedge", "type": "Wedge", "tags": ["grist", "utility", "stealth"], "effect": "Once per scene, set the wedge in a squeaking hinge. The next time it swings within a minute, the wedge swallows the sound and falls free.", "description": "It thrives on little squeaks."},
                    {"id": "miller-dustman-s-kerchief", "name": "Dustman's Kerchief", "type": "Scarf", "tags": ["grist", "defense", "travel"], "effect": "Once per scene, tie the scarf before entering airborne dust. For one minute you can breathe and speak in it normally.", "description": "White when clean, whiter when dirty."},
                    {"id": "miller-tollgrain", "name": "Tollgrain", "type": "Consumable", "tags": ["grist", "communication", "signal"], "effect": "Crack one kernel and hand its twin to an ally. For one hour the twin pops when you whistle within Far range. Single use.", "description": "The smallest fee on the mill's books."},
                    {"id": "miller-flour-wife-s-spatula", "name": "Flour Wife's Spatula", "type": "Utensil", "tags": ["grist", "utility", "repair"], "effect": "Once per scene, slide the blade beneath a stuck sheet of paper, film, or thin crust. Lift it intact from a hand-sized patch of surface.", "description": "Even yesterday's dough lets go."},
                    {"id": "miller-sluice-boy-s-cork", "name": "Sluice Boy's Cork", "type": "Float", "tags": ["grist", "scouting", "water"], "effect": "Once per scene, drop the cork into moving water. For one minute its red tip remains visible to you through turbid water within Close range.", "description": "Its painted face always looks downstream."}
                ],
                [
                    {"id": "miller-backwater-paddle", "name": "Backwater Paddle", "type": "Paddle", "tags": ["grist", "mobility", "water"], "effect": "Once per scene, dip the paddle in a current. For your next move an unladen rowboat you occupy drifts upstream as fast as the flow.", "description": "This apprentice installed the wheel backward."},
                    {"id": "miller-mealworm-almanac", "name": "Mealworm Almanac", "type": "Jar", "tags": ["grist", "scouting", "supply"], "effect": "Once per short rest, offer its worms a bite of stored food. After a minute their trails show how many days it will keep under present conditions.", "description": "The reviews are eaten after reading."},
                    {"id": "miller-pair-of-quern-cuffs", "name": "Pair of Quern Cuffs", "type": "Bracers", "tags": ["grist", "support", "repair"], "effect": "Once per short rest, spin your wrists against a blunt metal edge for one minute. Its wielder gains advantage on their next roll to cut a mundane obstacle this scene.", "description": "The stones bicker over the finer finish."},
                    {"id": "miller-white-apron-dividend", "name": "White Apron Dividend", "type": "Apron", "tags": ["grist", "hope", "support"], "effect": "Once per short rest, when you divide a full ration between two hungry strangers, shake out the apron. One of the two gains 1 Hope, your choice.", "description": "The flour handprint belongs to the patron."},
                    {"id": "miller-gristworm-funnel", "name": "Gristworm Funnel", "type": "Tool", "tags": ["grist", "utility", "transport"], "effect": "Once per scene, pour a sack of loose material through the funnel. Its contents travel along an unbroken rope up to Close range and spill at the far end.", "description": "Not a kernel goes astray."},
                    {"id": "miller-siege-biscuit", "name": "Siege Biscuit", "type": "Consumable", "tags": ["grist", "defense", "terrain"], "effect": "Soak the biscuit and press it into a gap no wider than a shield. It hardens for one scene and blocks the opening until struck by a weapon. Single use.", "description": "The miller recommends it as masonry."},
                    {"id": "miller-sacklifter-s-knot", "name": "Sacklifter's Knot", "type": "Cord", "tags": ["grist", "rescue", "mobility"], "effect": "Once per scene, tie the cord to a willing ally's belt. Your next turn of a crank or wheel within Very Close raises them one body length and holds until released.", "description": "Sold as a sack elevator. Crawlers qualify."},
                    {"id": "miller-floodmark-peg", "name": "Floodmark Peg", "type": "Peg", "tags": ["grist", "detection", "water"], "effect": "Once per short rest, drive the peg into a stream bank. For an hour it whistles if water upstream begins to rise, giving those at the peg one action before the surge.", "description": "The miller's daughter carved this after the flood."}
                ],
                [
                    {"id": "miller-bran-double", "name": "Bran Double", "type": "Consumable", "tags": ["grist", "decoy", "stealth"], "effect": "Pour this sack into your clothes on the ground. A walking bran dummy follows a straight route up to Far range for a minute. A touch spills it. Single use.", "description": "It always walks like a miller with a bad knee."},
                    {"id": "miller-stone-dresser-s-pick", "name": "Stone-Dresser's Pick", "type": "Pick", "tags": ["grist", "control", "utility"], "effect": "Once per short rest, score a Close-length line on a stone slope. For the scene loose stones rolling across it stop there until lifted.", "description": "The teeth know where grinding ought to stop."},
                    {"id": "miller-tollhouse-halfpenny", "name": "Tollhouse Halfpenny", "type": "Coin", "tags": ["grist", "risk", "hope"], "effect": "Once per short rest, before making a Strength roll to shift a heavy obstacle, spend 1 Hope and flip the coin. Heads grants advantage. Tails shifts the obstacle one pace even on failure, then you mark 1 Stress.", "description": "The river accepts both faces."},
                    {"id": "miller-gristwheel-buckler", "name": "Gristwheel Buckler", "type": "Shield", "tags": ["grist", "defense", "mobility"], "effect": "Once per short rest, when a melee blow causes you to mark HP, turn the rim. Move its attacker around you to another empty point at Melee range, keeping your footing.", "description": "Nobody expects a millstone to pivot."},
                    {"id": "miller-flour-moon", "name": "Flour Moon", "type": "Consumable", "tags": ["grist", "detection", "terrain"], "effect": "Burst the ball within Close range. For the scene hovering or flying creatures in a Close-wide column leave a visible flour outline until they exit. Single use.", "description": "Bats wear it badly."},
                    {"id": "miller-hopper-of-fair-shares", "name": "Hopper of Fair Shares", "type": "Hopper", "tags": ["grist", "supply", "support"], "effect": "Once per short rest, pour one ration into the hopper during a rest. It yields three nourishing portions. They spoil after the rest and cannot feed the hopper.", "description": "The measuring scoop has three handles."},
                    {"id": "miller-reeve-s-seized-axle", "name": "Reeve's Seized Axle", "type": "Axle pin", "tags": ["grist", "control", "stress"], "effect": "Once per short rest, mark 1 Stress and tap one moving wheel within Melee range. It locks in place until your next action or until its driver abandons the vehicle.", "description": "A tax notice hangs from the pin."},
                    {"id": "miller-millpool-skimmer", "name": "Millpool Skimmer", "type": "Boots", "tags": ["grist", "mobility", "water"], "effect": "Once per short rest, after descending a slope on foot, ride your momentum across water up to Close range on your next move. Stop early and you sink normally.", "description": "Their soles bear the millpond's green scum."}
                ],
                [
                    {"id": "miller-millstone-of-second-grinding", "name": "Millstone of Second Grinding", "type": "Quern", "tags": ["grist", "recovery", "utility"], "effect": "Once per long rest, grind the remains of one nonmagical shattered object for ten minutes. The flour settles into the intact original, up to cart size, provided all its pieces were present.", "description": "The bran remembers the loaf."},
                    {"id": "miller-wheel-of-borrowed-current", "name": "Wheel of Borrowed Current", "type": "Wheel", "tags": ["grist", "terrain", "rescue"], "effect": "Once per long rest, plant the wheel in running water and spend 2 Hope. A Close-length stretch goes still for ten minutes, allowing swimmers and loose cargo to be retrieved.", "description": "The downstream wheel sends a furious invoice."},
                    {"id": "miller-dust-devil-s-toll-sack", "name": "Dust Devil's Toll Sack", "type": "Sack", "tags": ["grist", "control", "risk"], "effect": "Once per long rest, empty the sack within Close range. For one round a mill of wind traps up to three nearby human-sized foes inside a Very Close circle. You must stay in place or the wind releases them.", "description": "It grinds escape plans exceedingly fine."},
                    {"id": "miller-gleaner-s-last-kernel", "name": "Gleaner's Last Kernel", "type": "Consumable", "tags": ["grist", "support", "hope"], "effect": "Plant the kernel at a rest and name up to four present crawlers with zero Hope. Each harvests one ear and gains 1 Hope before the rest ends. Single use.", "description": "The poor have first claim on fallen grain."},
                    {"id": "miller-the-walking-windmill", "name": "The Walking Windmill", "type": "Model", "tags": ["grist", "transport", "mobility"], "effect": "Once per long rest, unfold the model on open ground. For an hour it walks at your pace carrying up to six willing passengers or an equivalent load. It kneels while the sails are covered.", "description": "Four great timbers step lightly over the cabbages."},
                    {"id": "miller-stone-of-the-closed-mill", "name": "Stone of the Closed Mill", "type": "Millstone", "tags": ["grist", "defense", "stress"], "effect": "Once per long rest, when a visible collapsing ceiling threatens your group, mark 2 Stress and set the stone down. It supports a Close-wide pocket overhead for one minute, then cracks and releases the load.", "description": "Its last customer always gets a minute's grace."}
                ]
            ]
        },
        {
            "id": "scribe",
            "name": "Scribe Crate",
            "summary": "Palimpsests, marginal witnesses and the dangerous privilege of revision",
            "color": "#c8b6ef",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Blackwing Quill"},
                    {"id": "scribe-sand-of-hasty-minutes", "name": "Sand of Hasty Minutes", "type": "Consumable", "tags": ["penmanship", "communication", "utility"], "effect": "Dust one page of fresh ink. It dries at once and shows which line was written last until you brush the sand off. Single use.", "description": "It comes from an impatient hourglass."},
                    {"id": "scribe-margin-cricket", "name": "Margin Cricket", "type": "Charm", "tags": ["penmanship", "detection", "research"], "effect": "Once per scene, set the cricket on one page and name a word you can spell. It hops to the first occurrence, if any.", "description": "Its shoes leave apostrophes."},
                    {"id": "scribe-waxed-copyboard", "name": "Waxed Copyboard", "type": "Board", "tags": ["penmanship", "navigation", "utility"], "effect": "Once per scene, press the board against a hand-sized relief for a breath. Its surface holds the reversed impression until wiped.", "description": "Maps of keyholes sell particularly well."},
                    {"id": "scribe-sleeve-of-clean-hands", "name": "Sleeve of Clean Hands", "type": "Sleeve", "tags": ["penmanship", "stealth", "utility"], "effect": "Once per scene, wipe fresh ink from your hands. The sleeve holds the stains in their original shapes until sunset, leaving your hands clean.", "description": "A fair copy begins at the elbow."},
                    {"id": "scribe-errant-bookmark", "name": "Errant Bookmark", "type": "Ribbon", "tags": ["penmanship", "research", "tracking"], "effect": "Once per scene, close a book on the ribbon and hand the book away. For an hour you feel a tug when someone opens the marked page.", "description": "The tassel twitches at spoilers."},
                    {"id": "scribe-torn-folio-twins", "name": "Torn Folio Twins", "type": "Consumable", "tags": ["penmanship", "communication", "support"], "effect": "Give half this sheet to a willing creature. Within an hour each half can carry one written word to its twin within Far range before both crumble. Single use.", "description": "Space is dear in the margins."},
                    {"id": "scribe-greaseproof-rubric", "name": "Greaseproof Rubric", "type": "Inkpot", "tags": ["penmanship", "navigation", "water"], "effect": "Once per scene, paint one arrow on a wet surface. It stays legible under running water for one hour, then washes away.", "description": "Fish sometimes follow the instructions."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Replication Parchment"},
                    {"id": "scribe-glossator-s-monocle", "name": "Glossator's Monocle", "type": "Lens", "tags": ["penmanship", "research", "language"], "effect": "Once per short rest, examine a page for one minute. See the order in which corrections were made, even beneath scraping or ink, if any original strokes survive.", "description": "Its rim carries seventeen corrections to the word brass."},
                    {"id": "scribe-folio-flyleaf", "name": "Folio Flyleaf", "type": "Page", "tags": ["penmanship", "scouting", "mobility"], "effect": "Once per scene, fold the leaf into a bird and point down a visible passage. It flies to Close range and returns, folding a corner for each open doorway it passed.", "description": "It counts closets."},
                    {"id": "scribe-indenture-thread", "name": "Indenture Thread", "type": "Cord", "tags": ["penmanship", "social", "detection"], "effect": "Once per short rest, stitch two copies of a written agreement together for a minute. Once separated, both stitches darken if the texts ever differ before dawn.", "description": "A favorite of guild widows."},
                    {"id": "scribe-penknife-of-polite-omission", "name": "Penknife of Polite Omission", "type": "Knife", "tags": ["penmanship", "stealth", "utility"], "effect": "Once per scene, lift one word from a mundane page onto the blade. It leaves a blank for ten minutes or until you return the word by touch.", "description": "The blade has swallowed some remarkable insults."},
                    {"id": "scribe-copyist-s-crutch", "name": "Copyist's Crutch", "type": "Pen rest", "tags": ["penmanship", "stress", "support"], "effect": "Once per short rest, while a willing ally recounts a distressing event for a minute, copy their words. They may clear 1 Stress by signing the account and letting you keep it.", "description": "Its two legs resemble weary quotation marks."},
                    {"id": "scribe-paper-bailiff", "name": "Paper Bailiff", "type": "Consumable", "tags": ["penmanship", "tracking", "detection"], "effect": "Wrap the strip around a closed container. Until dawn it records the time of its first opening and the first sentence spoken nearby afterward. Single use.", "description": "It serves a very narrow warrant."},
                    {"id": "scribe-index-glove", "name": "Index Glove", "type": "Glove", "tags": ["penmanship", "scouting", "research"], "effect": "Once per scene, touch a shelf of books and name a visible title fragment. Your finger points to the first matching spine within Very Close range, even in darkness.", "description": "The little finger files complaints."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Phial of Deep Ink"},
                    {"catalog": "adventurerItem", "ref": "Dagginae's Obsidian Slate"},
                    {"id": "scribe-catchword-ladder", "name": "Catchword Ladder", "type": "Bookmark", "tags": ["penmanship", "mobility", "hope"], "effect": "Once per short rest, write a word on two surfaces within Close range and spend 1 Hope. A taut strip of parchment bridges them for one minute and supports one climber at a time.", "description": "Its first rung says continued."},
                    {"id": "scribe-footnote-vial", "name": "Footnote Vial", "type": "Vial", "tags": ["penmanship", "communication", "social"], "effect": "Once per short rest, hold the open vial during one willing speaker's sentence. Before dawn a reader can pour that sentence into the margin of any page, in the speaker's hand.", "description": "Cork firmly after quotation."},
                    {"id": "scribe-the-unpaid-illuminator", "name": "The Unpaid Illuminator", "type": "Brush", "tags": ["penmanship", "scouting", "stress"], "effect": "Once per short rest, mark 1 Stress and paint a doorway you can see. For one minute figures passing the real threshold also cross your drawing, even if you look away.", "description": "The paint charges by the portrait."},
                    {"id": "scribe-writ-of-safe-handling", "name": "Writ of Safe Handling", "type": "Consumable", "tags": ["penmanship", "defense", "rescue"], "effect": "Wrap the writ around a fragile object up to chest size. The next fall it suffers before dawn breaks the paper and leaves the object intact. Single use.", "description": "No provision covers the courier."},
                    {"id": "scribe-borrower-s-red-pencil", "name": "Borrower's Red Pencil", "type": "Stylus", "tags": ["penmanship", "risk", "support"], "effect": "Once per short rest, before an ally within Close rolls to recall a piece of lore, lend them one Experience of yours for that roll at its usual Hope cost. If it fails you both mark 1 Stress.", "description": "The library fines both signatories."},
                    {"id": "scribe-blind-copy-ledger", "name": "Blind Copy Ledger", "type": "Book", "tags": ["penmanship", "communication", "stealth"], "effect": "Once per short rest, touch an open page to a closed mundane letter for one minute. The ledger shows its contents until closed, leaving the seal intact.", "description": "The binding politely averts its eyes."}
                ],
                [
                    {"id": "scribe-colophon-of-the-last-word", "name": "Colophon of the Last Word", "type": "Seal", "tags": ["penmanship", "control", "hope"], "effect": "Once per long rest, spend 2 Hope and stamp a mundane door closed. For one scene only a creature that speaks your chosen word can open it. Breaking the door still works.", "description": "The printer sets the password backward."},
                    {"id": "scribe-clerk-of-the-lost-leaf", "name": "Clerk of the Lost Leaf", "type": "Quill", "tags": ["penmanship", "research", "recovery"], "effect": "Once per long rest, name a missing page from a book you hold. Over ten minutes the quill reproduces that page if it once belonged to this copy. Magical effects do not transfer.", "description": "The clerk charges one tear per footnote."},
                    {"id": "scribe-erratum-mantle", "name": "Erratum Mantle", "type": "Cloak", "tags": ["penmanship", "defense", "risk"], "effect": "Once per long rest, when a hit would mark multiple HP on you, mark only 1 now. Write the remainder on the hem. At scene end mark the deferred HP unless another willing crawler touches the hem and shares them with you as agreed.", "description": "The bill survives laundering."},
                    {"id": "scribe-treaty-of-the-open-margin", "name": "Treaty of the Open Margin", "type": "Consumable", "tags": ["penmanship", "social", "support"], "effect": "Have up to six willing creatures sign a blank sheet. For one hour they understand one another's speech while each holds a torn piece. Single use.", "description": "No one agrees who gets the gilt border."},
                    {"id": "scribe-palimpsest-tent", "name": "Palimpsest Tent", "type": "Pavilion", "tags": ["penmanship", "shelter", "stealth"], "effect": "Once per long rest, unroll the sheet against a wall. Up to four willing creatures may enter its illustration for ten minutes. The ink door remains visible and tearing the sheet ejects everyone safely.", "description": "Its painted benches leave ink on your trousers."},
                    {"id": "scribe-concordance-of-scattered-pages", "name": "Concordance of Scattered Pages", "type": "Book", "tags": ["penmanship", "rescue", "tracking"], "effect": "Once per long rest, give signed leaves to up to four allies. Until your next long rest each may tear their leaf once to show their immediate surroundings on your open book for one minute, anywhere on this floor.", "description": "Dog-eared pages show the way home."}
                ]
            ]
        },
        {
            "id": "bellfounder",
            "name": "Bellfounder Crate",
            "summary": "Bell metal, cracked voices and civic alarms that demand an answer",
            "color": "#d7aa85",
            "pools": [
                [
                    {"id": "bellfounder-casting-sand-slipper", "name": "Casting Sand Slipper", "type": "Footwear", "tags": ["campanology", "mobility", "terrain"], "effect": "Once per scene, stamp before stepping onto scree. For your next move the grit packs into firm moulds under your feet, then loosens behind you.", "description": "The heels bear a founder's stamp."},
                    {"id": "bellfounder-moulder-s-listening-spoon", "name": "Moulder's Listening Spoon", "type": "Tool", "tags": ["campanology", "detection", "repair"], "effect": "Once per scene, tap one metal vessel. The spoon rings twice if the vessel has a hidden crack, even beneath enamel.", "description": "Soup is a poor conductor of gossip."},
                    {"id": "bellfounder-clapper-sock", "name": "Clapper Sock", "type": "Sleeve", "tags": ["campanology", "stealth", "utility"], "effect": "Once per scene, slip the sock over a handbell or metal latch. Its next three impacts before the scene ends make no sound.", "description": "Knitted for a notoriously early sexton."},
                    {"id": "bellfounder-beeswax-bell-profile", "name": "Beeswax Bell Profile", "type": "Stencil", "tags": ["campanology", "research", "tracking"], "effect": "Once per scene, hold the stencil up when you hear a bell. It takes the outline of that bell until you warm it in your palm.", "description": "The foundry files missing bells by waistline."},
                    {"id": "bellfounder-bronze-tear", "name": "Bronze Tear", "type": "Consumable", "tags": ["campanology", "signal", "communication"], "effect": "Drop this tear on stone within Close range. It rings exactly when a delay of your choice expires, up to one minute later. Single use.", "description": "A bell too small for a rope."},
                    {"id": "bellfounder-founder-s-cooling-tongs", "name": "Founder’s Cooling Tongs", "type": "Tongs", "tags": ["campanology", "utility", "defense"], "effect": "Once per scene, grip a hand-sized hot object. For one minute the handles stay cool and the jaws hold it steady regardless of slipperiness.", "description": "Made after the guild's least popular relay race."},
                    {"id": "bellfounder-vesper-earplug", "name": "Vesper Earplug", "type": "Earplug", "tags": ["campanology", "defense", "sound"], "effect": "Once per scene, seat the plug and name one sound you can hear. For a minute that sound alone is inaudible to you. Its other effects still apply.", "description": "Best seller beneath the cathedral."},
                    {"id": "bellfounder-pitchfork-of-true-unison", "name": "Pitchfork of True Unison", "type": "Tuning fork", "tags": ["campanology", "detection", "social"], "effect": "Once per scene, strike the fork after hearing two bells. It hums if both notes came from the same physical bell.", "description": "A toll collector's favorite witness."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Gravewarden's Bell"},
                    {"catalog": "adventurerItem", "ref": "Traveler's Bell"},
                    {"id": "bellfounder-seam-bell", "name": "Seam Bell", "type": "Handbell", "tags": ["campanology", "detection", "scouting"], "effect": "Once per short rest, ring beside a wall. For one minute a hidden hollow within Very Close answers with a fainter note from its nearest point.", "description": "Masons hate a second opinion."},
                    {"id": "bellfounder-false-start-clapper", "name": "False Start Clapper", "type": "Charm", "tags": ["campanology", "decoy", "stealth"], "effect": "Once per scene, touch an unattended metal object and tap the clapper. Your next spoken word this minute rings from the object instead of your mouth while within Close.", "description": "The first rehearsal was a scandal."},
                    {"id": "bellfounder-belfry-lift-rope", "name": "Belfry Lift Rope", "type": "Rope", "tags": ["campanology", "rescue", "mobility"], "effect": "Once per scene, tie the rope to an overhead support. One willing creature hanging from it rises one body length each time you ring a bell, up to Close height this scene.", "description": "Even the smallest novice can toll it."},
                    {"id": "bellfounder-guild-ear-trumpet", "name": "Guild Ear Trumpet", "type": "Trumpet", "tags": ["campanology", "support", "communication"], "effect": "Once per short rest, two willing creatures touch the lip. For one scene both can exchange whispers through any continuous metal rail they are touching within Far range.", "description": "The guild insists the rail is private."},
                    {"id": "bellfounder-knell-crumb", "name": "Knell Crumb", "type": "Consumable", "tags": ["campanology", "control", "sound"], "effect": "Crush the crumb beside a vibrating object. For one minute it stops vibrating, silencing one bell or stilling one rattling mechanism. Single use.", "description": "Swept from the lip of a bell that refused a funeral."},
                    {"id": "bellfounder-half-share-handbell", "name": "Half-Share Handbell", "type": "Bell", "tags": ["campanology", "support", "stress"], "effect": "Once per short rest, when a willing ally within Very Close would mark 2 or more Stress at once, answer their voice with the bell. Move 1 of that Stress to yourself.", "description": "Its cracked handle fits two hands."}
                ],
                [
                    {"id": "bellfounder-nightwatch-bourdon", "name": "Nightwatch Bourdon", "type": "Bell", "tags": ["campanology", "detection", "defense"], "effect": "Once per short rest, hang it at camp and name a boundary up to Close across. Until dawn the first creature crossing from outside rings it in the sleepers' dreams and wakes them.", "description": "The neighbors sleep beautifully."},
                    {"id": "bellfounder-toll-of-reversal", "name": "Toll of Reversal", "type": "Clapper", "tags": ["campanology", "control", "terrain"], "effect": "Once per short rest, when a mundane gate within Close starts to move, strike the clapper. It travels the same distance the opposite way, stopping safely at an obstruction.", "description": "The portcullis owes one toll."},
                    {"id": "bellfounder-mourner-s-pocket-peal", "name": "Mourner's Pocket Peal", "type": "Consumable", "tags": ["campanology", "social", "hope"], "effect": "Break the bronze wafer and name a dead companion. Each of up to two willing listeners within Close who shares a memory gains 1 Hope. Single use.", "description": "The last note waits for a name."},
                    {"id": "bellfounder-crown-staple", "name": "Crown Staple", "type": "Brooch", "tags": ["campanology", "defense", "repair"], "effect": "Once per short rest, when an ally's shield or worn armor would break within Melee range, pin the staple across it. It remains usable for the scene, then breaks normally.", "description": "Cracked bells have held office longer than kings."},
                    {"id": "bellfounder-bellpit-apron", "name": "Bellpit Apron", "type": "Apron", "tags": ["campanology", "defense", "fire"], "effect": "Once per short rest, catch a splash of flame aimed at a creature within Melee. Reduce that creature's damage severity by one threshold and glow visibly until scene end.", "description": "A century of sparks freckles the leather."},
                    {"id": "bellfounder-tongueless-curfew", "name": "Tongueless Curfew", "type": "Bell", "tags": ["campanology", "stealth", "hope"], "effect": "Once per short rest, spend 1 Hope and invert the bell. For one minute no voice carries out of a Very Close circle around it. Voices inside hear each other normally.", "description": "The city council held its shortest debate underneath."},
                    {"id": "bellfounder-split-peal-mallet", "name": "Split Peal Mallet", "type": "Mallet", "tags": ["campanology", "signal", "scouting"], "effect": "Once per short rest, strike a stone floor. For one minute each disconnected moving section within Close answers at a different pitch, revealing loose tiles and hinged slabs.", "description": "The foundry's floor plays three notes too many."},
                    {"id": "bellfounder-sanctus-counterweight", "name": "Sanctus Counterweight", "type": "Weight", "tags": ["campanology", "rescue", "stress"], "effect": "Once per short rest, mark 1 Stress as an ally falls within Close. The weight plummets in their place for one heartbeat, leaving them hanging until their next action to seize a ledge or rope.", "description": "Its maker cast a prayer into the hook."}
                ],
                [
                    {"catalog": "adventurerConsumable", "ref": "Necroprancer's Bell"},
                    {"id": "bellfounder-nine-parishes-bell", "name": "Nine Parishes Bell", "type": "Bell", "tags": ["campanology", "communication", "hope"], "effect": "Once per long rest, spend 2 Hope and name up to nine willing people whose voices you know. Each on this floor hears your next sentence and may send a single word back.", "description": "Replies arrive in ascending pitch."},
                    {"id": "bellfounder-the-uncast-hour", "name": "The Uncast Hour", "type": "Mould", "tags": ["campanology", "control", "risk"], "effect": "Once per long rest, smash the mould as a mechanical trap within Close triggers. Hold its mechanism motionless for one minute while you keep both hands on it. Releasing it resumes the trigger.", "description": "The sand runs through your fingers very slowly."},
                    {"id": "bellfounder-carillon-of-refuge", "name": "Carillon of Refuge", "type": "Chimes", "tags": ["campanology", "defense", "support"], "effect": "Once per long rest, plant the chimes and choose three willing allies within Close. Each may ring one note to reduce a single incoming damage roll by 1d10 this scene. Each note sounds once.", "description": "It was tuned for hands that shake."},
                    {"id": "bellfounder-great-bell-warrant", "name": "Great Bell Warrant", "type": "Seal", "tags": ["campanology", "rescue", "mobility"], "effect": "Once per long rest, stamp the ground and ring a bell. Up to five willing creatures touching the stamp rise together on a bronze platform to Far height. It lasts one minute and lowers safely when dismissed.", "description": "The town levies a small tax on views."},
                    {"id": "bellfounder-bronze-foundling", "name": "Bronze Foundling", "type": "Figurine", "tags": ["campanology", "repair", "support"], "effect": "Once per long rest, place the figurine inside a broken mundane mechanism no larger than a wagon. For an hour it acts as one missing or broken moving part you describe, then crawls back out.", "description": "It asks for a name before going to work."}
                ]
            ]
        },
        {
            "id": "shepherd",
            "name": "Shepherd Crate",
            "summary": "Fold gates, stubborn strays and the bargains of lambing night",
            "color": "#afcb8f",
            "pools": [
                [
                    {"catalog": "adventurerItem", "ref": "Piper Whistle"},
                    {"catalog": "adventurerConsumable", "ref": "Yakamel Milk"},
                    {"id": "shepherd-burrpicker-s-mitt", "name": "Burrpicker's Mitt", "type": "Glove", "tags": ["flockkeeping", "support", "utility"], "effect": "Once per scene, brush a creature's coat or cloak for a minute. The mitt collects every burr, thorn and loose object caught in it without scratching the wearer.", "description": "Its inventor kept finding lost buttons in his ewes."},
                    {"id": "shepherd-crook-of-one-more-inch", "name": "Crook of One More Inch", "type": "Crook", "tags": ["flockkeeping", "rescue", "utility"], "effect": "Once per scene, hook a loose object just beyond arm's reach. The crook stretches one body length for the pull, then shrinks again.", "description": "It never stretches for an apple on a tree."},
                    {"id": "shepherd-fold-chalk", "name": "Fold Chalk", "type": "Consumable", "tags": ["flockkeeping", "tracking", "detection"], "effect": "Draw a line across a gap up to Very Close wide. Until dawn the chalk shows one hoof for each four-legged creature that crossed, up to twelve. Single use.", "description": "The thirteenth sheep is why shepherds still count."},
                    {"id": "shepherd-hurdle-hinge", "name": "Hurdle Hinge", "type": "Hinge", "tags": ["flockkeeping", "repair", "defense"], "effect": "Once per scene, press two loose planks or poles together. The hinge binds them into a swinging gate for one scene. A hard shove can still topple an unanchored post.", "description": "No nails survive lambing season."},
                    {"id": "shepherd-lamb-s-wool-lantern-hood", "name": "Lamb's Wool Lantern Hood", "type": "Hood", "tags": ["flockkeeping", "stealth", "light"], "effect": "Once per scene, draw the hood over a lamp. For ten minutes only creatures at Very Close range see its light, enough to work by.", "description": "It smells faintly of rain even indoors."},
                    {"id": "shepherd-shearer-s-mercy", "name": "Shearer's Mercy", "type": "Shears", "tags": ["flockkeeping", "rescue", "utility"], "effect": "Once per scene, slide the closed tips under a tangled cord or matted hair touching skin. The next snip cuts it without nicking the creature underneath.", "description": "Every lamb gets its ears back."}
                ],
                [
                    {"id": "shepherd-collie-shadow", "name": "Collie Shadow", "type": "Charm", "tags": ["flockkeeping", "support", "control"], "effect": "Once per scene, point across a visible path. A shadow dog silently turns one unmounted mundane herd animal within Close away from the path and then vanishes.", "description": "Its tail wags against the sun."},
                    {"id": "shepherd-saltlick-treaty", "name": "Saltlick Treaty", "type": "Consumable", "tags": ["flockkeeping", "social", "support"], "effect": "Split the salt between two ordinary grazing beasts. For an hour they tolerate one another in harness unless attacked. Single use.", "description": "A border dispute settled in three licks."},
                    {"id": "shepherd-bellwether-s-red-tuft", "name": "Bellwether’s Red Tuft", "type": "Brooch", "tags": ["flockkeeping", "navigation", "rescue"], "effect": "Once per short rest, give the tuft to a willing leader. Up to three allies who touch it can follow that leader's exact footprints within Close through fog for the scene.", "description": "Only the lost can see its color."},
                    {"id": "shepherd-ewe-s-vigil-shawl", "name": "Ewe's Vigil Shawl", "type": "Shawl", "tags": ["flockkeeping", "recovery", "support"], "effect": "Once per short rest, wrap a shivering willing creature in the shawl and tend them for ten minutes. They clear 1 Stress and stop shivering from cold.", "description": "One corner is perpetually chewed."},
                    {"id": "shepherd-sheepfold-pocket-gate", "name": "Sheepfold Pocket Gate", "type": "Gate latch", "tags": ["flockkeeping", "control", "terrain"], "effect": "Once per scene, fasten the latch between two posts within a stride of each other. Ordinary beasts see a solid hurdle between them for the scene. Creatures can step through freely.", "description": "Most fences are an agreement."},
                    {"id": "shepherd-drover-s-red-raddle", "name": "Drover's Red Raddle", "type": "Consumable", "tags": ["flockkeeping", "tracking", "scouting"], "effect": "Rub the paste on a creature's back. Until dawn anything brushing against it picks up a visible red mark for an hour. Single use.", "description": "The flock leaves a receipt at every stile."},
                    {"id": "shepherd-pasture-exchange-bell", "name": "Pasture Exchange Bell", "type": "Bell", "tags": ["flockkeeping", "mobility", "support"], "effect": "Once per short rest, ring it as two willing creatures within Close pass each other. They can transfer a carried load up to the lighter one's carrying capacity without slowing or dropping it.", "description": "It rings once for each unpaid porter."},
                    {"id": "shepherd-lanolin-heel-tin", "name": "Lanolin Heel Tin", "type": "Consumable", "tags": ["flockkeeping", "travel", "defense"], "effect": "Grease one traveler's heels before a march. Until their next rest they ignore the first Stress they would mark specifically from prolonged walking. Single use.", "description": "An entire day's road fits in one tin."}
                ],
                [
                    {"catalog": "adventurerItem", "ref": "Wildrider's Saddle"},
                    {"id": "shepherd-wolf-at-the-fold-buckle", "name": "Wolf-at-the-Fold Buckle", "type": "Buckle", "tags": ["flockkeeping", "detection", "defense"], "effect": "Once per short rest, fasten the buckle to a fold or tent flap. For one watch it growls when a creature crosses carrying fresh blood other than its own.", "description": "Veterinarians learn the password quickly."},
                    {"id": "shepherd-stray-s-return-knot", "name": "Stray's Return Knot", "type": "Cord", "tags": ["flockkeeping", "rescue", "hope"], "effect": "Once per short rest, tie the cord between two willing creatures and spend 1 Hope. For the scene either can tug their cut end to tell the other their direction while within Far range.", "description": "Both ends think they are home."},
                    {"id": "shepherd-crook-of-the-second-bank", "name": "Crook of the Second Bank", "type": "Crook", "tags": ["flockkeeping", "rescue", "mobility"], "effect": "Once per short rest, when a willing ally attempts a jump within Close and falls short, hook their shadow. Pull them to a safe edge within Very Close of their landing point.", "description": "The hook dips below the waterline of a shadow."},
                    {"id": "shepherd-pasture-under-glass", "name": "Pasture Under Glass", "type": "Bottle", "tags": ["flockkeeping", "supply", "shelter"], "effect": "Once per short rest, uncork this bottle over bare ground. A Very Close patch of grass grows for an hour, enough to feed four grazing animals for a day.", "description": "The tiny stile unfolds last."},
                    {"id": "shepherd-lambing-night-pouch", "name": "Lambing Night Pouch", "type": "Pouch", "tags": ["flockkeeping", "support", "recovery"], "effect": "Once per short rest, when a nearby companion animal marks HP, press warm wool from the pouch against it at Melee range and mark 1 Stress. It clears 1 HP.", "description": "The oldest shepherd gets the coldest watch."},
                    {"id": "shepherd-foldrunner-s-fleece", "name": "Foldrunner's Fleece", "type": "Cloak", "tags": ["flockkeeping", "defense", "mobility"], "effect": "Once per short rest, when an enemy grabs you, shed the outer fleece. End that grab and step to Very Close range, leaving an armful of wool behind.", "description": "The label recommends a loose fit."},
                    {"id": "shepherd-drove-road-token", "name": "Drove Road Token", "type": "Token", "tags": ["flockkeeping", "terrain", "travel"], "effect": "Once per short rest, press the token into a stile and name a destination visible within Far range. For ten minutes a sheep track marks the gentlest walkable route to it, if one exists.", "description": "The trail avoids thistles with professional disdain."}
                ],
                [
                    {"id": "shepherd-moonfold-pennant", "name": "Moonfold Pennant", "type": "Banner", "tags": ["flockkeeping", "shelter", "defense"], "effect": "Once per long rest, drive the pennant into the earth and spend 2 Hope. For one scene up to six willing creatures resting within Very Close range are hidden by an illusory flock; attacking or leaving reveals that creature.", "description": "The stars all face the gate."},
                    {"id": "shepherd-shepherd-s-last-count", "name": "Shepherd's Last Count", "type": "Tally stick", "tags": ["flockkeeping", "rescue", "tracking"], "effect": "Once per long rest, cut a notch for each of up to six willing travelers at dawn. Before the next dawn, snap the tally to learn each traveler's direction and whether they can move unassisted on this floor.", "description": "The smallest notch is for the dog."},
                    {"id": "shepherd-wool-bridge-of-high-summer", "name": "Wool Bridge of High Summer", "type": "Fleece", "tags": ["flockkeeping", "mobility", "terrain"], "effect": "Once per long rest, unroll the fleece across a visible gap up to Far range. For ten minutes a soft bridge carries one creature at a time. Anyone halfway across as it expires floats to the nearer bank.", "description": "The sheep demand the first crossing."},
                    {"id": "shepherd-ram-of-the-crooked-horn", "name": "Ram of the Crooked Horn", "type": "Horn", "tags": ["flockkeeping", "control", "hope"], "effect": "Once per long rest, spend 1 Hope and name a visible obstruction within Close. A spectral ram charges once, breaking a mundane door or shoving a human-sized blocker to Very Close range. It leaves other creatures untouched.", "description": "It spent its entire life training on the same gate."},
                    {"id": "shepherd-the-night-dog-s-collar", "name": "The Night Dog's Collar", "type": "Collar", "tags": ["flockkeeping", "defense", "rescue"], "effect": "Once per long rest, place it beside a sleeping willing creature. Before their next rest a spectral collie intercepts the first attack that would hit them while asleep. They wake unharmed and the dog vanishes.", "description": "It sleeps with one ear outside the world."},
                    {"id": "shepherd-flockmaster-s-rain-cape", "name": "Flockmaster's Rain Cape", "type": "Cape", "tags": ["flockkeeping", "support", "stress"], "effect": "Once per long rest, when a hazard forces allies within Close to scatter, mark 2 Stress and raise the cape. Up to four willing allies may move to you immediately along safe paths up to Close range before the hazard resolves.", "description": "Even wolves look round when it snaps."}
                ]
            ]
        },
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
            "id": "cooper",
            "name": "Cooper Crate",
            "summary": "The cellar guild pays by the barrel. Even its rescue boats have taps.",
            "color": "#c99961",
            "pools": [
                [
                    {"id": "cooper-widow-s-ullage-reed", "name": "Widow's Ullage Reed", "type": "Enchanted tool", "tags": ["cooperage", "measurement"], "effect": "Dip the reed through a bung. Its dry tip whistles the number of mugs missing from the cask. Once per scene.", "description": "The reed knows the cellarer’s pour better than his abbot does."},
                    {"id": "cooper-red-seam-beetle", "name": "Red Seam Beetle", "type": "Enchanted tool", "tags": ["cooperage", "repair"], "effect": "Set the wooden beetle on a leaking barrel. It crawls to the lowest leak and plugs it with its belly for an hour. Once per scene.", "description": "The beetle has a cooper’s guild mark branded under each wooden wing."},
                    {"id": "cooper-headman-s-knocker", "name": "Headman's Knocker", "type": "Enchanted tool", "tags": ["cooperage", "detection"], "effect": "Rap a closed cask. The head answers once for liquid, twice for solids and three times for a mixture. Once per scene.", "description": "The third knock always sounds a little wet."},
                    {"id": "cooper-crooked-cellar-wedge", "name": "Crooked Cellar Wedge", "type": "Enchanted tool", "tags": ["cooperage", "control"], "effect": "Kick the wedge beneath a rolling barrel in reach. It stops upright without spilling. Once per scene.", "description": "Innkeepers wear it on a string for the annual downhill race."},
                    {"id": "cooper-cellarhand-s-thumb", "name": "Cellarhand's Thumb", "type": "Enchanted tool", "tags": ["cooperage", "utility"], "effect": "Press the oak thumb to an open bunghole. Liquid stops flowing through that opening until you lift your thumb. Once per scene.", "description": "Carved by an apprentice who wanted both his real thumbs free."},
                    {"id": "cooper-penny-firkin", "name": "Penny Firkin", "type": "Enchanted tool", "tags": ["cooperage", "sampling"], "effect": "Dip the tiny barrel in a drink. Its staves keep one mouthful tasting exactly as it did when drawn until dawn, including any spoilage. Once per scene.", "description": "The vintner’s guild calls one mouthful an adequate defense sample."},
                    {"id": "cooper-mute-hoop-hammer", "name": "Mute Hoop Hammer", "type": "Enchanted tool", "tags": ["cooperage", "stealth"], "effect": "Strike a barrel hoop with the felt-faced hammer. For a minute your coopering work on that cask makes no noise beyond arm's reach. Once per scene.", "description": "Only the hammerer hears the tap, through their teeth."},
                    {"id": "cooper-stavewife-s-apron", "name": "Stavewife's Apron", "type": "Enchanted tool", "tags": ["cooperage", "handling"], "effect": "Gather loose barrel staves in the apron. For an hour they cling in their original order, even if you turn it upside down. Once per scene.", "description": "There’s a pocket for the stave that always goes missing."}
                ],
                [
                    {"id": "cooper-guest-tap", "name": "Guest Tap", "type": "Enchanted tool", "tags": ["cooperage", "support"], "effect": "Fit this two-mouthed tap to a cask. For a scene every pour fills two cups equally, even when a guest tries to tip the scales. Once per scene.", "description": "One mouth wears a crown. The other wears a begging bowl."},
                    {"id": "cooper-ferry-firkin", "name": "Ferry Firkin", "type": "Enchanted tool", "tags": ["cooperage", "mobility"], "effect": "Roll the empty firkin onto still water. For ten minutes it follows its tap nose and ferries one pack to a visible bank within Close range. Once per scene.", "description": "Its nose points up when the little boat is thirsty."},
                    {"id": "cooper-taster-s-thief", "name": "Taster's Thief", "type": "Enchanted tool", "tags": ["cooperage", "investigation"], "effect": "Lower the hollow thief into a cask. Its three chambers draw separate samples from the top, middle and bottom without mixing them. Once per scene.", "description": "Three sips have overturned more trials than three judges."},
                    {"id": "cooper-oak-lung", "name": "Oak Lung", "type": "Enchanted tool", "tags": ["cooperage", "rescue"], "effect": "Pull the bung underwater. For one minute the sealed barrel feeds its trapped air through the bung to one creature holding it between their teeth. Once per scene.", "description": "The first breath tastes like whatever the barrel held last."},
                    {"id": "cooper-rattlehoop", "name": "Rattlehoop", "type": "Enchanted tool", "tags": ["cooperage", "signal"], "effect": "Clasp the hoop around a barrel. Until dawn its loose rivet taps your wrist whenever someone rolls that barrel within Far range. Once per scene.", "description": "The rivet moves in its sleep."},
                    {"id": "cooper-coop-dog", "name": "Coop Dog", "type": "Enchanted tool", "tags": ["cooperage", "tracking"], "effect": "Give the carved dog a splinter from a cask. For one minute it noses toward the rest of that cask while within Close range. Once per scene.", "description": "The maker insists the dog is half bloodhound, half brandy oak."},
                    {"id": "cooper-barrelback-brace", "name": "Barrelback Brace", "type": "Enchanted tool", "tags": ["cooperage", "defense"], "effect": "When a loose load would crush you against a cask, brace the hoop. The cask collapses around you and reduces that hit's damage by one severity. Once per scene.", "description": "Customers leave their oldest bruises on the inside of the hoop."},
                    {"id": "cooper-innkeeper-s-racking-cane", "name": "Innkeeper's Racking Cane", "type": "Enchanted tool", "tags": ["cooperage", "utility"], "effect": "Link two open casks within Close range with this reed. For one minute their contents flow uphill from the first to the second at a bucket per breath. Once per scene.", "description": "The cane has neither patience nor respect for hills."}
                ],
                [
                    {"id": "cooper-empty-tun-parade", "name": "Empty Tun Parade", "type": "Wondrous item", "tags": ["cooperage", "distraction"], "effect": "Beat the painted tun. Up to three empty barrels within Close roll in single file after you for a minute, rattling like a marching patrol. Once per short rest.", "description": "First prize at the cellar races was a barrel with brakes."},
                    {"id": "cooper-moonload-sling", "name": "Moonload Sling", "type": "Wondrous item", "tags": ["cooperage", "transport", "stress"], "effect": "Mark 1 Stress and sling one full cask. Until scene end it weighs as much as its empty shell while you carry it with both hands. Once per short rest.", "description": "The embroidered giant on the strap never breaks a sweat."},
                    {"id": "cooper-split-head-charter", "name": "Split Head Charter", "type": "Wondrous item", "tags": ["cooperage", "access"], "effect": "Trace a door on a cask head. For one minute it swings open on wooden hinges, then reseals with the original nails still in place. Once per short rest.", "description": "The iron hinges are painted on the inside."},
                    {"id": "cooper-reserve-of-courage", "name": "Reserve of Courage", "type": "Wondrous item", "tags": ["cooperage", "support", "hope", "stress"], "effect": "Spend 1 Hope and toast a willing ally with the last drink from a shared cask. They clear 2 Stress if they take the empty cask to safety this scene. Once per short rest.", "description": "Even a coward can carry the empties home."},
                    {"id": "cooper-broached-promise", "name": "Broached Promise", "type": "Wondrous item", "tags": ["cooperage", "ward"], "effect": "Speak a password into a filled cask and bung it. Until dawn any drink drawn without the password tastes of onions, an unmistakable warning even through poison or spice. Once per short rest.", "description": "Tavern children know the password and hate onions."},
                    {"id": "cooper-pitchskin-roller", "name": "Pitchskin Roller", "type": "Wondrous item", "tags": ["cooperage", "terrain"], "effect": "Roll the pitch-coated cask down a Close length of icy ground. For a scene its track gives ordinary boots secure footing. Once per short rest.", "description": "Every turn leaves the cooper’s initials in little black crescents."},
                    {"id": "cooper-flood-collar", "name": "Flood Collar", "type": "Wondrous item", "tags": ["cooperage", "defense"], "effect": "Snap the iron collar around a bursting cask. Its contents hang in a barrel-shaped column for one minute, allowing creatures in reach to draw or recover them. Once per short rest.", "description": "An apprentice once spent the whole minute looking for a cup."},
                    {"id": "cooper-cellar-stair-drum", "name": "Cellar Stair Drum", "type": "Wondrous item", "tags": ["cooperage", "mobility"], "effect": "Roll the drum against a steep slope. Hinged staves unroll into Close stairs for a minute, supporting one climber at a time. Once per short rest.", "description": "The last stave is always one step shorter than you remember."}
                ],
                [
                    {"id": "cooper-abbot-s-winter-vat", "name": "Abbot's Winter Vat", "type": "Relic", "tags": ["cooperage", "shelter", "hope"], "effect": "Spend 2 Hope and open the vat at camp. Up to four willing creatures can climb into its dry cellar for an hour. The tap outside audibly snores while occupied. Once per long rest.", "description": "The rent is one loud snore per guest."},
                    {"id": "cooper-cask-of-the-borrowed-flood", "name": "Cask of the Borrowed Flood", "type": "Relic", "tags": ["cooperage", "control", "stress"], "effect": "Pull the black bung beside a flooded doorway and mark 2 Stress. The cask draws in water for one minute, keeping that doorway wadeable. Rebung it or the water spills back. Once per long rest.", "description": "The bung is tethered to a chain thicker than the owner's wrist."},
                    {"id": "cooper-staves-of-the-last-raft", "name": "Staves of the Last Raft", "type": "Relic", "tags": ["cooperage", "rescue", "hope"], "effect": "When a vessel founders, break the hoop and spend 1 Hope. A raft forms beneath up to four willing creatures within Close and floats for an hour. Once per long rest.", "description": "The hoops fall away like the ribs of a great fish."},
                    {"id": "cooper-royal-ransom-barrel", "name": "Royal Ransom Barrel", "type": "Relic", "tags": ["cooperage", "bargain"], "effect": "Seal your most valuable carried item in the barrel and name a willing ally within Far. Until scene end they may draw it from any open cask once. If they do, their loudest secret as chosen by them echoes from both. Once per long rest.", "description": "The first bill of sale names a duchess and a turnip."},
                    {"id": "cooper-mother-tun-s-brood", "name": "Mother Tun's Brood", "type": "Relic", "tags": ["cooperage", "transport", "stress"], "effect": "Mark 2 Stress and divide one sealed cargo barrel into six palm-sized kegs. For an hour six bearers can carry the load. Bring all six together to restore it early. At expiry the cargo reappears evenly divided at their locations. Once per long rest.", "description": "Six tiny excise seals appear with a soft, official cough."},
                    {"id": "cooper-cooper-s-ring-of-truce", "name": "Cooper's Ring of Truce", "type": "Relic", "tags": ["cooperage", "ward", "hope"], "effect": "Spend 2 Hope and hoop a cask between two willing parties at Melee. Until either side moves the cask or scene end, attacks across its Close circle strike its staves instead. The third hit shatters it. Once per long rest.", "description": "Even a peace barrel leaves room for three good arguments."}
                ]
            ]
        },
        {
            "id": "snail",
            "name": "Snail Crate",
            "summary": "Garden prizes awarded for finishing last with your house intact.",
            "color": "#adc98d",
            "pools": [
                [
                    {"id": "snail-leftwhorl-button", "name": "Leftwhorl Button", "type": "Enchanted tool", "tags": ["gastropod", "navigation"], "effect": "Hold the shell against a spiral stair. Its tip points toward the stair's center even in complete darkness. Once per scene.", "description": "The leftward shell was the only compass the little herd ever needed."},
                    {"id": "snail-snailherd-s-lettuce-purse", "name": "Snailherd's Lettuce Purse", "type": "Enchanted tool", "tags": ["gastropod", "lure"], "effect": "Open the purse on damp ground. Ordinary snails within Very Close crawl toward it for ten minutes, exposing their hiding places. Once per scene.", "description": "The leaves inside rustle when rain is coming."},
                    {"id": "snail-trailshine-lens", "name": "Trailshine Lens", "type": "Enchanted tool", "tags": ["gastropod", "tracking"], "effect": "Tilt the shell lens over a damp surface. For one minute fresh snail trails shine violet to you, including their direction of travel. Once per scene.", "description": "Best viewed from the undignified height of a snail."},
                    {"id": "snail-eyestalk-thimble", "name": "Eyestalk Thimble", "type": "Enchanted tool", "tags": ["gastropod", "scouting"], "effect": "Slip the thimble around a corner within reach. For one breath see a thumb-sized patch of whatever lies directly in front of it. Once per scene.", "description": "The far side of a corner looks enormous to a thimble."},
                    {"id": "snail-rainlip-brooch", "name": "Rainlip Brooch", "type": "Enchanted tool", "tags": ["gastropod", "detection"], "effect": "Touch the shell lip to stone. Dew beads on the side nearest a damp patch within Very Close, even through plaster. Once per scene.", "description": "Its first owner was a dowser with very wet cuffs."},
                    {"id": "snail-garden-gate-shell", "name": "Garden Gate Shell", "type": "Enchanted tool", "tags": ["gastropod", "ward"], "effect": "Set the empty shell in a planter. Until dawn ordinary snails turn aside from that planter and leave its seedlings intact. Once per scene.", "description": "Each evicted tenant leaves one small wet signature."},
                    {"id": "snail-slickletter-stylus", "name": "Slickletter Stylus", "type": "Enchanted tool", "tags": ["gastropod", "communication"], "effect": "Write six words in snail mucus on stone. For an hour they become visible only when someone breathes on the inscription. Once per scene.", "description": "Guest lists in the garden court are written on stone."},
                    {"id": "snail-bristlefoot-insole", "name": "Bristlefoot Insole", "type": "Enchanted tool", "tags": ["gastropod", "mobility"], "effect": "Stamp one boot in snail slime. For a minute that foot can pivot on the spot without slipping on that patch. Once per scene.", "description": "The favoured shoe of a dancing snail is always the left."}
                ],
                [
                    {"id": "snail-mucus-mortise", "name": "Mucus Mortise", "type": "Enchanted tool", "tags": ["gastropod", "repair"], "effect": "Press the snail-shaped peg across a cracked tool handle. Its mucus binds the handle through one strenuous use or until dawn. Once per scene.", "description": "Green glue fills the maker’s thumbprint."},
                    {"id": "snail-shellwarden-s-saucer", "name": "Shellwarden's Saucer", "type": "Enchanted tool", "tags": ["gastropod", "shelter"], "effect": "Set the saucer over a willing mouse-sized creature. A shell grows around it for ten minutes, shielding it from rain and falling gravel. It may leave at will. Once per scene.", "description": "Its inhabitant can put up a little sign reading Occupied."},
                    {"id": "snail-slow-supper-spoon", "name": "Slow Supper Spoon", "type": "Enchanted tool", "tags": ["gastropod", "preservation"], "effect": "Stir one serving with the spiral spoon. For the next hour the food cools or spoils one minute's worth in total. Once per scene.", "description": "Breakfast is still steaming at the end of a long excuse."},
                    {"id": "snail-ladder-slug-s-saddle", "name": "Ladder Slug's Saddle", "type": "Enchanted tool", "tags": ["gastropod", "transport"], "effect": "Place the snail saddle beneath a loose item smaller than your head. It crawls up a wall to your pointing finger within Close over one minute. Once per scene.", "description": "The girth fits a very patient sort of porter."},
                    {"id": "snail-two-tentacle-salute", "name": "Two-Tentacle Salute", "type": "Enchanted tool", "tags": ["gastropod", "signal"], "effect": "Pair two shell pins by touching them. Until scene end either wearer can tap once to make the other's pin extend its feelers while within Far. Once per scene.", "description": "A polite snail always waves both feelers back."},
                    {"id": "snail-stonegrazer-rasp", "name": "Stonegrazer Rasp", "type": "Enchanted tool", "tags": ["gastropod", "exploration"], "effect": "Stroke an inscription with the stone snail's tongue. In a minute it grazes away ordinary lichen without damaging the marks below. Once per scene.", "description": "Its teeth rasp out the letters like a reader sounding syllables."},
                    {"id": "snail-coilback-clasp", "name": "Coilback Clasp", "type": "Enchanted tool", "tags": ["gastropod", "defense"], "effect": "When someone tries to pull off your pack, touch the clasp. It withdraws the loose straps into a smooth shell until your next action. Once per scene.", "description": "The maker lost three lunch bags before carving this."},
                    {"id": "snail-snail-pace-ribbon", "name": "Snail Pace Ribbon", "type": "Enchanted tool", "tags": ["gastropod", "stealth"], "effect": "Tie the ribbon to your ankle. For one minute, while moving no faster than a snail, your footsteps cause no ripples in shallow water. Once per scene.", "description": "Every inch of silk takes ten minutes to weave."}
                ],
                [
                    {"id": "snail-widow-whorl", "name": "Widow Whorl", "type": "Wondrous item", "tags": ["gastropod", "rescue", "stress"], "effect": "Mark 1 Stress when an ally falls past you within Very Close. A mucus strand sticks them to your ledge until their next action or until you let go. Once per short rest.", "description": "The widow spins rescue lines from her own silver wake."},
                    {"id": "snail-pilfered-footprint-shell", "name": "Pilfered Footprint Shell", "type": "Wondrous item", "tags": ["gastropod", "tracking"], "effect": "Press it to a fresh footprint. Until scene end a snail inside follows that creature's trail at walking pace over dry stone, stopping at any break in the trail. Once per short rest.", "description": "The bronze snail savours a fresh track like parsley."},
                    {"id": "snail-shellhouse-deed", "name": "Shellhouse Deed", "type": "Wondrous item", "tags": ["gastropod", "storage", "hope"], "effect": "Spend 1 Hope and tap the shell mouth to one unlocked chest. For a scene the shell opens into that chest while within Close. Objects must fit through its fist-wide mouth. Once per short rest.", "description": "The latch fits both a chest and a shell's idea of a chest."},
                    {"id": "snail-silver-sole-gland", "name": "Silver Sole Gland", "type": "Wondrous item", "tags": ["gastropod", "mobility", "stress"], "effect": "Mark 1 Stress and coat your soles. Crawl hands-free across one Close stretch of ceiling within one minute, then the slime dries. Once per short rest.", "description": "The underside reads Please do not salt the ceiling."},
                    {"id": "snail-tentacle-parasol", "name": "Tentacle Parasol", "type": "Wondrous item", "tags": ["gastropod", "defense"], "effect": "Open the snail parasol when grit or blinding powder hits you. It retracts over your eyes, preventing that blindness while blocking your sight until your next action. Once per short rest.", "description": "The parasol blinks a moment before its owner does."},
                    {"id": "snail-landwake-bobbin", "name": "Landwake Bobbin", "type": "Wondrous item", "tags": ["gastropod", "navigation"], "effect": "Anchor the bobbin and walk. For one hour a silvery slime line links you to the start along your route, visible by touch in total darkness. Once per short rest.", "description": "A silversmith once tried to wind the trail up for scrap."},
                    {"id": "snail-patient-grazer", "name": "Patient Grazer", "type": "Wondrous item", "tags": ["gastropod", "utility"], "effect": "Set the bronze snail on a mundane paper document and name a word. In one minute it eats only instances of that word, leaving tiny spiral holes. Once per short rest.", "description": "The snail likes short words best."},
                    {"id": "snail-recoil-mantle", "name": "Recoil Mantle", "type": "Wondrous item", "tags": ["gastropod", "escape", "hope"], "effect": "Spend 1 Hope when a foe grabs your clothing. Retreat into the mantle's shell until your next action. The foe holds the empty outer garment and you emerge at its feet free. Once per short rest.", "description": "A pearl button rolls out as the old skin drops."}
                ],
                [
                    {"id": "snail-house-on-one-foot", "name": "House on One Foot", "type": "Relic", "tags": ["gastropod", "shelter", "hope"], "effect": "Spend 2 Hope to enlarge the snail shell at camp. Four willing sleepers fit inside for one rest. Their host crawls up to Close toward the dampest ground while they sleep. Once per long rest.", "description": "Wake up somewhere a little damper."},
                    {"id": "snail-great-grey-crossing", "name": "Great Grey Crossing", "type": "Relic", "tags": ["gastropod", "terrain", "stress"], "effect": "Mark 2 Stress and lay a silver trail between two visible surfaces within Far. For one minute willing creatures can walk the shining trail across open air in single file. Once per long rest.", "description": "The bridge trembles when someone says hurry."},
                    {"id": "snail-shell-of-the-unhurried-blow", "name": "Shell of the Unhurried Blow", "type": "Relic", "tags": ["gastropod", "defense", "hope"], "effect": "When a hit would deal Severe damage to you, spend 2 Hope and retreat into the shell. Delay that damage until scene end. You can act immediately by taking it early. Once per long rest.", "description": "A tiny bruise appears on the shell where the blow is waiting."},
                    {"id": "snail-monarch-of-soft-bodies", "name": "Monarch of Soft Bodies", "type": "Relic", "tags": ["gastropod", "control", "hope"], "effect": "Break the lettuce seal and spend 2 Hope. For one minute a moving carpet of snails carries unattended objects in a Close area toward one chosen edge at walking speed. Once per long rest.", "description": "It takes an astonishing number of snails to move a chair."},
                    {"id": "snail-whorl-of-yesterday-s-rain", "name": "Whorl of Yesterday's Rain", "type": "Relic", "tags": ["gastropod", "restoration", "stress"], "effect": "Set the shell on a dried pool and mark 2 Stress. For one hour fresh water fills it to yesterday's high-water mark, up to a Close circle, then sinks away. Once per long rest.", "description": "The shell still smells of flagstones after summer rain."},
                    {"id": "snail-hermitage-of-one-turn", "name": "Hermitage of One Turn", "type": "Relic", "tags": ["gastropod", "rescue", "hope"], "effect": "After a willing ally touches your shell, spend 2 Hope. Before scene end they may withdraw through its spiral from within Far and emerge beside you once, leaving a fistful of cold slime behind. Once per long rest.", "description": "The inhabitant always wipes its feet afterward."}
                ]
            ]
        },
        {
            "id": "puppeteer",
            "name": "Puppeteer Crate",
            "summary": "The little wooden understudy has learned everybody’s part.",
            "color": "#ed9f98",
            "pools": [
                [
                    {"id": "puppeteer-peasant-s-spare-jaw", "name": "Peasant's Spare Jaw", "type": "Enchanted tool", "tags": ["marionettes", "performance"], "effect": "Fit this jaw to a hand puppet. It mouths the next sentence you silently form, large enough to lip-read within Close. Once per scene.", "description": "Its lower lip has been repainted after every scandal."},
                    {"id": "puppeteer-crossbar-comb", "name": "Crossbar Comb", "type": "Enchanted tool", "tags": ["marionettes", "repair"], "effect": "Run the comb across tangled marionette strings. They untwist in one breath, preserving every knot you tied deliberately. Once per scene.", "description": "A long silver hair is permanently tangled in the last tooth."},
                    {"id": "puppeteer-backdrop-peg", "name": "Backdrop Peg", "type": "Enchanted tool", "tags": ["marionettes", "concealment"], "effect": "Hang a cloth between the pegs. For one minute its silhouette shows only actors in front of it, hiding movement backstage from ordinary sight. Once per scene.", "description": "The cloth is backed with yesterday’s audience silhouettes."},
                    {"id": "puppeteer-button-eye-critic", "name": "Button-Eye Critic", "type": "Enchanted tool", "tags": ["marionettes", "investigation"], "effect": "Seat the puppet in a spectator's place. Look through its spare button to learn whether the audience there could see a chosen prop on stage. Once per scene.", "description": "The painted eyebrow suggests the seat was overpriced."},
                    {"id": "puppeteer-bowstring-knee", "name": "Bowstring Knee", "type": "Enchanted tool", "tags": ["marionettes", "signal"], "effect": "Tie the hinged knee beneath a curtain. For one scene it bends once whenever a creature brushes the curtain, even in silence. Once per scene.", "description": "The joint creaks only after the audience goes home."},
                    {"id": "puppeteer-punchin-s-penny-cup", "name": "Punchin's Penny Cup", "type": "Enchanted tool", "tags": ["marionettes", "collection"], "effect": "Pass the puppet's cup down a row. For one minute coins willingly dropped into its painted mouth land in your other hand within Close. Once per scene.", "description": "The grin widens by exactly one penny."},
                    {"id": "puppeteer-understudy-s-nose", "name": "Understudy's Nose", "type": "Enchanted tool", "tags": ["marionettes", "disguise"], "effect": "Touch the wooden nose to a stage puppet. For ten minutes it copies the puppet's painted face onto another blank puppet in reach. Once per scene.", "description": "The unpainted nose underneath is rather shy."},
                    {"id": "puppeteer-clapper-in-the-sleeve", "name": "Clapper in the Sleeve", "type": "Enchanted tool", "tags": ["marionettes", "distraction"], "effect": "Snap the puppet's hands. One burst of applause sounds from an empty seat you can see within Close. Once per scene.", "description": "An encore fits between the little palms."}
                ],
                [
                    {"id": "puppeteer-promptbox-cricket", "name": "Promptbox Cricket", "type": "Enchanted tool", "tags": ["marionettes", "support"], "effect": "Whisper one line to the puppet cricket. Until dawn it repeats that line once into a willing actor's ear when they next fall silent mid-speech. Once per scene.", "description": "The cricket takes its cues in crumbs."},
                    {"id": "puppeteer-tanglewife-s-bobbin", "name": "Tanglewife's Bobbin", "type": "Enchanted tool", "tags": ["marionettes", "control"], "effect": "Throw its strings across two unattended objects within Very Close. Until your next action, moving one pulls the other the same distance toward it. Once per scene.", "description": "The puppet on the far string always bows first."},
                    {"id": "puppeteer-parade-giant-s-heel", "name": "Parade Giant's Heel", "type": "Enchanted tool", "tags": ["marionettes", "deception"], "effect": "Walk a finger puppet along the floor. For one minute its steps sound like heavy boots to listeners within Close while your own remain audible. Once per scene.", "description": "The heaviest tread belongs to the smallest shoe."},
                    {"catalog": "adventurerConsumable", "ref": "Self-Sewing Thread"},
                    {"id": "puppeteer-rod-king-s-scepter", "name": "Rod King's Scepter", "type": "Enchanted tool", "tags": ["marionettes", "reach"], "effect": "Point the puppet rod through a gap. For one minute its wooden hand can turn one simple handle or unlatch one hook within Very Close. Once per scene.", "description": "Its royal thumb is stained with latch grease."},
                    {"id": "puppeteer-court-fool-s-false-pocket", "name": "Court Fool's False Pocket", "type": "Enchanted tool", "tags": ["marionettes", "storage"], "effect": "Feed a ring-sized item to the fool puppet. Until dawn only a sincere laugh within Melee makes it spit the item back out. Once per scene.", "description": "A chuckle buys admission. A belly laugh buys your ring back."},
                    {"id": "puppeteer-little-mourner-s-veil", "name": "Little Mourner's Veil", "type": "Enchanted tool", "tags": ["marionettes", "support", "hope", "stress"], "effect": "When a willing listener tells your puppet about someone they miss, let it take a bow. They may mark 1 Stress to gain 1 Hope. Once per scene.", "description": "The tear on her cheek is a clear glass bead."},
                    {"id": "puppeteer-hinge-doctor", "name": "Hinge Doctor", "type": "Enchanted tool", "tags": ["marionettes", "repair"], "effect": "Splint a broken mundane hinge with the articulated doll. For a scene the hinge bends where the doll bends, even after you let go. Once per scene.", "description": "The doll wears its spare elbows on a chain."}
                ],
                [
                    {"id": "puppeteer-lantern-show-tyrant", "name": "Lantern Show Tyrant", "type": "Wondrous item", "tags": ["marionettes", "control", "hope", "stress"], "effect": "Spend 1 Hope and cast the puppet's shadow across a doorway. The first foe to cross before your next action must announce their entrance aloud or mark 1 Stress. Once per short rest.", "description": "His paper crown casts a very solid shadow."},
                    {"id": "puppeteer-paper-prince-s-proxy", "name": "Paper Prince's Proxy", "type": "Wondrous item", "tags": ["marionettes", "communication", "stress"], "effect": "Mark 1 Stress and seat the paper prince within Far. For one minute speak and hear through its paper mouth while your own voice is silent. Once per short rest.", "description": "You can still feel your own lips moving."},
                    {"id": "puppeteer-stagehand-s-invisible-wrist", "name": "Stagehand's Invisible Wrist", "type": "Wondrous item", "tags": ["marionettes", "rescue"], "effect": "When a willing ally at Close drops a held object, flick the marionette crossbar. Strings catch the object and hang it within their reach until their next action. Once per short rest.", "description": "A stagehand earns their bread by catching the good china."},
                    {"id": "puppeteer-harlequin-s-joint", "name": "Harlequin's Joint", "type": "Wondrous item", "tags": ["marionettes", "mobility", "hope"], "effect": "Spend 1 Hope and bend one willing ally's shadow like a jointed doll. For one action they may fold through a gap as wide as their head along with their clothes. Once per short rest.", "description": "The elbows fold the wrong way without the slightest discomfort."},
                    {"id": "puppeteer-wooden-soldier-s-salute", "name": "Wooden Soldier's Salute", "type": "Wondrous item", "tags": ["marionettes", "defense"], "effect": "Stand the puppet beside a willing ally. Before scene end it intercepts one projectile that would hit them, reducing the damage by one severity and snapping its arm. Once per short rest.", "description": "Its little tin medal reads Present at the time."},
                    {"id": "puppeteer-curtain-call-crook", "name": "Curtain Call Crook", "type": "Wondrous item", "tags": ["marionettes", "escape", "stress"], "effect": "Mark 1 Stress and hook the shadow of your own puppet within Close. It reels you to its position along an unobstructed path. Once per short rest.", "description": "The hook catches only shadows with a seam down the back."},
                    {"id": "puppeteer-stitched-goose-courier", "name": "Stitched Goose Courier", "type": "Wondrous item", "tags": ["marionettes", "delivery"], "effect": "Tuck a written message under its felt wing and name a visible recipient within Far. It waddles to them over one minute, loudly honking at obstacles. Once per short rest.", "description": "The goose considers privacy a serious professional failing."},
                    {"id": "puppeteer-salttear-marionette", "name": "Salttear Marionette", "type": "Wondrous item", "tags": ["marionettes", "investigation"], "effect": "Let a willing witness operate the puppet while describing an event. For a scene its joints freeze in poses they remember, allowing companions to inspect the sequence. Once per short rest.", "description": "Salt marks show where the joints have held a pose before."}
                ],
                [
                    {"id": "puppeteer-the-empty-role", "name": "The Empty Role", "type": "Relic", "tags": ["marionettes", "deception", "hope"], "effect": "Spend 2 Hope and dress a man-sized puppet in your cloak. For a scene it repeats one route and six lines you rehearsed. Touch reveals painted wood, and it cannot improvise. Once per long rest.", "description": "The guild understudy has never missed a performance."},
                    {"id": "puppeteer-grandmother-s-last-crossbar", "name": "Grandmother's Last Crossbar", "type": "Relic", "tags": ["marionettes", "rescue", "stress"], "effect": "When a willing ally within Close would fall unconscious, mark 2 Stress. Strings let them perform one final action before they fall, even if they move beyond Close. Once per long rest.", "description": "The old strings hum a lullaby when a weight comes on them."},
                    {"id": "puppeteer-long-table-company", "name": "Long Table Company", "type": "Relic", "tags": ["marionettes", "support", "hope", "stress"], "effect": "Spend 2 Hope and sit up to four willing allies around your puppets for a minute. Each assigns one personal fear to a doll. Once this scene each may destroy their doll to ignore 1 Stress from that named fear. Once per long rest.", "description": "The smallest doll has a surprisingly broad shoulder."},
                    {"id": "puppeteer-the-giant-in-the-booth", "name": "The Giant in the Booth", "type": "Relic", "tags": ["marionettes", "terrain", "hope"], "effect": "Unfold the booth and spend 2 Hope. Its enormous puppet hand can hold one collapsing gate or ceiling within Close for a minute while you operate it with both hands. Once per long rest.", "description": "There’s a thimble on the thumb the size of a soup pot."},
                    {"id": "puppeteer-pulley-s-ransom", "name": "Pulley's Ransom", "type": "Relic", "tags": ["marionettes", "bargain", "stress"], "effect": "When one of two willing allies on your strings falls within Close, mark 2 Stress. Exchange their heights immediately above their own positions. Both then land or fall normally. Once per long rest.", "description": "The upper pulley bears a faded picture of a falling king."},
                    {"id": "puppeteer-hundred-hand-pageant", "name": "Hundred-Hand Pageant", "type": "Relic", "tags": ["marionettes", "transport", "hope"], "effect": "Unpack the troupe and spend 2 Hope. For ten minutes wooden hands pass crates, treasure or willing creatures along a Close corridor without touching the floor. The painted palms leave red prints on everything. Once per long rest.", "description": "Packing up is easy. Washing off the applause is harder."}
                ]
            ]
        },
        {
            "id": "moth",
            "name": "Moth Crate",
            "summary": "The court of the moving moon pays its lamplighters in silk.",
            "color": "#c4b0df",
            "pools": [
                [
                    {"id": "moth-mealwing-sieve", "name": "Mealwing Sieve", "type": "Enchanted tool", "tags": ["lepidoptera", "detection"], "effect": "Shake one sack of grain through the sieve. Its carved moth flaps if any of that grain shelters living larvae. Once per scene.", "description": "The carved specimen still has flour on its eyelashes."},
                    {"id": "moth-nightwing-shade", "name": "Nightwing Shade", "type": "Enchanted tool", "tags": ["lepidoptera", "stealth"], "effect": "Clip the folded wing over your lamp. For one minute its light falls only on your hands and whatever they touch. Once per scene.", "description": "The lamp looks asleep from the wrong side of the wing."},
                    {"id": "moth-lunar-comb", "name": "Lunar Comb", "type": "Enchanted tool", "tags": ["lepidoptera", "navigation"], "effect": "Hold the moth comb under open sky. Its feathered teeth lean toward the moon even through heavy clouds for one minute. Once per scene.", "description": "Each tooth has a tiny frosted tip."},
                    {"id": "moth-cloak-nibbler", "name": "Cloak Nibbler", "type": "Enchanted tool", "tags": ["lepidoptera", "repair"], "effect": "Set the bone moth at a frayed hem. It eats only loose threads for a minute, leaving a tidy edge. Once per scene.", "description": "It leaves the good wool and eats the embarrassment."},
                    {"id": "moth-antenna-pair", "name": "Antenna Pair", "type": "Enchanted tool", "tags": ["lepidoptera", "signal"], "effect": "Hold one antenna before your face. For one minute the other quivers in your hand if a breeze crosses the first, however faint. Once per scene.", "description": "The antennae came from a matched pair of weather vanes."},
                    {"id": "moth-flourwing-stamp", "name": "Flourwing Stamp", "type": "Enchanted tool", "tags": ["lepidoptera", "tracking"], "effect": "Dust one handle with the stamp. The next hand to grip it before dawn takes a pale moth print visible under lamplight for an hour. Once per scene.", "description": "The flour never quite brushes off a guilty thumb."},
                    {"id": "moth-mothwife-s-cedar-box", "name": "Mothwife's Cedar Box", "type": "Enchanted tool", "tags": ["lepidoptera", "preservation"], "effect": "Fold one garment into the box. Until dawn ordinary insects flee its folds and leave their eggs in the removable drawer. Once per scene.", "description": "The drawer has a label for each departing family."},
                    {"id": "moth-silken-eclosion-pin", "name": "Silken Eclosion Pin", "type": "Enchanted tool", "tags": ["lepidoptera", "timing"], "effect": "Push the pin into a natural cocoon. Without harming it, learn whether its occupant will emerge before the next dawn. Once per scene.", "description": "The pin was once part of a very small midwife’s kit."}
                ],
                [
                    {"id": "moth-bog-lantern-brood", "name": "Bog Lantern Brood", "type": "Enchanted tool", "tags": ["lepidoptera", "distraction"], "effect": "Unstopper the moth jar within sight of a flame. For one minute its luminous brood orbits that light, outlining anything passing between flame and swarm. Once per scene.", "description": "The jar rattles like a handful of loose stars."},
                    {"id": "moth-quietwing-slippers", "name": "Quietwing Slippers", "type": "Enchanted tool", "tags": ["lepidoptera", "stealth"], "effect": "Brush the scales across your soles. For your next Close movement over dry leaves they fold softly beneath your feet, leaving two pale trails. Once per scene.", "description": "The soles look dusty even after rain."},
                    {"id": "moth-moonmeal-capsule", "name": "Moonmeal Capsule", "type": "Consumable", "tags": ["lepidoptera", "lure"], "effect": "Crush the capsule over an object. For a scene ordinary cloth moths within Close seek that object, even in darkness. Consumed on use.", "description": "The smell is somewhere between a blanket and a banquet."},
                    {"id": "moth-tassel-of-last-molting", "name": "Tassel of Last Molting", "type": "Enchanted tool", "tags": ["lepidoptera", "escape"], "effect": "Tug the tassel when a hook catches your cloak. Your outer garment sheds a silk husk onto the hook while the garment stays on you. Once per scene.", "description": "The husk retains a convincing pair of shoulders."},
                    {"id": "moth-owl-eye-fan", "name": "Owl-Eye Fan", "type": "Enchanted tool", "tags": ["lepidoptera", "defense"], "effect": "Open the moth fan as a mundane flying predator swoops within Close. Its huge eyespots make the predator veer aside once. Once per scene.", "description": "The eyes are bright enough to make an owl reconsider."},
                    {"id": "moth-silk-cocoon-flask", "name": "Silk Cocoon Flask", "type": "Enchanted tool", "tags": ["lepidoptera", "transport"], "effect": "Wrap a fragile handheld object in the flask's silk. For an hour its cocoon cushions one fall from Close height, then splits. Once per scene.", "description": "Packers prize a lining that hatches on impact."},
                    {"id": "moth-lantern-widow-s-locket", "name": "Lantern Widow's Locket", "type": "Enchanted tool", "tags": ["lepidoptera", "investigation"], "effect": "Open the locket beside cold lantern glass. A tiny moth beats once per hour since that lantern last burned, up to twelve beats. Once per scene.", "description": "The lock clicks precisely like a little wing against glass."},
                    {"id": "moth-dustwing-blindfold", "name": "Dustwing Blindfold", "type": "Enchanted tool", "tags": ["lepidoptera", "scouting"], "effect": "Wear the blindfold and touch a moth in reach. For one minute sense the brightest light the moth sees and its direction, while your own eyes are covered. Once per scene.", "description": "The wearer tends to turn their whole face toward a candle."}
                ],
                [
                    {"id": "moth-lappet-of-the-long-night", "name": "Lappet of the Long Night", "type": "Wondrous item", "tags": ["lepidoptera", "mobility", "stress"], "effect": "Mark 1 Stress when you drop from a height. Moth wings carry you sideways up to Close and you land without fall damage if you reach a surface there. Once per short rest.", "description": "The wing lining smells faintly of pear bark."},
                    {"id": "moth-mourning-silk-envelope", "name": "Mourning Silk Envelope", "type": "Wondrous item", "tags": ["lepidoptera", "support", "stress"], "effect": "Seal a willing ally's trembling hand in the cocoon for a minute. They clear 1 Stress, and its silk preserves their handprint until dawn. Once per short rest.", "description": "The silk fits the hand like a memory of holding it."},
                    {"id": "moth-waxwing-decoy", "name": "Waxwing Decoy", "type": "Wondrous item", "tags": ["lepidoptera", "control", "hope"], "effect": "Spend 1 Hope and release the moth toward a visible lamp within Far. Until your next action it casts a person-sized shadow that mimics your movements beside the lamp. Once per short rest.", "description": "The moon was painted on its wings by a very ambitious moth."},
                    {"id": "moth-luna-larva-s-mandible", "name": "Luna Larva's Mandible", "type": "Wondrous item", "tags": ["lepidoptera", "access"], "effect": "Set the silver caterpillar on one mundane cloth barrier. Within a minute it chews a person-sized flap and stitches its edges against fraying. Once per short rest.", "description": "The larva leaves a neat scallop along every cut."},
                    {"id": "moth-scale-collector-s-cape", "name": "Scale Collector's Cape", "type": "Wondrous item", "tags": ["lepidoptera", "defense", "stress"], "effect": "When a visible foe points at you to choose you as a target, scatter the cape's eyespots and mark 1 Stress. Impose disadvantage on that attack if it relies on sight. Once per short rest.", "description": "The eyes wink shut one after another."},
                    {"id": "moth-moon-scent-vial", "name": "Moon Scent Vial", "type": "Wondrous item", "tags": ["lepidoptera", "tracking"], "effect": "Paint its moth scent onto a willing creature. Until dawn your antenna brooch points toward them while within Far, even through smoke. Once per short rest.", "description": "The scent is much too faint for a human nose."},
                    {"id": "moth-moth-prince-s-supper-ticket", "name": "Moth Prince's Supper Ticket", "type": "Wondrous item", "tags": ["lepidoptera", "bargain", "hope"], "effect": "Feed a prized scrap of cloth to its embroidered moth before a social roll about its former owner. Spend 1 Hope to roll with advantage. The scrap is eaten either way. Once per short rest.", "description": "The embroidered jaws have a particular taste for brocade."},
                    {"id": "moth-atlas-wing-sleeve", "name": "Atlas Wing Sleeve", "type": "Wondrous item", "tags": ["lepidoptera", "rescue"], "effect": "Stretch the sleeve between both arms beneath one falling ally within Very Close. The silk tears free, catching them at your height and lowering them to the nearest ground over one minute. Once per short rest.", "description": "The moth on the sleeve has a back the width of a thumb."}
                ],
                [
                    {"id": "moth-mantle-of-the-moving-moon", "name": "Mantle of the Moving Moon", "type": "Relic", "tags": ["lepidoptera", "control", "hope"], "effect": "Spend 2 Hope and pin a moon moth to your cloak. For a minute mundane light sources within Close cast their beams toward you. Allies behind the lights can move in darkness. Once per long rest.", "description": "The pin bears the arms of a moon nobody remembers."},
                    {"id": "moth-silk-sleep-of-the-emperor", "name": "Silk Sleep of the Emperor", "type": "Relic", "tags": ["lepidoptera", "restoration", "stress"], "effect": "Mark 2 Stress and cocoon one willing ally in reach for ten minutes. If left undisturbed they emerge with 2 HP cleared. They may break out early and forfeit healing. Once per long rest.", "description": "The patient hears nothing but summer leaves being chewed."},
                    {"id": "moth-whitewing-migration", "name": "Whitewing Migration", "type": "Relic", "tags": ["lepidoptera", "mobility", "hope"], "effect": "Spend 2 Hope and release the white moths. For a minute up to four willing creatures who follow them within Close can run across treetops or roof ridges without breaking their footing. Once per long rest.", "description": "The procession has a different leader at every turn."},
                    {"id": "moth-last-lantern-chrysalis", "name": "Last Lantern Chrysalis", "type": "Relic", "tags": ["lepidoptera", "rescue", "hope"], "effect": "When mundane fire fills your space, spend 2 Hope and fold the shell around yourself and one willing creature in reach. For one minute it shields both from heat and smoke but cannot move. Once per long rest.", "description": "A pair of black antennae curls out through the smoke."},
                    {"id": "moth-noonday-moth-king", "name": "Noonday Moth King", "type": "Relic", "tags": ["lepidoptera", "stealth", "stress"], "effect": "Mark 2 Stress and open the royal specimen case. For one minute its vast circling wings cast night-dark shade across one Close clearing. A pale moon-shaped mark shows the case's position. Once per long rest.", "description": "The case is lined with scraps of the darkest blue velvet."},
                    {"id": "moth-thousand-eyes-of-silk", "name": "Thousand Eyes of Silk", "type": "Relic", "tags": ["lepidoptera", "scouting", "hope"], "effect": "Spend 2 Hope and release six embroidered moths into adjacent corridors. After a minute each returning moth's eyespots show one still image of the first moving creature it passed within Close of the release point. Once per long rest.", "description": "No two witnesses agree on the colour of a torch."}
                ]
            ]
        },
        {
            "id": "minotaur",
            "name": "Minotaur Crate",
            "summary": "A dividend from the maze keepers, payable at the seventh wrong turn.",
            "color": "#d49b80",
            "pools": [
                [
                    {"id": "minotaur-bullcalf-s-corner-chalk", "name": "Bullcalf's Corner Chalk", "type": "Enchanted tool", "tags": ["labyrinthine", "navigation"], "effect": "Mark a corner and turn away. Until dawn the mark shows your own last turn there as a hoofprint pointing left or right. Once per scene.", "description": "The calf who drew the first arrow eventually made it home."},
                    {"id": "minotaur-hollow-horn-cup", "name": "Hollow Horn Cup", "type": "Enchanted tool", "tags": ["labyrinthine", "scouting"], "effect": "Press the horn to a maze wall. For one breath it carries the sound of footsteps directly opposite you through up to a handspan of stone. Once per scene.", "description": "The cup has two ear-shaped handles and no lip."},
                    {"id": "minotaur-red-rag-peg", "name": "Red Rag Peg", "type": "Enchanted tool", "tags": ["labyrinthine", "signal"], "effect": "Stake the minotaur's rag beside a fork. Until dawn it flicks its tail whenever a creature passes that fork with anything red in plain sight. Once per scene.", "description": "It was a calf’s favourite game before anyone called it sentry duty."},
                    {"id": "minotaur-duel-hoof-gauge", "name": "Duel Hoof Gauge", "type": "Enchanted tool", "tags": ["labyrinthine", "tracking"], "effect": "Lower the brass hoof into a hoofprint. It tilts toward the deeper edge, showing which way the maker put their weight. Once per scene.", "description": "The deeper edge has a little extra brass for luck."},
                    {"id": "minotaur-corner-tax-penny", "name": "Corner Tax Penny", "type": "Enchanted tool", "tags": ["labyrinthine", "measurement"], "effect": "Roll the coin down a straight corridor. It tolls once per doorway it passes before the first bend or Close range. Once per scene.", "description": "The coin bears a king with an exceptionally square head."},
                    {"id": "minotaur-calf-s-blunt-tips", "name": "Calf's Blunt Tips", "type": "Enchanted tool", "tags": ["labyrinthine", "handling"], "effect": "Cap a pair of horns or a horned helm. For ten minutes the covered points push cloth and ropes aside without snagging. Once per scene.", "description": "A horn needs a mitten only once to appreciate one."},
                    {"id": "minotaur-ariadne-s-spare-knot", "name": "Ariadne's Spare Knot", "type": "Enchanted tool", "tags": ["labyrinthine", "communication"], "effect": "Knot a guide thread across a turn. Until dawn the first creature to touch it hears a single direction you whispered into it. Once per scene.", "description": "The knot remembers its instructions even after the speaker does not."},
                    {"id": "minotaur-worn-threshold-rubbing", "name": "Worn Threshold Rubbing", "type": "Enchanted tool", "tags": ["labyrinthine", "investigation"], "effect": "Rub the hoof-shaped pumice over a threshold. It darkens the side more heavily worn by traffic for one minute. Once per scene.", "description": "The sculpted hoof wears smooth on the busier side."}
                ],
                [
                    {"id": "minotaur-bullring-latch", "name": "Bullring Latch", "type": "Enchanted tool", "tags": ["labyrinthine", "control"], "effect": "Hook the nose ring through two adjacent gate bars. For one minute the bars bend together just enough to catch a swinging gate against its frame. Once per scene.", "description": "The smith bent it around the horn of a particularly patient aunt."},
                    {"id": "minotaur-red-course-pennant", "name": "Red Course Pennant", "type": "Enchanted tool", "tags": ["labyrinthine", "mobility"], "effect": "Plant the pennant at a straight corridor's end. For one minute a willing runner moving directly toward it can ignore loose gravel and rubble underfoot. Once per scene.", "description": "Each runner leaves a little red lint at the finish."},
                    {"id": "minotaur-labyrinth-lunchbox", "name": "Labyrinth Lunchbox", "type": "Enchanted tool", "tags": ["labyrinthine", "navigation"], "effect": "Break bread at a junction and close the box. For an hour the smell of lunch is strongest on the branch leading back there while within Close. Once per scene.", "description": "It smells strongest just before lunch."},
                    {"id": "minotaur-hornwright-s-lever", "name": "Hornwright's Lever", "type": "Enchanted tool", "tags": ["labyrinthine", "rescue"], "effect": "Wedge the horn beneath a fallen beam. For one minute it bears the weight of one person, letting someone trapped under that weight slide free. Once per scene.", "description": "The tip has a flat spot where it held up the first roof."},
                    {"id": "minotaur-blind-bull-s-tassel", "name": "Blind Bull's Tassel", "type": "Enchanted tool", "tags": ["labyrinthine", "scouting"], "effect": "Swing the tassel in darkness. For a minute its two horns pull apart when you stand at a branching passage. Once per scene.", "description": "The tassel was designed for a blindfolded calf at play."},
                    {"id": "minotaur-maze-warden-s-turnstile", "name": "Maze Warden's Turnstile", "type": "Enchanted tool", "tags": ["labyrinthine", "control"], "effect": "Set the palm-sized horns across a narrow doorway. Until dawn they count crossings separately in each direction, up to twenty each. Once per scene.", "description": "The old gatekeeper polished one horn much more than the other."},
                    {"id": "minotaur-hoofbeat-ante", "name": "Hoofbeat Ante", "type": "Enchanted tool", "tags": ["labyrinthine", "bargain", "hope", "stress"], "effect": "Before charging a visible foe along a straight Close path, mark 1 Stress. On a successful melee attack the little bookie returns 1 Hope. On a miss it loudly announces your odds. Once per scene.", "description": "The bookie accepts apologies at very poor odds."},
                    {"id": "minotaur-bronze-knuckle-horn", "name": "Bronze Knuckle Horn", "type": "Enchanted tool", "tags": ["labyrinthine", "utility"], "effect": "Set the horn against a jammed cart wheel and shove straight ahead. For one action you can free that wheel from a rut without unloading the cart. Once per scene.", "description": "The knuckle bears the dents of several uncooperative axles."}
                ],
                [
                    {"id": "minotaur-thread-tax-collector", "name": "Thread Tax Collector", "type": "Wondrous item", "tags": ["labyrinthine", "tracking", "hope"], "effect": "Touch the idol to a taut guide thread and spend 1 Hope. Learn how many creatures currently hold it and which end is nearer, while the thread stays intact. Once per short rest.", "description": "The idol bites thread with tiny bronze milk teeth."},
                    {"id": "minotaur-crown-of-the-narrow-turn", "name": "Crown of the Narrow Turn", "type": "Wondrous item", "tags": ["labyrinthine", "mobility", "stress"], "effect": "Mark 1 Stress while running. Once during that movement take a right-angle turn without losing momentum, carrying one willing ally in reach around the corner with you. Once per short rest.", "description": "The crown has one straight horn and one bent into a right angle."},
                    {"id": "minotaur-wallows-of-the-exile", "name": "Wallows of the Exile", "type": "Wondrous item", "tags": ["labyrinthine", "shelter"], "effect": "Stamp the hoof mold on bare ground. For a scene it makes a person-deep hollow with a winding entrance that keeps direct wind and airborne ash off two crouching occupants. Once per short rest.", "description": "Each hollow bears a tiny niche for a household bull."},
                    {"id": "minotaur-horned-porter-s-yoke", "name": "Horned Porter's Yoke", "type": "Wondrous item", "tags": ["labyrinthine", "transport"], "effect": "Lower your head beneath the yoke. For one minute push a load normally carried by four people along a straight level path. Turning drops it. Once per short rest.", "description": "The leather straps are broad enough for a gatehouse door."},
                    {"id": "minotaur-black-heifer-s-challenge", "name": "Black Heifer's Challenge", "type": "Wondrous item", "tags": ["labyrinthine", "control", "hope", "stress"], "effect": "Wave the red cloth at a foe within Close and spend 1 Hope. Until your next action they must mark 1 Stress the first time they move farther from you. Once per short rest.", "description": "The cloth has survived seven champions and one very rude cow."},
                    {"id": "minotaur-wall-scoring-greaves", "name": "Wall-Scoring Greaves", "type": "Wondrous item", "tags": ["labyrinthine", "navigation"], "effect": "Drag a horn along one maze wall as you walk. For an hour allies who touch that continuous wall within Far feel an arrow pointing along your route. Once per short rest.", "description": "A hoof dragged down the wall leaves warm grooves."},
                    {"id": "minotaur-matador-s-last-button", "name": "Matador's Last Button", "type": "Wondrous item", "tags": ["labyrinthine", "defense", "stress"], "effect": "When a foe charges straight toward you from Close, mark 1 Stress and drop the button. Step one pace aside before impact if there is open ground there. Once per short rest.", "description": "The button keeps rolling long after the charge has stopped."},
                    {"id": "minotaur-crooked-passage-horn", "name": "Crooked Passage Horn", "type": "Wondrous item", "tags": ["labyrinthine", "communication"], "effect": "Blow into the horn and choose left or right at each of three turns. Your next sentence travels along that exact open path up to Far, audible only at its end. Once per short rest.", "description": "Its bell has three small brass elbows."}
                ],
                [
                    {"id": "minotaur-keeper-of-the-middle", "name": "Keeper of the Middle", "type": "Relic", "tags": ["labyrinthine", "navigation", "hope"], "effect": "Spend 2 Hope and set the bull idol in a maze. For a minute its shadow sketches a route to the nearest chamber with three or more approaches within Far, including blocked openings marked in red. Once per long rest.", "description": "The keeper has never needed to see the sky."},
                    {"id": "minotaur-king-s-unbroken-charge", "name": "King's Unbroken Charge", "type": "Relic", "tags": ["labyrinthine", "terrain", "hope"], "effect": "Spend 2 Hope and charge straight through one mundane interior wall no thicker than your horns. You leave a person-sized arch until scene end. Stop on the far side. Once per long rest.", "description": "The arch has the unmistakable outline of lowered horns."},
                    {"id": "minotaur-mercy-of-the-seventh-tribute", "name": "Mercy of the Seventh Tribute", "type": "Relic", "tags": ["labyrinthine", "rescue", "stress"], "effect": "When an ally within Close is cornered on three sides, mark 2 Stress and lower the horned mask. You exchange places immediately if both consent. The mask bellows your name. Once per long rest.", "description": "The mask knows your name even if your friends do not."},
                    {"id": "minotaur-bronze-bull-s-switchback", "name": "Bronze Bull's Switchback", "type": "Relic", "tags": ["labyrinthine", "control", "hope"], "effect": "Spend 2 Hope at a junction. For a minute a creature entering your chosen branch returns to this junction after its first three steps. A creature can bypass it by walking backward. Once per long rest.", "description": "The painted bull on the gate walks tail first."},
                    {"id": "minotaur-thread-of-the-unlost-herd", "name": "Thread of the Unlost Herd", "type": "Relic", "tags": ["labyrinthine", "support", "hope"], "effect": "Tie the crimson thread to up to four willing creatures in reach and spend 2 Hope. Until scene end each can retrace their own last Close movement once, instantly, if the route is still open. Once per long rest.", "description": "Each knot smells of the stable the herd calls home."},
                    {"id": "minotaur-burden-of-the-labyrinth", "name": "Burden of the Labyrinth", "type": "Relic", "tags": ["labyrinthine", "bargain", "stress"], "effect": "Mark 2 Stress and shoulder the carved lintel in a maze. For one minute one passage within Close stays wide enough for the party despite shifting walls. You must stand still until the last ally clears it or you release the lintel. Once per long rest.", "description": "The lintel is carved with hoofprints on both sides."}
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
