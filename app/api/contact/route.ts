import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const { name, email, phone, subject, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Caris Lab Website" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `[Website Enquiry] ${subject || "General Enquiry"} — ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #eee;border-radius:8px;overflow:hidden;">
          <div style="background:#0A1628;padding:20px 24px;">
            <h2 style="color:#fff;margin:0;font-size:18px;">New Message from Caris Lab Website</h2>
          </div>
          <div style="padding:24px;background:#fff;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <tr><td style="padding:8px 0;color:#666;width:120px;vertical-align:top;"><strong>Name</strong></td><td style="padding:8px 0;color:#0A1628;">${name}</td></tr>
              <tr><td style="padding:8px 0;color:#666;vertical-align:top;"><strong>Email</strong></td><td style="padding:8px 0;"><a href="mailto:${email}" style="color:#C62828;">${email}</a></td></tr>
              <tr><td style="padding:8px 0;color:#666;vertical-align:top;"><strong>Phone</strong></td><td style="padding:8px 0;color:#0A1628;">${phone || "—"}</td></tr>
              <tr><td style="padding:8px 0;color:#666;vertical-align:top;"><strong>Subject</strong></td><td style="padding:8px 0;color:#0A1628;">${subject || "—"}</td></tr>
            </table>
            <hr style="border:none;border-top:1px solid #eee;margin:16px 0;"/>
            <p style="color:#666;font-size:13px;margin:0 0 8px 0;"><strong>Message:</strong></p>
            <p style="color:#0A1628;font-size:14px;line-height:1.6;white-space:pre-line;margin:0;">${message}</p>
          </div>
          <div style="background:#f8fafc;padding:16px 24px;font-size:12px;color:#94a3b8;border-top:1px solid #eee;">
            Sent from carismedicallab.com contact form · Reply directly to this email to respond to ${name}.
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json({ error: "Failed to send message. Please try WhatsApp instead." }, { status: 500 });
  }
}
