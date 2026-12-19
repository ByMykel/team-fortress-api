import { baseItem, firstSaleDate, ofCategory } from "../utils/items.js";

export const getTaunts = () =>
    ofCategory("taunt").map(item => ({
        ...baseItem(item),
        first_sale_date: firstSaleDate(item),
    }));
