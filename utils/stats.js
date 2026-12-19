import { state } from "./gameData.js";
import { $t } from "./translations.js";
import { isFlag, round } from "./helpers.js";

const TYPE_ORDER = ["neutral", "positive", "negative"];

const FORMATS = {
    value_is_percentage: value => (value - 1) * 100,
    value_is_inverted_percentage: value => Math.abs((1 - value) * 100),
    value_is_additive: value => value,
    value_is_additive_percentage: value => value * 100,
};

const definitions = () => {
    state.attributeDefinitions ??= Object.fromEntries(
        Object.values(state.itemsGame.attributes).map(definition => [definition.name, definition])
    );
    return state.attributeDefinitions;
};

const describe = (name, value) => {
    const definition = definitions()[name];
    if (!definition?.description_string || isFlag(definition.hidden)) return null;

    const text = $t(definition.description_string);
    if (!text) return null;

    if (text.includes("%s1")) {
        const format = FORMATS[definition.description_format];
        if (!format) return null;
        const number = format(Number(value));
        // Bonuses are shown without a sign, "20% damage resistance". Penalties keep it, "-25% clip size".
        const shown = definition.effect_type === "positive" ? Math.abs(number) : number;
        return { text: text.replace("%s1", round(shown)), type: definition.effect_type };
    }
    return { text, type: definition.effect_type };
};

// The lines shown under an item in the game, like "-25% clip size" on the Black Box
export const getStats = item => {
    const values = [
        ...Object.entries(item.attributes ?? {}).map(([name, attribute]) => [name, attribute.value]),
        ...Object.entries(item.static_attrs ?? {}),
    ];
    return values
        .map(([name, value]) => describe(name, value))
        .filter(stat => stat && TYPE_ORDER.includes(stat.type))
        .sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type));
};
