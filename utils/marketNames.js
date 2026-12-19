import { byDefIndex, getAttribute, hasAttribute, state } from "./gameData.js";
import { isFlag } from "./helpers.js";

const SOLD_AS_ITEMS = [
    "weapon",
    "cosmetic",
    "taunt",
    "crate",
    "key",
    "paint",
    "strange_part",
    "tool",
    "crafting",
];

const QUALITIES = [
    "Unique",
    "Strange",
    "Vintage",
    "Genuine",
    "Haunted",
    "Collector's",
    "Unusual",
    "Community",
    "Self-Made",
    "Valve",
    "Normal",
];

// Words a market name can have before the item name, after the quality
const MODIFIERS = [
    "Non-Craftable",
    "Festivized",
    "Killstreak",
    "Specialized Killstreak",
    "Professional Killstreak",
];

const gameMarketName = item => {
    if (!SOLD_AS_ITEMS.includes(item.category)) return null;

    if (item.category === "crate") {
        const series = getAttribute(item, "set supply crate series");
        // These get their series when they drop, so the market name always has one:
        // "Mann Co. Supply Crate Series #45"
        if (
            series === null &&
            !hasAttribute(item, "loot list name") &&
            !hasAttribute(item, "can shuffle crate contents")
        )
            return null;
        // Cases don't have the series in their market name
        if (series !== null && !item.english_name.endsWith(" Case"))
            return `${item.english_name} Series #${series}`;
    }

    // "The" is only used in Unique quality
    return isFlag(item.propername) ? `The ${item.english_name}` : item.english_name;
};

export const isOnMarket = name => state.marketNames.has(name);

// Quality and killstreak don't change the icon. Festivized, Australium and paint do, so they stay.
const ICON_PREFIXES = [
    ...QUALITIES,
    "Decorated",
    "Non-Craftable",
    ...MODIFIERS.filter(m => m !== "Festivized"),
    "The",
];

const stripPrefix = (name, prefixes) => {
    const prefix = prefixes.find(prefix => name.startsWith(`${prefix} `));
    return prefix ? { prefix, rest: name.slice(prefix.length + 1) } : { prefix: null, rest: name };
};

const stripOne = name => {
    const { prefix, rest } = stripPrefix(name, ICON_PREFIXES);
    return prefix ? rest : null;
};

const plainName = name => {
    let plain = name;
    for (let next = stripOne(plain); next; next = stripOne(plain)) plain = next;
    return plain;
};

// A name without listings of its own can use one with quality or killstreak in front:
// "Team Serviced Rescue Ranger (Field-Tested)" is only sold as "Strange Team Serviced ...".
// The fewest prefixes removed wins.
const marketImages = () => {
    if (state.marketImages) return state.marketImages;
    const best = new Map();
    const add = (name, depth, url) => {
        if (!best.has(name) || best.get(name).depth > depth) best.set(name, { depth, url });
    };
    for (const [name, url] of Object.entries(state.market)) {
        let depth = 0;
        for (let current = name; current; current = stripOne(current)) add(current, depth++, url);
        // Festivized sits between the qualities: "Strange Festivized Professional Killstreak X"
        if (name.includes("Festivized "))
            add(`Festivized ${plainName(name.replace("Festivized ", ""))}`, 10, url);
    }
    state.marketImages = best;
    return best;
};

export const marketImage = name => {
    const found = name && marketImages().get(name);
    return found?.url ?? null;
};

// Series numbers of "<name> Series #<n>" listings on the market
export const marketSeries = item => {
    const prefix = `${item.english_name} Series #`;
    return [...state.marketNames]
        .filter(name => name.startsWith(prefix))
        .map(name => Number(name.slice(prefix.length)))
        .filter(Number.isInteger)
        .sort((a, b) => a - b);
};

// The Unique name, only when it's sold on the market. The Unique Kritzkrieg isn't, the Strange one is.
export const marketName = item => {
    const name = gameMarketName(item);
    return name && isOnMarket(name) ? name : null;
};

const stripModifiers = name => {
    const { prefix, rest } = stripPrefix(name, MODIFIERS);
    return prefix ? stripModifiers(rest) : name;
};

const qualitiesByName = () => {
    if (state.qualitiesByName) return state.qualitiesByName;
    state.qualitiesByName = new Map();
    for (const name of state.marketNames) {
        const { prefix: quality, rest } = stripPrefix(name, QUALITIES);
        const base = stripModifiers(rest);
        if (!state.qualitiesByName.has(base)) state.qualitiesByName.set(base, new Set());
        state.qualitiesByName.get(base).add(quality ?? "Unique");
    }
    return state.qualitiesByName;
};

// Qualities this item is sold in: "Strange" means "Strange Kritzkrieg" is on the market
export const marketQualities = item => {
    if (!SOLD_AS_ITEMS.includes(item.category)) return [];
    const found = new Set([
        ...(qualitiesByName().get(item.english_name) ?? []),
        ...(qualitiesByName().get(`The ${item.english_name}`) ?? []),
    ]);
    return QUALITIES.filter(quality => found.has(quality));
};

// Stock weapons, promo copies and old keys are in the game files several times under one
// market name. They're one entry: the tradable copy, so not the stock one (baseitem).
const isBaseItem = item => isFlag(item.baseitem);

const sameItems = () => {
    if (state.sameItems) return state.sameItems;

    const byName = new Map();
    for (const item of state.items) {
        if (!item.english_name || !SOLD_AS_ITEMS.includes(item.category)) continue;
        const key = `${item.category}:${gameMarketName(item) ?? item.english_name}`;
        if (!byName.has(key)) byName.set(key, []);
        byName.get(key).push(item);
    }

    state.sameItems = new Map();
    for (const list of byName.values()) {
        const sorted = [...list].sort((a, b) => isBaseItem(a) - isBaseItem(b) || byDefIndex(a, b));
        for (const item of list) state.sameItems.set(item, sorted);
    }
    return state.sameItems;
};

const copiesOf = item => sameItems().get(item) ?? [item];

export const kept = item => copiesOf(item)[0];

export const isStock = item => copiesOf(item).some(isBaseItem);

export const defIndexes = item =>
    copiesOf(item)
        .map(copy => copy.def_index)
        .sort((a, b) => a - b);
