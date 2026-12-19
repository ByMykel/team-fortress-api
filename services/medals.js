import { baseItem, ofCategory } from "../utils/items.js";

export const getMedals = () => ofCategory("medal").map(baseItem);
