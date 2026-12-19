# Decorated weapons

Gun Mettle and Tough Break skins, like the Night Owl Sniper Rifle.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/decorated_weapons.json
- Size: 458 KB, 158 items
- Each skin is its own item in the game files. War paints applied to a weapon are in [Painted weapons](painted-weapons.html).
- `variants` has one entry per wear, with its `market_hash_name` and image.
- The Strange and Unusual versions go before the name on the market: `Strange Night Owl Sniper Rifle (Field-Tested)`.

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
| `market_qualities` | `any[]` | Qualities it's sold in on the market, like Strange or Vintage |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `slot` | `string` | Loadout slot |
| `paint_kit` | `number` | War paint id |
| `weapon` | `object` { id, name, image } | The weapon it's based on |
| `collection` | `object` { id, name, image } | Collection it's in |
| `grade` | `object` { id, name, color } | Grade name and hex color |
| `variants` | `object[]` { wear, market_hash_name, image } | One entry per wear, with its market name and image |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "decorated-weapon-15005",
    def_index: "15005",
    def_indexes: [
      "15005",
    ],
    name: "Forest Fire Flame Thrower",
    description: "Afterburn reduces Medi Gun healing and resist shield effects.\nAlt-Fire: Release a blast of air that pushes enemies and projectiles and extinguishes teammates th…",
    item_type: "Flame Thrower",
    classes: [
      "Pyro",
    ],
    image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffsD…",
    market_hash_name: null,
    market_qualities: [],
    original: {
      name: "concealedkiller_flamethrower_forestfire",
      item_name: "#TF_Weapon_FlameThrower",
      image_inventory: "backpack/weapons/c_models/c_flamethrower/c_flamethrower",
    },
    slot: "primary",
    paint_kit: 9,
    weapon: {
      id: "weapon-208",
      name: "Flame Thrower",
      image: "https://steamcdn-a.akamaihd.net/apps/440/icons/c_flamethrower_large.8e40da0e6d0cd29cf61714512207c90972c10a5f.png",
    },
    collection: {
      id: "collection-concealed-killer-collection",
      name: "Concealed Killer Collection",
      image: "https://steamcdn-a.akamaihd.net/apps/440/icons/weapons_case_01_concealed_large.62927c470a5362e8857e339ffdf5a4755ece16eb.png",
    },
    grade: {
      id: "grade-rare",
      name: "Mercenary",
      color: "#4B69FF",
    },
    variants: [
      {
        wear: "Factory New",
        market_hash_name: "Forest Fire Flame Thrower (Factory New)",
        image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffsD…",
      },
      {
        wear: "Minimal Wear",
        market_hash_name: "Forest Fire Flame Thrower (Minimal Wear)",
        image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffsD…",
      },
      // 3 more
    ],
  },
  // 157 more
]
```
