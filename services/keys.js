import { getAttribute } from "../utils/gameData.js";
import { baseItem, ofCategory, ref } from "../utils/items.js";

const opens = key =>
    ofCategory("crate").filter(
        crate => String(getAttribute(crate, "decoded by itemdefindex")) === key.def_index
    );

export const getKeys = () =>
    ofCategory("key").map(item => ({
        ...baseItem(item),
        crates: opens(item).map(ref),
    }));
