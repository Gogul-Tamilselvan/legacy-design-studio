"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import type { CKEditorFieldProps } from "./CKEditorFieldInner";

const CKEditorInner = dynamic(() => import("./CKEditorFieldInner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-52 w-full flex-col items-center justify-center gap-2 rounded-md border border-border bg-sand/30 text-xs text-muted-foreground">
      <Loader2 className="h-5 w-5 animate-spin text-bronze" />
      <span>Loading editor...</span>
    </div>
  ),
});

export function CKEditorField(props: CKEditorFieldProps) {
  return <CKEditorInner {...props} />;
}

export type { CKEditorFieldProps };
