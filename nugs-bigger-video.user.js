// ==UserScript==
// @name         nugs.net – Bigger Video Player
// @namespace    https://github.com/brooks-xx/nugs-bigger-video
// @version      1.1.0
// @description  Lets the nugs.net and LivePhish video popup fill the full window height (default is capped at 70%).
// @homepageURL  https://github.com/brooksw5000/nugs-bigger-video
// @supportURL   https://github.com/brooksw5000/nugs-bigger-video/issues
// @updateURL    https://raw.githubusercontent.com/brooksw5000/nugs-bigger-video/main/nugs-bigger-video.user.js
// @downloadURL  https://raw.githubusercontent.com/brooksw5000/nugs-bigger-video/main/nugs-bigger-video.user.js
// @match        https://play.nugs.net/*
// @match        https://plus.livephish.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const css = `
    dialog:has(#video-player) {
      height: min(calc(100vh - 32px), calc(100vw * 9 / 16)) !important;
      width: auto !important;
      max-width: 100vw !important;
      max-height: none !important;
    }
  `;

  function inject() {
    if (document.getElementById('bigger-video-style')) return;
    const style = document.createElement('style');
    style.id = 'bigger-video-style';
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  inject();
  // The site is a single-page app; re-add the style if its head gets rebuilt.
  document.addEventListener('DOMContentLoaded', inject);
  new MutationObserver(inject).observe(document.documentElement, { childList: true, subtree: true });
})();
