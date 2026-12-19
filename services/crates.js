import { collectionRef, findCollection } from "../utils/collections.js";
import { getAttribute, state, toolTarget } from "../utils/gameData.js";
import { isListed, baseItem, ofCategory, ref } from "../utils/items.js";
import { crateContents, rareNote } from "../utils/lootLists.js";
import { kept, marketSeries } from "../utils/marketNames.js";
import { $t } from "../utils/translations.js";
import { getKillstreakKits } from "./killstreakKits.js";

// Crates drop "Flaregun Killstreakifier Basic", which is the Killstreak Flare Gun Kit
const asKit = (item, kits) => {
    const tier = getAttribute(item, "killstreak tier");
    const target = toolTarget(item);
    return target ? kits.get(`killstreak-kit-${tier}-${kept(target).def_index}`) : null;
};

const contents = (crate, series, kits) => {
    const items = crateContents(crate, series);
    if (!items) return null;
    const refs = items.map(item => {
        if (item.tool?.type === "killstreakifier") return asKit(item, kits);
        const listed = kept(item);
        return isListed(listed) ? ref(listed) : null;
    });
    return [...new Map(refs.filter(Boolean).map(entry => [entry.id, entry])).values()];
};

export const getCrates = () => {
    const kits = new Map(
        getKillstreakKits().map(kit => [kit.id, { id: kit.id, name: kit.name, image: kit.image }])
    );
    return ofCategory("crate").map(item => {
        const key = state.itemsByDefIndex[getAttribute(item, "decoded by itemdefindex")];
        const collection = findCollection(item.collection_reference);
        const base = baseItem(item);
        // Crates that get their series when they drop have none in the game files,
        // so the series comes from the market listings
        const fixedSeries = getAttribute(item, "set supply crate series");
        const seriesOnMarket = fixedSeries === null && !base.market_hash_name ? marketSeries(item) : [];
        const onlySeries = seriesOnMarket.length === 1 ? seriesOnMarket[0] : null;
        return {
            ...base,
            market_hash_name:
                base.market_hash_name ?? (onlySeries ? `${item.english_name} Series #${onlySeries}` : null),
            series: fixedSeries ?? onlySeries,
            market_series: seriesOnMarket.length > 1 ? seriesOnMarket : null,
            key: key ? ref(key) : null,
            collection: collection ? collectionRef(collection) : null,
            contains: contents(item, fixedSeries ?? onlySeries, kits),
            rare_note: $t(rareNote(item, fixedSeries ?? onlySeries)),
        };
    });
};
