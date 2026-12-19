import { translationFiles } from "../constants.js";
import { load } from "./load.js";

let english = null;
let current = null;

const unescape = value => String(value).replaceAll("\\n", "\n").replaceAll('\\"', '"');

async function loadLanguage(file) {
    const { text, protoDefs } = translationFiles(file);
    const [textData, protoDefsData] = await Promise.all([load(text), load(protoDefs)]);

    // Token names don't always match the case used in items_game
    const tokens = Object.fromEntries(
        Object.entries(textData.lang.Tokens)
            .filter(([key]) => !key.startsWith("[english]"))
            .map(([key, value]) => [key.toLowerCase(), unescape(value)])
    );

    // War paint names look like "9_417_field { field_number: 2 }": "Team Serviced"
    const paintKits = {};
    for (const [key, value] of Object.entries(protoDefsData.lang.Tokens)) {
        const id = key.match(/^9_(\d+)_field \{ field_number: 2 \}$/)?.[1];
        if (id) paintKits[id] = unescape(value);
    }
    return { tokens, paintKits };
}

export const loadTranslations = async language => {
    english ??= await loadLanguage("english");
    current = language.file === "english" ? english : await loadLanguage(language.file);
};

// Market names are always English
export const inEnglish = fn => {
    const saved = current;
    current = english;
    try {
        return fn();
    } finally {
        current = saved;
    }
};

export const $t = key => {
    if (!key) return null;
    const token = key.replace(/^#/, "").toLowerCase();
    return current.tokens[token] ?? english.tokens[token] ?? null;
};

export const $tOr = value => (value?.startsWith("#") ? $t(value) : (value ?? null));

export const getPaintKitName = id => current.paintKits[id] ?? english.paintKits[id] ?? null;
