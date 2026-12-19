# Collections

Collections and their items, best grade first.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/collections.json
- Size: 361 KB, 68 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `image` | `string` | Image URL |
| `description` | `string \| null` | In-game description |
| `crates` | `object[]` { id, name, image } | Crates it opens, or the case of a collection |
| `collections` | `object[]` { id, name, image } | The collections in it, for groups like The Gun Mettle Collections |
| `items` | `object[]` { id, name, image, grade } | Items in it |
| `original` | `object` { name } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "collection-concealed-killer-collection",
    name: "Concealed Killer Collection",
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/weapons_case_01_concealed_large.62927c470a5362e8857e339ffdf5a4755ece16eb.png",
    description: "Items from the Concealed Killer Collection:",
    crates: [
      {
        id: "crate-5806",
        name: "The Concealed Killer Weapons Case",
        image: "https://steamcdn-a.akamaihd.net/apps/440/icons/weapons_case_01_concealed_large.62927c470a5362e8857e339ffdf5a4755ece16eb.png",
      },
    ],
    collections: [],
    items: [
      {
        id: "decorated-weapon-15013",
        name: "Red Rock Roscoe Pistol",
        image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPfflD…",
        grade: {
          id: "grade-ancient",
          name: "Elite",
          color: "#EB4B4B",
        },
      },
      {
        id: "decorated-weapon-15014",
        name: "Sand Cannon Rocket Launcher",
        image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffkD…",
        grade: {
          id: "grade-ancient",
          name: "Elite",
          color: "#EB4B4B",
        },
      },
      // 13 more
    ],
    original: {
      name: "Concealed_killer_collection",
    },
  },
  // 67 more
]
```
