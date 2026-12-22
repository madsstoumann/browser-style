# 8. Search, lists of pages, apps and AI

The starter's base is pages, cards, presets and working together. Five more features are **modules**: a developer
switches each one on or off for the site ([Modules and the editor's experience](20-modules-and-the-editors-experience.md)).
This chapter is what an editor sees when they are on. If you do not see one of them, your site does not have it, or
your group does not.

| Module | What an editor gets |
|---|---|
| **Search** | The **Search** block, the search page, and a site assistant that answers visitors from the site's own pages |
| **Listings** | The **Cards from pages** block, the **Listing page**, and **Topics** on every page |
| **Apps** | The **App** block: the Recipe app and the Basket |
| **AI** | The writing assistant, Studio, pictures that describe themselves, translation, brand knowledge, the AI Assistant |
| **Dashboard** | The Welcome dashboard per group ([The backoffice](02-the-backoffice.md#the-welcome-dashboard)) |

## Search

Site search understands meaning, not just words: a search for "cheap weekend trip" can find a page about budget city
breaks. The site's search page is chosen on Home → **Search**, and a **Search** block can sit on any page:

| Field | What it does | Empty means |
|---|---|---|
| **Label** | What the field is called | "Search the site" |
| **Placeholder** | A hint inside the empty field | none |
| **Button text** | What the button says | "Search" |
| **Results** | **On this page**: the results fill the page under the box. **Under the field**: quick results float under it while typing | On this page |
| **Find** | Pages, or the site's pictures, videos and recordings, or both | pages |
| **Type filter** | A dropdown beside the field: everything, or one kind of page (products, recipes …) | no filter |
| **Results shown** | How many, 1 to 20 | 10 |

The same Home tab sets up the **assistant** that answers visitors' questions from the site's pages.

## Lists of pages

A list of pages fills itself: publish a page about Food and it appears on every list that shows Food. Nobody places the
cards.

**Topics: what a page is about.** On a page's **SEO** tab, **Topics** shows its topics as chips; **Choose** picks from
the site's list. Pick the narrowest topic that is true (Food, not Living): a list that asks for Living finds Food,
Travel and the rest under it too. The list of topics itself is the site's, kept by a developer.

**How a page looks in a list.** If the page has its own card (a card whose link opens this page), the list shows that
card. If not, the list makes one from the SEO tab: the title, the meta description and the share image. So a page
whose SEO tab is filled in looks right in lists.

### The Cards from pages block

**Add content** → **Cards from pages**, anywhere a component goes. Give it a **Headline** and it heads itself as a
section; inside a layout, the layout's header heads it instead.

| Field | What it does | Empty means |
|---|---|---|
| **Card types** | Only pages whose own card is one of these types | every page |
| **Topics**, **Match one / Match all** | Only pages about one, or all, of these topics (or a topic under one) | any topic |
| **From** | **Whole site**, **Under pages**, **Children**, **Siblings** or **Similar** (pages about this page's topics, most alike first) | Whole site |
| **Order** | **Newest**, **Oldest**, **A–Z**, **Tree** | Newest |
| **How many** | 1 to 48 | 12 |
| **Show** | **Teaser** (picture, headline, summary, date) or **Whole card** | Teaser |
| **Show them as** | The card preset every card wears here | Stack, the picture on top |
| **Arranged as** | The layout preset around the cards | 3 columns |
| **When nothing matches** | A sentence for an empty list | nothing shows at all |
| **Eyebrow**, **Headline**, **Summary**, **Link**, **Link text** | The block's own section heading | no heading |

A list never shows the page it stands on. Its row in the editor says what it finds, for example "Similar · Newest 3".

### The Listing page

A whole page of cards with filters: in the tree, **Create** → **Listing page**.

| Field | What it does |
|---|---|
| **Introduction** | One rich text under the title |
| **Cards** | One Cards from pages block: what the page lists. Its **How many** is called **Per page** here |
| **Filters** | The rows of choices a visitor picks from: **Type**, **Topic**, **Section**, **Year**. Each offers only choices that leave cards |
| **Groups** | **One list**, or a section per **Topic**, **Type** or **Section** |
| **Group names**, **Group headings** | Each group is headed by its name until you write your own: **Fill Group headings** adds a row per group, ready to change |
| **After the list** | Components below the cards, as on a page: a layout holds its items under it |

Every choice a visitor makes has its own address (`/explore/?topic=food`), so you can link to a filtered list. When the
page already holds every card a choice shows, the cards shuffle into place at once.

## Apps

An **App** block runs a small interactive piece on the page:

| App | What it does | Needs |
|---|---|---|
| **Recipe app** | The card's ingredients become a checklist with servings and units, its steps the method, and a step with a duration gets a timer | A recipe card from the Library |
| **Basket** | The visitor's basket, delivery details and pay. The page holding it is the site's basket | No card |
| **Example app** | How long a trip takes: an app for a developer to copy, in a project made with the Apps module | No card |
| Your project's own | Whatever a developer built ([chapter 20](20-modules-and-the-editors-experience.md#adding-an-app)) | As the app says |

Pick the app in the block's dropdown; the line under it says what it does. **Show the card as** picks the card preset
for the picture and title at the top of an app that reads a card. One of each app per page.

## AI helpers

The AI is a helper, never an author: what it writes is a draft until you save or publish it. Each helper is a feature
an administrator can give to some groups only (Settings → Features → AI).

### The writing assistant

Click the **wand** on a rich-text toolbar, or **…** beside a text field → **Writing assistant**.

1. Say **What should it say?**, or leave it empty to rewrite the **Text to rewrite**.
2. Pick **Facts from**: your **brand knowledge** (only what your own documents say, each fact with its source), or
   general knowledge.
3. Pick a **Complexity** (Easy to Expert) and a **Tone** (House style, Informative, Inspiring, Formal, Warm), and for
   longer texts a **Type** and a **Length**.
4. Click **Generate**, then **Insert**, or **Replace selection**.

### Studio: a page from a brief

The **Studio** section writes a whole page with you, in three steps:

1. **Brief**: the page name, **What the page is about** (say what it should hold: "three recipes, the questions people
   ask, a quote"), where it goes, its language, whether its cards come from the **Library**, from **Studio** or
   **Both, Library first**, and the facts, length, complexity and tone.
2. **Plan**: Studio proposes a title, a summary and the sections, each with a card type and a layout. Change any of
   it, remove a section, or **Add a card**.
3. **Page**: Studio writes a **draft** Page. Open it, check it, and publish it yourself.

![Studio's brief](assets/modules-studio.webp)

**Made in Studio** lists every page Studio wrote.

### Brand knowledge, topics and visibility

| Helper | What it does |
|---|---|
| **Brand knowledge** | What the AI may quote about your brand. Turn on **Part of brand knowledge** on a page (SEO tab), a card (Meta tab), a recording or a file. The AI quotes only what wears it |
| **Topics & trends** | On the Welcome dashboard: what is new in the topics your site follows. **Write about this** files a draft card in Library → Cards → Drafts |
| **Ask the brand** | A question answered from brand knowledge, with sources |
| **AI visibility** | Asks AI assistants the questions your buyers ask, when you press **Check**, and shows whether your brand is named and what to do where it is missing. Each check is a paid web search, so nothing runs by itself |
| **The AI Assistant** | The chat bubble in the top bar: answers questions and drafts copy from brand knowledge, with sources |

Next: [How presets work →](09-how-presets-work.md)
