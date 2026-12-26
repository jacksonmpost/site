// The game's files have names of their own for every build since 26 December 2026.
// This file sits at the loader's old address, for a browser that still holds a copy of the page from before:
// it fetches the page afresh, once. If that was tried already, the old page shows the message below.
(function () {
  window.createUnityInstance = function () { return Promise.reject("the page is out of date. Reload it."); };
  try {
    if (sessionStorage.getItem("vault-fresh")) return;
    sessionStorage.setItem("vault-fresh", "1");
  } catch (e) { return; }
  location.replace(location.pathname + "?fresh=" + Date.now());
})();
