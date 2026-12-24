const assert = require("assert");
const { cleanUrl, isTrackingParam } = require("./src/clean.js");
let n = 0; function t(f){ f(); n++; }
// utm + normal param kept
t(()=>{ const r = cleanUrl("https://example.com/page?utm_source=x&utm_medium=y&id=42");
  assert.strictEqual(r.cleaned, "https://example.com/page?id=42"); assert.deepStrictEqual(r.removed.sort(), ["utm_medium","utm_source"]); });
// fbclid / gclid removed, hash kept
t(()=>{ const r = cleanUrl("https://example.com/?fbclid=ABC&gclid=DEF#sec1");
  assert.strictEqual(r.cleaned, "https://example.com/#sec1"); assert.strictEqual(r.changed, true); });
// no tracking params -> unchanged
t(()=>{ const r = cleanUrl("https://example.com/search?q=node&page=2");
  assert.strictEqual(r.changed, false); assert.strictEqual(r.cleaned, "https://example.com/search?q=node&page=2"); });
// invalid URL
t(()=>{ const r = cleanUrl("not a url"); assert.strictEqual(r.ok, false); });
// prefix + exact checks
t(()=>{ assert.strictEqual(isTrackingParam("utm_campaign"), true); assert.strictEqual(isTrackingParam("UTM_SOURCE"), true);
  assert.strictEqual(isTrackingParam("id"), false); assert.strictEqual(isTrackingParam("q"), false); });
// spm / si (share tracking) removed
t(()=>{ const r = cleanUrl("https://video.example/watch?v=abc&si=xyz&spm=a2c");
  assert.strictEqual(r.cleaned, "https://video.example/watch?v=abc"); });
console.log(`PASS ${n} tests`);
