// ==UserScript==
// @name         Media Speed
// @namespace    https://github.com/axom0022/extuxom
// @version      1.0.0
// @author       Axom
// @description  Adjust HTML5 video and audio speed with keyboard shortcuts.
// @match        *://*/*
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  const editable = target => target && (target["isContentEditable"] || /^(INPUT|TEXTAREA|SELECT)$/.test(target["tagName"]));
  function notice(text) {
    const item = document["createElement"]("div");
    item["textContent"] = text;
    item["style"]["cssText"] = "position:fixed;bottom:20px;right:20px;z-index:2147483647;padding:10px 14px;border-radius:6px;background:#1b1b1b;color:white;font:13px system-ui;box-shadow:0 4px 20px #0006";
    (document.body || document["documentElement"])["appendChild"](item);
    self["setTimeout"](() => item.remove(), 2000);
  }
  document["addEventListener"]("keydown", event => {
    if (!event["altKey"] || !event["shiftKey"] || event["ctrlKey"] || event["metaKey"] || editable(event.target) || event.repeat) return;
    const direction = event.key === "ArrowUp" ? 1 : event.key === "ArrowDown" ? -1 : 0;
    if (!direction) return;
    const media = [...document["querySelectorAll"]("video, audio")];
    if (!media.length) { notice("No audio or video found in this frame"); return; }
    event["preventDefault"]();
    const active = media.filter(item => !item.paused && !item.ended);
    const targets = active.length ? active : media;
    const speed = self["Math"].max(0.25, self["Math"].min(4, self["Math"].round((targets[0]["playbackRate"] + direction * 0.25) * 4) / 4));
    for (const item of targets) item["playbackRate"] = speed;
    notice("Playback speed: " + speed + "x");
  });
})();
