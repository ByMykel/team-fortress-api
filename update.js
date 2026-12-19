import { getAustraliumWeapons } from "./services/australiumWeapons.js";
import { getCollections } from "./services/collections.js";
import { getCosmetics } from "./services/cosmetics.js";
import { getCrafting } from "./services/crafting.js";
import { getCrates } from "./services/crates.js";
import { getDecoratedWeapons } from "./services/decoratedWeapons.js";
import { getItemSets } from "./services/itemSets.js";
import { getKeys } from "./services/keys.js";
import { getKillstreakKits } from "./services/killstreakKits.js";
import { getMedals } from "./services/medals.js";
import { getPaintedWeapons } from "./services/paintedWeapons.js";
import { getPaints } from "./services/paints.js";
import { getStrangeParts } from "./services/strangeParts.js";
import { getTaunts } from "./services/taunts.js";
import { getTools } from "./services/tools.js";
import { getWarPaints } from "./services/warPaints.js";
import { getWeapons } from "./services/weapons.js";
import { loadGameData, setNames } from "./utils/gameData.js";
import { getLanguages, parseLanguagesArg } from "./utils/languages.js";
import { saveDataJson } from "./utils/saveDataJson.js";
import { loadTranslations } from "./utils/translations.js";

const languages = getLanguages(parseLanguagesArg(process.argv.slice(2)));
if (languages.length === 0) {
    console.error("No known language in --languages, use folder codes like en,es-ES,ru or all");
    process.exit(1);
}

await loadGameData();

const endpoints = {
    weapons: getWeapons,
    decorated_weapons: getDecoratedWeapons,
    painted_weapons: getPaintedWeapons,
    war_paints: getWarPaints,
    australium_weapons: getAustraliumWeapons,
    cosmetics: getCosmetics,
    taunts: getTaunts,
    medals: getMedals,
    crates: getCrates,
    keys: getKeys,
    paints: getPaints,
    strange_parts: getStrangeParts,
    tools: getTools,
    killstreak_kits: getKillstreakKits,
    crafting: getCrafting,
    collections: getCollections,
    item_sets: getItemSets,
};

for (const language of languages) {
    await loadTranslations(language);
    setNames();

    const outDir = `./public/api/${language.folder}`;
    const all = {};
    for (const [name, get] of Object.entries(endpoints)) {
        const data = get();
        saveDataJson(`${outDir}/${name}.json`, data);
        for (const item of data) all[item.id] = item;
    }
    saveDataJson(`${outDir}/all.json`, all);
    console.log(`${language.folder}: ${Object.keys(all).length} items`);
}
