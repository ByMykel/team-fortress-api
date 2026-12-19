import { getAttribute } from "../utils/gameData.js";
import { baseItem, itemImage, ofCategory } from "../utils/items.js";

const toHex = value => (value ? `#${Number(value).toString(16).padStart(6, "0").toUpperCase()}` : null);

export const getPaints = () =>
    ofCategory("paint")
        .map(item => {
            const red = toHex(getAttribute(item, "set item tint RGB"));
            const blu = toHex(getAttribute(item, "set item tint RGB 2"));
            return {
                ...baseItem(item),
                image: itemImage(item),
                color: red,
                color_blu: blu && blu !== red ? blu : null,
            };
        })
        // "Paint Can" is the template, it has no color
        .filter(paint => paint.color);
