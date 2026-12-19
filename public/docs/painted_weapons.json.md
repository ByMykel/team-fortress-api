# Painted weapons

A war paint applied to a weapon, like the Team Serviced Rescue Ranger.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/painted_weapons.json
- Size: 16.5 MB, 6,477 items
- The game doesn't list these, any war paint works on any weapon with `paintable: true`. Only the ones that have been on the Steam market are here.
- `variants` has one entry per wear, with its `market_hash_name` and image.
- The Festivized, Strange and Unusual versions go before the name on the market: `Strange Festivized Team Serviced Rescue Ranger (Field-Tested)`.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `item_type` | `string` | Item type, like Hat or Rocket Launcher |
| `classes` | `string[]` | Classes that can use it, empty when all can |
| `image` | `string` | Image URL |
| `slot` | `string` | Loadout slot |
| `paint_kit` | `number` | War paint id |
| `weapon` | `object` { id, name, image } | The weapon it's based on |
| `war_paint` | `object` { id, name, image } | The war paint on it |
| `collection` | `object` { id, name, image } | Collection it's in |
| `grade` | `object` { id, name, color } | Grade name and hex color |
| `variants` | `object[]` { wear, market_hash_name, image } | One entry per wear, with its market name and image |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "painted-weapon-37-102",
    name: "Wrapped Reviver Mk.II Übersaw",
    item_type: "Bonesaw",
    classes: [
      "Medic",
    ],
    image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkY…",
    slot: "melee",
    paint_kit: 102,
    weapon: {
      id: "weapon-37",
      name: "Übersaw",
      image: "https://steamcdn-a.akamaihd.net/apps/440/icons/c_ubersaw_large.a7f3a79c2dc2f23f0e5060b37d581c1f0e9d653f.png",
    },
    war_paint: {
      id: "war-paint-16102",
      name: "Wrapped Reviver Mk.II",
      image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkY…",
    },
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
        market_hash_name: "Wrapped Reviver Mk.II Übersaw (Factory New)",
        image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkY…",
      },
      {
        wear: "Minimal Wear",
        market_hash_name: "Wrapped Reviver Mk.II Übersaw (Minimal Wear)",
        image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkY…",
      },
      // 3 more
    ],
  },
  // 6,476 more
]
```
