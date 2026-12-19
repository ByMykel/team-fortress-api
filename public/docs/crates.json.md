# Crates

Crates and cases, with the key that opens them and what's inside.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/crates.json
- Size: 347 KB, 101 items
- `market_hash_name` is null for crates that get their series when they drop, like the Mann Co. Supply Crate. The market name has it: `Mann Co. Supply Crate Series #45`. Their `contains` is null too, it depends on the series.
- `rare_note` is the line under the contents, like `or an Exceedingly Rare Special Item!`.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `def_index` | `string` | Definition index from items_game |
| `def_indexes` | `string[]` | Every def index this item has in the game files. Stock weapons have the stock and the Upgradeable one, promo items a promo copy |
| `name` | `string` | Display name |
| `description` | `string` | In-game description |
| `item_type` | `string \| null` | Item type, like Hat or Rocket Launcher |
| `classes` | `any[]` | Classes that can use it, empty when all can |
| `image` | `string` | Image URL |
| `market_hash_name` | `string \| null` | Steam Community Market name of the Unique version, null when it isn't on the market |
| `market_qualities` | `string[]` | Qualities it's sold in on the market, like Strange or Vintage |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `series` | `number \| null` | Crate series number |
| `market_series` | `number[] \| null` | Series numbers this crate is sold as on the market, when there are several |
| `key` | `object \| null` { id, name, image } | Key that opens it |
| `collection` | `object \| null` { id, name, image } | Collection it's in |
| `contains` | `object[] \| null` { id, name, image } | Items that can come out of it |
| `rare_note` | `string \| null` | Line under the contents about the rare item |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "crate-5806",
    def_index: "5806",
    def_indexes: [
      "5806",
    ],
    name: "The Concealed Killer Weapons Case",
    description: "This Case is locked and requires a\nGun Mettle Key to open.\n\nContains an item from the Concealed Killer Collection.",
    item_type: "Supply Crate",
    classes: [],
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/weapons_case_01_concealed_large.62927c470a5362e8857e339ffdf5a4755ece16eb.png",
    market_hash_name: "The Concealed Killer Weapons Case",
    market_qualities: [
      "Unique",
    ],
    original: {
      name: "Operation Summer 2015 Concealed Killer Case",
      item_name: "#TF_ConcealedKiller_Case",
      image_inventory: "backpack/player/items/crafting/weapons_case_01_concealed",
    },
    series: 93,
    market_series: null,
    key: {
      id: "key-5805",
      name: "Gun Mettle Key",
      image: "https://steamcdn-a.akamaihd.net/apps/440/icons/weapons_key_gun_mettle_large.879dec4e828f5b9a756906b3f6e947a25682b87d.png",
    },
    collection: {
      id: "collection-concealed-killer-collection",
      name: "Concealed Killer Collection",
      image: "https://steamcdn-a.akamaihd.net/apps/440/icons/weapons_case_01_concealed_large.62927c470a5362e8857e339ffdf5a4755ece16eb.png",
    },
    contains: [
      {
        id: "decorated-weapon-15000",
        name: "Night Owl Sniper Rifle",
        image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkZ…",
      },
      {
        id: "decorated-weapon-15001",
        name: "Woodsy Widowmaker SMG",
        image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkY…",
      },
      // 13 more
    ],
    rare_note: null,
  },
  // 100 more
]
```
