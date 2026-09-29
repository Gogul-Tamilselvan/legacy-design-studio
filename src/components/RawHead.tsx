"use client";

import { useEffect } from "react";
import DOMPurify from "isomorphic-dompurify";

/**
 * Injects sanitized HTML tags (such as <meta> and <link>) into the document <head>.
 * Strips script tags, event handlers, and dangerous URIs to prevent XSS.
 * Cleans up on unmount so navigating away removes the injected tags.
 */
export function RawHead({ html }: { html: string }) {
  useEffect(() => {
    const markup = html?.trim();
    if (!markup) return;

    // Strict sanitization: allow only safe head tags (meta, link, style) and safe attributes
    const cleanMarkup = DOMPurify.sanitize(markup, {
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
      document.head.appendChild(el);
      injected.push(el);
    });

    return () => {
      injected.forEach((n) => {
        if (n.parentNode) {
          n.parentNode.removeChild(n);
        }
      });
    };
  }, [html]);

  return null;
}

