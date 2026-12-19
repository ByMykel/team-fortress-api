import { GRADE_COLORS } from "../constants.js";
import { state } from "./gameData.js";
import { itemImage, ofCategory } from "./items.js";
import { $t } from "./translations.js";
import { equalsIgnoreCase, slug } from "./helpers.js";

// Crates write the collection name in a different case than item_collections
export const findCollection = name =>
    Object.keys(state.itemsGame.item_collections).find(key => equalsIgnoreCase(key, name));

export const getGrade = key => {
    if (!key) return null;
    const grade = state.itemsGame.rarities[key];
    return {
        id: `grade-${key}`,
        name: $t(grade?.loc_key_weapon) ?? $t(grade?.loc_key) ?? key,
        color: GRADE_COLORS[key] ?? null,
    };
};

const gradeValue = item => Number(state.itemsGame.rarities[item.collection.grade]?.value ?? 0);

export const collectionItems = key =>
    state.items
        .filter(item => item.collection?.key === key && item.display_name && item.category !== "other")
        .sort((a, b) => gradeValue(b) - gradeValue(a));

export const collectionCrates = key =>
    ofCategory("crate").filter(crate => equalsIgnoreCase(crate.collection_reference, key));

// Master collections like "The Gun Mettle Collections" list dummy items that point to collections
export const subCollections = key =>
    Object.entries(state.itemsGame.item_collections[key].items ?? {})
        .flatMap(([name, value]) => (typeof value === "object" ? Object.keys(value) : [name]))
        .map(name => findCollection(state.itemsByName[name]?.collection_reference))
        .filter(Boolean);

const collectionImage = key => {
    const images = state.collectionImages;
    if (!images.has(key)) {
        const crate = collectionCrates(key)[0];
        const best = collectionItems(key)[0];
        const image =
            (crate && itemImage(crate)) ??
            (best && itemImage(best)) ??
            subCollections(key).map(collectionImage).find(Boolean);
        images.set(key, image ?? null);
    }
    return images.get(key);
};

export const collectionRef = key => ({
    id: `collection-${slug(key)}`,
    name: $t(state.itemsGame.item_collections[key].name) ?? key,
    image: collectionImage(key),
});

export const collectionFields = item => ({
    collection: item.collection ? collectionRef(item.collection.key) : null,
    grade: getGrade(item.collection?.grade),
});
