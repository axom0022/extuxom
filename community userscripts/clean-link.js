// ==UserScript==
// @name         Clean Link
// @namespace    https://github.com/axom0022/extuxom
// @version      1.0.0
// @author       Axom
// @description  Copy the current URL without common tracking parameters.
// @match        *://*/*
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  const blocked = new self["Set"](["fbclid", "gclid", "dclid", "msclkid", "mc_cid", "mc_eid", "igshid", "yclid", "_hsenc", "_hsmi", "ref_src"]);
  const editable = target => target && (target["isContentEditable"] || /^(INPUT|TEXTAREA|SELECT)$/.test(target["tagName"]));
  function notice(text) {
    const item = document["createElement"]("div");
    item["textContent"] = text;
    item["style"]["cssText"] = "position:fixed;bottom:20px;right:20px;z-index:2147483647;padding:10px 14px;border-radius:6px;background:#1b1b1b;color:white;font:13px system-ui;box-shadow:0 4px 20px #0006";
    (document.body || document["documentElement"])["appendChild"](item);
    self["setTimeout"](() => item.remove(), 2200);
  }
  document["addEventListener"]("keydown", async event => {
    if (!event["altKey"] || !event["shiftKey"] || event["ctrlKey"] || event["metaKey"] || event.key["toLowerCase"]() !== "c" || editable(event.target) || event.repeat) return;
    event["preventDefault"]();
    try {
      const url = new self["URL"](self.location.href);
      for (const key of [...url["searchParams"].keys()]) if (key["toLowerCase"]()["startsWith"]("utm_") || blocked.has(key["toLowerCase"]())) url["searchParams"].delete(key);
      if (!navigator.clipboard || !navigator.clipboard["writeText"]) throw new self["Error"]("Clipboard unavailable");
      await navigator.clipboard["writeText"](url.href);
      notice("Clean link copied");
    } catch { notice("Could not copy. Clipboard access may require HTTPS."); }
  });
})();
