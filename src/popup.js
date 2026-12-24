document.addEventListener("DOMContentLoaded", async () => {
  const out = document.getElementById("out");
  const removedEl = document.getElementById("removed");
  let cleaned = "";
  try {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = tabs && tabs[0] ? tabs[0].url : "";
    const r = window.LinkCleaner.cleanUrl(url || "");
    cleaned = r.ok ? r.cleaned : (url || "");
    out.value = cleaned;
    removedEl.textContent = r.ok && r.removed.length ? "Removed: " + r.removed.join(", ") : "No tracking parameters found.";
  } catch (e) { out.value = ""; removedEl.textContent = "Could not read the current tab URL."; }
  document.getElementById("copy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(cleaned); } catch (e) {} });
  document.getElementById("open").addEventListener("click", () => { if (cleaned) chrome.tabs.create({ url: cleaned }); });
});
