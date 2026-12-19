import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.join(path.dirname(__filename), "..");
const API_DIR = path.join(ROOT, "public", "api");
const DOCS_DIR = path.join(ROOT, "public", "docs");

const RAW_BASE = "https://raw.githubusercontent.com/ByMykel/team-fortress-api/main/public/api";
const DOCS_URL = "https://bymykel.github.io/team-fortress-api";
const REPO_URL = "https://github.com/ByMykel/team-fortress-api";
const SAMPLE_LANG = "en";
const CONTRIBUTORS_CACHE = path.join(DOCS_DIR, "contributors.json");

const endpoints = [
    {
        id: "weapons",
        file: "weapons.json",
        title: "Weapons",
        description: "Stock weapons and unlocks, for every class.",
        notes: [
            "`stock` is `true` for the weapons every class starts with. They're under the id of their Upgradeable copy, the one that can be traded: the Shotgun is `weapon-199`. Every def index is in `def_indexes`.",
            "`slots` has the slot for each class. The Shotgun is a primary for the Engineer and a secondary for the rest.",
            "`stats` are the lines shown under the weapon in the game, like `-25% clip size`. `type` is `positive`, `negative` or `neutral`.",
            "`paintable` is `true` when the weapon can get a war paint. The war painted versions are in [Painted weapons](painted-weapons.html).",
            "`festivized` has the market name and image of the Festivized version, null when it can't be festivized.",
        ],
    },
    {
        id: "decorated-weapons",
        file: "decorated_weapons.json",
        title: "Decorated weapons",
        description: "Gun Mettle and Tough Break skins, like the Night Owl Sniper Rifle.",
        notes: [
            "Each skin is its own item in the game files. War paints applied to a weapon are in [Painted weapons](painted-weapons.html).",
            "`variants` has one entry per wear, with its `market_hash_name` and image.",
            "The Strange and Unusual versions go before the name on the market: `Strange Night Owl Sniper Rifle (Field-Tested)`.",
        ],
    },
    {
        id: "painted-weapons",
        file: "painted_weapons.json",
        title: "Painted weapons",
        description: "A war paint applied to a weapon, like the Team Serviced Rescue Ranger.",
        notes: [
            "The game doesn't list these, any war paint works on any weapon with `paintable: true`. Only the ones that have been on the Steam market are here.",
            "`variants` has one entry per wear, with its `market_hash_name` and image.",
            "The Festivized, Strange and Unusual versions go before the name on the market: `Strange Festivized Team Serviced Rescue Ranger (Field-Tested)`.",
        ],
    },
    {
        id: "war-paints",
        file: "war_paints.json",
        title: "War paints",
        description: "War paints, like Team Serviced. They can go on any weapon with `paintable: true`.",
        notes: [
            "`variants` has one entry per wear, with its `market_hash_name` and image.",
            "A painted weapon on the market is named `<war paint> <weapon> (<wear>)`, like `Team Serviced Rescue Ranger (Field-Tested)`.",
        ],
    },
    {
        id: "australium-weapons",
        file: "australium_weapons.json",
        title: "Australium weapons",
        description: "Gold versions of some weapons. They're always Strange.",
        notes: ["`weapon` is the normal version of the weapon."],
    },
    {
        id: "cosmetics",
        file: "cosmetics.json",
        title: "Cosmetics",
        description: "Hats and misc items.",
        notes: [
            "`equip_regions` are the parts of the body the item uses. Two items with the same region can't be worn together.",
            "`styles` are the looks you can switch between, with their own image when the game has one.",
        ],
    },
    {
        id: "taunts",
        file: "taunts.json",
        title: "Taunts",
        description: "Taunts you can equip.",
    },
    {
        id: "medals",
        file: "medals.json",
        title: "Medals",
        description: "Tournament medals, community medals and badges.",
    },
    {
        id: "crates",
        file: "crates.json",
        title: "Crates",
        description: "Crates and cases, with the key that opens them and what's inside.",
        notes: [
            "`market_hash_name` is null for crates that get their series when they drop, like the Mann Co. Supply Crate. The market name has it: `Mann Co. Supply Crate Series #45`. Their `contains` is null too, it depends on the series.",
            "`rare_note` is the line under the contents, like `or an Exceedingly Rare Special Item!`.",
        ],
    },
    {
        id: "keys",
        file: "keys.json",
        title: "Keys",
        description: "Keys and the crates they open.",
    },
    {
        id: "paints",
        file: "paints.json",
        title: "Paints",
        description: "Paint cans for cosmetics.",
        notes: ["Team paints have a different color on BLU, in `color_blu`."],
    },
    {
        id: "strange-parts",
        file: "strange_parts.json",
        title: "Strange parts",
        description: "Strange parts and Strange filters.",
    },
    {
        id: "tools",
        file: "tools.json",
        title: "Tools",
        description: "Name tags, Strangifiers, Festivizers, Unusualifiers and other tools.",
        notes: ["`target` is the item it works on, for tools made for one item."],
    },
    {
        id: "killstreak-kits",
        file: "killstreak_kits.json",
        title: "Killstreak kits",
        description: "Killstreak kits and fabricators, one per weapon and tier.",
        notes: [
            "`tier` is 1 for Killstreak, 2 for Specialized and 3 for Professional.",
            "Only weapons with a kit that has been on the Steam market are here.",
        ],
    },
    {
        id: "crafting",
        file: "crafting.json",
        title: "Crafting",
        description: "Metal, class and slot tokens.",
    },
    {
        id: "collections",
        file: "collections.json",
        title: "Collections",
        description: "Collections and their items, best grade first.",
    },
    {
        id: "item-sets",
        file: "item_sets.json",
        title: "Item sets",
        description: "Weapons and cosmetics that go together.",
        notes: ["`image` is the image of the first item."],
    },
    {
        id: "all",
        file: "all.json",
        title: "All items",
        description: "Every item from every list in a single object, keyed by `id`.",
        kind: "keyed",
        notes: [
            "This one is big because of the medals and painted weapons. Use the smaller lists unless you need to look up any item by `id`.",
        ],
    },
];

