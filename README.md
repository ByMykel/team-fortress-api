# Team Fortress 2 API

JSON files with Team Fortress 2 items. Only English is published for now, other languages can be
built with `node update.js --languages es-ES,ru` (or `all`). `market_hash_name` is always English.

```
https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/weapons.json
```

## Endpoints

<!-- ENDPOINTS:START -->
| File | What's inside | Items | Size |
| --- | --- | ---: | ---: |
| [`weapons.json`](https://bymykel.github.io/team-fortress-api/weapons.html) | Stock weapons and unlocks, for every class | 323 | 321 KB |
| [`decorated_weapons.json`](https://bymykel.github.io/team-fortress-api/decorated-weapons.html) | Gun Mettle and Tough Break skins, like the Night Owl Sniper Rifle | 158 | 458 KB |
| [`painted_weapons.json`](https://bymykel.github.io/team-fortress-api/painted-weapons.html) | A war paint applied to a weapon, like the Team Serviced Rescue Ranger | 6,477 | 16.5 MB |
| [`war_paints.json`](https://bymykel.github.io/team-fortress-api/war-paints.html) | War paints, like Team Serviced | 163 | 435 KB |
| [`australium_weapons.json`](https://bymykel.github.io/team-fortress-api/australium-weapons.html) | Gold versions of some weapons | 19 | 22 KB |
| [`cosmetics.json`](https://bymykel.github.io/team-fortress-api/cosmetics.html) | Hats and misc items | 1,939 | 1.7 MB |
| [`taunts.json`](https://bymykel.github.io/team-fortress-api/taunts.html) | Taunts you can equip | 128 | 82 KB |
| [`medals.json`](https://bymykel.github.io/team-fortress-api/medals.html) | Tournament medals, community medals and badges | 7,847 | 5.2 MB |
| [`crates.json`](https://bymykel.github.io/team-fortress-api/crates.html) | Crates and cases, with the key that opens them and what's inside | 101 | 347 KB |
| [`keys.json`](https://bymykel.github.io/team-fortress-api/keys.html) | Keys and the crates they open | 68 | 53 KB |
| [`paints.json`](https://bymykel.github.io/team-fortress-api/paints.html) | Paint cans for cosmetics | 29 | 19 KB |
| [`strange_parts.json`](https://bymykel.github.io/team-fortress-api/strange-parts.html) | Strange parts and Strange filters | 245 | 181 KB |
| [`tools.json`](https://bymykel.github.io/team-fortress-api/tools.html) | Name tags, Strangifiers, Festivizers, Unusualifiers and other tools | 140 | 94 KB |
| [`killstreak_kits.json`](https://bymykel.github.io/team-fortress-api/killstreak-kits.html) | Killstreak kits and fabricators, one per weapon and tier | 790 | 546 KB |
| [`crafting.json`](https://bymykel.github.io/team-fortress-api/crafting.html) | Metal, class and slot tokens | 52 | 31 KB |
| [`collections.json`](https://bymykel.github.io/team-fortress-api/collections.html) | Collections and their items, best grade first | 68 | 361 KB |
| [`item_sets.json`](https://bymykel.github.io/team-fortress-api/item-sets.html) | Weapons and cosmetics that go together | 73 | 56 KB |
| [`all.json`](https://bymykel.github.io/team-fortress-api/all.html) | Every item from every list in a single object, keyed by `id` | 18,620 | 26.7 MB |
<!-- ENDPOINTS:END -->

## Decorated and painted weapons

Both have the Decorated Weapon quality, but they're in two files:

- `decorated_weapons.json`: Gun Mettle and Tough Break skins. Each one is its own item in the game files.
- `painted_weapons.json`: a war paint applied to a weapon. The game files don't list these, any war
  paint works on any weapon with `paintable: true`. Only the ones that have been on the market are kept.

`Team Serviced Rescue Ranger (Field-Tested)` is the Rescue Ranger (`weapon-997`) with the Team
Serviced war paint (`war-paint-17417`), so it's `painted-weapon-997-417`.

## Images

Every image is a Steam URL. Items use their game icon from `images_static.json`, found by
`image_inventory`.

War paints, decorated and painted weapons look different for each wear, and the game draws them when
you look at them, so there's no icon for them in the game files. Their images come from the
Steam market instead, looked up in `images_economy.json` by market name, one per wear in `variants`.
A name that's only sold with a quality or killstreak in front, like "Strange Team Serviced
Rescue Ranger (Field-Tested)", uses that listing's image. The item's `image` is the best wear
that has one, or the plain icon if none does yet.

## Where the data comes from

- [team-fortress-file-tracker](https://github.com/ByMykel/team-fortress-file-tracker): `items_game.json`, the English text, `images_static.json` and `images_economy.json`

```
npm run update   # writes public/api/en/
npm run readme   # updates the table above
npm run docs     # builds the docs in docs/dist/
```

When the file tracker commits new game files, it starts the [update workflow](.github/workflows/update.yml), which builds the API, commits it as `chore: update data (manifest <id>)` and deploys the docs. They are made with [littledocs](https://github.com/ByMykel/littledocs), and GitHub builds them on each deploy.

## License

[MIT](LICENSE). Not affiliated with Valve. Team Fortress is a trademark of Valve Corporation. All game content, including names, images and data, belongs to Valve or its respective owners.
