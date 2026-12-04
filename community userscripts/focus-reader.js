// ==UserScript==
// @name         Focus Reader
// @namespace    https://github.com/axom0022/extuxom
// @version      1.0.0
// @author       Axom
// @description  Open a clean text view of the current article.
// @match        *://*/*
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  let panel = null;
  const editable = target => target && (target["isContentEditable"] || /^(INPUT|TEXTAREA|SELECT)$/.test(target["tagName"]));
  function close() { if (panel) { panel.remove(); panel = null; } }
  function open() {
    if (panel) { close(); return; }
    const source = document["querySelector"]("article") || document["querySelector"]("main") || document.body;
    if (!source) return;
    const shell = document["createElement"]("div");
    shell["style"]["cssText"] = "position:fixed;inset:0;z-index:2147483646;overflow:auto;background:#f3f1ea;color:#202020;font:18px/1.7 system-ui,sans-serif;";
    shell["setAttribute"]("role", "dialog");
    shell["setAttribute"]("aria-label", "Focus reader");
    const bar = document["createElement"]("div");
    bar["style"]["cssText"] = "position:sticky;top:0;background:#f3f1ea;border-bottom:1px solid #d7d2c6;padding:12px 20px;text-align:right;";
    const button = document["createElement"]("button");
    button["textContent"] = "Close reader";
    button["style"]["cssText"] = "padding:8px 12px;border:1px solid #aaa;border-radius:5px;background:white;color:#222;font:14px system-ui;cursor:pointer;";
    button["addEventListener"]("click", close);
    bar["appendChild"](button);
    const content = document["createElement"]("div");
    content["style"]["cssText"] = "max-width:740px;margin:35px auto;padding:0 24px 80px;white-space:pre-wrap;overflow-wrap:anywhere;";
    const heading = document["createElement"]("h1"); heading["textContent"] = document.title || "Reader";
    const text = document["createElement"]("div");
    text["textContent"] = (source["innerText"] || source["textContent"] || "").slice(0, 300000);
    content.append(heading, text); shell.append(bar, content);
    (document.body || document["documentElement"])["appendChild"](shell);
    panel = shell; button.focus();
  }
  document["addEventListener"]("keydown", event => {
    if (panel && event.key === "Escape") { close(); return; }
    if (event["altKey"] && event["shiftKey"] && !event["ctrlKey"] && !event["metaKey"] && event.key["toLowerCase"]() === "r" && !editable(event.target) && !event.repeat) { event["preventDefault"](); open(); }
  });
})();
