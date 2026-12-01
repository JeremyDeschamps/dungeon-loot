const crawlerBrackets = JSON.parse(document.getElementById("progressionBrackets").textContent);
function crawlerBracket(level) {
    return crawlerBrackets.find(b => level <= b.maxCrawlerLevel);
}
const minionSearchToggles = ['monsterHideMinions', 'encHideMinions'].map(id => document.getElementById(id));
const minionSearchKey = 'zergit-hide-one-hp-minions';
let hideOneHpMinions = true;
try { hideOneHpMinions = localStorage.getItem(minionSearchKey) !== 'false'; } catch {}
function includeInMonsterSearch(monster) {
    return !(hideOneHpMinions && monster.role === 'Minion' && monster.hp === 1);
}
for (const toggle of minionSearchToggles) {
    toggle.checked = hideOneHpMinions;
    toggle.addEventListener('change', () => {
        hideOneHpMinions = toggle.checked;
        for (const control of minionSearchToggles) control.checked = hideOneHpMinions;
        try { localStorage.setItem(minionSearchKey, String(hideOneHpMinions)); } catch {}
        for (const id of ['monsterSearch', 'encSearch']) document.getElementById(id).dispatchEvent(new Event('input'));
    });
}
function combatRewardXP(rules, rank, level) {
    if (rank.perCrawler) {
        const {xp, growth, referenceLevel} = rules.bossBaseXP;
        return Math.round(xp * rank.multiplier * growth ** (level - referenceLevel));
    }
    return Math.floor(rules.enemyBaseXP * 1.12 ** (level - 1)) * rank.multiplier;
}
