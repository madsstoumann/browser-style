# 2. The backoffice

The backoffice is where editors work: Umbraco's own admin, at `/umbraco` on the site's address. This chapter is the
first five minutes in it. The screens in this guide come from a new project made with
`dotnet new ucm-umbraco --demo` (see [Getting started](15-getting-started.md)); your site has its own pages, cards and
colours, but the screens are the same.

## Signing in

Open `/umbraco` and sign in with the user an administrator made for you. What you can do depends on your **user
group**:

| Group | What it is for |
|---|---|
| **Writers** | Write and save pages and cards, and ask for a review. An editor publishes. |
| **Editors** | Edit and publish every page and Library card, and approve what writers send for review. |
| **Translators** | Translate pages and cards into the site's other languages. |
| **Administrators** | Everything, including the Presets, Settings, Users and the AI section. |

Writers and editors start at their own site's **Home**; they do not see the Presets in the tree. Every field that
picks a preset still offers every preset, so they can choose a look without being able to change one.

## The top bar

![The Welcome dashboard in the Content section](assets/backoffice-welcome.webp)

*The Content section, at 1440px wide. The tree on the left, the Welcome dashboard on the right.*

Across the top are the **sections**. You may see fewer, depending on your group and on which modules the site has:

| Section | What is in it |
|---|---|
| **Content** | The pages of every site, and the **Presets** (administrators only) |
| **Studio** | A page written with the AI from a brief (with the AI module) |
| **Media** | Pictures, video, audio and files |
| **Library** | Cards, accordion items and menus that are used in more than one place |
| **Settings**, **Packages**, **Users**, **Members** | Umbraco's own, for administrators |
| **Translation** | The dictionary: the small words the site prints, in every language |
| **AI** | How the AI helpers are set up (administrators, with the AI module) |

On the right are **Search**, the **bell** (notes and to-dos for you, see
[Working together](06-working-together.md)), **Help** and the **AI Assistant** (the chat bubble).

## The Welcome dashboard

The Content section opens on **Welcome**: a page of small panels, called widgets, picked for your group. With every
module on, you may see:

| Widget | What it shows |
|---|---|
| **Pages and languages** | Every page in every language: published, not published, or with changes waiting |
| **Needs attention** | Unpublished changes, upcoming releases, missing words and cards nobody uses |
| **Topics & trends** | What is new in the topics your site writes about, with **Write about this** |
| **Ask the brand** | A question answered from your brand's own documents, with sources |
| **AI visibility** | Whether AI assistants mention your brand when people ask them questions |
| **Site health**, **AI this week**, **Errors, last 24 hours** | For administrators: Umbraco's health checks, AI use and cost, the log |

**Customize** hides, moves or resizes widgets for you alone. **Reset** goes back to your group's layout. Beside
Welcome are **My notes** (every note for you), **Releases** (content that goes live together, see
[Scheduling and releases](06-working-together.md#releases)) and Umbraco's own **Redirect URL Management**.

## A "?" opens a guide

Look for a small **?** beside a heading, a widget or a field. It opens a short guide to that one thing, in plain
words, with a button that takes you to where it is changed. The guides are written once, in English, and every
editor of the site reads the same one.

![A widget's guide, opened from its ?](assets/backoffice-guide.webp)

*The Site health widget's ?, opened.*

## The content tree

The left side of the Content section is the **tree**. Pages sit under their site's root, **Home**. Administrators
also see **Presets** at the top (the looks, see [How presets work](09-how-presets-work.md)), every site's root, and the
**Recycle Bin**.

Small signs on the tree tell you about a page at a glance:

| Sign | Means | More |
|---|---|---|
| A coloured **dot** | The page has notes | [Notes](06-working-together.md#notes-comments-and-to-dos) |
| An **arrow** or a **tick** | It is in review, or approved | [Review stages](06-working-together.md#review-stages) |
| A **clock** | Something on it is scheduled | [Scheduling](06-working-together.md#scheduling) |

## The views of a page

Open a page and the row at the top right holds its **views**:

| View | What it is |
|---|---|
| **Content** | The page itself, in tabs: Content, SEO, Navigation, Headers |
| **API** | What the page sends to apps, as JSON |
| **Notes** | Comments and to-dos about the page |
| **Schedule** | Every date on the page, in order |
| **Info** | Umbraco's own: the address, the history, the document type |

A Library card has **Preview** in place of **API**: the card drawn as it will look. A preset and a folder have no API
view; apps never get them.

The bottom bar holds the **review stage** (Draft, In review, Approved) and the buttons **Save and preview**,
**Translate…**, **Save** and **Save and publish**. [Pages](03-pages.md) explains each.

Next: [Pages →](03-pages.md)
