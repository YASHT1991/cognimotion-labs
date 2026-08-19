import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      company,
      email,
      phone,
      interest,
      message,
    } = body;

    // Basic validation
    if (!name || !company || !email || !interest || !message) {
      return Response.json(
        {
          success: false,
          error: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from:
        process.env.CONTACT_FROM_EMAIL ||
        "onboarding@resend.dev",

      to: [
        process.env.CONTACT_TO_EMAIL ||
          "info@cognimotionlabs.com",
      ],

      replyTo: email,

      subject: `New Cognimotion Labs Inquiry — ${interest}`,

      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b;">

          <h2 style="color: #0f172a;">
            New Website Inquiry
          </h2>

          <p>
            A new inquiry has been submitted through the
            Cognimotion Labs website.
          </p>

          <hr />

          <h3>Contact Information</h3>

          <p>
            <strong>Name:</strong> ${name}
          </p>

          <p>
            <strong>Company:</strong> ${company}
          </p>

          <p>
            <strong>Email:</strong> ${email}
          </p>

          <p>
            <strong>Phone:</strong> ${phone || "Not provided"}
          </p>

          <p>
            <strong>Area of Interest:</strong> ${interest}
          </p>

          <h3>Requirements</h3>

          <p>
            ${message}
          </p>

          <hr />

          <p style="font-size: 13px; color: #64748b;">
            Submitted through the Cognimotion Labs website.
          </p>

        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return Response.json(
        {
          success: false,
          error: "Unable to send your inquiry.",
        },
        { status: 500 }
      );
    }

    console.log("Email sent successfully:", data);

    return Response.json({
      success: true,
      message: "Inquiry sent successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return Response.json(
      {
        success: false,
        error: "Something went wrong while sending your inquiry.",
      },
      { status: 500 }
    );
  }
}
