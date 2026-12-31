import { Resend } from "resend";

type ApiRequest = { method?: string; body?: unknown };
type ApiResponse = { status(code: number): ApiResponse; json(payload: Record<string, unknown>): ApiResponse };

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#39;",
}[character] || character));

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ success: false, error: "Method not allowed" });
  const body = req.body && typeof req.body === "object" ? req.body as Record<string, unknown> : {};
  const { projectType, projectSize } = body;
  const nameText = typeof body.name === "string" ? body.name.trim() : "";
  const phoneText = typeof body.phone === "string" ? body.phone.trim() : "";
  const emailText = typeof body.email === "string" ? body.email.trim() : "";
  const messageText = typeof body.message === "string" ? body.message.trim() : "";
  if (!nameText || !phoneText || !emailText || !messageText) {
    return res.status(400).json({ success: false, error: "Please provide your name, phone, email and message." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailText)) {
    return res.status(400).json({ success: false, error: "Please provide a valid email address." });
  }
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return res.status(503).json({ success: false, error: "Email service is not configured." });

  const recipientEmail = process.env.CONTACT_EMAIL || "b.e.koranteng@gmail.com";
  const safe = {
    name: escapeHtml(nameText),
    phone: escapeHtml(phoneText),
    email: escapeHtml(emailText),
    projectType: escapeHtml(typeof projectType === "string" ? projectType : "Not specified"),
    projectSize: escapeHtml(typeof projectSize === "string" && projectSize ? projectSize : "Not specified"),
    message: escapeHtml(messageText),
  };

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: "BEKs Build <onboarding@resend.dev>",
      to: recipientEmail,
      subject: `New BEKs Build enquiry from ${nameText}`,
      html: `<h2>New project enquiry</h2><p><strong>Name:</strong> ${safe.name}</p><p><strong>Phone / WhatsApp:</strong> ${safe.phone}</p><p><strong>Email:</strong> ${safe.email}</p><p><strong>Project type:</strong> ${safe.projectType}</p><p><strong>Project size:</strong> ${safe.projectSize}</p><p><strong>Message:</strong></p><p>${safe.message.replace(/\n/g, "<br />")}</p>`,
    });
    if (result.error) return res.status(502).json({ success: false, error: "Email delivery failed. Please try WhatsApp." });
    return res.status(200).json({ success: true, message: "Your enquiry has been sent." });
  } catch (error) {
    console.error("BEKs Build contact email error:", error);
    return res.status(500).json({ success: false, error: "Email delivery failed. Please try WhatsApp." });
  }
}
