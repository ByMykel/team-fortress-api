# Killstreak kits

Killstreak kits and fabricators, one per weapon and tier.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/killstreak_kits.json
- Size: 546 KB, 790 items
- `tier` is 1 for Killstreak, 2 for Specialized and 3 for Professional.
- Only weapons with a kit that has been on the Steam market are here.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `type` | `string` | Type |
| `tier` | `number` | 1 Killstreak, 2 Specialized, 3 Professional |
| `image` | `string` | Image URL |
| `market_hash_name` | `string` | Steam Community Market name of the Unique version, null when it isn't on the market |
| `target` | `object` { id, name, image } | Item it can be used on |
| `original` (optional) | `object` { image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "killstreak-fabricator-2-35",
    name: "Specialized Killstreak Kritzkrieg Kit Fabricator",
    type: "fabricator",
    tier: 2,
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/professional_kit_large.386bfdf01ce69a0764aae7f2b7bc34137bc90a61.png",
    market_hash_name: "Specialized Killstreak Kritzkrieg Kit Fabricator",
    target: {
      id: "weapon-35",
      name: "Kritzkrieg",
      image: "https://steamcdn-a.akamaihd.net/apps/440/icons/c_overhealer_large.ae4b95d05aa93b1c4230078081ba335745130058.png",
    },
    original: {
      image_inventory: "backpack/crafting/professional_kit",
    },
  },
  // 789 more
]
```
