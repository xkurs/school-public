/* Fresh online pages, verified offline snapshots, and automatic page refresh. */
(() => {
  "use strict";
  const script = document.currentScript;
  if (!script || !script.src || !("serviceWorker" in navigator)) return;
  const page = new URL(location.href);
  const loopback = page.hostname === "localhost" || page.hostname.endsWith(".localhost") ||
    page.hostname === "[::1]" || /^127(?:\.\d{1,3}){3}$/.test(page.hostname);
  if (page.protocol !== "https:" && !(page.protocol === "http:" && loopback)) return;
  const root = new URL("../", script.src);
  if (root.origin !== page.origin) return;
  const isStart = page.pathname === root.pathname ||
    page.pathname === new URL("index.html", root).pathname;
  const visitedKey = "school-left-start:" + root.pathname;
  const referrer = document.referrer && new URL(document.referrer);
  const fromSite = referrer && referrer.origin === root.origin &&
    referrer.pathname.startsWith(root.pathname);
  let stayedOnStart = isStart && !fromSite;
  try {
    if (!isStart) {
      sessionStorage.setItem(visitedKey, "1");
    } else {
      const navigation = performance.getEntriesByType("navigation")[0];
      if (!fromSite && navigation?.type === "navigate") sessionStorage.removeItem(visitedKey);
      stayedOnStart &&= !sessionStorage.getItem(visitedKey);
    }
  } catch {
    // The referrer still identifies an in-site return when storage is unavailable.
  }
  let leaving = false;
  window.addEventListener("pagehide", () => { leaving = true; });
  window.addEventListener("pageshow", () => { leaving = false; });
  if (isStart) {
    window.addEventListener("click", event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target?.closest?.("a[href]");
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const destination = new URL(link.href);
      if (destination.origin !== page.origin || destination.pathname !== page.pathname ||
          destination.search !== page.search) leaving = true;
    });
  }
  let registration;
  let checking = false;
  let lastCheck = 0;
  let controller = navigator.serviceWorker.controller;
  let reloading = false;
  const watched = new WeakSet();
  function updateInProgress() {
    return Boolean(
      (registration?.installing && registration.installing.state !== "redundant") ||
      registration?.waiting || registration?.active?.state === "activating"
    );
  }
  function watch(worker) {
    if (!worker || watched.has(worker)) return;
    watched.add(worker);
    worker.addEventListener("statechange", () => {
      if (worker.state !== "redundant") activateWaiting();
    });
  }
  function activateWaiting() {
    // Retry activation if a browser leaves a verified installer waiting after
    // a previous failed attempt. The worker checks readiness before accepting.
    registration?.waiting?.postMessage({ type: "SKIP_WAITING" });
  }
  async function update(force = false) {
    if (!registration || checking) return;
    // Registration already checks on page load. Avoid overlapping that install
    // with another update, especially when several tabs regain connectivity.
    if (updateInProgress()) {
      activateWaiting();
      return;
    }
    if (!force && Date.now() - lastCheck < 60000) return;
    lastCheck = Date.now();
    if (navigator.onLine === false) return;
    checking = true;
    try {
      await registration.update();
      watch(registration.installing);
      activateWaiting();
    } catch {
      // Keep the active version when the network check fails.
    } finally {
      checking = false;
    }
  }
  function openUpdatedPage(worker) {
    if (leaving) return;
    if (!stayedOnStart) {
      location.reload();
      return;
    }
    try {
      // A page restored from the back/forward cache may have left Start
      // since this script first ran.
      if (sessionStorage.getItem(visitedKey)) {
        location.reload();
        return;
      }
    } catch {
      // Continue without tab history if storage is unavailable.
    }
    const channel = new MessageChannel();
    function finish(destination) {
      clearTimeout(timeout);
      channel.port1.close();
      if (leaving) return;
      if (destination && location.href === page.href) {
        location.replace(new URL(destination, root).href);
      } else {
        location.reload();
      }
    }
    const timeout = setTimeout(finish, 2000);
    channel.port1.onmessage = ({ data }) => finish(data?.destination);
    try {
      worker.postMessage({ type: "GET_UPDATE_DESTINATION" }, [channel.port2]);
    } catch {
      finish();
    }
  }
  navigator.serviceWorker.addEventListener?.("controllerchange", () => {
    const next = navigator.serviceWorker.controller;
    // Initial installation can claim the page without making its document stale.
    const replaced = controller && next && controller !== next;
    controller = next;
    if (replaced && !reloading) {
      reloading = true;
      openUpdatedPage(next);
    }
  });
  navigator.serviceWorker.register(new URL("sw.js", root).href, {
    scope: root.href, updateViaCache: "none"
  }).then(result => {
    registration = result;
    watch(result.installing);
    watch(result.waiting);
    watch(result.active);
    activateWaiting();
    result.addEventListener?.("updatefound", () => {
      watch(result.installing);
    });
    lastCheck = Date.now();
    if (typeof window !== "undefined") {
      window.addEventListener("online", () => update(true));
      window.addEventListener("pageshow", () => update());
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") update();
      });
      setInterval(() => {
        if (document.visibilityState === "visible") update();
      }, 5 * 60 * 1000);
    }
  }).catch(() => {
    // The site remains readable if service worker registration fails.
  });
})();
