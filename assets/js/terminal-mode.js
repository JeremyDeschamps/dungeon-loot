(function () {
    const key = 'zergit-terminal-mode-v1', root = document.getElementById('terminal');
    const player = document.getElementById('playerMode'), dm = document.getElementById('dmMode');
    const subtitle = document.getElementById('modeSubtitle'), hint = document.getElementById('modeHint');
    function setMode(mode, persist = true) {
        mode = mode === 'dm' ? 'dm' : 'player';
        root.dataset.mode = mode;
        player.setAttribute('aria-pressed', String(mode === 'player'));
        dm.setAttribute('aria-pressed', String(mode === 'dm'));
        subtitle.textContent = mode === 'dm' ? 'GM console' : 'Crawler console';
        hint.textContent = mode === 'dm' ? 'Full loot probabilities, reward pools, Discovery, Monster Compendium and Encounter Builder are visible.' : 'Loot odds and full reward pools are hidden to avoid spoilers.';
        if(mode==='player' && (!document.getElementById('discoveryView').hidden||!document.getElementById('monsterView').hidden||!document.getElementById('encounterView').hidden||!document.getElementById('xpRewardView').hidden))document.getElementById('lootTab').click();
        if (mode === 'player')
            root.querySelectorAll('details[data-dm-only]').forEach(d => d.open = false);
        if (persist) {
            try {
                localStorage.setItem(key, mode);
            }
            catch { }
        }
    }
    player.addEventListener('click', () => setMode('player'));
    dm.addEventListener('click', () => setMode('dm'));
    let saved = null;
    try {
        saved = localStorage.getItem(key);
    }
    catch { }
    setMode(saved, false);
})();
