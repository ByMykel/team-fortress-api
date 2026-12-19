import { byDefIndex, getImage, hasAttribute, state } from "../utils/gameData.js";
import { ofCategory, ref } from "../utils/items.js";
import { isOnMarket, marketImage } from "../utils/marketNames.js";
import { $t, inEnglish } from "../utils/translations.js";

const TIERS = [
    { tier: 1, name: "Killstreak", token: "TF_KillStreakifierToolA", kit: "6527", fabricator: null },
    {
        tier: 2,
        name: "Specialized Killstreak",
        token: "TF_KillStreakifierToolB",
        kit: "6523",
        fabricator: "20002",
    },
    {
        tier: 3,
        name: "Professional Killstreak",
        token: "TF_KillStreakifierToolC",
        kit: "6526",
        fabricator: "20003",
    },
];

const NO_KILLSTREAK =
    /^tf_weapon_(buff_item|builder|invis|jar|jar_gas|jar_milk|laser_pointer|lunchbox|lunchbox_drink|parachute|pda_.*|rocketpack|sapper)$|^slot_token$|^tf_wearable_razorback$/;

const canKillstreak = item => {
    if (NO_KILLSTREAK.test(item.item_class ?? "")) return false;
    // Mantreads count kills, other boots don't
    if (item.item_class === "tf_wearable" && !hasAttribute(item, "kill eater score type")) return false;
    if (hasAttribute(item, "turn to gold") || hasAttribute(item, "no self blast dmg")) return false;
    // The Iron Curtain can't be traded either but has kits
    if (item.item_class === "saxxy" && hasAttribute(item, "cannot trade")) return false;
    // Powerups have no quality
    return item.item_quality === "unique" || item.item_quality === "normal";
};

const kitName = (tier, weapon) => `${tier.name} ${weapon.english_name} Kit`;

// Translations only have the tier name, without the weapon in it
const isTranslated = tier => $t(tier.token) !== inEnglish(() => $t(tier.token));

// Reskins share the kit of the weapon they reskin (xifier_class_remap)
const targets = () => {
    const families = new Map();
    // Filtered first: the Golden Wrench is in the Wrench family but has no kits
    for (const item of ofCategory("weapon").filter(canKillstreak).sort(byDefIndex)) {
        const family = item.xifier_class_remap ?? `def_${item.def_index}`;
        if (!families.has(family)) families.set(family, item);
    }
    // A few weapons pass the rules but have never had a kit on the market
    return [...families.values()].filter(weapon => TIERS.some(tier => isOnMarket(kitName(tier, weapon))));
};

const kit = (tier, weapon) => {
    const name = kitName(tier, weapon);
    const target = ref(weapon);
    return {
        id: `killstreak-kit-${tier.tier}-${weapon.def_index}`,
        name: isTranslated(tier) ? `${$t(tier.token)} (${target.name})` : name,
        type: "kit",
        tier: tier.tier,
        image: marketImage(name) ?? getImage(state.itemsByDefIndex[tier.kit]),
        market_hash_name: name,
        target,
    };
};

const fabricator = (tier, weapon) => {
    const item = state.itemsByDefIndex[tier.fabricator];
    const name = `${kitName(tier, weapon)} Fabricator`;
    const target = ref(weapon);
    return {
        id: `killstreak-fabricator-${tier.tier}-${weapon.def_index}`,
        name: isTranslated(tier) ? `${item.display_name} (${$t(tier.token)}, ${target.name})` : name,
        type: "fabricator",
        tier: tier.tier,
        image: getImage(item),
        market_hash_name: name,
        target,
        original: { image_inventory: item.image_inventory ?? null },
    };
};

export const getKillstreakKits = () =>
    targets().flatMap(weapon =>
        TIERS.flatMap(tier => [kit(tier, weapon), ...(tier.fabricator ? [fabricator(tier, weapon)] : [])])
    );