const FIELD_DESCRIPTIONS = {
    id: "Unique identifier",
    def_index: "Definition index from items_game",
    def_indexes:
        "Every def index this item has in the game files. Stock weapons have the stock and the Upgradeable one, promo items a promo copy",
    name: "Display name",
    description: "In-game description",
    item_type: "Item type, like Hat or Rocket Launcher",
    classes: "Classes that can use it, empty when all can",
    image: "Image URL",
    market_hash_name: "Steam Community Market name of the Unique version, null when it isn't on the market",
    market_qualities: "Qualities it's sold in on the market, like Strange or Vintage",
    original: "Raw values from the game files",
    slot: "Loadout slot",
    slots: "Loadout slot for each class",
    item_class: "Weapon class in the game files",
    stock: "One of the weapons every class starts with",
    paintable: "Can be painted (cosmetics) or get a war paint (weapons)",
    stats: "Lines shown under the item in the game, with their type",
    styles: "Styles you can switch between",
    first_sale_date: "Date it was added",
    paint_kit: "War paint id",
    weapon: "The weapon it's based on",
    war_paint: "The war paint on it",
    collection: "Collection it's in",
    grade: "Grade name and hex color",
    variants: "One entry per wear, with its market name and image",
    equip_regions: "Parts of the body it uses",
    holiday_restriction: "Holiday it only shows up on",
    series: "Crate series number",
    key: "Key that opens it",
    contains: "Items that can come out of it",
    market_series: "Series numbers this crate is sold as on the market, when there are several",
    rare_note: "Line under the contents about the rare item",
    crates: "Crates it opens, or the case of a collection",
    collections: "The collections in it, for groups like The Gun Mettle Collections",
    color: "Hex color, or the RED one for team paints",
    color_blu: "Hex color on BLU, only for team paints",
    type: "Type",
    tier: "1 Killstreak, 2 Specialized, 3 Professional",
    tool_type: "Tool type in the game files",
    festivized: "Market name and image of the Festivized version",
    target: "Item it can be used on",
    items: "Items in it",
    bonus: "What you get for wearing the full set, empty for most sets",
};

// ---------- helpers ----------

const read = (lang, file) => JSON.parse(fs.readFileSync(path.join(API_DIR, lang, file), "utf8"));

const escapeHtml = s =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Turns `code` and [text](url) from the endpoint config into HTML
const inlineMd = s =>
    escapeHtml(s)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

