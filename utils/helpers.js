export const isObject = value => value && typeof value === "object";

export const merge = (base, extra) => {
    const out = { ...base };
    for (const [key, value] of Object.entries(extra)) {
        out[key] = isObject(value) && isObject(out[key]) ? merge(out[key], value) : value;
    }
    return out;
};

export const capitalize = text => text.charAt(0).toUpperCase() + text.slice(1);

export const equalsIgnoreCase = (a, b) => a?.toLowerCase() === b?.toLowerCase();

export const oneLine = text => text?.replaceAll("\n", " ") ?? null;

export const round = number => String(Math.round(number * 100) / 100);

// The game files write booleans as "1"
export const isFlag = value => String(value) === "1";

// "Gun_Mettle_Collection" -> "gun-mettle-collection"
export const slug = text => text.toLowerCase().replaceAll("_", "-");
