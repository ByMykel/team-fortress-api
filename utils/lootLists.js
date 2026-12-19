import { findCollection } from "./collections.js";
import { getAttribute, state } from "./gameData.js";

const SETTINGS = [
    "loot_list_header_desc",
    "loot_list_footer_desc",
    "hide_lootlist",
    "lootlist_job_templates",
    "lootlist_jobs",
];

const listForSeries = series => {
    state.listsBySeries ??= Object.fromEntries(
        Object.entries(state.itemsGame.revolving_loot_lists).map(([list, number]) => [String(number), list])
    );
    return state.listsBySeries[String(series)] ?? null;
};

// A loot list has item names, other loot lists and whole collections in it
const itemsInList = (name, seen = new Set()) => {
    const list = state.itemsGame.client_loot_lists[name];
    if (!list || seen.has(name)) return [];
    seen.add(name);

    return Object.entries(list).flatMap(([key, value]) => {
        if (SETTINGS.includes(key)) return [];
        if (key === "loot_list_collection") {
            const collection = findCollection(value);
            return state.items.filter(item => item.collection?.key === collection);
        }
        if (state.itemsGame.client_loot_lists[key]) return itemsInList(key, seen);
        return state.itemsByName[key] ? [state.itemsByName[key]] : [];
    });
};

const listOf = (crate, series = getAttribute(crate, "set supply crate series")) => {
    const fixed = getAttribute(crate, "loot list name");
    if (fixed) return fixed;
    return series === null ? null : listForSeries(series);
};

// Taunt crates pick from a range of def indexes instead of a list
const itemsInRange = crate => {
    const min = Number(getAttribute(crate, "shuffle crate item def min"));
    const max = Number(getAttribute(crate, "shuffle crate item def max"));
    return state.items.filter(item => item.def_index >= min && item.def_index <= max);
};

// Null when the game files don't say: crates that get their series when they drop,
// and a few old ones whose list was removed
export const crateContents = (crate, series) => {
    if (getAttribute(crate, "shuffle crate item def min") !== null) return itemsInRange(crate);
    const list = listOf(crate, series);
    return state.itemsGame.client_loot_lists[list] ? [...new Set(itemsInList(list))] : null;
};

export const rareNote = (crate, series) =>
    state.itemsGame.client_loot_lists[listOf(crate, series)]?.loot_list_footer_desc ??
    getAttribute(crate, "random drop line item footer desc");
