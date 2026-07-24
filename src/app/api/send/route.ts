import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { success: false, error: "Email service is not configured." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { formType } = body;

    const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
    const toEmail = process.env.INTERNAL_NOTIFICATION_EMAIL || "libertyhome2400@gmail.com";

    let subject = "";
    let htmlContent = "";

    if (formType === "referral") {
      const {
        yourName,
        yourPhone,
        yourEmail,
        friendName,
        friendPhone,
        friendCity,
        service,
        notes,
      } = body;

      subject = `New Referral Submission from ${yourName}`;
      htmlContent = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #0066cc; border-bottom: 2px solid #eeefff; padding-bottom: 10px;">New Referral Submission</h2>
          
          <h3 style="color: #333; margin-top: 20px;">Referrer Information (Your Info)</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 6px 0; font-weight: bold; width: 120px;">Name:</td>
              <td style="padding: 6px 0;">${yourName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Phone:</td>
              <td style="padding: 6px 0;"><a href="tel:${yourPhone}">${yourPhone}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Email:</td>
              <td style="padding: 6px 0;"><a href="mailto:${yourEmail}">${yourEmail}</a></td>
            </tr>
          </table>

          <h3 style="color: #333; margin-top: 20px;">Friend's Information (Lead)</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 6px 0; font-weight: bold; width: 120px;">Name:</td>
              <td style="padding: 6px 0;">${friendName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Phone:</td>
              <td style="padding: 6px 0;"><a href="tel:${friendPhone}">${friendPhone}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">City:</td>
              <td style="padding: 6px 0;">${friendCity}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Service Needed:</td>
              <td style="padding: 6px 0; text-transform: capitalize;">${service}</td>
            </tr>
          </table>

          ${notes ? `
          <h3 style="color: #333; margin-top: 20px;">Additional Notes</h3>
          <p style="background: #f9f9f9; padding: 12px; border-left: 4px solid #0066cc; margin: 0; font-style: italic;">
            ${notes}
          </p>
          ` : ""}
        </div>
      `;
    } else {
      // Default to "estimate"
      const { name, phone, email, zip, service, message } = body;

      subject = `New Estimate Request: ${service ? service.toUpperCase() : "General Inquiry"}`;
      htmlContent = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #0066cc; border-bottom: 2px solid #eeefff; padding-bottom: 10px;">New Estimate Request</h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; width: 140px; border-bottom: 1px solid #f0f0f0;">Name:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #f0f0f0;">Phone:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;"><a href="tel:${phone}">${phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #f0f0f0;">Email:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${email ? `<a href="mailto:${email}">${email}</a>` : "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #f0f0f0;">Zip Code:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${zip}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #f0f0f0;">Service requested:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; text-transform: capitalize;">${service}</td>
            </tr>
          </table>

          ${message ? `
          <h3 style="color: #333; margin-top: 20px;">Project Details / Message</h3>
          <p style="background: #f9f9f9; padding: 12px; border-left: 4px solid #0066cc; margin: 0; font-style: italic;">
            ${message}
          </p>
          ` : ""}
        </div>
      `;
    }

    const { data, error } = await resend.emails.send({
      from: `Liberty Home Construction <${fromEmail}>`,
      to: [toEmail],
      subject: subject,
      html: htmlContent,
    });

    if (error) {
      console.error("Resend API Error:", error);
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error("Server Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
