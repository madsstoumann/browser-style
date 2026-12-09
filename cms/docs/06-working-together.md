# 6. Working together, scheduling and releases

Editors talk about content where it lives, not in email; a page goes through review before it goes live; and a
campaign can go live, and come down, on its own. All of it is part of UCM's collaboration layer (UCC), and an
administrator decides which user groups have each part ([Features for each group](#features-for-each-group)).

## Notes: comments and to-dos

Every page and Library card has a **Notes** view at the top right.

1. Open **Notes** and pick **Comment** or **To-do**.
2. Under **About**, pick what it is about: the whole page or card, or one block on it.
3. Write it. Type **@** to tag a person or a group; they are told in the bell and by email.
4. A to-do can have **Assign to**, a **Due** day and **Resolve before publishing**.
5. Click **Add comment** or **Add to-do**.

![The Notes view on a page: Open and Resolved, and a new note](assets/together-notes.webp)

Others can **Reply**. When it is done, click **Resolve**. To comment on one field, use **Comment on this field** in the
field's **…** menu.

![A field's … menu: the writing assistant and Comment on this field](assets/pages-field-menu.webp)

A to-do marked **Resolve before publishing** stops the page or card from being published until someone resolves it,
and Umbraco names the to-do in its red message.

### The bell, My notes and the dots

The **bell** in the top bar shows what is waiting for you: notes that tag you, to-dos assigned to you, and anything due
soon or overdue. **My notes** (at the bottom of the bell, and a tab on the Welcome page) lists every open note for you,
and the open notes you wrote.

A dot before a block's name and on a tree item tells you about its notes:

| Dot | Means |
|---|---|
| **Red** | An open to-do is past its due day |
| **Orange** | An open to-do, or a note you have not read yet |
| **Green** | Open comments, and you have read them all |
| No dot | Nothing open |

"Read" is per person, like email: once you have had a note open, it is read for you.

## Review stages

Pages and Library cards go through three stages, shown at the bottom of the editor beside **Review**:

| Stage | Means |
|---|---|
| **Draft** | Being written |
| **In review** | A writer is done and asks for a review |
| **Approved** | An editor has checked it. It can be published |

Click the next stage to move it on. A stage you may not move it to is greyed out, and hovering over it says who may.
The next group is told in the bell and by email, and the tree shows an arrow for in review and a tick for approved.
After it is published, it starts again at Draft. An editor who publishes approves it at the same time, so editors are
never held up.

## Who else is here

When someone else has the same page or card open, the bottom of the editor says so ("Jonas is here too"). If they save
while you are working, you see "Jonas saved just now" with **Reload**. If you then save anyway, your save is held
once, so you do not wipe out their work by accident: reload to see their changes, or save again to replace them.

## Scheduling

Dates work at three levels, and all of them can be combined.

| What | Where | What it does |
|---|---|---|
| **A whole page or Library card** | Umbraco's **Schedule publish**, from the arrow beside **Save and publish** | Publishes and unpublishes it within a minute of the times you set, per language |
| **One block on a page** | The block's **Schedule** tab: **Publish at**, **Unpublish at** | The block shows on the page from, and until, those times. Empty: as soon as the page is published, and for good |
| **A Library card in one place** | The shared card block's **Schedule** tab | The same, for that one placement |

![A layout block's Schedule tab, with its time zones](assets/schedule-block.webp)

Each date has a time zone beside it. A dated block's row wears a small sign (**From 28 Mar 2027**, **Until 6 Apr
2027** or **Ended**) and is striped while it is not on the page.

> **A block's date hides it, but does not keep it secret.** The page is already published, so the content is in it.
> For something that must stay secret until its day (a launch, a price), use a page or a Library card on its own
> Schedule publish.

### Seeing it all

The **Schedule** view at the top right of a page lists every date on it in order: the page's own, each dated block,
and each scheduled Library card it shows. A number on the view tells you how much is not on the page right now.

![A page's Schedule view](assets/schedule-view.webp)

### Preview on a date

To see a page as it will look on a given day:

- In the preview, click **Pick a date** in the bar at the bottom and choose a date and time. Only you see it.
  **Clear** takes it away.
- In the editor, use **Preview on a date** in the **…** menu beside **Components**: the rows show what will be on the
  page then.

## Releases

A **release** is a set of pages and Library cards that go live together, and can come down together: a seasonal
campaign, a product launch. Find them under Content → **Releases**.

1. Click **New release**, give it a **Name** and say **What it is for**.
2. Set **Goes live** and, if it should end, **Taken off**. With no date, it waits until you click **Publish now**.
3. **Add pages** and **Add Library cards**. **Take out** removes one.
4. **Save**.

![The Releases dashboard](assets/schedule-releases.webp)

Each release shows where its items stand ("Not live yet", "Live now, changes waiting for the release") with
**Preview**, **Change**, **Publish now** or **Take down now**, and **Delete**. A page that is already live stays live
until the release, and then its new version goes live.

A release with only a **Taken off** date is a **take-down**: what is live stays live, and comes off on that date.
**Take down now** takes everything in a release off the site at once and keeps the saved changes.

## Features for each group

**Settings → Features**, for administrators only, decides which user groups have **Notes**, **Review stages**, **Who
else is here**, **Schedule** and **Releases**, and, under **AI**, each of the AI helpers.

![Settings → Features: each feature, on this site and per group](assets/together-features.webp)

| Column | What it decides |
|---|---|
| **On this site** | Whether the site has the feature at all, for everyone. Untick it and save: it is gone at once. Unticked beside a heading (Working together, AI), every feature under it goes |
| **A group** (Editors, Writers, …) | Whether that group's members have it. Someone in two groups has a feature when either group has it |

A feature that is off is gone for its members: they see none of it, and none of its rules hold them. Without Notes
there is no Notes view, no dots, and an open to-do does not hold their publish; without Review stages their publish is
not held for approval; without Schedule a block has no dates.

The site's starting point is a file in the project, `models/features.json`. **Use the file's values** puts it back,
and "Not as the file says" lists what you changed. A developer writes your changes into the file with
`npx ucm features pull` ([Modules and the editor's experience](20-modules-and-the-editors-experience.md)).

Next: [Languages, menus and more than one site →](07-languages-menus-and-sites.md)
