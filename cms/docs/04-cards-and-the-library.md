# 4. Cards and the Library

A card is a piece of content: a recipe, a product, an event, a podcast episode, a quote. On the page it becomes one of
browser-style's [cards](../../ui/card/docs/01-introduction.md): a media area, a text area and the host that arranges
them. In the backoffice you fill in what the card *says*; the card preset decides how it *looks*.

## On the page or in the Library?

| You add | It lives | Use it for |
|---|---|---|
| A **Card** | On this page only | Something that appears once |
| A **Shared card** | In the **Library**, shown on as many pages as you like | Anything shown in more than one place: change it once, and every page shows the change |

A shared card's row on the page says "Shared — edited in the Library". Click it to open the card itself.

The **Library** section holds content that is used in more than one place:

| Folder | What is in it |
|---|---|
| **Accordion items** | Rows for accordions and tabs, such as questions and answers |
| **Cards** | Every shared card. A card type whose rows pick other cards (albums, books, movies, products …) has a folder of its own. **Drafts**, with the AI module, holds cards the AI wrote for you to finish. **Demo**, on a site made with demo content, holds one card of each type the site offers |
| **Navigation** | The site's menus ([Menus](07-languages-menus-and-sites.md#menus)) |

A Library card is saved and published on its own, like a page.

## The card's tabs

![A Library card's Content tab](assets/cards-content.webp)

| Tab | What you fill in |
|---|---|
| **Content** | **Headline** (bold, italic, highlight or gradient), **Subheadline**, **Summary**, **Body**, **Eyebrow**, and **Status labels**: chips such as "New" or "Sold out", a label, a **Live** beacon |
| **Details** | What kind of thing the card is. Pick the **Schema type**, and the fields for that type appear below |
| **Media** | The picture, video or audio, and **Overlays**: chips, stickers, beacons and buttons on top of the picture |
| **Meta** | Dates, reading time, **Tags**, **Authors** and, with the AI module, **Part of brand knowledge** |
| **Links** | **Actions** (buttons), plain **Links**, and **Whole card links to**: the page the card opens |
| **Presentation** | The card's **Preset**, the **Flipside** for a card that turns over, and **Only on this card** |
| **Advanced** | Fallback figures for views, likes, shares and comments |
| **Schedule** | **Publish at** and **Unpublish at** for one placement on a page ([Scheduling](06-working-together.md#scheduling)) |

## Details: the card knows what it is

**Details** is the clever one. A recipe asks for preparation and cooking times, servings, ingredients and steps; a
product asks for a price, availability and a rating; an event asks for dates, a venue and tickets. You only see the
fields that fit. The type also becomes the card's schema.org `itemtype`, so search engines know what it is about.

![A recipe card's Details tab: times, servings, ingredients and the steps](assets/cards-details.webp)

The **Schema type** picker groups the 57 types the starter knows. Your project may offer fewer:

| Group | Types |
|---|---|
| Editorial & journalism | Article, News, Content (the fallback), Fact, Fact check, Quote |
| Learning & reference | Course, How-to, Glossary, Quiz, Achievement, Goal |
| Commerce & offers | Product, Review, Booking, Membership, Loyalty programme, Comparison, Software |
| Food & drink | Recipe, Menu, Business |
| Places, events & property | Event, Location, Places (a collection on one map), Real estate listing, Vacation rental |
| People, work & history | Profile, Artist, Organization, Job, Timeline |
| Screen | Movie, Movie series, TV episode, TV series, Video |
| Audio | Album, Band, Podcast, Podcast series |
| Page & picture | Book, Book series, Comic issue, Comic series, Gallery |
| Community & support | FAQ, Q&A, Poll, Contact, Social |
| Data, health & operations | Announcement, Dataset, File list, Health article, Service, Statistic |

A few types do more than show fields:

- A **Fact** card is one big number with its sentence and its source. Write the **Number** as it is (91.8), pick
  **Decimals**, and the page shows it in its own language and counts up to it as the card scrolls into view. **Count
  from** starts the count somewhere else.
- An **Event** or a **Product** can count down to one of its own dates: pick it in **Count down to** (an event's
  start or end, a ticket's sale dates, a product's availability or price dates). The card shows the time left, and
  its words change when the moment passes: "Starts in" becomes "On now", then "Ended".
- A date and time shows the **time zone** it is in. Pick another beside it for an event abroad, and the page counts
  to that moment for every visitor.

## Media and overlays

![A card's Media tab: the picture, and the overlays you can add](assets/cards-media.webp)

**Media** holds the picture (or video, or audio). Its **alt text** describes it for people who cannot see it: the
card's own alt text wins, and an empty one uses the picture's own from Media.

**Overlays** are the furniture on top of the picture: **+ Add chip**, **+ Add sticker**, **+ Add beacon**,
**+ Add save button**, **+ Add enlarge button** (a lightbox) and **+ Add marquee**. Where they sit is the media
preset's choice, not yours; see [Furniture](../../ui/card/docs/04-furniture.md) in the card guide for what each one is.

## Links: make the whole card clickable

| Field | What it does |
|---|---|
| **Actions** | Buttons under the text, such as "Start cooking" or "Add to cart". An action's words can be picked from the dictionary, so they are translated once for every card |
| **Links** | Plain related links, rendered as a list |
| **Whole card links to** | The page the card opens. Picking one makes the entire card a link and focusable |

![A card's Links tab](assets/cards-links.webp)

## Presentation: the look it wears

![A card's Presentation tab: the preset, the flipside, and Only on this card](assets/cards-presentation.webp)

| Field | What it does |
|---|---|
| **Preset** | The card preset: how the card is arranged, its frame, its scrim, its colours. Every card wearing it changes when it changes |
| **Flipside** | The back of the card, for a preset that turns over or opens (a *reveal*). Only its text is used |
| **Only on this card** | Changes to the preset for this card alone |

The **Preview** view at the top right draws the card as it will look, in the preset it wears.

### Only on this card

Sometimes one card needs to be a little different from its preset: a wider picture, the text on the right. Open
**Presentation** → **Only on this card**:

- **Media preset**: give this card its own picture look (ratio, hover effect, tint, carousel).
- **Preset changes**: the preset's own tabs, drawn over this card. What the preset says is grey; what you change is
  blue. Each tab counts your changes, **Reset** takes one back, **Reset all** takes them all back.

![Only on this card: three changes to the Stack preset, for this card alone](assets/cards-only-on-this-card.webp)

The preset itself is untouched, so the other cards wearing it stay as they are. A change here **replaces** the
preset's setting of the same kind: pick **Left** under From 400px and the card is a row from that width, whatever the
preset said for it.

Next: [Text, pictures and files →](05-text-pictures-and-files.md)
