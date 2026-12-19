# Crafting

Metal, class and slot tokens.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/crafting.json
- Size: 31 KB, 52 items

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

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "crafting-725",
    def_index: "725",
    def_indexes: [
      "725",
    ],
    name: "Tour of Duty Ticket",
    description: "Present this ticket in Mann vs. Machine to play Mann Up Mode on an official server to earn rare items and track progress on your Tour of Duty Badge.",
    item_type: "Ticket",
    classes: [],
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/mvm_ticket_large.c5057154f4fc93c0f5c667f69a988971b19bb95f.png",
    market_hash_name: "Tour of Duty Ticket",
    market_qualities: [
      "Unique",
    ],
    original: {
      name: "Tour of Duty Ticket",
      item_name: "#TF_MvM_ChallengeTicket",
      image_inventory: "backpack/crafting/mvm_ticket",
    },
  },
  // 51 more
]
```
