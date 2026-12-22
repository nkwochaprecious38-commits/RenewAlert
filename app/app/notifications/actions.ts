"use server";
import { revalidatePath } from "next/cache";
import { getContext } from "@/lib/context";

export async function markRead() {
  const { supabase, user } = await getContext();
  await supabase.from("ra_notifications").update({ read_at: new Date().toISOString() }).eq("user_id", user.id).is("read_at", null);
  revalidatePath("/app", "layout");
}
