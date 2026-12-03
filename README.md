# Zeth: Rayyan Al'dini's portfolio

🌐 Live: [rayyandini.github.io/zeth](https://rayyandini.github.io/zeth/)

Personal portfolio for **Rayyan Al'dini**, founder of **Zeth**, software developer and engineer in Amman, Jordan.

![White edition](docs/white.webp)
![Black edition](docs/black.webp)

## What's on it

- A big hero with a moving grid background that brightens around the mouse
- **White / Black edition** switch in the header (beige with a red highlight, or black with a wine highlight), remembered per visitor
- **Ctrl K** command menu to jump to any section, open links or run actions
- Case studies for **Whooplo** and **Arts Plans** with real screenshots in browser and phone frames that swap automatically (swipe on phones)
- About, principles, an operating log and contact
- Responsive from 360px phones to wide screens, and it respects reduced-motion settings

## Structure

```
index.html       content
css/style.css    all styling (theme colours at the top)
js/script.js     edition switch, Ctrl K menu, screen switcher
img/             project screenshots
docs/            README previews
```

To add an item to the Ctrl K menu, add one line to `COMMANDS` in `js/script.js`.

## Run it locally

Open `index.html` in a browser. There's no build step.
