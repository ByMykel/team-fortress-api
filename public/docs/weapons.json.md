# Weapons

Stock weapons and unlocks, for every class.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/weapons.json
- Size: 321 KB, 323 items
- `stock` is `true` for the weapons every class starts with. They're under the id of their Upgradeable copy, the one that can be traded: the Shotgun is `weapon-199`. Every def index is in `def_indexes`.
- `slots` has the slot for each class. The Shotgun is a primary for the Engineer and a secondary for the rest.
- `stats` are the lines shown under the weapon in the game, like `-25% clip size`. `type` is `positive`, `negative` or `neutral`.
- `paintable` is `true` when the weapon can get a war paint. The war painted versions are in [Painted weapons](painted-weapons.html).
- `festivized` has the market name and image of the Festivized version, null when it can't be festivized.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `def_index` | `string` | Definition index from items_game |
| `def_indexes` | `string[]` | Every def index this item has in the game files. Stock weapons have the stock and the Upgradeable one, promo items a promo copy |
| `name` | `string` | Display name |
| `description` | `string \| null` | In-game description |
| `item_type` | `string` | Item type, like Hat or Rocket Launcher |
| `classes` | `string[]` | Classes that can use it, empty when all can |
| `image` | `string` | Image URL |
| `market_hash_name` | `string \| null` | Steam Community Market name of the Unique version, null when it isn't on the market |
| `market_qualities` | `string[]` | Qualities it's sold in on the market, like Strange or Vintage |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `slot` | `string` | Loadout slot |
| `slots` | `object` { Engineer, Spy, Medic, Pyro, Heavy, Scout, Sniper, Soldier, Demoman } | Loadout slot for each class |
| `item_class` | `string` | Weapon class in the game files |
| `stock` | `boolean` | One of the weapons every class starts with |
| `paintable` | `boolean` | Can be painted (cosmetics) or get a war paint (weapons) |
| `festivized` | `object \| null` { market_hash_name, image } | Market name and image of the Festivized version |
| `stats` | `object[]` { text, type } | Lines shown under the item in the game, with their type |
| `styles` | `object[]` { name, image } | Styles you can switch between |
| `first_sale_date` | `string \| null` | Date it was added |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "weapon-208",
    def_index: "208",
    def_indexes: [
      "21",
      "208",
    ],
    name: "Flame Thrower",
    description: "Afterburn reduces Medi Gun healing and resist shield effects.\nAlt-Fire: Release a blast of air that pushes enemies and projectiles and extinguishes teammates th…",
    item_type: "Flame Thrower",
    classes: [
      "Pyro",
    ],
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/c_flamethrower_large.8e40da0e6d0cd29cf61714512207c90972c10a5f.png",
    market_hash_name: null,
    market_qualities: [
      "Unique",
      "Strange",
    ],
    original: {
      name: "Upgradeable TF_WEAPON_FLAMETHROWER",
      item_name: "#TF_Weapon_FlameThrower",
      image_inventory: "backpack/weapons/c_models/c_flamethrower/c_flamethrower",
    },
    slot: "primary",
    slots: {
      Pyro: "primary",
    },
    item_class: "tf_weapon_flamethrower",
    stock: true,
    paintable: true,
    festivized: {
      market_hash_name: "Festivized Flame Thrower",
      image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664Ma2gltnQB2Mfe9I…",
    },
    stats: [
      {
        text: "Extinguishing teammates restores 20 health",
        type: "positive",
      },
    ],
    styles: [],
    first_sale_date: "2010-09-29",
  },
  // 322 more
]
```
