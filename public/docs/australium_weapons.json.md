# Australium weapons

Gold versions of some weapons. They're always Strange.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/australium_weapons.json
- Size: 22 KB, 19 items
- `weapon` is the normal version of the weapon.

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
| `market_hash_name` | `string` | Steam Community Market name of the Unique version, null when it isn't on the market |
| `market_qualities` | `string[]` | Qualities it's sold in on the market, like Strange or Vintage |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `slot` | `string` | Loadout slot |
| `weapon` | `object` { id, name, image } | The weapon it's based on |
| `festivized` | `object` { market_hash_name, image } | Market name and image of the Festivized version |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "australium-45",
    def_index: "45",
    def_indexes: [
      "45",
    ],
    name: "Australium Force-a-Nature",
    description: "This weapon reloads its entire clip at once",
    item_type: "Scattergun",
    classes: [
      "Scout",
    ],
    image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEIUwMeSBnuvQdBidr0CP6zD-8Mn-U55IJS3Hg4xFB_NbSzY…",
    market_hash_name: "Strange Australium Force-a-Nature",
    market_qualities: [
      "Strange",
    ],
    original: {
      name: "The Force-a-Nature",
      item_name: "#TF_Unique_Achievement_Scattergun_Double",
      image_inventory: "backpack/weapons/c_models/c_double_barrel_gold",
    },
    slot: "primary",
    weapon: {
      id: "weapon-45",
      name: "Force-a-Nature",
      image: "https://steamcdn-a.akamaihd.net/apps/440/icons/c_double_barrel_large.9ab38a942dfb488628d0c4db8b0e59fe57baa5ae.png",
    },
    festivized: {
      market_hash_name: "Strange Festivized Australium Force-a-Nature",
      image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEIUwMeSBnuvQdBidr0CP6zD-8Mn-U55IJS3Hg4xFB_NbSzY…",
    },
  },
  // 18 more
]
```