const formatSize = bytes => {
    if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(1)} MB`;
    return `${Math.max(1, Math.round(bytes / 1e3))} KB`;
};

const formatCount = n => n.toLocaleString("en-US");

const typeOf = v => (v === null ? "null" : Array.isArray(v) ? "array" : typeof v);

// ---------- schema inference ----------

// Walks every item so fields that are null or missing on the first item still get the right type
function collectFields(items) {
    const keys = [];
    const info = {};

    for (const item of items) {
        let previous = null;

        for (const [key, value] of Object.entries(item)) {
            if (!(key in info)) {
                // Keep optional fields next to the field they follow in the item
                keys.splice(previous === null ? 0 : keys.indexOf(previous) + 1, 0, key);
                info[key] = {
                    types: new Set(),
                    elemTypes: new Set(),
                    sub: new Set(),
                    nullable: false,
                    count: 0,
                };
            }

            const f = info[key];
            f.count++;
            if (value === null) f.nullable = true;
            else f.types.add(typeOf(value));

            const nested = Array.isArray(value) ? value : [value];
            for (const v of nested) {
                if (Array.isArray(value) && v !== undefined) f.elemTypes.add(typeOf(v));
                if (v && typeof v === "object" && !Array.isArray(v))
                    Object.keys(v).forEach(k => f.sub.add(k));
            }

            previous = key;
        }
    }

    return keys.map(key => {
        const f = info[key];
        const types = [...f.types];
        const sub = [...f.sub];
        const shape = sub.length ? `{ ${sub.join(", ")} }` : "";

        const parts = (types.length ? types : ["string"]).map(t => {
            if (t === "array") {
                const elem = [...f.elemTypes].filter(e => e !== "null").join("|") || "any";
                return elem === "object" ? "object[]" : `${elem}[]`;
            }
            return t;
        });
        if (f.nullable) parts.push("null");

        return {
            key,
            type: parts.join(" | "),
            baseType: types[0] || "null",
            shape,
            optional: f.count < items.length,
            description: FIELD_DESCRIPTIONS[key] || key.replace(/_/g, " "),
        };
    });
}

// Picks the most filled-in item so the example shows as many fields as possible
function pickSample(items) {
    const score = item =>
        Object.values(item).filter(v => v !== null && v !== false && !(Array.isArray(v) && v.length === 0))
            .length;
    return items.reduce((best, item) => (score(item) > score(best) ? item : best), items[0]);
}

// ---------- example printer ----------

const MORE = Symbol("more");
const MAX_ARRAY = 2;
const MAX_STRING = 160;

// Prints a JS-ish view of the value. `wrap` decides between HTML spans and plain text.
function printValue(value, wrap, indent = 0) {
    const pad = "  ".repeat(indent + 1);
    const end = "  ".repeat(indent);

    if (value === null) return wrap("null", "null");
    if (typeof value === "boolean") return wrap("bool", String(value));
    if (typeof value === "number") return wrap("num", String(value));
    if (typeof value === "string") {
        const s = value.length > MAX_STRING ? value.slice(0, MAX_STRING) + "…" : value;
        return wrap("str", JSON.stringify(s));
    }

    if (Array.isArray(value)) {
        if (value.length === 0) return "[]";
        const shown = value.slice(0, MAX_ARRAY).map(v => pad + printValue(v, wrap, indent + 1) + ",");
        if (value.length > MAX_ARRAY)
            shown.push(pad + wrap("comment", `// ${value.length - MAX_ARRAY} more`));
        return `[\n${shown.join("\n")}\n${end}]`;
    }

    const entries = Object.entries(value);
    if (entries.length === 0 && !value[MORE]) return "{}";
    const lines = entries.map(([k, v]) => {
        const key = /^[a-z_][a-z0-9_]*$/i.test(k) ? k : JSON.stringify(k);
        return `${pad}${wrap("key", key)}: ${printValue(v, wrap, indent + 1)},`;
    });
    if (value[MORE]) lines.push(pad + wrap("comment", `// ${value[MORE]}`));
    return `{\n${lines.join("\n")}\n${end}}`;
}

const htmlWrap = (cls, text) => `<span class="t-${cls}">${escapeHtml(text)}</span>`;
const plainWrap = (_cls, text) => text;

// ---------- data loading ----------

