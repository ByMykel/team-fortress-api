# Medals

Tournament medals, community medals and badges.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/medals.json
- Size: 5.2 MB, 7,847 items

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

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "medal-296",
    def_index: "296",
    def_indexes: [
      "296",
    ],
    name: "License to Maim",
    description: "And kill, and break, and smash, and bite. Mainly maim, though.",
    item_type: "Badge",
    classes: [
      "Scout",
      "Soldier",
      // 7 more
    ],
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/ttg_badge_large.c9664dd94ff7640d325cc2b0b1e32283801dc22f.png",
    market_hash_name: null,
    market_qualities: [],
    original: {
      name: "TTG Badge",
      item_name: "#TF_TTG_Badge",
      image_inventory: "backpack/player/items/all_class/ttg_badge",
    },
  },
  // 7,846 more
]
```
