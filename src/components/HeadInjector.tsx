"use client";

import { useEffect } from "react";
import DOMPurify from "isomorphic-dompurify";
import { fetchPageMetaById } from "@/lib/supabase/page-meta";

/**
 * Injects admin-authored sanitized HTML (from page_meta.head_html) into the document
 * <head> for a given page.
 * Uses strict DOMPurify sanitization to allow only safe tags (meta, link, style)
 * and prevent XSS / arbitrary script execution.
 *
 * `pageId` is the page_meta key: home | about | services | projects | contact.
 */
export function HeadInjector({ pageId }: { pageId: string }) {
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    const marker = `head-injector-${pageId}`;

    (async () => {
      let rawHtml = "";
      try {
        const meta = await fetchPageMetaById(pageId);
        rawHtml = meta?.head_html?.trim() ?? "";
      } catch {
        return; // Fail silently — head injection is non-critical.
      }
      if (cancelled || !rawHtml) return;

      // Strict sanitization: allow only safe head tags (meta, link, style) and safe attributes
      const cleanMarkup = DOMPurify.sanitize(rawHtml, {
        ALLOWED_TAGS: ["meta", "link", "style"],
        ALLOWED_ATTR: [
          "name",
          "content",
          "property",
          "rel",
          "href",
          "type",
          "media",
          "sizes",
          "hreflang",
          "crossorigin",
        ],
        ALLOW_DATA_ATTR: false,
      });

      if (!cleanMarkup.trim()) return;

      const template = document.createElement("template");
      template.innerHTML = cleanMarkup;

      const injected: Node[] = [];
      Array.from(template.content.childNodes).forEach((node) => {
        // Disallow any script elements
        if (node.nodeName === "SCRIPT") return;

        const el = node.cloneNode(true);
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

