import { state } from "../utils/gameData.js";
import { isListed, ref } from "../utils/items.js";
import { kept } from "../utils/marketNames.js";
import { getStats } from "../utils/stats.js";
import { $t } from "../utils/translations.js";
import { slug } from "../utils/helpers.js";

export const getItemSets = () =>
    Object.entries(state.itemsGame.item_sets).map(([key, set]) => {
        const items = Object.keys(set.items ?? {})
            .map(name => state.itemsByName[name])
            .filter(item => item && isListed(kept(item)))
            .map(ref);
        return {
            id: `set-${slug(key)}`,
            name: $t(set.name) ?? key,
            image: items[0]?.image ?? null,
            items,
            bonus: getStats({ attributes: set.attributes }),
            original: { name: key },
        };
    });
