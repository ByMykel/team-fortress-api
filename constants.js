const FILE_TRACKER_URL = "https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static";

export const ITEMS_GAME = `${FILE_TRACKER_URL}/items_game.json`;
export const translationFiles = file => ({
    text: `${FILE_TRACKER_URL}/tf_${file}.json`,
    protoDefs: `${FILE_TRACKER_URL}/tf_proto_obj_defs_${file}.json`,
});

// folder is the same as in CSGO-API, file is the suffix of tf_<file>.txt
export const LANGUAGES = [
    { language: "english", folder: "en", file: "english" },
    { language: "schinese", folder: "zh-CN", file: "schinese" },
    { language: "portuguese (Brazil)", folder: "pt-BR", file: "brazilian" },
    { language: "russian", folder: "ru", file: "russian" },
    { language: "spanish", folder: "es-ES", file: "spanish" },
    { language: "bulgarian", folder: "bg", file: "bulgarian" },
    { language: "czech", folder: "cs", file: "czech" },
    { language: "danish", folder: "da", file: "danish" },
    { language: "dutch", folder: "nl", file: "dutch" },
    { language: "finnish", folder: "fi", file: "finnish" },
    { language: "french", folder: "fr", file: "french" },
    { language: "german", folder: "de", file: "german" },
    { language: "greek", folder: "el", file: "greek" },
    { language: "hungarian", folder: "hu", file: "hungarian" },
    { language: "italian", folder: "it", file: "italian" },
    { language: "japanese", folder: "ja", file: "japanese" },
    { language: "korean", folder: "ko", file: "koreana" },
    { language: "spanish (Latin America)", folder: "es-MX", file: "latam" },
    { language: "norwegian", folder: "no", file: "norwegian" },
    { language: "polish", folder: "pl", file: "polish" },
    { language: "portuguese", folder: "pt-PT", file: "portuguese" },
    { language: "romanian", folder: "ro", file: "romanian" },
    { language: "swedish", folder: "sv", file: "swedish" },
    { language: "tchinese", folder: "zh-TW", file: "tchinese" },
    { language: "thai", folder: "th", file: "thai" },
    { language: "turkish", folder: "tr", file: "turkish" },
    { language: "ukrainian", folder: "uk", file: "ukrainian" },
];
export const STATIC_IMAGES = `${FILE_TRACKER_URL}/images_static.json`;
export const ECONOMY_IMAGES = `${FILE_TRACKER_URL}/images_economy.json`;

export const CLASSES = ["scout", "soldier", "pyro", "demoman", "heavy", "engineer", "medic", "sniper", "spy"];

export const WEAPON_SLOTS = ["primary", "secondary", "melee", "pda", "pda2", "building"];

export const WEARS = ["Factory New", "Minimal Wear", "Field-Tested", "Well-Worn", "Battle Scarred"];

// Not in the game files
export const GRADE_COLORS = {
    common: "#B0C3D9",
    uncommon: "#5E98D9",
    rare: "#4B69FF",
    mythical: "#8847FF",
    legendary: "#D32CE6",
    ancient: "#EB4B4B",
};
