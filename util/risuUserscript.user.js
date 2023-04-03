// ==UserScript==
// @name        Story-forge Requester
// @version     1.0.0
// @match       https://story-forge.xyz/*
// @grant       GM.xmlHttpRequest
// @require     https://cdn.jsdelivr.net/npm/@trim21/gm-fetch@0.2.3
// @run-at      document-end
// @description Story-forge Requester, using GM_fetch for cross-origin requests
// @license     MIT
// @namespace   story-forge-requester
// @icon        https://story-forge.xyz/favicon.ico
// @author      story-forge
// @connect     *
// @downloadURL https://github.com/user/Story-forge/raw/refs/heads/main/util/risuUserscript.user.js
// @updateURL https://github.com/user/Story-forge/raw/refs/heads/main/util/risuUserscript.user.js
// ==/UserScript==

unsafeWindow.userScriptFetch = GM_fetch