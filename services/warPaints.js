import { collectionFields } from "../utils/collections.js";
import { paintKit } from "../utils/gameData.js";
import { baseItem, bestWearImage, ofCategory, wearVariants } from "../utils/items.js";

export const getWarPaints = () =>
    ofCategory("war_paint").map(item => {
        const base = baseItem(item);
        const variants = wearVariants(`${item.english_name} War Paint`);
        return {
            ...base,
            // Every war paint has the same game icon
            image: bestWearImage(variants) ?? base.image,
            paint_kit: paintKit(item),
            ...collectionFields(item),
            variants,
        };
    });
