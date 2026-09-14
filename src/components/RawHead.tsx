"use client";

import { useEffect } from "react";

/**
 * Injects a raw HTML string into the document <head>. Parses the markup and
 * appends each node, recreating <script> tags so they execute. Cleans up on
 * unmount so navigating away removes the injected tags.
 */
export function RawHead({ html }: { html: string }) {
  useEffect(() => {
    const markup = html?.trim();
    if (!markup) return;

    const template = document.createElement("template");
    template.innerHTML = markup;

    const injected: Node[] = [];
    Array.from(template.content.childNodes).forEach((node) => {
      let el: Node = node;
      if (node.nodeName === "SCRIPT") {
        const src = node as HTMLScriptElement;
        const script = document.createElement("script");
        for (const attr of Array.from(src.attributes)) script.setAttribute(attr.name, attr.value);
        script.textContent = src.textContent;
        el = script;
      }
      document.head.appendChild(el);
      injected.push(el);
    });

    return () => injected.forEach((n) => n.parentNode?.removeChild(n));
  }, [html]);

  return null;
}
