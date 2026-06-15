import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, service, message } = body;
    if (!name || !email || !message) return NextResponse.json({ error: "Required fields missing." }, { status: 400 });
    const { data, error } = await resend.emails.send({
      from: "SKAYL Contact <hello@skayl.co.uk>",
      to: ["hello@skayl.co.uk"],
      replyTo: email,
      subject: `New enquiry from ${name}${company ? ` — ${company}` : ""}`,
      html: `<div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;padding:40px 32px;background:#0F0505;color:#F5F0E1;border-radius:12px"><p style="font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#E64A19;margin-bottom:8px">New Enquiry</p><h1 style="font-size:24px;font-weight:800;color:#F5F0E1;margin:0 0 32px">SKAYL</h1><table style="width:100%;border-collapse:collapse"><tr><td style="padding:12px 0;border-bottom:1px solid rgba(245,240,225,0.1);color:rgba(245,240,225,0.4);font-size:12px;width:30%">Name</td><td style="padding:12px 0;border-bottom:1px solid rgba(245,240,225,0.1)">${name}</td></tr><tr><td style="padding:12px 0;border-bottom:1px solid rgba(245,240,225,0.1);color:rgba(245,240,225,0.4);font-size:12px">Email</td><td style="padding:12px 0;border-bottom:1px solid rgba(245,240,225,0.1)"><a href="mailto:${email}" style="color:#E64A19">${email}</a></td></tr>${company ? `<tr><td style="padding:12px 0;border-bottom:1px solid rgba(245,240,225,0.1);color:rgba(245,240,225,0.4);font-size:12px">Company</td><td style="padding:12px 0;border-bottom:1px solid rgba(245,240,225,0.1)">${company}</td></tr>` : ""}${service ? `<tr><td style="padding:12px 0;border-bottom:1px solid rgba(245,240,225,0.1);color:rgba(245,240,225,0.4);font-size:12px">Service</td><td style="padding:12px 0;border-bottom:1px solid rgba(245,240,225,0.1)">${service}</td></tr>` : ""}</table><div style="margin-top:28px;padding:20px;background:rgba(245,240,225,0.04);border-radius:8px;border:1px solid rgba(245,240,225,0.08)"><p style="font-size:11px;color:rgba(245,240,225,0.35);margin-bottom:10px;letter-spacing:0.08em;text-transform:uppercase">Message</p><p style="font-size:15px;line-height:1.65;color:#F5F0E1;margin:0">${message}</p></div></div>`,
    });
    if (error) return NextResponse.json({ error: "Email send failed." }, { status: 500 });
    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
