import { marketImage } from "../utils/marketNames.js";
import { baseItem, ofCategory, ref } from "../utils/items.js";
import { byDefIndex } from "../utils/gameData.js";

const goldStyle = item =>
    Object.values(item.visuals?.styles ?? {}).find(style => /_gold$/.test(style.image_inventory ?? ""));

export const getAustraliumWeapons = () => {
    // Reskins like the Festive Eyelander share the gold icon, the first one is kept
    const seen = new Set();
    const weapons = ofCategory("weapon")
        .sort(byDefIndex)
        .filter(item => {
            const style = goldStyle(item);
            if (!style || seen.has(style.image_inventory)) return false;
            seen.add(style.image_inventory);
            return true;
        });

    return weapons.map(item => {
        const base = baseItem(item);
        const icon = goldStyle(item).image_inventory;
        return {
            ...base,
            id: `australium-${item.def_index}`,
            name: `Australium ${base.name}`,
            image: marketImage(`Strange Australium ${item.english_name}`) ?? base.image,
            market_hash_name: `Strange Australium ${item.english_name}`,
            market_qualities: ["Strange"],
            slot: item.item_slot ?? null,
            weapon: ref(item),
            festivized: {
                market_hash_name: `Strange Festivized Australium ${item.english_name}`,
                image: marketImage(`Festivized Australium ${item.english_name}`),
            },
            original: { ...base.original, image_inventory: icon },
        };
    });
};
