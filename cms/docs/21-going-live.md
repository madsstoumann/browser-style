# 21. Going live and keeping up

A project runs on SQLite on each developer's machine. A live site runs on a server, with editors working there every
day. This chapter is how the same files reach a server, what changes there, and how a project takes a newer starter.
The starter's own `docs/AZURE.md` has every setting; this is the order and the reasons.

## The shape

The starter's kit for a host is Azure: App Service, Azure SQL, Blob Storage, and Microsoft Entra ID for signing in to
the backoffice. Make the project with the switches for it (`dotnet new ucm-umbraco --entra --azure-blob --aspire`,
[chapter 15](15-getting-started.md)).

| | A developer's machine | develop | production |
|---|---|---|---|
| Runs the site | `catch-up.py`, or Aspire | App Service | App Service |
| Database | its own SQLite file | Azure SQL | Azure SQL |
| Media | `umbraco/wwwroot/media` | Blob Storage | Blob Storage |
| Backoffice sign-in | a password (Entra ID too, when set) | Entra ID, and one password admin for emergencies | Entra ID only |
| Which node each file became | `content/manifest.json`, not committed | `content/manifest.develop.json`, committed | `content/manifest.production.json`, committed |

A server's manifest is committed because everyone who pushes to that server must push to the same nodes.

## The order of work

| Step | Who, how often | What |
|---|---|---|
| 1. Make the project | you, once | `dotnet new ucm-umbraco …`, then `npm install` |
| 2. Put it in the client's repository | you, once | `git init`, commit, push. From here everyone works from a clone |
| 3. Run it locally | each developer, once | clone, `npm install`, `.env`, `catch-up.py` ([chapter 15](15-getting-started.md)) |
| 4. Make the Azure side | someone with access, once per environment | an app registration in Entra ID, an App Service, a database, a storage container, the settings (below) |
| 5. Deploy | you or a pipeline, every release | `dotnet publish umbraco -c Release -o out`, then deploy `out/` |
| 6. Fill the new environment | you, once per environment | sync the models and push the starter content to it (below) |
| 7. Day to day | everyone | editors in the server's backoffice; developers in git, deploying and syncing |

### Settings, per environment

Nothing secret is ever in `appsettings*.json` or in git. On a machine the scripts put the site's keys in **user
secrets**; on a server they are the App Service's settings (two underscores for each level):

| Setting | Value |
|---|---|
| `ConnectionStrings__umbracoDbDSN` | the environment's Azure SQL database (a Key Vault reference) |
| `Umbraco__Storage__AzureBlob__Media__ConnectionString`, `…__ContainerName` | the media's storage |
| `UnifiedSchema__ApiKey` | the key `ucm sync` and the push scripts use for this environment |
| `EntraId__TenantId`, `EntraId__ClientId`, `EntraId__ClientSecret`, `EntraId__DenyLocalLogin` | signing in with Entra ID; `DenyLocalLogin` in production |
| `BrowserStyle__Environment` | `develop` or `production`: which manifest and which host names the site reads |
| `BrowserStyle__ScriptApi__AllowOutsideDevelopment` | `true` only while a push or a preset pull runs against the server, then removed |
| `Umbraco__AI__Secrets__OpenAI__ApiKey`, `BrowserStyle__Maps__CartoApiKey` | with the AI module; map tiles |

### Filling an environment

The scripts reach a server by `--env`, with that server's address and keys in a file beside `.env` that git ignores,
`.env.develop` (or `.env.production`):

```sh
UMBRACO_URL=https://<develop's host>
UMBRACO_API_KEY=<develop's UnifiedSchema:ApiKey>
UMBRACO_CLIENT_ID=umbraco-back-office-<name>
UMBRACO_CLIENT_SECRET=<its secret>
```

The client id and secret are an **API user** made in that backoffice (Users › Create › API user). Then, once:

```sh
set -a; . ./.env.develop; set +a
for i in 1 2 3; do CMS_PLATFORM=umbraco MODELS_PATH=build/models npx ucm sync; done
python3 scripts/push-content.py --env develop       # the seed: presets, folders, Home, the Library
python3 scripts/push-dictionary.py --env develop
python3 scripts/push-domains.py --env develop       # content/domains.develop.json
git add content/manifest.develop.json content/presets-pushed.develop.json && git commit -m "develop seeded"
```

`catch-up.py` is for a machine and refuses a server's address.

### Day to day

