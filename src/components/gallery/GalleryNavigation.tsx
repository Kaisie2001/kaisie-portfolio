"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

type ReturnPath = { from: "/" | "/projects"; to: string };

// Each list owns its scroll container. The category is already part of its URL.
export function restoreGalleryScroll(host: HTMLElement) {
  const view = history.state?.galleryView;
  if (view?.url !== location.href || !Number.isFinite(view.top)) return false;
  host.scrollTo({ top: view.top, behavior: "instant" });
  return true;
}

function isCase(path: string) {
  return path.startsWith("/work/") || path === "/lab/robotaxi-opening";
}

// A case can add chapter anchors or lead to another case. Only the explicit
// gallery link skips those entries. Browser Back still moves one step at a time.
function returnToList(path: string, origin?: ReturnPath) {
  const target = isCase(path) ? "/projects" : "/";
  const navigation = (window as Window & {
    navigation?: { entries(): NavigationHistoryEntry[]; currentEntry: NavigationHistoryEntry };
  }).navigation;
  if (navigation && target === "/projects") {
    const entries = navigation.entries();
    const current = navigation.currentEntry.index;
    for (let index = current - 1; index >= 0; index--) {
      const entry = entries[index];
      if (!entry.sameDocument || !entry.url) break;
      const previous = new URL(entry.url).pathname;
      if (previous === target) {
        history.go(index - current);
        return true;
      }
      if (!isCase(previous)) break;
    }
  }

  // Direct list → detail also works without the Navigation API or after reload.
  if (origin?.from !== target || origin.to !== path) return false;
  history.back();
  return true;
}

export function GalleryNavigation() {
  const pathname = usePathname();
  const pending = useRef<ReturnPath | null>(null);

  useLayoutEffect(() => {
    const arrival = pending.current;
    pending.current = null;
    if (arrival?.to === pathname) {
      history.replaceState({ ...history.state, galleryReturn: arrival }, "");
    }

    const home = pathname === "/";
    if (!home && pathname !== "/projects" && pathname !== "/playground" && !isCase(pathname)) return;
    // Filtering replaces the URL but stays on the same history entry.
    const origin: ReturnPath | undefined = history.state?.galleryReturn;

    function followLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin) return;

      if (!home && link.getAttribute("href") === "/#gallery") {
        if (returnToList(pathname, origin)) event.preventDefault();
        return;
      }

      if (pathname !== "/" && pathname !== "/projects") return;
      const gallery = link.closest<HTMLElement>("#gallery, #playground");
      if (!gallery || (home ? !["/projects", "/playground"].includes(link.pathname) : !isCase(link.pathname))) return;
      const host = home ? document.getElementById("cassy-unified-experience") : gallery.parentElement;
      if (!host) return;
      history.replaceState({
        ...history.state,
        galleryReturn: origin,
        galleryView: { url: location.href, top: host.scrollTop },
      }, "");
      pending.current = { from: pathname, to: link.pathname };
    }

    // Catch the shared return destination before Next handles the link.
    document.addEventListener("click", followLink, true);
    return () => document.removeEventListener("click", followLink, true);
  }, [pathname]);

  return null;
}
