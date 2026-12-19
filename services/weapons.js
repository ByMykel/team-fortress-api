import { baseItem, firstSaleDate, ofCategory, styles } from "../utils/items.js";
import { isStock, marketImage } from "../utils/marketNames.js";
import { getStats } from "../utils/stats.js";
import { capitalize, isFlag } from "../utils/helpers.js";

// The Shotgun is a primary for the Engineer and a secondary for everyone else
const slotsByClass = item =>
    Object.fromEntries(
        Object.entries(item.used_by_classes ?? {}).map(([name, slot]) => [
            capitalize(name),
            isFlag(slot) ? item.item_slot : slot,
        ])
    );

const festivized = item =>
    isFlag(item.tags?.can_be_festivized)
        ? {
              market_hash_name: `Festivized ${item.english_name}`,
              image: marketImage(`Festivized ${item.english_name}`),
          }
        : null;

export const getWeapons = () =>
    ofCategory("weapon").map(item => ({
        ...baseItem(item),
        slot: item.item_slot ?? (item.item_class === "saxxy" ? "melee" : null),
        slots: slotsByClass(item),
        item_class: item.item_class ?? null,
        stock: isStock(item),
        paintable: item.prefabs.has("paintkit_base"),
        festivized: festivized(item),
        stats: getStats(item),
        styles: styles(item),
        first_sale_date: firstSaleDate(item),
    }));
