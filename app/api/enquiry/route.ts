// Records every website enquiry in the Google Sheet enquiry register (Apps Script web app, Shanvi section).
// The forms still open WhatsApp; this runs alongside so no lead is lost if the visitor never presses send there.

// The script picks the Shanvi section from ?site=shanvi.
const SHEET_URL =
  process.env.ENQUIRY_SHEET_URL ??
  "https://script.google.com/macros/s/AKfycbyUMe1RQ5GhlyMVOn8KXZr_6C_-vbgqGTNEkeD7RNJI1nZ1E9IL-3CSjqZswzIbMhsf/exec?site=shanvi";

const FORMS = { contact: "Contact form", popup: "Enquiry popup", booking: "Booking widget" } as const;
type Form = keyof typeof FORMS;

const clip = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : typeof v === "number" && Number.isFinite(v) ? String(v) : "");

export async function POST(request: Request) {
  // Same-origin only: browsers send Origin on POST, so foreign sites cannot post into the register.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return Response.json({ ok: false }, { status: 403 });

  let b: Record<string, unknown>;
  try {
    // Sent as text/plain (sendBeacon only allows simple content types), so parse the body ourselves.
    b = JSON.parse(await request.text());
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (clip(b.website)) return Response.json({ ok: true }); // honeypot filled: a bot, drop it quietly

  const form = clip(b.form, 20) as Form;
  if (!(form in FORMS)) return Response.json({ ok: false }, { status: 400 });
  const name = clip(b.name, 100);
  const phone = clip(b.phone, 30);
  // The booking widget asks only for trip details; the other two forms require a name and phone.
  if (form !== "booking" && (!name || !phone)) return Response.json({ ok: false }, { status: 400 });

  // Field names are the ones the enquiry-register script reads: name, email, phone, destination,
  // startDate, endDate, groupSize, budget, notes. Everything else about the enquiry goes into notes.
  const pickup = clip(b.pickup, 160);
  const destination = clip(b.destination, 160);
  const notes = [
    `Source: Website – ${FORMS[form]}`,
    clip(b.trip, 60) && `Trip type: ${clip(b.trip, 60)}`,
    pickup && `Pickup / route: ${pickup}`,
    clip(b.service, 120) && `Vehicle / service: ${clip(b.service, 120)}`,
    clip(b.message, 1500) && `Message: ${clip(b.message, 1500)}`,
    clip(b.page, 300) && `Page: ${clip(b.page, 300)}`,
    clip(b.consent, 200),
  ].filter(Boolean).join("\n");
  const fields = {
    site: "shanvi",
    name,
    email: clip(b.email, 120),
    phone,
    destination: destination || pickup,
    startDate: clip(b.date, 20),
    endDate: "",
    groupSize: clip(b.pax, 5),
    budget: "",
    notes,
  };

  try {
    // Apps Script replies with a 302 to the result; fetch follows it as a GET, which is what Google expects.
    const res = await fetch(SHEET_URL, { method: "POST", body: new URLSearchParams(fields), redirect: "follow", cache: "no-store", signal: AbortSignal.timeout(10_000) });
    const data = (await res.json().catch(() => null)) as { status?: string; id?: string } | null;
    const ok = data?.status === "success";
    if (!ok) console.error("enquiry register: unexpected reply", res.status, data);
    return Response.json({ ok, id: data?.id ?? null }, { status: ok ? 200 : 502 });
  } catch (err) {
    console.error("enquiry register: request failed", err);
    return Response.json({ ok: false }, { status: 502 });
  }
}
