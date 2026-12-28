"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { useEffect } from "react";

/** Send page addresses only. Research searches and filters stay in the browser. */
const withoutQuery = (event: BeforeSendEvent) => ({
  ...event,
  url: event.url.split(/[?#]/)[0],
});

/**
 * Counts an action as a view of `/actions/<name>`. Custom events need a paid
 * Vercel plan. Page views do not, and the dashboard lists them by address.
 */
function count(path: string) {
  // The analytics script reads this queue when it loads.
  window.va ??= (...params) => {
    (window.vaq ??= []).push(params);
  };
  window.va("pageview", { route: path, path });
}

/**
 * Cookie-free visit counts. Elements with `data-action` are counted on click.
 * A visit from a congress QR code arrives with `?from=<code>`.
 */
export function SiteAnalytics() {
  useEffect(() => {
    const url = new URL(window.location.href);
    const code = url.searchParams.get("from");
    if (code) {
      if (/^[a-z0-9-]{1,40}$/.test(code)) count(`/go/${code}`);
      // Keep the address clean for visitors who copy or share it.
      url.searchParams.delete("from");
      window.history.replaceState(window.history.state, "", url);
    }
    const onClick = ({ target }: MouseEvent) => {
      const action =
        target instanceof Element &&
        target.closest<HTMLElement>("[data-action]")?.dataset.action;
      if (action) count(`/actions/${action}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return <Analytics beforeSend={withoutQuery} />;
}