function loadEndpoint(endpoint) {
    const file = path.join(API_DIR, SAMPLE_LANG, endpoint.file);
    if (!fs.existsSync(file)) {
        console.warn(`Warning: ${file} not found, skipping ${endpoint.id}`);
        return null;
    }

    const data = read(SAMPLE_LANG, endpoint.file);
    const size = fs.statSync(file).size;

    const items = Array.isArray(data) ? data : Object.values(data);
    if (items.length === 0) {
        console.warn(`Warning: ${endpoint.id} is empty, skipping`);
        return null;
    }

    const picked = pickSample(items);
    const sample =
        endpoint.kind === "keyed"
            ? { [picked.id]: picked, [MORE]: `${formatCount(items.length - 1)} more ids` }
            : [picked, `__more__`];

    // Keyed objects describe the value type, arrays describe each element
    return {
        ...endpoint,
        size,
        count: items.length,
        sample,
        fields: endpoint.kind === "keyed" ? [] : collectFields(items),
    };
}

// The array sample is [item, "__more__"] so the printer can show a trailing comment
function printSample(ep, wrap) {
    if (Array.isArray(ep.sample)) {
        const item = printValue(ep.sample[0], wrap, 1);
        return `[\n  ${item},\n  ${wrap("comment", `// ${formatCount(ep.count - 1)} more`)}\n]`;
    }
    return printValue(ep.sample, wrap);
}

const urlFor = (file, lang = SAMPLE_LANG) => `${RAW_BASE}/${lang}/${file}`;

// ---------- shared copy ----------

const SUMMARY = "Every Team Fortress 2 item in plain JSON, straight from the game files.";

const PURPOSE =
    "Use it for anything that needs TF2 item data: backpack viewers, trading sites, loadout builders, Discord bots. Names, qualities, images, collections and market names, all in one place. No API key, nothing to host.";

const TIPS = [
    "The files can be big. Grab the smallest one that has what you need, and leave `all.json` for when you really need it.",
    "Every item has an `id` like `weapon-18` or `war-paint-17417`. Lists point to each other through it: `crates[].key.id` is a `keys[].id`.",
    '`market_hash_name` is the Steam Community Market name of the Unique version. Other qualities go before it without "The": `Strange Team Captain`.',
    "War paints and decorated weapons have one market name and image per wear in `variants`.",
    "Only English is published for now. Names and descriptions are translated in other languages, `market_hash_name` is always English.",
];

const camel = s => s.replace(/_(\w)/g, (_, c) => c.toUpperCase());

const snippets = (file, lang = SAMPLE_LANG) => {
    const url = urlFor(file, lang);
    const name = file.replace(".json", "");
    return [
        { name: "URL", code: url },
        { name: "curl", code: `curl -L ${url} -o ${file}` },
        {
            name: "JavaScript",
            code: `const res = await fetch("${url}");\nconst ${camel(name)} = await res.json();`,
        },
        { name: "Python", code: `import requests\n\n${name} = requests.get("${url}").json()` },
    ];
};

// ---------- HTML ----------

const MD_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" fill="currentColor"/><path d="M5.5 15V9l2.5 3 2.5-3v6M15.5 9v6m-2-2 2 2 2-2" fill="none" stroke="var(--bg)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

let blockId = 0;

// Base UI style code block: tab strip or label on top, copy button on the right
function codeBlock({ label, tabs, scroll = false }) {
    const id = `cb${blockId++}`;
    const head =
        tabs.length > 1
            ? `<div class="code-tabs" role="tablist" aria-label="${escapeHtml(label || "Snippets")}">${tabs
                  .map(
                      (t, i) =>
                          `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${escapeHtml(t.name)}</button>`
                  )
                  .join("")}</div>`
            : `<span class="code-label">${escapeHtml(label || tabs[0].name)}</span>`;

    const panels = tabs
        .map(
            (t, i) =>
                `<pre id="${id}-p${i}"${tabs.length > 1 ? ` role="tabpanel" aria-labelledby="${id}-t${i}"` : ""}${i ? " hidden" : ""}><code>${t.html ?? escapeHtml(t.code)}</code></pre>`
        )
        .join("");

    return `<div class="code-block"><div class="code-head">${head}<button type="button" class="copy" aria-label="Copy code"></button></div>${scroll ? `<div class="scroll">${panels}</div>` : panels}</div>`;
}

