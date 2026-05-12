import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || "girishgaba.dev@gmail.com";

    if (apiKey) {
      const resend = new Resend(apiKey);

      const { error } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>", // Use this until your domain is verified
        to: [contactEmail],
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        html: `
          <div style="font-family: -apple-system, sans-serif; max-width: 600px; margin: 0 auto; background: #050c18; color: #e2e8f0; padding: 32px; border-radius: 12px;">
            <div style="border-bottom: 1px solid #162844; padding-bottom: 20px; margin-bottom: 24px;">
              <h2 style="margin: 0; color: #22d3ee; font-size: 20px;">New message from your portfolio</h2>
            </div>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; color: #64748b; font-size: 13px; width: 80px; vertical-align: top;">Name</td>
                <td style="padding: 10px 0; color: #e2e8f0; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b; font-size: 13px; vertical-align: top;">Email</td>
                <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #22d3ee;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b; font-size: 13px; vertical-align: top;">Subject</td>
                <td style="padding: 10px 0; color: #e2e8f0;">${subject}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b; font-size: 13px; vertical-align: top;">Message</td>
                <td style="padding: 10px 0; color: #e2e8f0; white-space: pre-wrap; line-height: 1.6;">${message}</td>
              </tr>
            </table>
            <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid #162844; font-size: 12px; color: #64748b;">
              Sent from <a href="https://girishgaba.dev" style="color: #22d3ee;">girishgaba.dev</a>
            </div>
          </div>
        `,
      });

      if (error) {
        console.error("Resend error:", error);
        return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
      }
    } else {
      // Dev fallback — log to console when no API key is set
      console.log("📬 Contact form submission (no RESEND_API_KEY set):", {
        name, email, subject, message,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
