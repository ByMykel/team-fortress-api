# Item sets

Weapons and cosmetics that go together.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/item_sets.json
- Size: 56 KB, 73 items
- `image` is the image of the first item.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `image` | `string` | Image URL |
| `items` | `object[]` { id, name, image } | Items in it |
| `bonus` | `object[]` { text, type } | What you get for wearing the full set, empty for most sets |
| `original` | `object` { name } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "set-polycount-pyro",
    name: "The Gas Jockey's Gear",
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/c_degreaser_large.275364c9c33d7c25bb4de321c2d6f43a0f5d8885.png",
    items: [
      {
        id: "weapon-215",
        name: "Degreaser",
        image: "https://steamcdn-a.akamaihd.net/apps/440/icons/c_degreaser_large.275364c9c33d7c25bb4de321c2d6f43a0f5d8885.png",
      },
      {
        id: "weapon-214",
        name: "Powerjack",
        image: "https://steamcdn-a.akamaihd.net/apps/440/icons/c_powerjack_large.283c33ec19ae8da05d1a8fa3e1fe4f97668068a8.png",
      },
      // 1 more
    ],
    bonus: [
      {
        text: "Leave a Calling Card on your victims",
        type: "positive",
      },
    ],
    original: {
      name: "polycount_pyro",
    },
  },
  // 72 more
]
```
