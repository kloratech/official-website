import { NextResponse } from "next/server";
import { CONTACT_EMAIL } from "@/lib/site";

interface ContactInquiryPayload {
  name: string;
  businessName?: string;
  email: string;
  phone?: string;
  service: string;
  budget?: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body: ContactInquiryPayload = await request.json();

    // Required fields validation
    if (!body.name || !body.name.trim()) {
      return NextResponse.json(
        { success: false, error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!body.email || !body.email.trim()) {
      return NextResponse.json(
        { success: false, error: "Please enter your email address." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!body.service || !body.service.trim()) {
      return NextResponse.json(
        { success: false, error: "Please select a service category." },
        { status: 400 }
      );
    }

    if (!body.message || !body.message.trim()) {
      return NextResponse.json(
        { success: false, error: "Please provide a brief description of your project." },
        { status: 400 }
      );
    }

    // Safely log the structured inquiry for internal triage
    console.log("[KLORATECH_INQUIRY_RECEIVED]:", {
      timestamp: new Date().toISOString(),
      name: body.name.trim(),
      businessName: body.businessName?.trim() || "Not provided",
      email: body.email.trim(),
      phone: body.phone?.trim() || "Not provided",
      service: body.service,
      budget: body.budget || "To be discussed",
      message: body.message.trim(),
    });

    // Deliver the lead by email when configured (Resend). Set RESEND_API_KEY and CONTACT_TO_EMAIL.
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    if (apiKey && to) {
      const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
      const mail = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Kloratech Website <onboarding@resend.dev>",
          to: [to],
          reply_to: body.email.trim(),
          subject: `New enquiry: ${body.service} from ${body.name.trim()}`,
          html: `<h2>New website enquiry</h2>
            <p><b>Name:</b> ${esc(body.name.trim())}</p>
            <p><b>Business:</b> ${esc(body.businessName?.trim() || "Not provided")}</p>
            <p><b>Email:</b> ${esc(body.email.trim())}</p>
            <p><b>Phone:</b> ${esc(body.phone?.trim() || "Not provided")}</p>
            <p><b>Service:</b> ${esc(body.service)}</p>
            <p><b>Project size:</b> ${esc(body.budget || "Not sure yet")}</p>
            <p><b>Message:</b><br/>${esc(body.message.trim()).replace(/\n/g, "<br/>")}</p>`,
        }),
      });
      if (!mail.ok) {
        console.error("[KLORATECH_EMAIL_FAILED]:", mail.status, await mail.text());
        return NextResponse.json(
          { success: false, error: `We could not send your message. Please email us at ${CONTACT_EMAIL}.` },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out. We have received your inquiry and will reply within one business day.",
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error("[KLORATECH_CONTACT_ERROR]:", err);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while transmitting your request. Please try again or email us directly.",
      },
      { status: 500 }
    );
  }
}