function fieldsTableHtml(fields) {
    const rows = fields
        .map(
            f =>
                `<tr><td><code>${escapeHtml(f.key)}</code>${f.optional ? '<span class="opt">optional</span>' : ""}</td><td><span class="type">${escapeHtml(f.type)}</span>${f.shape ? `<div class="shape">${escapeHtml(f.shape)}</div>` : ""}</td><td>${escapeHtml(f.description)}</td></tr>`
        )
        .join("\n");

    return `<div class="table-wrap"><table><thead><tr><th scope="col">Field</th><th scope="col">Type</th><th scope="col">Description</th></tr></thead><tbody>\n${rows}\n</tbody></table></div>`;
}

function navHtml(eps, current) {
    const link = (href, label, id) =>
        `<li><a class="nav-link" href="${href}"${id === current ? ' aria-current="page"' : ""}><span>${escapeHtml(label)}</span></a></li>`;

    const overview = [link("index.html", "Quick start", "index")].join("");

    const endpointLinks = eps
        .map(
            ep =>
                `<li><a class="nav-link" href="${ep.id}.html"${ep.id === current ? ' aria-current="page"' : ""}><span>${escapeHtml(ep.title)}</span><span class="nav-count">${ep.kind === "inventory" ? "" : formatCount(ep.count)}</span></a></li>`
        )
        .join("");

    return `<div class="nav-group"><p class="nav-title">Overview</p><ul>${overview}</ul></div><div class="nav-group"><p class="nav-title">Endpoints</p><ul>${endpointLinks}</ul></div>`;
}

const tocHtml = headings =>
    headings.map(([id, label]) => `<li><a href="#${id}">${escapeHtml(label)}</a></li>`).join("");

function renderPage(template, { title, description, md, nav, content, toc }) {
    return template
        .replaceAll("{{TITLE}}", escapeHtml(`${title} · Team Fortress API`))
        .replaceAll("{{DESCRIPTION}}", escapeHtml(description))
        .replaceAll("{{MD_URL}}", md)
        .replace("<!-- NAV -->", nav)
        .replace("<!-- CONTENT -->", content)
        .replace("<!-- TOC -->", toc);
}

const IGNORED_CONTRIBUTORS = new Set(["actions-user"]);

