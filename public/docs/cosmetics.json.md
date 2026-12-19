# Cosmetics

Hats and misc items.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/cosmetics.json
- Size: 1.7 MB, 1,939 items
- `equip_regions` are the parts of the body the item uses. Two items with the same region can't be worn together.
- `styles` are the looks you can switch between, with their own image when the game has one.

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
| `equip_regions` | `string\|object[]` { hat, pyro_head_replacement, whole_head, head_skin, face, shirt, left_shoulder } | Parts of the body it uses |
| `paintable` | `boolean` | Can be painted (cosmetics) or get a war paint (weapons) |
| `holiday_restriction` | `string \| null` | Holiday it only shows up on |
| `stats` | `object[]` { text, type } | Lines shown under the item in the game, with their type |
| `styles` | `object[]` { name, image } | Styles you can switch between |
| `collection` | `object \| null` { id, name, image } | Collection it's in |
| `grade` | `object \| null` { id, name, color } | Grade name and hex color |
| `first_sale_date` | `string \| null` | Date it was added |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "cosmetic-576",
    def_index: "576",
    def_indexes: [
      "576",
    ],
    name: "Spine-Chilling Skull 2011",
    description: "Re-express your undying hatred for the living annually with this skull-themed hate hat.",
    item_type: "Hat",
    classes: [
      "Scout",
      "Soldier",
      // 7 more
    ],
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/skull_horns_b_large.6bccad1a9449490aa6c4fe61dcdfd35cbd432b4e.png",
    market_hash_name: "The Spine-Chilling Skull 2011",
    market_qualities: [
      "Unique",
    ],
    original: {
      name: "Spine-Chilling Skull 2011",
      item_name: "#TF_Halloween_Skullcap2011",
      image_inventory: "backpack/player/items/all_class/skull_horns_b",
    },
    equip_regions: [
      "hat",
    ],
    paintable: true,
    holiday_restriction: null,
    stats: [
      {
        text: "This is a special Halloween 2011 item",
        type: "positive",
      },
    ],
    styles: [
      {
        name: "Spine-Tingling",
        image: null,
      },
      {
        name: "Spine-Cooling",
        image: null,
      },
      // 1 more
    ],
    collection: null,
    grade: null,
    first_sale_date: "2011-10-28",
  },
  // 1,938 more
]
```
