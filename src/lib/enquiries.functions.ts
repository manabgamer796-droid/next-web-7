import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { enquirySchema } from "./enquiry-schema";
import type { Database } from "@/integrations/supabase/types";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    // Honeypot: give automated submissions no useful response difference.
    if (data.website) return { ok: true };

    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const supabase = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
            headers.delete("Authorization");
          }
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { error } = await supabase.from("project_enquiries").insert({
      name: data.name,
      email: data.email,
      business_name: data.businessName || null,
      project_type: data.projectType,
      requirements: data.requirements,
    });

    if (error) {
      console.error("Project enquiry could not be saved:", error.message);
      throw new Error("Your enquiry could not be saved. Please try again or email NEXT WEB directly.");
    }

    return { ok: true };
  });
