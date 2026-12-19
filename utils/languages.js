import { LANGUAGES } from "../constants.js";

export const getLanguages = codes => {
    if (codes.some(code => code.toLowerCase() === "all")) return LANGUAGES;
    return LANGUAGES.filter(language => codes.includes(language.folder));
};

export const parseLanguagesArg = args => {
    const index = args.indexOf("--languages");
    const next = args[index + 1];
    if (index === -1 || !next || next.startsWith("--")) return ["en"];
    return next
        .split(",")
        .map(code => code.trim())
        .filter(Boolean);
};
