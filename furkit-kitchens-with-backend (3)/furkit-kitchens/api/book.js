// Vercel Serverless Function — POST /api/book
//
// Flow:
//   1. Validate the incoming form data.
//   2. Insert the booking into Supabase (table: "bookings").
//   3. Send a notification email via Resend to the studio's inbox.
//
// Required environment variables (set these in Vercel → Project → Settings → Environment Variables):
//   SUPABASE_URL          - your Supabase project URL
//   SUPABASE_SERVICE_KEY  - Supabase "service_role" key (server-side only, never exposed to the client)
//   RESEND_API_KEY        - your Resend API key
//   NOTIFY_EMAIL          - the inbox that should receive new-booking alerts (e.g. bookings@furkitkitchens.com)
//   FROM_EMAIL            - the "from" address Resend sends as (must be on a domain you verified in Resend)

import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);
const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { name, phone, email, message } = req.body ?? {};

    if (!name?.trim() || !phone?.trim()) {
      return res.status(400).json({ error: "Name and phone are required." });
    }

    // 1) Save to Supabase
    const { data, error: dbError } = await supabase
      .from("bookings")
      .insert([
        {
          name: name.trim(),
          phone: phone.trim(),
          email: email?.trim() || null,
          message: message?.trim() || null,
        },
      ])
      .select()
      .single();

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      return res.status(500).json({ error: "Could not save your request. Please try again." });
    }

    // 2) Send notification email (don't fail the request if this errors —
    // the booking is already safely stored in the database)
    try {
      await resend.emails.send({
        from: process.env.FROM_EMAIL,
        to: process.env.NOTIFY_EMAIL,
        subject: `New consultation request — ${name}`,
        html: `
          <h2>New Consultation Request</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email || "—")}</p>
          <p><strong>Message:</strong><br/>${escapeHtml(message || "—")}</p>
          <hr/>
          <p style="color:#888;font-size:12px">Booking ID: ${data.id}</p>
        `,
      });
    } catch (emailError) {
      console.error("Resend email error:", emailError);
      // Intentionally not returning an error to the client here.
    }

    return res.status(200).json({ success: true, id: data.id });
  } catch (err) {
    console.error("Unexpected error in /api/book:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