async function githubPages(url) {
    const headers = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const items = [];
    for (let page = 1; ; page++) {
        const res = await fetch(`${url}${url.includes("?") ? "&" : "?"}per_page=100&page=${page}`, {
            headers,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
        const batch = await res.json();
        items.push(...batch);
        if (batch.length < 100) return items;
    }
}

// Commit authors plus authors of merged PRs. Old history was rewritten to shrink the repo,
// so some contributors only show up through their PRs now.
// Falls back to the last fetched list so offline runs and rate limits don't wipe it.
async function loadContributors() {
    try {
        const api = "https://api.github.com/repos/ByMykel/team-fortress-api";
        const [commitAuthors, pulls] = await Promise.all([
            githubPages(`${api}/contributors`),
            githubPages(`${api}/pulls?state=closed`),
        ]);

        const byLogin = new Map();
        const add = (user, count, url) => {
            if (user?.type !== "User" || IGNORED_CONTRIBUTORS.has(user.login)) return;
            const entry = byLogin.get(user.login) ?? {
                login: user.login,
                avatar: user.avatar_url,
                url,
                count: 0,
            };
            entry.count += count;
            byLogin.set(user.login, entry);
        };
        // Commits link wins when someone has both. PR-only contributors lost their commits
        // in the rewrite, but their merged PRs are still there.
        commitAuthors.forEach(c =>
            add(c, c.contributions, `${REPO_URL}/commits?author=${encodeURIComponent(c.login)}`)
        );
        pulls
            .filter(p => p.merged_at)
            .forEach(p =>
                add(
                    p.user,
                    1,
                    `${REPO_URL}/pulls?q=${encodeURIComponent(`is:pr is:merged author:${p.user.login}`)}`
                )
            );

        const list = [...byLogin.values()]
            .sort((a, b) => b.count - a.count)
            .map(({ login, avatar, url }) => ({ login, avatar, url }));
        fs.writeFileSync(CONTRIBUTORS_CACHE, JSON.stringify(list, null, 4) + "\n", "utf8");
        return list;
    } catch (error) {
        console.warn(`Warning: couldn't fetch contributors (${error.message}), using cache`);
        return fs.existsSync(CONTRIBUTORS_CACHE)
            ? JSON.parse(fs.readFileSync(CONTRIBUTORS_CACHE, "utf8"))
            : [];
    }
}

function contributorsHtml(contributors) {
    if (!contributors.length) return "";
    const avatars = contributors
        .map(c => {
            const login = escapeHtml(c.login);
            const src = `${c.avatar}${c.avatar.includes("?") ? "&" : "?"}s=88`;
            return `<a href="${escapeHtml(c.url ?? `https://github.com/${encodeURIComponent(c.login)}`)}" target="_blank" rel="noopener" title="${login}"><img src="${escapeHtml(src)}" alt="${login}" width="44" height="44" loading="lazy"></a>`;
        })
        .join("");

    // Styles live here instead of template.html so only this page changes
    return `
                <h2 id="contributors">Contributors</h2>
                <p>Thanks to everyone who has helped out.</p>
                <style>
                    .contributor-list { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .contributor-list img { display: block; width: 44px; height: 44px; border-radius: 50%; background: var(--bg-soft); border: 1px solid var(--border); }
                    .contributor-list a { border-radius: 50%; }
                </style>
                <div class="contributor-list">${avatars}</div>`;
}

// Named after the JSON file so agents.md never shows up, agent tools read that name as instructions
const mdFile = ep => `${ep.file}.md`;

const mdLink = href => `<a class="md-link" href="${href}">${MD_ICON}View as Markdown</a>`;

function indexContent(eps, hosted, contributors) {
    const byId = Object.fromEntries(eps.map(e => [e.id, e]));
    const stats = [
        ["Items", byId.all?.count],
        ["Weapons", byId.weapons?.count],
        ["Cosmetics", byId.cosmetics?.count],
        ["War paints", byId["war-paints"]?.count],
    ]
        .filter(([, n]) => n)
        .map(
            ([label, n]) =>
                `<div class="stat"><span class="stat-num">${formatCount(n)}</span><span class="stat-label">${label}</span></div>`
        )
        .join("");

    return `
                <h1>Quick start</h1>
                <p class="subtitle">${SUMMARY}</p>
                <p>${PURPOSE}</p>
                ${mdLink("index.md")}
                <div class="stats">${stats}</div>

                <h2 id="base-url">Base URL</h2>
                <p>Every endpoint follows this pattern. Fill in a language and a file name.</p>
                ${codeBlock({ label: "Base URL", tabs: [{ name: "Base URL", code: `${RAW_BASE}/{language}/{file}` }] })}
                <p>For example, all the weapons:</p>
                ${codeBlock({ label: "Snippets", tabs: snippets("weapons.json").slice(1) })}

                <h2 id="languages">Languages</h2>
                <p>Only English (<code>en</code>) is published for now. The game has 27 languages and <code>update.js</code> can build any of them:</p>
                ${codeBlock({ label: "Terminal", tabs: [{ name: "Terminal", code: "node update.js --languages es-ES,ru\nnode update.js --languages all" }] })}
                <p>Folder names are the same as in CSGO-API. <code>market_hash_name</code> stays in English in every language, it's the name the Steam market uses.</p>

                <h2 id="llms">Working with LLMs</h2>
                <p>Every page has a Markdown version. Give your agent one of these:</p>
                <ul>
                    <li><a href="llms.txt">llms.txt</a>: short index with every endpoint and its size</li>
                    <li><a href="llms-full.txt">llms-full.txt</a>: all schemas and examples in one file</li>
                    <li><code>&lt;file&gt;.json.md</code>: one endpoint, e.g. <a href="weapons.json.md">weapons.json.md</a></li>
                </ul>
                <h3>Good to know</h3>
                <ul>${TIPS.map(t => `<li>${inlineMd(t)}</li>`).join("")}</ul>

                ${contributorsHtml(contributors)}
                <p class="footer-note">Not affiliated with Valve. Source on <a href="${REPO_URL}">GitHub</a>.</p>`;
}

function endpointContent(ep, prev, next) {
    const notes = ep.notes?.length ? `<ul>${ep.notes.map(n => `<li>${inlineMd(n)}</li>`).join("")}</ul>` : "";

    let schema;
    if (ep.kind === "keyed") {
        schema = `<p>An object keyed by item <code>id</code>. Each item looks the same as it does in its own list.</p>`;
    } else if (ep.kind === "inventory") {
        schema = `<p>Top level categories:</p>${fieldsTableHtml(ep.fields)}<p>Each item:</p>${fieldsTableHtml(ep.itemFields)}`;
    } else {
        schema = `<p>An array of objects. Fields marked optional aren't on every item.</p>${fieldsTableHtml(ep.fields)}`;
    }

    const pagerLink = (ep, dir) =>
        ep
            ? `<a href="${ep.id}.html"${dir === "Next" ? ' style="text-align:right"' : ""}><small>${dir}</small>${escapeHtml(ep.title)}</a>`
            : "<span></span>";

    return `
                <h1>${escapeHtml(ep.title)}</h1>
                <p class="subtitle">${inlineMd(ep.description)}</p>
                ${mdLink(mdFile(ep))}

                <h2 id="request">Request</h2>
                <div class="meta"><span>${formatCount(ep.count)} ${ep.kind === "inventory" ? "entries" : "items"}</span><span${ep.size > 20e6 ? ' class="warn"' : ""}>${formatSize(ep.size)}${ep.size > 20e6 ? ", large download" : ""}</span><a href="${urlFor(ep.file)}" target="_blank" rel="noopener">Open raw file ↗</a></div>
                ${codeBlock({ label: ep.file, tabs: snippets(ep.file) })}
                ${notes}

                <h2 id="schema">Schema</h2>
                ${schema}

                <h2 id="example">Example</h2>
                <p>A real item from the English file, with long arrays and text cut short.</p>
                ${codeBlock({ label: "Response", tabs: [{ name: "Response", code: printSample(ep, plainWrap), html: printSample(ep, htmlWrap) }], scroll: true })}

                <nav class="pager" aria-label="Pagination">${pagerLink(prev, "Previous")}${pagerLink(next, "Next")}</nav>`;
}

function writeHtml(eps, hosted, contributors) {
    const template = fs.readFileSync(path.join(DOCS_DIR, "template.html"), "utf8");

    fs.writeFileSync(
        path.join(DOCS_DIR, "index.html"),
        renderPage(template, {
            title: "Quick start",
            description: `${SUMMARY} ${PURPOSE}`,
            md: "index.md",
            nav: navHtml(eps, "index"),
            content: indexContent(eps, hosted, contributors),
            toc: tocHtml([
                ["base-url", "Base URL"],
                ["languages", "Languages"],
                ["llms", "Working with LLMs"],
                ...(contributors.length ? [["contributors", "Contributors"]] : []),
            ]),
        })
    );

    eps.forEach((ep, i) => {
        fs.writeFileSync(
            path.join(DOCS_DIR, `${ep.id}.html`),
            renderPage(template, {
                title: ep.title,
                description: ep.description.replace(/`/g, ""),
                md: mdFile(ep),
                nav: navHtml(eps, ep.id),
                content: endpointContent(ep, eps[i - 1], eps[i + 1]),
                toc: tocHtml([
                    ["request", "Request"],
                    ["schema", "Schema"],
                    ["example", "Example"],
                ]),
            })
        );
    });
}

// ---------- Markdown for agents ----------

function fieldsTableMd(fields) {
    const rows = fields.map(
        f =>
            `| \`${f.key}\`${f.optional ? " (optional)" : ""} | \`${f.type.replace(/\|/g, "\\|")}\`${f.shape ? ` ${f.shape}` : ""} | ${f.description} |`
    );
    return ["| Field | Type | Description |", "| --- | --- | --- |", ...rows].join("\n");
}

function endpointMd(ep, level = 1) {
    const h = "#".repeat(level);
    const out = [
        `${h} ${ep.title}`,
        "",
        ep.description,
        "",
        `- URL: ${urlFor(ep.file)}`,
        `- Size: ${formatSize(ep.size)}, ${formatCount(ep.count)} ${ep.kind === "inventory" ? "entries" : "items"}`,
        ...(ep.notes || []).map(n => `- ${n}`),
        "",
        `${h}# Schema`,
        "",
    ];

    if (ep.kind === "keyed") {
        out.push("An object keyed by item `id`. Each item looks the same as it does in its own list.");
    } else if (ep.kind === "inventory") {
        out.push(
            "Top level categories:",
            "",
            fieldsTableMd(ep.fields),
            "",
            "Each item:",
            "",
            fieldsTableMd(ep.itemFields)
        );
    } else {
        out.push("Array of objects:", "", fieldsTableMd(ep.fields));
    }

    out.push(
        "",
        `${h}# Example`,
        "",
        "A real item from the English file, with long arrays and text cut short.",
        "",
        "```jsonc",
        printSample(ep, plainWrap),
        "```",
        ""
    );
    return out.join("\n");
}

const introMd = hosted => `> ${SUMMARY}

${PURPOSE}

Every endpoint is a JSON file on GitHub, just GET it.

- Base URL: \`${RAW_BASE}/{language}/{file}\`
- Hosted languages: ${hosted.map(l => `\`${l}\``).join(", ")}
- Docs: ${DOCS_URL}/
- Source: ${REPO_URL}`;

const tipsMd = `## Tips\n\n${TIPS.map(t => `- ${t}`).join("\n")}`;

function writeMarkdown(eps, hosted) {
    const list = eps
        .map(
            ep =>
                `- [${ep.title}](${DOCS_URL}/${mdFile(ep)}): ${ep.description} \`${ep.file}\`, ${formatSize(ep.size)}`
        )
        .join("\n");

    const llms = `# Team Fortress API

${introMd(hosted)}

## Endpoints

${list}

${tipsMd}

## Optional

- [Everything in one file](${DOCS_URL}/llms-full.txt): every schema and example
`;

    const index = `# Team Fortress API

${introMd(hosted)}

## Fetch data

\`\`\`js
const res = await fetch("${urlFor("weapons.json")}");
const weapons = await res.json();
\`\`\`

## Endpoints

${list}

${tipsMd}
`;

    const full = `# Team Fortress API

${introMd(hosted)}

${tipsMd}

${eps.map(ep => endpointMd(ep, 2)).join("\n")}`;

    fs.writeFileSync(path.join(DOCS_DIR, "llms.txt"), llms, "utf8");
    fs.writeFileSync(path.join(DOCS_DIR, "llms-full.txt"), full, "utf8");
    fs.writeFileSync(path.join(DOCS_DIR, "index.md"), index, "utf8");
    eps.forEach(ep => fs.writeFileSync(path.join(DOCS_DIR, mdFile(ep)), endpointMd(ep), "utf8"));
}

// ---------- README ----------

function buildReadmeTable(eps) {
    const rows = eps.map(
        ep =>
            `| [\`${ep.file}\`](${DOCS_URL}/${ep.id}.html) | ${ep.description.split(". ")[0].replace(/\.$/, "")} | ${formatCount(ep.count)} | ${formatSize(ep.size)} |`
    );
    return ["| File | What's inside | Items | Size |", "| --- | --- | ---: | ---: |", ...rows].join("\n");
}

function updateReadme(eps) {
    const file = path.join(ROOT, "README.md");
    const readme = fs.readFileSync(file, "utf8");
    const re = /(<!-- ENDPOINTS:START -->)[\s\S]*?(<!-- ENDPOINTS:END -->)/;
    if (!re.test(readme)) return console.warn("Warning: README has no ENDPOINTS markers, skipping");
    fs.writeFileSync(file, readme.replace(re, `$1\n${buildReadmeTable(eps)}\n$2`), "utf8");
    console.log("✓ README endpoint table");
}

// ---------- main ----------

async function generateDocs() {
    console.log("Generating documentation...");

    const hosted = fs
        .readdirSync(API_DIR)
        .filter(name => fs.statSync(path.join(API_DIR, name)).isDirectory());

    const eps = [];
    for (const endpoint of endpoints) {
        try {
            const ep = loadEndpoint(endpoint);
            if (ep) {
                eps.push(ep);
                console.log(`✓ ${endpoint.id}`);
            }
        } catch (error) {
            console.error(`Error processing ${endpoint.id}:`, error.message);
        }
    }

    writeHtml(eps, hosted, await loadContributors());
    writeMarkdown(eps, hosted);
    updateReadme(eps);

    console.log(`\n✓ Docs written to ${DOCS_DIR}`);
}

await generateDocs();

export { generateDocs };
