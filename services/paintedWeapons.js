import { collectionFields } from "../utils/collections.js";
import { paintKit } from "../utils/gameData.js";
import { baseItem, bestWearImage, ofCategory, ref, wearVariants } from "../utils/items.js";

// The game doesn't list these, any war paint works on any paintable weapon.
// Only the ones that have been on the market are kept.
export const getPaintedWeapons = () => {
    const weapons = ofCategory("weapon").filter(item => item.prefabs.has("paintkit_base"));
    const warPaints = ofCategory("war_paint");

    return weapons.flatMap(weapon => {
        const base = baseItem(weapon);
        return warPaints.flatMap(warPaint => {
            const kit = paintKit(warPaint);
            const variants = wearVariants(`${warPaint.english_name} ${weapon.english_name}`);
            const image = bestWearImage(variants);
            if (!image) return [];
            return {
                id: `painted-weapon-${weapon.def_index}-${kit}`,
                name: `${warPaint.display_name} ${base.name}`,
                item_type: base.item_type,
                classes: base.classes,
                image,
                slot: weapon.item_slot ?? null,
                paint_kit: kit,
                weapon: ref(weapon),
                war_paint: ref(warPaint),
                ...collectionFields(warPaint),
                variants,
            };
        });
    });
};
