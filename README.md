# Portfolio

A static site. There is nothing to install or build.

## Preview

Open `index.html` in a browser. Refresh after editing.

## Edit

All personal text and links are in `content.js`. Anything in `[square brackets]` is a placeholder.

- Dates are written `"YYYY-MM-DD"` or `"YYYY-MM"`. A missing date shows as `[Date]`.
- An empty url shows no link.
- Add a talk or workshop to `sessions`; it is pinned to the notice board. Add an article to `posts`.

### Photos

Put image files in `images/`, then set the path:

- Event photo: `photo: "images/memory-workshop.jpg"` on the workshop in `sessions`.
- Your own photo: `aboutPhoto: "images/mahita.jpg"`.

Until then a labelled space is shown.

## Test

Needs Node:

```
node --test
```
