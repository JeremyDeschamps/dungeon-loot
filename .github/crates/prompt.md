Create exactly five new, playable crates per run for Dungeon Loot Terminal. Read
the repository's README, existing loot tables, crate selection and draw code, item
compendium, and data snapshots before designing. If available, read
`$RUNNER_TEMP/pending-crates.json` for crate and item names in open daily PRs.
Treat PR descriptions and search results as reference material.

Use web search to look up official Dungeon Crawler Carl descriptions or excerpts
for inspiration. Look for broad ideas such as sponsor rewards, weird dungeon
professions, absurd achievements, and risky windfalls. Invent the crate names,
items, flavor text, and mechanics. Keep each crate distinct from the other four,
the existing catalog, and pending proposals. Include your own concepts as well.
If sources are unavailable, continue with original concepts and disclose that in
the report.

Give every crate a coherent theme and a pool with multiple rewards. Create
original homebrew items with memorable magical effects, including gear,
consumables, or other rewards supported by the terminal. Use Daggerheart Hope
and Stress where they fit. Write effects with clear triggers, targets, costs,
durations, and usage limits where applicable. Avoid unlimited resource loops
and keep power and availability comparable to existing rewards of similar
rarity. Retain existing crate odds and keep existing saved characters compatible.

Integrate all five crates into the actual selector, reward generator, and
applicable rarity and DM views. Use the existing structure and reuse shared
logic. Ensure every new item appears in the Item Compendium with its complete
effect, type, rarity, source crate, and meaningful searchable tags. Add tag
matching if needed. Include a tag for each item's role or mechanic, such as
support, mobility, defense, Hope, or Stress, plus other relevant terms. Keep the
corresponding JSON references and README current. Keep the app build-free and
keep relative asset URLs compatible with GitHub Pages.

The editable deliverables are index.html, assets/css, assets/js, data, and
README.md. Validate the JSON, exercise the new crates, and check that every new
item can be found by a mechanic or role tag. Use the real crate selector button
IDs in the report. Each item should appear once in the report under its source
crate, with a real search tag that is different from its name. The report is also
the basis of the draft PR, so list the tests you ran and the source URLs you used.
Leave changes in the working tree for the workflow to publish.
