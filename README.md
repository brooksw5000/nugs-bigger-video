# nugs.net – Bigger Video Player

A Tampermonkey userscript for [play.nugs.net](https://play.nugs.net). The site's video popup is capped at 70% of the window height. This script lets it fill the full height of the window, keeping the 16:9 shape.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. Open the raw script: **[nugs-bigger-video.user.js](https://raw.githubusercontent.com/brooksw5000/nugs-bigger-video/main/nugs-bigger-video.user.js)**. Tampermonkey shows an install page.
3. Click **Install**, then reload play.nugs.net.

## Updates

The script's `@updateURL` and `@downloadURL` point to the copy on `main` in this repo. Tampermonkey checks it on its update schedule (or use **Check for userscript updates** in the Tampermonkey menu).

To release a change: edit the script, **bump `@version`**, and push to `main`. Tampermonkey only installs an update when the version number goes up.
