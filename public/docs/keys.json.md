# Keys

Keys and the crates they open.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/keys.json
- Size: 53 KB, 68 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `def_index` | `string` | Definition index from items_game |
| `def_indexes` | `string[]` | Every def index this item has in the game files. Stock weapons have the stock and the Upgradeable one, promo items a promo copy |
| `name` | `string` | Display name |
| `description` | `string` | In-game description |
| `item_type` | `string` | Item type, like Hat or Rocket Launcher |
| `classes` | `any[]` | Classes that can use it, empty when all can |
| `image` | `string` | Image URL |
| `market_hash_name` | `string \| null` | Steam Community Market name of the Unique version, null when it isn't on the market |
| `market_qualities` | `string[]` | Qualities it's sold in on the market, like Strange or Vintage |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `crates` | `object[]` { id, name, image } | Crates it opens, or the case of a collection |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "key-5021",
    def_index: "5021",
    def_indexes: [
      "5021",
      "5049",
      // 14 more
    ],
    name: "Mann Co. Supply Crate Key",
    description: "Used to open locked supply crates.",
    item_type: "Tool",
    classes: [],
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/key_large.354829243e53d73a5a75323c88fc5689ecb19359.png",
    market_hash_name: "Mann Co. Supply Crate Key",
    market_qualities: [
      "Unique",
    ],
    original: {
      name: "Decoder Ring",
      item_name: "#TF_Tool_DecoderRing",
      image_inventory: "backpack/player/items/crafting/key",
    },
    crates: [
      {
        id: "crate-5022",
        name: "Mann Co. Supply Crate",
        image: "https://steamcdn-a.akamaihd.net/apps/440/icons/crate_large.4ca851c13c3907ca378765fbb91a22b6c79d3d87.png",
      },
      {
        id: "crate-5068",
        name: "Salvaged Mann Co. Supply Crate",
        image: "https://steamcdn-a.akamaihd.net/apps/440/icons/crate_salvage_large.a855468874cd858edaa828eeedc5ad98a694ed12.png",
      },
      // 8 more
    ],
  },
  // 67 more
]
```
