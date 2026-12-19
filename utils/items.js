import { WEARS } from "../constants.js";
import { getImage, state } from "./gameData.js";
import { defIndexes, kept, marketImage, marketName, marketQualities } from "./marketNames.js";
import { $t } from "./translations.js";
import { capitalize, slug } from "./helpers.js";

const LISTED = [
    "weapon",
    "decorated_weapon",
    "war_paint",
    "cosmetic",
    "taunt",
    "medal",
    "crate",
    "key",
    "paint",
    "strange_part",
    "tool",
    "crafting",
];

// Items with no icon anywhere are internal ones nobody can own, like Powerups and quests
export const isListed = item =>
    LISTED.includes(item.category) &&
    Boolean(item.english_name) &&
    kept(item) === item &&
    Boolean(getImage(item));

export const ofCategory = category =>
    state.items.filter(item => item.category === category && isListed(item));

const itemId = item => `${slug(item.category)}-${item.def_index}`;

export const baseItem = item => ({
    id: itemId(item),
    def_index: item.def_index,
    def_indexes: defIndexes(item),
    name: item.display_name,
    description: $t(item.item_description),
    item_type: $t(item.item_type_name),
    classes: item.classes.map(capitalize),
    image: getImage(item) ?? marketImage(marketName(item)),
    market_hash_name: marketName(item),
    market_qualities: marketQualities(item),
    original: {
        name: item.name,
        item_name: item.item_name ?? null,
        image_inventory: item.image_inventory ?? null,
    },
});

export const wearVariants = name =>
    WEARS.map(wear => ({
        wear,
        market_hash_name: `${name} (${wear})`,
        image: marketImage(`${name} (${wear})`),
    }));

export const bestWearImage = variants => variants.find(variant => variant.image)?.image ?? null;

// The game icon of paints, war paints and skins doesn't show the paint, the market image does
export const itemImage = item => {
    if (item.category === "war_paint")
        return bestWearImage(wearVariants(`${item.english_name} War Paint`)) ?? getImage(item);
    if (item.category === "paint") return marketImage(item.english_name) ?? getImage(item);
    if (item.category === "decorated_weapon")
        return bestWearImage(wearVariants(item.english_name)) ?? getImage(item);
    return getImage(item);
};

export const ref = item => {
    const entry = kept(item);
    return { id: itemId(entry), name: entry.display_name, image: itemImage(entry) };
};

export const styles = item =>
    Object.values(item.visuals?.styles ?? {})
        .filter(style => style.name)
        .map(style => ({
            name: $t(style.name) ?? style.name,
            image: getImage(style),
        }));

export const firstSaleDate = item => item.first_sale_date?.replaceAll("/", "-") ?? null;
