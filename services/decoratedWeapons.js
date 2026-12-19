import { collectionFields } from "../utils/collections.js";
import { paintKit, state } from "../utils/gameData.js";
import { baseItem, bestWearImage, ofCategory, ref, wearVariants } from "../utils/items.js";
import { isFlag } from "../utils/helpers.js";

const plainWeapon = skin =>
    state.items.find(
        item => item.category === "weapon" && item.item_class === skin.item_class && isFlag(item.baseitem)
    );

export const getDecoratedWeapons = () =>
    ofCategory("decorated_weapon").map(item => {
        const base = baseItem(item);
        const variants = wearVariants(item.english_name);
        const weapon = plainWeapon(item);
        return {
            ...base,
            // The game icon is the unpainted weapon
            image: bestWearImage(variants) ?? base.image,
            slot: item.item_slot,
            paint_kit: paintKit(item),
            weapon: weapon ? ref(weapon) : null,
            ...collectionFields(item),
            variants,
        };
    });
