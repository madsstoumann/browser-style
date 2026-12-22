# 15. Getting started

This part is for the developer who makes and runs the site. It starts from nothing and ends with the site from the
earlier chapters running on your machine: Umbraco 18 with the card and layout editors, the starter's presets and,
if you ask for it, a card of every type to try them on.

## What you need

| Tool | Version | For |
|---|---|---|
| .NET SDK | 10, with runtime 10.0.16 or newer | Umbraco and `dotnet new` |
| Node.js | 22 | the `ucm` command, the starter's files, the layout CSS build |
| Python | 3 | the project's scripts: start, sync, push, pull |

Nothing else: the site runs on SQLite, keeps its media on disk, and installs itself on the first start. The runtime
matters: .NET 10 before 10.0.16 has a security hole that lets anyone slow the site to a halt with a crafted request
(advisory GHSA-jhxf-6qff-p2jg). `dotnet --list-runtimes` says which you
have; the starter's packages pin the fixed library, the runtime is the machine's.

## Make the project

Install the template once, then make a project with it. The packages are prereleases while the starter is young:
pick the newest version listed on
[nuget.org](https://www.nuget.org/packages/UnifiedContentModel.Umbraco.Starter.Templates).

```sh
dotnet new install UnifiedContentModel.Umbraco.Starter.Templates::0.1.0-next.14
dotnet new ucm-umbraco -n MySite --ai --site-search --apps --dashboard --listings --demo
cd MySite
```

| Switch | Adds |
|---|---|
| *(none)* | The base: the card system, every preset kind and its editor, pages and layouts, menus, languages, several sites, notes, review stages, scheduling and releases |
| `--ai` | The AI module: the writing assistant, Studio, pictures that describe themselves, translation as drafts, the AI features per user group. It needs an OpenAI key to do anything |
| `--site-search` | The Search module: search by meaning, the search boxes and Ask. It brings the AI module with it |
| `--apps` | The Apps module: the App block, the basket, WebMCP, and an Example app to copy ([chapter 20](20-modules-and-the-editors-experience.md#adding-an-app)) |
| `--dashboard` | The Dashboard module: a Welcome dashboard per user group. It brings the AI module with it |
| `--listings` | The Listings module: the Cards from pages block, the Listing page with its filters and groups, and a page's Topics |
| `--demo` | Demo content: a Library card of every card type the project offers, and a Demo page showing them |
| `--entra`, `--azure-blob`, `--aspire` | Microsoft Entra ID sign-in, media in Azure Blob Storage, an Aspire app host ([chapter 21](21-going-live.md)) |

A module can be switched on or off later ([chapter 20](20-modules-and-the-editors-experience.md)); the switches only
save that step.

## What you get

| Path | What | Whose |
|---|---|---|
| `umbraco/` | The site: `MySite.csproj`, `Program.cs`, the settings, `Views/` (empty until you draw a part your own way, [chapter 19](19-rendering.md#changing-a-view)), `wwwroot/` | Yours from the start, with its own user secrets and backoffice cookie |
| `package.json`, `README.md`, `AGENTS.md`, `.env.example` | The project's front door | Yours |
| `models/` | The content model: one JSON file per content type ([chapter 16](16-content-model.md)) | Yours, from the starter |
| `content/` | The content as files: presets, folders, Home, pages ([chapter 18](18-content-as-files.md)) | Yours, from the starter |
| `corpus/` | browser-style's card data and the layout system, read by the renderer | Yours, from the starter |
| `scripts/` | Start, sync, push, pull, build, test | Yours, from the starter |
| `docs/` | The starter's own notes on every system, in more depth than this guide | Yours, from the starter |
| `modules/<id>/` | Each module's models, words, scripts and docs | Yours, from the module |
| `.claude/`, `AGENTS.md` | Rules and step-by-step skills for an AI coding agent working in the project | Yours, from the starter |
| `.ucm-starter.json` | Which starter file is which version. Commit it | Written by `npm install` |

The site's code, views and backoffice editors are not in the project: they are the NuGet packages
`UnifiedContentModel.Umbraco.Starter` and one per module, and update by a version number. Everything in the table
from `models/` down comes from the npm packages `@unified-content-model/umbraco-starter` and
`@unified-content-model/umbraco-starter-<module>`, copied into the project by `npm install`. Those files are yours to
change: a newer starter updates only the ones you have not changed, and `npx ucm-starter status` lists the rest beside
the new copy to compare.

## The first run

```sh
npm install                       # the starter's files, UCM, the layout CSS build
cp .env.example .env              # then fill it in (below)
export UMBRACO_TIMEOUT_MS=180000  # a fresh database is slow: the importer's 30 s default times out
python3 scripts/catch-up.py
```

`.env` is ignored by git. It holds:

| Key | What |
|---|---|
| `UMBRACO_USER`, `UMBRACO_PASSWORD` | The administrator the install creates (a password of ten characters or more) |
| `UMBRACO_CLAUDE_USER`, `UMBRACO_CLAUDE_PASSWORD` | The backoffice user scripts and agents sign in as. The first time, the same two as above; later, a user of its own |
| `OPEN_API_KEY` | Optional, the AI module: an OpenAI key |
| `CARTO_API_KEY` | Optional: map tiles for location cards |

`catch-up.py` is the one command that brings a machine up to what the files say, the first time and after every pull:

1. **Preflight.** Checks `.env`, moves what the site needs into the site's user secrets (and generates the site's
   own API keys), and checks the UCM packages against the versions the project pins.
2. **Start.** Builds and starts the site. On an empty database Umbraco installs itself on SQLite.
3. **Sync, three times.** Puts the project's models together (the base's and each module's) and syncs them into
   Umbraco: the first two passes make and connect the document types, the third must change nothing.
4. **Demo.** With `--demo`, writes a Library card of each offered card type and the Demo page, as files.
5. **Push.** Pushes `content/`: the presets, the folders, Home and the pages.
6. **Words and hosts.** Pushes the dictionary's words and each site's host names (`content/domains.json`).
7. **Modules.** Runs each module's own step: the AI module pushes the brand knowledge, Search rebuilds its index.
8. **Check.** Asks for every page of every page type, the project's own too, in every language, and expects a 200
   (a page picked under Home › Status pages, its own code).

| Flag | Does |
|---|---|
| `--dry-run` | Prints the plan and runs nothing |
| `--check` | Only step 8 |
| `--delete-stale` | Also deletes a Data Type whose editor the model changed (an Element Picker that became a Block List, a Block List that became a Block Grid), which sync cannot change by itself |
| `--running` | The site runs already, in an IDE: never stop or start it |

The first run takes several minutes, most of them Umbraco's first start. Then:

| What | Where |
|---|---|
| The backoffice | <https://localhost:44390/umbraco>, signed in as `UMBRACO_USER` |
| The site | <https://localhost:44390/> (and `http://localhost:3790`) |

Every project made from the template answers on the same two ports, so run one at a time on a machine.

## Every day

```sh
python3 scripts/restart-site.py          # restart the site, and wait until it is ready
python3 scripts/restart-site.py --stop   # stop it
python3 scripts/catch-up.py              # after a pull: models, content, words, everything that moved
```

Restart after a change to C#, the settings or a view (`.cshtml`): the site compiles its views when it builds.
`project.css` and content need none. Run **one sync or push at a time**, and close the backoffice while one runs: SQLite
has one writer, and a signed-in tab is a second one.

> **An AI agent in the project.** `AGENTS.md`, `.claude/rules/` and `.claude/skills/` are written for an AI coding
> agent such as Claude Code: the rules of the project area by area, and the procedures (add a model, add a card type,
> translate, run the site) step by step. They are useful reading for a person too.

Next: [The content model →](16-content-model.md)
