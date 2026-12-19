# War paints

War paints, like Team Serviced. They can go on any weapon with `paintable: true`.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/war_paints.json
- Size: 435 KB, 163 items
- `variants` has one entry per wear, with its `market_hash_name` and image.
- A painted weapon on the market is named `<war paint> <weapon> (<wear>)`, like `Team Serviced Rescue Ranger (Field-Tested)`.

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
| `paint_kit` | `number` | War paint id |
| `collection` | `object` { id, name, image } | Collection it's in |
| `grade` | `object` { id, name, color } | Grade name and hex color |
| `variants` | `object[]` { wear, market_hash_name, image } | One entry per wear, with its market name and image |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "war-paint-16102",
    def_index: "16102",
    def_indexes: [
      "16102",
    ],
    name: "Wrapped Reviver Mk.II",
    description: "Can be redeemed for an item with the same pattern.",
    item_type: "War Paint",
    classes: [],
    image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkY…",
    market_hash_name: null,
    market_qualities: [],
    original: {
      name: "Paintkit 102",
      item_name: "#TF_PaintKitTool",
      image_inventory: "backpack/items/paintkit_tool",
    },
    paint_kit: 102,
    collection: {
      id: "collection-campaign3paintkits-contract1-collection",
      name: "Decorated War Hero Collection",
      image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkY…",
    },
    grade: {
      id: "grade-mythical",
      name: "Commando",
      color: "#8847FF",
    },
    variants: [
      {
        wear: "Factory New",
        market_hash_name: "Wrapped Reviver Mk.II War Paint (Factory New)",
        image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkY…",
      },
      {
        wear: "Minimal Wear",
        market_hash_name: "Wrapped Reviver Mk.II War Paint (Minimal Wear)",
        image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkY…",
      },
      // 3 more
    ],
  },
  // 162 more
]
```
