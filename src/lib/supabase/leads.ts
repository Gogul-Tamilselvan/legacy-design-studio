import { supabase } from "./client";
import type { Lead, LeadStatus, NewLead } from "./types";

/** Insert a new lead from the public contact form. */
export async function createLead(lead: NewLead): Promise<void> {
  const { error } = await supabase.from("leads").insert({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    type: lead.type,
    message: lead.message ?? null,
  });
  if (error) throw error;
}

/** Fetch all leads, newest first. */
export async function fetchLeads(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Lead[];
}

/** Update a lead's status. */
export async function updateLeadStatus(id: string, status: LeadStatus): Promise<void> {
  const { error } = await supabase.from("leads").update({ status }).eq("id", id);
  if (error) throw error;
}

/** Delete a lead. */
export async function deleteLead(id: string): Promise<void> {
  const { error } = await supabase.from("leads").delete().eq("id", id);
  if (error) throw error;
}
