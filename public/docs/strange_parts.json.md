# Strange parts

Strange parts and Strange filters.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/strange_parts.json
- Size: 181 KB, 245 items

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
| `market_qualities` | `any[]` | Qualities it's sold in on the market, like Strange or Vintage |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `type` | `string` | Type |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "strange-part-6000",
    def_index: "6000",
    def_indexes: [
      "6000",
    ],
    name: "Strange Part: Heavies Killed",
    description: "Adding this Strange Part to a Strange-quality weapon or cosmetic will enable it to track the number of Heavies you kill.\n\nStrange Parts applied to weapons will …",
    item_type: "Strange Part",
    classes: [],
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/strange_part_heavies_killed_large.5945e5a3a671cc667a8c25b3ec388d686456b386.png",
    market_hash_name: "Strange Part: Heavies Killed",
    market_qualities: [],
    original: {
      name: "Strange Part: Heavies Killed",
      item_name: "#TF_StrangePart_HeaviesKilled",
      image_inventory: "backpack/crafting/strange_part_heavies_killed",
    },
    type: "part",
  },
  // 244 more
]
```
