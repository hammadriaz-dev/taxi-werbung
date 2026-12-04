import { NextResponse } from "next/server";
import { Resend } from "resend";

const LEAD_INBOX = "info@taxi-werbung.org";

type LeadPayload = {
  name?: string;
  phone?: string;
  website?: string;
  cities?: string;
  taxis?: string;
  locale?: string;
};

const clean = (v: unknown, max = 300) => String(v ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  let data: LeadPayload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Only name and phone number are required — everything else is optional so
  // prospects can submit with as little effort as possible.
  const name = clean(data.name, 120);
  const phone = clean(data.phone, 60);
  const website = clean(data.website);
  const cities = clean(data.cities);
  const taxis = clean(data.taxis, 60);
  const locale = clean(data.locale, 5) || "de";

  if (!name || phone.replace(/\D/g, "").length < 5) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set.");
    return NextResponse.json({ ok: false, error: "server_not_configured" }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  const escapeHtml = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const subject = `Neue Anfrage von ${name} — Taxi-Werbung.org`;
  const html = `
    <h2>Neue Kontaktanfrage</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Telefon:</strong> <a href="tel:${escapeHtml(phone.replace(/[^\d+]/g, ""))}">${escapeHtml(phone)}</a></p>
    <p><strong>Webseite:</strong> ${escapeHtml(website || "-")}</p>
    <p><strong>Gewünschte Städte:</strong> ${escapeHtml(cities || "-")}</p>
    <p><strong>Gewünschte Anzahl Taxis:</strong> ${escapeHtml(taxis || "-")}</p>
    <p><small>Sprache: ${escapeHtml(locale)}</small></p>
  `;

  try {
    const result = await resend.emails.send({
      // taxi-werbung.org is verified in Resend, so mail sent from this domain
      // reaches info@taxi-werbung.org directly.
      from: "Taxi-Werbung.org Website <noreply@taxi-werbung.org>",
      to: LEAD_INBOX,
      subject,
      html,
    });

    if (result.error) {
      console.error("Resend send failed:", result.error);
      return NextResponse.json({ ok: false, error: "email_error" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Lead submission error:", err);
    return NextResponse.json({ ok: false, error: "unexpected_error" }, { status: 500 });
  }
}
