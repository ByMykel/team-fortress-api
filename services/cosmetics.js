import { collectionFields } from "../utils/collections.js";
import { baseItem, firstSaleDate, ofCategory, styles } from "../utils/items.js";
import { getStats } from "../utils/stats.js";
import { isFlag } from "../utils/helpers.js";

const equipRegions = item => {
    if (item.equip_regions) return Object.keys(item.equip_regions);
    return item.equip_region ? [item.equip_region] : [];
};

export const getCosmetics = () =>
    ofCategory("cosmetic").map(item => ({
        ...baseItem(item),
        equip_regions: equipRegions(item),
        paintable: isFlag(item.capabilities?.paintable),
        holiday_restriction: item.holiday_restriction ?? null,
        stats: getStats(item),
        styles: styles(item),
        ...collectionFields(item),
        first_sale_date: firstSaleDate(item),
    }));
