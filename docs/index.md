---
title: Quick start
description: {{summary}} {{purpose}}
subtitle: {{summary}}
markdown: index.md
---

{{purpose}}

{{markdown-link}}

```stats
Items: {{count.all}}
Weapons: {{count.weapons}}
Cosmetics: {{count.cosmetics}}
War paints: {{count.war-paints}}
```

## Base URL {#base-url}

Every endpoint follows this pattern. Fill in a language and a file name, like `en/weapons.json`.

```txt Base URL
{{raw}}/{language}/{file}
```

## Languages {#languages}

Only English (`en`) is published for now. The game has 27 languages and `update.js` can build any of them:

```sh Terminal
node update.js --languages es-ES,ru
node update.js --languages all
```

Folder names are the same as in CSGO-API. `market_hash_name` stays in English in every language, it's the name the Steam market uses.

## Working with LLMs {#llms}

Every page has a Markdown version. Give your agent one of these:

- [llms.txt](llms.txt): short index with every endpoint and its size
- [llms-full.txt](llms-full.txt): all schemas and examples in one file
- `<file>.json.md`: one endpoint, e.g. [weapons.json.md](weapons.json.md)

### Good to know

{{tips}}

## Contributors {#contributors}

Thanks to everyone who has helped out.

{{contributors}}
