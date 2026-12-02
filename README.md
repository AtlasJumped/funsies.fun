# funsies.fun

The fun hub of the elevat.ing family of websites. Everything here exists to have fun. Static site: `index.html`, `css/style.css`, `js/app.js`, `js/hmr-dock.js`. No build step, no external fonts or CDNs.

- Games (`js/hub.js`): Fennsmash plays inside the page (the iframe to https://claudebomb.com/smash/ is only created when you press Play here), Memory match is built in, Reaction App opens in the shared dock overlay, and `games/` is the family games list.
- Fun places on the web: a hand-picked list in `js/hub.js` (`PLACES`), with filter chips and Surprise me. Plain links, no affiliate or tracking parameters.
- Favorites: the star on any game or place, saved in localStorage (`funsies.favs.v1`), always inside try/catch.
- App: `manifest.webmanifest`, `icons/`, and `sw.js` (network first, cache only as an offline fallback).
- Light and dark follow the device setting.
- Wreck this page: buttons that run the dock's effects by name (`HMRDock.funsies(name)`). Burn and Dragons run this page's own real fire and small cute dragons (js/app.js).
- Design picker: `?design=1` to `?design=3`, with a four-level rating stored in localStorage.
- `js/hmr-dock.js` is a copy of the shared dock script.
- Deploy: any static host. `CNAME` is `funsies.fun`.
