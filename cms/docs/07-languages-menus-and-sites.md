# 7. Languages, menus and more than one site

## Languages

### Switching language

When the site has more than one language, a language picker sits at the top of the tree ("English ›"). Pick another
language to see and edit the pages in it. Each language has its own address, such as `/da/` on the same host.

### Translating a page

With the AI module:

1. Open the page and click **Translate…** at the bottom.
2. Pick **From** and **Into**.
3. Tick **Also the Library cards** to translate the shared cards it shows. If the page already has text in that
   language, tick **Replace** to write over it.
4. Click **Translate into …**. The translation is saved as a **draft**: nothing is published. Read it, then publish
   it yourself, and publish the translated Library cards too.

**AI → Translation** shows what is missing in each language for the whole site, translates it all and publishes the
drafts. Its **Rules** hold the instructions, the fields that are never translated and a glossary per language.

Without the AI module, switch to the other language and write the page there; everything else works the same.

### Words the site prints

Small words the site prints by itself ("Play", "View gallery", "min read") and words you pick from the dictionary
("Vegetarian", "Read more", a menu badge such as "New") are looked up in **Translation → Dictionary**, so each is
written once per language.

> **A word the editor wrote is translated; a word they picked, or the renderer prints, is looked up.**

A new language is added under **Settings → Languages**, and each site gets an address in it on its root page
(**Culture and Hostnames** in the root's **…** menu). Then translate as above.

## Menus

Menus are kept in **Library → Navigation**. A menu is a list of items; each has:

| Group | Fields |
|---|---|
| **Item** | A **Label**, a **Link**, an **Icon** and a **Badge** |
| **Under it** | **Items under it**, written by hand, and **Pages under**: pick a page and its published pages are listed for you, so the menu is never out of date. **How deep** says how many levels |

A site's menus are chosen on its **Home**, on the **Navigation** tab: **Header menu** and **Footer menu**. A page can
pick other menus on its own Navigation tab: empty uses the site's, and the **None** menu shows no menu.
**Hide in navigation** keeps a page out of every menu built from the page tree.

![Home's Navigation tab: header menu, footer menu, hide in navigation](assets/sites-home-navigation.webp)

### The footer

The footer menu's items are its columns: each item's **Label** heads a column, and the items under it are its links.
Under the columns is one more row:

- **The address block**, at the start: the site's **Legal name**, its **Address** a line at a time, its **Contact
  email** and its **Contact phone**, from the **Contact** tab of the site preset ([below](#more-than-one-site)), or
  from Home's Site tab where Home sets them. An empty line in Address starts a second paragraph, shown after the email
  and the phone: that is where a company number goes. The email and the phone are links. With no Address and no phone,
  the footer shows a one-line © with the legal name and the email instead.
- **The follow row**, at the end: a footer menu item whose links all go to profiles on social sites (Facebook,
  Instagram, LinkedIn, X, YouTube, TikTok, Threads, Bluesky, Pinterest, GitHub, Vimeo, Snapchat) is drawn as its label
  and a round mark for each site, in the site's colour, instead of a column. A link's **Label** is what a screen reader
  says; empty, the site's name. Add a link to any other address and the item is an ordinary column again.

![A site's footer: two columns, Cook and About; under them the address block on the left, with the company name, two address lines, the email, the phone and a company number; on the right "Follow us" and four round social marks.](assets/sites-footer-end.webp)
*A footer menu of three items: two columns, and "Follow us" with four profile links, drawn as marks. The address block is the site preset's Contact tab.*

## On this page

A long page can list its sections in a corner and show the reader where they are. On the page's **Navigation** tab,
**On this page** has **Top left** and **Top right**; click the picked one again to turn it off.

- The list is the **Headline** of each layout on the page, in order. A headed layout inside a headed layout is a
  sub-section, listed indented under its section. A layout without a headline is left out, but the headed layouts
  inside it are listed. The list needs at least two entries.
- On a wide screen it stands in the margin beside the page, and the section being read lights up as you scroll.
  Where the margin is too narrow, a round button in the same corner opens it.
- **Placement**: **Beside the page** keeps the page its full width; **Inside the page** gives the list a column of the
  page from 960px wide.
- **Style**: an *On this page* preset ([Accordion, table and On this page presets](14-accordion-table-and-toc-presets.md)),
  or empty for browser-style's own look.

## Site settings on Home

A site's root page, **Home**, has more tabs than a page, mostly set up once:

| Tab | What it holds |
|---|---|
| **Site** | The site's name, its public address (URL), default locale, description, the **Site preset** it shares with other sites, and the organisation's legal name, email, phone and address where this site differs from its site preset (the footer's address block) |
| **Theme** | The theme preset (colours, fonts, corners) and the default table preset |
| **Icons** | The logo, the favicons and the app icons |
| **Status pages** | Which page visitors see on an error, such as "page not found" |
| **Search** | The search page and the site assistant (Search module) |
| **Files** and **Headers** | **Root files**, such as `robots.txt` or a verification file, each with its path, content type and body (or a redirect), and the response headers with the Content-Security-Policy. Leave them to whoever runs the site |

![Home's Site tab](assets/sites-home-site.webp)

![Home's Theme tab: the theme the site is drawn with, as a card with a light and a dark half](assets/sites-home-theme.webp)

*The starter's theme, "browser.style", is browser-style's own look. **New theme** makes another, and **Make a copy**
starts one from it ([Theme and site presets](13-theme-and-site-presets.md)).*

An error page is a page an editor picks: write a page called "Page not found" anywhere, and pick it under **Status
pages** for 404.

## More than one site

One backoffice can run several sites. Each has its own **Home** in the tree, its own address, menus and theme, and the
same presets and Library. A card in the Library can be shown on any of them, and it always wears the theme of the site
it is shown on, in the editor's previews too.

What several sites share (a theme, the icons, contact lines) lives in a **site preset**, picked on each Home's Site
tab. A site's own Home can still override any of it.

A new site is a new **Homepage** at the root of the tree (**+** beside Content → **Homepage…**), with a host name in
**Culture and Hostnames**.

Next: [Search, lists of pages, apps and AI →](08-modules.md)
