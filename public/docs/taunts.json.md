# Taunts

Taunts you can equip.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/taunts.json
- Size: 82 KB, 128 items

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
| `classes` | `string[]` | Classes that can use it, empty when all can |
| `image` | `string` | Image URL |
| `market_hash_name` | `string \| null` | Steam Community Market name of the Unique version, null when it isn't on the market |
| `market_qualities` | `string[]` | Qualities it's sold in on the market, like Strange or Vintage |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `first_sale_date` | `string \| null` | Date it was added |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "taunt-30672",
    def_index: "30672",
    def_indexes: [
      "30672",
    ],
    name: "Taunt: Zoomin' Broom",
    description: "Community Created All Class Taunt\nShow 'em who has the best broom skills!\n\nUse Forward and Back keys to move\n and the Strafe keys to rotate.",
    item_type: "Special Taunt",
    classes: [
      "Scout",
      "Soldier",
      // 7 more
    ],
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/zoomin_broom_large.b7e139191a10e6a3c1ec09a5884d8bb9e2ad8470.png",
    market_hash_name: "Taunt: Zoomin' Broom",
    market_qualities: [
      "Unique",
      "Unusual",
    ],
    original: {
      name: "Taunt: Zoomin' Broom",
      item_name: "#TF_zoomin_broom",
      image_inventory: "backpack/workshop/player/items/all_class/zoomin_broom/zoomin_broom",
    },
    first_sale_date: "2015-10-27",
  },
  // 127 more
]
```
