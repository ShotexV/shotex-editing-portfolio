import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, projectType, scope, deadline, budget, message } = body;

  if (!name || !email) {
    return NextResponse.json({ error: "Champs requis manquants." }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const html = `
    <div style="font-family: monospace; background: #0A0A0F; color: #F0EFF8; padding: 32px; border-radius: 12px; max-width: 600px;">
      <h2 style="color: #7F77DD; margin-bottom: 24px;">Nouvelle demande de devis</h2>

      <table style="width: 100%; border-collapse: collapse;">
        ${[
          ["Nom / Société", name],
          ["Email", email],
          ["Type de projet", projectType || "—"],
          ["Périmètre", scope || "—"],
          ["Deadline", deadline || "—"],
          ["Budget", budget || "—"],
        ]
          .map(
            ([k, v]) => `
          <tr style="border-bottom: 1px solid #2A2A3A;">
            <td style="padding: 10px 0; color: #8886A0; width: 140px;">${k}</td>
            <td style="padding: 10px 0; color: #F0EFF8;">${v}</td>
          </tr>`
          )
          .join("")}
      </table>

      ${
        message
          ? `<div style="margin-top: 24px; padding: 16px; background: #12121A; border-radius: 8px; border: 1px solid #2A2A3A;">
              <p style="color: #8886A0; font-size: 12px; margin-bottom: 8px;">Message</p>
              <p style="color: #F0EFF8; white-space: pre-wrap;">${message}</p>
            </div>`
          : ""
      }

      <p style="color: #8886A0; font-size: 12px; margin-top: 24px;">
        Répondre à : <a href="mailto:${email}" style="color: #7F77DD;">${email}</a>
      </p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Portfolio MV" <${process.env.SMTP_USER}>`,
      to: "anthoreboul@gmail.com",
      replyTo: email,
      subject: `[Devis] ${projectType || "Nouveau projet"} — ${name}`,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Mail error:", err);
    return NextResponse.json({ error: "Échec de l'envoi." }, { status: 500 });
  }
}
