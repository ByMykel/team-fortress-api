# Tools

Name tags, Strangifiers, Festivizers, Unusualifiers and other tools.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/tools.json
- Size: 94 KB, 140 items
- `target` is the item it works on, for tools made for one item.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `def_index` | `string` | Definition index from items_game |
| `def_indexes` | `string[]` | Every def index this item has in the game files. Stock weapons have the stock and the Upgradeable one, promo items a promo copy |
| `name` | `string` | Display name |
| `description` | `string \| null` | In-game description |
| `item_type` | `string \| null` | Item type, like Hat or Rocket Launcher |
| `classes` | `string[]` | Classes that can use it, empty when all can |
| `image` | `string` | Image URL |
| `market_hash_name` | `string \| null` | Steam Community Market name of the Unique version, null when it isn't on the market |
| `market_qualities` | `string[]` | Qualities it's sold in on the market, like Strange or Vintage |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `tool_type` | `string \| null` | Tool type in the game files |
| `target` | `object \| null` { id, name, image } | Item it can be used on |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "tool-233",
    def_index: "233",
    def_indexes: [
      "233",
    ],
    name: "Secret Saxton",
    description: "When used, this Action Item gives a random gift\nto a random person on the server!",
    item_type: "Gift",
    classes: [
      "Scout",
      "Soldier",
      // 7 more
    ],
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/gift_single_large.b6284ec7bc4ab65e2ebe0a922d3f1a8cb600bacd.png",
    market_hash_name: "Secret Saxton",
    market_qualities: [
      "Unique",
    ],
    original: {
      name: "Gift - 1 Player",
      item_name: "#TF_Gift_RandomPerson",
      image_inventory: "backpack/crafting/gift_single",
    },
    tool_type: "gift",
    target: null,
  },
  // 139 more
]
```
