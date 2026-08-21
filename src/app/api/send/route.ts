import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { formType } = body;

    const web3FormsKey =
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
      "327674d7-de1d-4092-9655-2a986075b4ac";
    const resendApiKey = process.env.RESEND_API_KEY;

    // 1. If Web3Forms access key is available, forward through Web3Forms
    if (web3FormsKey) {
      const subject =
        formType === "referral"
          ? `New Referral Submission from ${body.yourName || "Referral"}`
          : `New Estimate Request: ${body.service ? String(body.service).toUpperCase() : "GENERAL"}`;

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: subject,
          from_name: "Liberty Home Construction Website",
          ...body,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        return NextResponse.json({ success: true, data });
      } else {
        console.error("Web3Forms API Route Response:", data);
        // If Web3Forms has restrictions on server-side IP, return error details
        return NextResponse.json(
          { success: false, error: data.message || "Failed to deliver message." },
          { status: res.status || 400 }
        );
      }
    }

    // 2. If Resend API Key is available, send via Resend
    if (resendApiKey) {
      const resend = new Resend(resendApiKey);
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
        const { name, phone, email, zip, service, message } = body;

        subject = `New Estimate Request: ${service ? String(service).toUpperCase() : "General Inquiry"}`;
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
    }

    return NextResponse.json(
      {
        success: false,
        error: "No email service configured. Please set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.",
      },
      { status: 500 }
    );
  } catch (error: any) {
    console.error("Server Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