From the seed on, the server's pages and Library cards are the editors'. A full push would overwrite them with the
files ([chapter 18](18-content-as-files.md#pushing)), so what goes to a server is decided per kind of change:

| What changed | Made in | Then |
|---|---|---|
| A model | git | deploy, then `ucm sync` three times against the environment |
| A preset the team designed | a developer's backoffice | `pull-presets.py`, commit, `push-content.py --env <env> --presets` |
| A preset edited on a server | that backoffice | `pull-presets.py --env <env>`, commit; the server keeps it |
| Pages, Library cards, media | the server | they stay there |
| Words | `content/dictionary.json` | `push-dictionary.py --env <env>`: only what the server is missing |
| Host names | `content/domains.<env>.json` | `push-domains.py --env <env>`; the site applies it as it starts too |
| Code, views, settings | git | the deploy |

One push to a server at a time, as on a machine.

## Before the first visitor

- Build the layout CSS from what is published: `npm run build:layout -- --from-umbraco`, then deploy
  ([chapter 19](19-rendering.md#the-layout-css)).
- Home › **Headers**: the Content-Security-Policy and the rest, for the real host names and any third-party script.
- Home › **Files**: `robots.txt` allowing what should be found, and the sitemap.
- Home › **Status pages**: a page for 404 and 500 at least.
- `EntraId__DenyLocalLogin` on production, and the install settings removed after the first boot.
- The server's .NET runtime is 10.0.16 or newer ([chapter 15](15-getting-started.md#what-you-need)). An App Service's
  runtime is the platform's: its console's `dotnet --list-runtimes` says which it has.
- An old site's addresses in `content/redirects.json` ([chapter 18](18-content-as-files.md#importing-another-site)),
  deployed with the rest of `content/`.

## Keeping up with the starter

Every starter package has one version: the npm packages in `package.json` and the NuGet packages in
`umbraco/Directory.Packages.props`. A newer starter is a version bump in both. It also expects the UCM and browser-style
versions it was tested with (`@unified-content-model/core`, `@browser.style/card`, `@browser.style/layout`):
`npx ucm-starter status` names any that differ, with the `npm install` line that fixes it.

```sh
npm install @unified-content-model/umbraco-starter@<v> @unified-content-model/umbraco-starter-ai@<v> …   # each module's too
# umbraco/Directory.Packages.props: every UnifiedContentModel.Umbraco.Starter* to <v>
npx ucm-starter status
python3 scripts/catch-up.py
```

The code (server, views, editors) simply updates. The files the starter brought update too, **unless the project
changed them**: a changed file is kept, and `ucm-starter status` lists it with the package's new copy beside it to
compare. In this guide's project, after the Quote block, the Vehicle type and the footer's contact lines:

```
ucm-starter status: 600 files from umbraco-starter 0.1.0-next.14, umbraco-starter-ai 0.1.0-next.14, …
  kept 9 the project changed (the package's copy is beside it in node_modules)
    content/preset/site.browser-style.json  (theirs: node_modules/@unified-content-model/umbraco-starter/kit/content/preset/site.browser-style.json)
    models/homepage.schema.json  (theirs: …/kit/models/homepage.schema.json)
    models/layout.schema.json    (theirs: …/kit/models/layout.schema.json)
    models/page.schema.json      (theirs: …/kit/models/page.schema.json)
    …
  591 as the packages have them
```

Merge the starter's change into a kept file by hand, then sync. Commit `.ucm-starter.json`, the record of which file
came from which version. The fewer starter files a project changes, the less there is to merge: a new model, a new
card type file and a new view are the project's own and never in that list.

A view copied from the package ([chapter 19](19-rendering.md#changing-a-view)) is not in that list either, since views
come in the NuGet package, not as files: compare each copy with the new package's after a bump
(`~/.nuget/packages/unifiedcontentmodel.umbraco.starter/<v>/Views/`), and restart.

### When a field changes its editor

Now and then a newer starter keeps a field in another editor. In 0.1.0-next.13 a page's components, Home's and what
stands after a Listing page's cards moved from a Block List to a **Block Grid**, so that a layout holds its items in
its own area and a card drags between layouts; the type Page: BlockGrid went. The models are the project's, so a
project takes such a change when it changes its own files, and the package draws either until then:

1. Change the models as the starter's did. For this one: in `models/page.schema.json` the Umbraco line's
   `"page-grid"` entry becomes `"page"`, with only its `fields`; `models/homepage.schema.json` gets the same line for
   `components`; each page type of the project's own names its sections that take a layout
   ([chapter 17](17-card-types-and-page-types.md#a-worked-example-article)); a page file's
   `"documentType": "page-grid"` goes. A kept file's package copy, from `ucm-starter status`, shows the line.
2. Pull into `content/` whatever was made only in the backoffice. The next step empties the changed fields, and the push
   fills them from the files.
3. `python3 scripts/catch-up.py` stops and names the Data Types whose editor changed. Then
   `python3 scripts/catch-up.py --delete-stale` makes them anew and pushes the content.

The files keep their shape: a layout keeps its `items`, and the push puts them in its area.

## Other CMSs

The models are UCM, not Umbraco. The same `models/` can be synced into Contentful, Contentstack, Storyblok, Sanity or
Sitecore with that CMS's UCM package (`@unified-content-model/contentful` and the rest, [chapter 1](01-introduction.md)),
and `ucm content pull` and `push` move the content. The starter's site, its preset editors and its Razor views are
Umbraco's; on another CMS a front end would draw the same data, for example with browser-style's card renderer.

---

That is the guide. Back to [the contents](README.md).
