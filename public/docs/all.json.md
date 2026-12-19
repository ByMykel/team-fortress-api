# All items

Every item from every list in a single object, keyed by `id`.

- URL: https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api/en/all.json
- Size: 26.7 MB, 18,620 items
- This one is big because of the medals and painted weapons. Use the smaller lists unless you need to look up any item by `id`.

## Schema

An object keyed by item `id`. Each item looks the same as it does in its own list.

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
{
  "weapon-208": {
    id: "weapon-208",
    def_index: "208",
    def_indexes: [
      "21",
      "208",
    ],
    name: "Flame Thrower",
    description: "Afterburn reduces Medi Gun healing and resist shield effects.\nAlt-Fire: Release a blast of air that pushes enemies and projectiles and extinguishes teammates th…",
    item_type: "Flame Thrower",
    classes: [
      "Pyro",
    ],
    image: "https://steamcdn-a.akamaihd.net/apps/440/icons/c_flamethrower_large.8e40da0e6d0cd29cf61714512207c90972c10a5f.png",
    market_hash_name: null,
    market_qualities: [
      "Unique",
      "Strange",
    ],
    original: {
      name: "Upgradeable TF_WEAPON_FLAMETHROWER",
      item_name: "#TF_Weapon_FlameThrower",
      image_inventory: "backpack/weapons/c_models/c_flamethrower/c_flamethrower",
    },
    slot: "primary",
    slots: {
      Pyro: "primary",
    },
    item_class: "tf_weapon_flamethrower",
    stock: true,
    paintable: true,
    festivized: {
      market_hash_name: "Festivized Flame Thrower",
      image: "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664Ma2gltnQB2Mfe9I…",
    },
    stats: [
      {
        text: "Extinguishing teammates restores 20 health",
        type: "positive",
      },
    ],
    styles: [],
    first_sale_date: "2010-09-29",
  },
  // 18,619 more ids
}
```
