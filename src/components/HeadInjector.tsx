"use client";

import { useEffect } from "react";
import { fetchPageMetaById } from "@/lib/supabase/page-meta";

/**
 * Injects admin-authored raw HTML (from page_meta.head_html) into the document
 * <head> for a given page. Parses the HTML string and appends each resulting
 * node to <head>, re-creating <script> tags so they actually execute. All
 * injected nodes are tagged with a data attribute and removed on cleanup.
 *
 * `pageId` is the page_meta key: home | about | services | projects | contact.
 */
export function HeadInjector({ pageId }: { pageId: string }) {
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    const marker = `head-injector-${pageId}`;

    (async () => {
      let html = "";
      try {
        const meta = await fetchPageMetaById(pageId);
        html = meta?.head_html?.trim() ?? "";
      } catch {
        return; // Fail silently — head injection is non-critical.
      }
      if (cancelled || !html) return;

      const template = document.createElement("template");
      template.innerHTML = html;

      const injected: Node[] = [];
      Array.from(template.content.childNodes).forEach((node) => {
        let el: Node = node;
        // <script> nodes cloned from a template don't run — recreate them.
        if (node.nodeName === "SCRIPT") {
          const src = node as HTMLScriptElement;
          const script = document.createElement("script");
          for (const attr of Array.from(src.attributes)) {
            script.setAttribute(attr.name, attr.value);
          }
          script.textContent = src.textContent;
          el = script;
        }
        if (el instanceof HTMLElement) el.setAttribute("data-injected", marker);
        document.head.appendChild(el);
        injected.push(el);
      });

      // Remove on unmount / route change so pages don't accumulate tags.
      cleanup = () => injected.forEach((n) => n.parentNode?.removeChild(n));
    })();

    return () => {
      cancelled = true;
      cleanup();
      // Safety net: remove any stragglers with this page's marker.
      document.head.querySelectorAll(`[data-injected="${marker}"]`).forEach((n) => n.remove());
    };
  }, [pageId]);

  return null;
}
