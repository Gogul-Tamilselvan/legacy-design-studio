"use client";

import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { fetchSeoPageById } from "@/lib/supabase/seo-pages";
import { SeoPageEditor } from "../components/SeoPageEditor";

export default function EditSeoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: page, isLoading, isError } = useQuery({
    queryKey: ["seo-page", id],
    queryFn: () => fetchSeoPageById(id),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-bronze" />
      </div>
    );
  }
  if (isError || !page) {
    return <p className="rounded-lg border border-border bg-card p-6 text-sm text-red-600">Couldn&apos;t load this page.</p>;
  }
  return <SeoPageEditor page={page} />;
}
