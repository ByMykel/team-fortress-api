import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { ENDPOINTS, FIELDS, PURPOSE, SUMMARY, TIPS } from "./content.js";

const RAW_URL = "https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api";
const API_DIR = fileURLToPath(new URL("../public/api", import.meta.url));

const languages = fs
    .readdirSync(API_DIR, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(({ name }) => `\`${name}\``)
    .join(", ");

export default {
    group: "Team Fortress",
    name: "API",
    title: "Team Fortress API",
    url: "https://bymykel.com/team-fortress-api/",
    repo: "https://github.com/ByMykel/team-fortress-api",
    assets: ["favicon.svg", "favicon.ico", "apple-touch-icon.png"],
    nav: [
        { title: "Overview", pages: ["index"] },
        { title: "Endpoints", pages: "json" },
    ],
    contributors: "contributors.json",
    vars: {
        summary: SUMMARY,
        purpose: PURPOSE,
        raw: RAW_URL,
        tips: TIPS.map(tip => `- ${tip}`).join("\n"),
    },
    json: {
        dir: `${API_DIR}/en`,
        url: `${RAW_URL}/en`,
        endpoints: ENDPOINTS,
        fields: FIELDS,
        tips: TIPS,
        keyedNote: "An object keyed by item `id`. Each item looks the same as it does in its own list.",
        exampleNote: "A real item from the English file, with long arrays and text cut short.",
        intro: `> ${SUMMARY}

${PURPOSE}

Every endpoint is a JSON file on GitHub, just GET it.

- Base URL: \`${RAW_URL}/{language}/{file}\`
- Hosted languages: ${languages}
- Docs: https://bymykel.com/team-fortress-api/
- Source: https://github.com/ByMykel/team-fortress-api`,
    },
    sites: [
        { group: "Team Fortress", name: "API", url: "https://bymykel.com/team-fortress-api/" },
        {
            group: "Team Fortress",
            name: "File Tracker",
            url: "https://bymykel.com/team-fortress-file-tracker/",
        },
        { name: "Browse items", url: "https://bymykel.com/team-fortress-items/", external: true },
    ],
    links: [{ label: "Privacy", url: "https://bymykel.com/privacy/", icon: "privacy-policy", sameTab: true }],
    footer: 'Not affiliated with Valve. Team Fortress is a trademark of Valve Corporation. All game content, including names, images and data, belongs to Valve or its respective owners. Source on <a href="https://github.com/ByMykel/team-fortress-api">GitHub</a>.',
};
