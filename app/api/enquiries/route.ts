// Foundation endpoint. Validates the enquiry; persistence (database, email to the firm) is the next step.
export async function POST(req: Request) {
  let d: Record<string, unknown>;
  try { d = await req.json(); } catch { return Response.json({ ok: false, error: "Invalid request" }, { status: 400 }); }
  const phone = String(d.phone ?? "");
  if (!String(d.name ?? "").trim() || !/^(\+91)?[6-9]\d{9}$/.test(phone) || !d.area || !d.consent) {
    return Response.json({ ok: false, error: "Missing or invalid fields" }, { status: 422 });
  }
  // TODO: save to the CRM database and notify the firm. Do not log personal details.
  return Response.json({ ok: true });
}
