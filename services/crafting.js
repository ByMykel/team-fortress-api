import { baseItem, ofCategory } from "../utils/items.js";

export const getCrafting = () => ofCategory("crafting").map(baseItem);
