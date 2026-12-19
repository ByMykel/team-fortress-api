import { baseItem, ofCategory } from "../utils/items.js";

export const getStrangeParts = () =>
    ofCategory("strange_part").map(item => ({
        ...baseItem(item),
        type: item.tool?.type === "strange_part" ? "part" : "filter",
    }));
