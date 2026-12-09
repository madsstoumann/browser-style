# 5. Text, pictures and files

## Writing text

Rich-text fields have a toolbar: bold, italic, underline, alignment, lists, indents, links, images and media, a
table, and two effects, **Highlight** and **Gradient text**. Select some words and pick an effect from its menu.

![A rich-text block with the sentence selected, and the Highlight and Gradient text menus on the toolbar](assets/text-rich-text.webp)

**An effect comes from a preset, never from typing.** Each entry in the Highlight and Gradient text menus is a look the
site defines once, so a highlighted word matches every other highlighted word on the site. You never type a colour or
a style. A headline field has the same two effects on a smaller toolbar.

The wand at the end of the toolbar opens the **writing assistant**, with the AI module ([AI helpers](08-modules.md#ai-helpers)).

### Tables

A table in rich text wears a **table preset**: borders, stripes, the header row. The site picks a default on Home →
**Theme**. Put the cursor in a table and choose **Table…** in the table menu: a panel opens with the table drawn on
top, and it changes as you pick.

| Tab | What it does |
|---|---|
| **Look** | Pick a table preset, each shown as a small table. **Site default** is the site's |
| **Only on this table** | Change the preset for this table only: grey is the preset's, blue is your change, **Reset** takes it back |
| **Columns** | Each column: **Start**, **Centre** or **End**, and **Tabular** numbers, so figures line up |
| **Rows** | The row with the cursor: a colour (Highlight, Success, Warning, Error, Info, Selected), **Group heading** and **Total row** |
| **Caption** | The words above or below the table |

Nothing changes until **Save**, and one Undo takes it all back.

### Words you type, words you pick

**Tags**, an action's words and a few other fields can be typed, or picked from the dictionary (the book icon). A word
you type is translated with the page; a word you pick is already translated for every language. Pick when the word is
shared, such as "Vegetarian" or "Read more".

## Pictures, video, audio and files

### Uploading

Open **Media**, pick a folder and drag files in, or upload them straight from a picker in a card.

![Media, on the Labels view: filters down the side, every item with its labels](assets/media-section.webp)

Media takes no web page and no script file (`.html`, `.htm`, `.js`, `.mjs`). A script on a page is a developer's to
add, in a view. Every other file opened at its own address shows as it is and runs nothing: a script inside an SVG is
ignored.

### What a picture says about itself

| Field | What it is | Who fills it |
|---|---|---|
| **Alt text** | What the picture shows, for people who cannot see it | You, or the AI on upload (AI module) |
| **Description** | A longer account of the picture | You, or the AI |
| **Labels** | **What is in it**, **Place** and **Look**, from fixed lists | You, or **Label with AI** (AI module) |
| **AI disclosure** | Whether the file was made or edited with AI, whether it imitates something real, and on video and audio which parts are made by AI | **Only a person.** The site shows it as a small "AI" label |

With the AI module, a picture describes itself on upload and fills only what is empty; you can change anything. The
search box in Media and every media picker then find pictures by **what is in them**: type "people laughing outdoors"
or "pasta", not a file name.

The Media section opens on the **Labels** view: filters with counts down the side, the labels on every item, **Group
by**, and **Unlabelled** to find what is missing. Select items and pick **Label with AI** or **Edit labels**, or use
**Label all unlabelled**. Without the AI module, the Labels group holds the AI disclosure alone, and Media opens on
Umbraco's own grid.

### Video and audio

With the AI module, a recording has three more buttons:

- **Transcribe** writes what is said in a recording, and on a video also the **captions**. Set the **spoken
  language** first, and read the result before you save: a transcript is a draft, not a fact.
- **Translate from …** makes captions in the site's other languages.
- **Use this frame as poster** takes the video's current frame as its still picture.

Recordings are found by what is said in them, too.

### Files

With the AI module, a PDF, Word or text file has its words read on upload (**Extract text** does it again). It can then be found by a
phrase inside it, and used as **brand knowledge** ([AI helpers](08-modules.md#ai-helpers)).

Next: [Working together, scheduling and releases →](06-working-together.md)
