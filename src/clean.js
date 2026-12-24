// Link Cleaner core: remove known tracking parameters from a URL.
// Works in browser (window.LinkCleaner) and Node (module.exports).
(function (global) {
  "use strict";
  var TRACKING_EXACT = [
    "fbclid","gclid","dclid","gbraid","wbraid","msclkid","twclid","li_fat_id",
    "mc_cid","mc_eid","igshid","igsh","_ga","_gl","_hsenc","_hsmi","hsa_acc",
    "hsa_cam","hsa_grp","hsa_ad","hsa_src","hsa_tgt","hsa_kw","hsa_mt","hsa_net",
    "vero_id","wickedid","yclid","ysclid","zanpid","ref_src","ref_url","spm","scm",
    "si","feature","pp","ab_channel"
  ];
  var TRACKING_PREFIX = ["utm_","hsa_","pk_","piwik_","matomo_","at_"];
  function isTrackingParam(name) {
    var n = String(name).toLowerCase();
    if (TRACKING_EXACT.indexOf(n) !== -1) return true;
    for (var i = 0; i < TRACKING_PREFIX.length; i++) {
      if (n.indexOf(TRACKING_PREFIX[i]) === 0) return true;
    }
    return false;
  }
  function cleanUrl(raw) {
    var u;
    try { u = new URL(raw); } catch (e) { return { ok: false, error: "invalid_url", input: raw }; }
    var removed = [];
    var keys = Array.from(u.searchParams.keys());
    keys.forEach(function (k) { if (isTrackingParam(k)) { removed.push(k); u.searchParams.delete(k); } });
    // Collapse duplicate deletions already handled by delete(); report unique names
    removed = Array.from(new Set(removed));
    return { ok: true, input: raw, cleaned: u.toString(), removed: removed, changed: removed.length > 0 };
  }
  var api = { isTrackingParam: isTrackingParam, cleanUrl: cleanUrl, TRACKING_EXACT: TRACKING_EXACT, TRACKING_PREFIX: TRACKING_PREFIX };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.LinkCleaner = api;
})(typeof window !== "undefined" ? window : globalThis);
