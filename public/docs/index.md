# Team Fortress API

> Every Team Fortress 2 item in plain JSON, straight from the game files.

Use it for anything that needs TF2 item data: backpack viewers, trading sites, loadout builders, Discord bots. Names, qualities, images, collections and market names, all in one place. No API key, nothing to host.

Every endpoint is a JSON file on GitHub, just GET it.

- Base URL: `https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/{language}/{file}`
- Hosted languages: `en`
- Docs: https://bymykel.github.io/team-fortress-api/
- Source: https://github.com/ByMykel/team-fortress-api

## Fetch data

```js
const res = await fetch("https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/weapons.json");
const weapons = await res.json();
```

## Endpoints

- [Weapons](https://bymykel.github.io/team-fortress-api/weapons.json.md): Stock weapons and unlocks, for every class. `weapons.json`, 321 KB
- [Decorated weapons](https://bymykel.github.io/team-fortress-api/decorated_weapons.json.md): Gun Mettle and Tough Break skins, like the Night Owl Sniper Rifle. `decorated_weapons.json`, 458 KB
- [Painted weapons](https://bymykel.github.io/team-fortress-api/painted_weapons.json.md): A war paint applied to a weapon, like the Team Serviced Rescue Ranger. `painted_weapons.json`, 16.5 MB
- [War paints](https://bymykel.github.io/team-fortress-api/war_paints.json.md): War paints, like Team Serviced. They can go on any weapon with `paintable: true`. `war_paints.json`, 435 KB
- [Australium weapons](https://bymykel.github.io/team-fortress-api/australium_weapons.json.md): Gold versions of some weapons. They're always Strange. `australium_weapons.json`, 22 KB
- [Cosmetics](https://bymykel.github.io/team-fortress-api/cosmetics.json.md): Hats and misc items. `cosmetics.json`, 1.7 MB
- [Taunts](https://bymykel.github.io/team-fortress-api/taunts.json.md): Taunts you can equip. `taunts.json`, 82 KB
- [Medals](https://bymykel.github.io/team-fortress-api/medals.json.md): Tournament medals, community medals and badges. `medals.json`, 5.2 MB
- [Crates](https://bymykel.github.io/team-fortress-api/crates.json.md): Crates and cases, with the key that opens them and what's inside. `crates.json`, 347 KB
- [Keys](https://bymykel.github.io/team-fortress-api/keys.json.md): Keys and the crates they open. `keys.json`, 53 KB
- [Paints](https://bymykel.github.io/team-fortress-api/paints.json.md): Paint cans for cosmetics. `paints.json`, 19 KB
- [Strange parts](https://bymykel.github.io/team-fortress-api/strange_parts.json.md): Strange parts and Strange filters. `strange_parts.json`, 181 KB
- [Tools](https://bymykel.github.io/team-fortress-api/tools.json.md): Name tags, Strangifiers, Festivizers, Unusualifiers and other tools. `tools.json`, 94 KB
- [Killstreak kits](https://bymykel.github.io/team-fortress-api/killstreak_kits.json.md): Killstreak kits and fabricators, one per weapon and tier. `killstreak_kits.json`, 546 KB
- [Crafting](https://bymykel.github.io/team-fortress-api/crafting.json.md): Metal, class and slot tokens. `crafting.json`, 31 KB
- [Collections](https://bymykel.github.io/team-fortress-api/collections.json.md): Collections and their items, best grade first. `collections.json`, 361 KB
- [Item sets](https://bymykel.github.io/team-fortress-api/item_sets.json.md): Weapons and cosmetics that go together. `item_sets.json`, 56 KB
- [All items](https://bymykel.github.io/team-fortress-api/all.json.md): Every item from every list in a single object, keyed by `id`. `all.json`, 26.7 MB

## Tips

- The files can be big. Grab the smallest one that has what you need, and leave `all.json` for when you really need it.
- Every item has an `id` like `weapon-18` or `war-paint-17417`. Lists point to each other through it: `crates[].key.id` is a `keys[].id`.
- `market_hash_name` is the Steam Community Market name of the Unique version. Other qualities go before it without "The": `Strange Team Captain`.
- War paints and decorated weapons have one market name and image per wear in `variants`.
- Only English is published for now. Names and descriptions are translated in other languages, `market_hash_name` is always English.
