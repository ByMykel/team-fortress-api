import { CLASSES, ECONOMY_IMAGES, ITEMS_GAME, STATIC_IMAGES, WEAPON_SLOTS } from "../constants.js";
import { load } from "./load.js";
import { $tOr, getPaintKitName, inEnglish } from "./translations.js";
import { isObject, merge, oneLine } from "./helpers.js";

export const state = {};

const prefabNames = item => (item.prefab ?? "").split(" ").filter(Boolean);

// Prefabs can use other prefabs
const resolvePrefabs = (item, prefabs, seen = new Set()) => {
    let base = {};
    for (const name of prefabNames(item)) {
        if (!prefabs[name] || seen.has(name)) continue;
        base = merge(base, resolvePrefabs(prefabs[name], prefabs, new Set([...seen, name])));
    }
    const { prefab, ...rest } = item;
    return merge(base, rest);
};

const allPrefabNames = (item, prefabs, names = new Set()) => {
    for (const name of prefabNames(item)) {
        if (names.has(name) || !prefabs[name]) continue;
        names.add(name);
        allPrefabNames(prefabs[name], prefabs, names);
    }
    return names;
};

export const getAttribute = (item, name) =>
    item.attributes?.[name]?.value ?? item.static_attrs?.[name] ?? null;

export const hasAttribute = (item, name) => getAttribute(item, name) !== null;

export const paintKit = item => Number(getAttribute(item, "paintkit_proto_def_index"));

// The item a tool or a killstreak kit is for
export const toolTarget = item => state.itemsByDefIndex[getAttribute(item, "tool target item")];

export const byDefIndex = (a, b) => a.def_index - b.def_index;

const getCategory = item => {
    const tool = item.tool?.type;
    // Shown in the Mann Co. Catalog, not real items
    if (item.name.endsWith(" (Armory)") || item.prefabs.has("dummy_item")) return "other";
    if (item.item_slot === "taunt") return "taunt";
    if (item.item_class === "supply_crate") return "crate";
    if (tool === "decoder_ring") return "key";
    if (tool === "paint_can") return "paint";
    // Kits are in killstreak_kits, one per weapon
    if (tool === "killstreakifier") return "other";
    // Template for every war paint, not a real item
    if (tool === "paintkit") return item.name === "Paintkit" ? "other" : "war_paint";
    if (tool === "strange_part" || tool === "strange_part_restriction") return "strange_part";
    // All-class melee like the Frying Pan
    if (item.item_class === "saxxy") return "weapon";
    if (item.item_class === "craft_item" || item.item_class === "class_token") return "crafting";
    if (WEAPON_SLOTS.includes(item.item_slot)) {
        return hasAttribute(item, "paintkit_proto_def_index") ? "decorated_weapon" : "weapon";
    }
    // Promo badges use the medal equip region too, they're cosmetics
    if (item.prefabs.has("tournament_medal") || item.prefabs.has("ttg_badge")) return "medal";
    if (item.item_slot === "head" || item.item_slot === "misc") return "cosmetic";
    if (item.item_class === "tool" || item.item_slot === "action") return "tool";
    return "other";
};

// Collections list their items by name, some grouped by grade
const collectionsByItemName = itemsGame => {
    const byName = {};
    for (const [key, collection] of Object.entries(itemsGame.item_collections)) {
        for (const [grade, items] of Object.entries(collection.items ?? {})) {
            if (!isObject(items)) {
                byName[grade] = { key, grade: null };
                continue;
            }
            for (const name of Object.keys(items)) byName[name] = { key, grade };
        }
    }
    return byName;
};

const getName = item => {
    if (item.category === "war_paint") return getPaintKitName(paintKit(item));
    if (item.category === "decorated_weapon")
        return `${getPaintKitName(paintKit(item))} ${$tOr(item.item_name)}`;
    return $tOr(item.item_name) ?? item.name;
};

// A few case names have a line break in them
export const setNames = () => {
    for (const item of state.items) {
        item.display_name = oneLine(getName(item));
        item.english_name ??= oneLine(inEnglish(() => getName(item)));
    }
};

export const getImage = item =>
    item.image_inventory ? (state.images[item.image_inventory.toLowerCase()] ?? null) : null;

export const loadGameData = async () => {
    const [itemsGame, images, market] = await Promise.all([
        load(ITEMS_GAME),
        load(STATIC_IMAGES),
        load(ECONOMY_IMAGES),
    ]);
    state.itemsGame = itemsGame.items_game;
    state.marketImages = null;
    state.sameItems = null;
    state.qualitiesByName = null;
    state.attributeDefinitions = null;
    state.listsBySeries = null;
    state.collectionImages = new Map();

    // image_inventory isn't always lowercase, the icon paths are
    state.images = Object.fromEntries(Object.entries(images).map(([key, url]) => [key.toLowerCase(), url]));
    state.market = market;
    state.marketNames = new Set(Object.keys(state.market));

    const { items, prefabs } = state.itemsGame;
    const collections = collectionsByItemName(state.itemsGame);

    state.items = Object.entries(items)
        .filter(([defIndex]) => defIndex !== "default")
        .map(([defIndex, raw]) => {
            const item = resolvePrefabs(raw, prefabs);
            const parsed = {
                ...item,
                def_index: defIndex,
                classes: CLASSES.filter(name => item.used_by_classes?.[name] !== undefined),
                prefabs: allPrefabNames(raw, prefabs),
                collection: collections[item.name] ?? null,
            };
            parsed.category = getCategory(parsed);
            return parsed;
        });

    state.itemsByName = Object.fromEntries(state.items.map(item => [item.name, item]));
    state.itemsByDefIndex = Object.fromEntries(state.items.map(item => [item.def_index, item]));
};
