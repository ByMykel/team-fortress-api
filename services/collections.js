import {
    collectionCrates,
    collectionItems,
    collectionRef,
    getGrade,
    subCollections,
} from "../utils/collections.js";
import { state } from "../utils/gameData.js";
import { ref } from "../utils/items.js";
import { $t } from "../utils/translations.js";

export const getCollections = () =>
    Object.entries(state.itemsGame.item_collections).map(([key, collection]) => ({
        ...collectionRef(key),
        description: $t(collection.description),
        crates: collectionCrates(key).map(ref),
        collections: subCollections(key).map(collectionRef),
        items: collectionItems(key).map(item => ({ ...ref(item), grade: getGrade(item.collection.grade) })),
        original: { name: key },
    }));
