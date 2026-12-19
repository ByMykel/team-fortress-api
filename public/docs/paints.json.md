# Paints

Paint cans for cosmetics.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/paints.json
- Size: 19 KB, 29 items
- Team paints have a different color on BLU, in `color_blu`.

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
| `classes` | `any[]` | Classes that can use it, empty when all can |
| `image` | `string` | Image URL |
| `market_hash_name` | `string` | Steam Community Market name of the Unique version, null when it isn't on the market |
| `market_qualities` | `string[]` | Qualities it's sold in on the market, like Strange or Vintage |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `color` | `string` | Hex color, or the RED one for team paints |
| `color_blu` | `string \| null` | Hex color on BLU, only for team paints |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "paint-5046",
    def_index: "5046",
    def_indexes: [
      "5046",
    ],
    name: "Team Spirit",
    description: "Used to paint other items the color of your current team.",
    item_type: "Tool",
    classes: [],
    image: "https://community.akamai.steamstatic.com/economy/image/IzMF03bi9WpSBq-S-ekoE33L-iLqGFHVaU25ZzQNQcXdEH9myp0erksICfSLcfMQEs5nqWSMU5OD2NwHzHZdmihGKyv2yXdsa7g9fsrW0…",
    market_hash_name: "Team Spirit",
    market_qualities: [
      "Unique",
    ],
    original: {
      name: "Paint Can Team Color",
      item_name: "#TF_Tool_PaintCan_TeamColor",
      image_inventory: "backpack/player/items/crafting/teampaint",
    },
    color: "#B8383B",
    color_blu: "#5885A2",
  },
  // 28 more
]
```
