import { Request, Response } from "express";
import { transporter } from "@/common/config/mailer";
import generateCode from "@/common/utils/genrateCode";
import {
  contactEmailTemplate,
  verificationCodeTemplate,
} from "@/templates/emails/verifiction/email";

// ذخیره کدهای ارسالی
const codes: Record<string, string> = {};

// ارسال ایمیل تماس (Contact form)
export const sendemail = async (req: Request, res: Response): Promise<void> => {
  const { name, email, subject, message } = req.body;

  const htmlContent = contactEmailTemplate(name, email, message);

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject,
      html: htmlContent,
    });

    res
      .status(200)
      .json({ status: "success", message: "Email sent successfully" });
  } catch (error) {
    console.error("Email sending error:", error);
    res.status(500).json({ status: "error", message: "Failed to send email" });
  }
};

// ارسال کد تأیید
export const sendcode = async (req: Request, res: Response): Promise<void> => {
  const { email } = req.body;
  const code = generateCode();
  codes[email] = code;

  const htmlContent = verificationCodeTemplate(code);

  try {
    await transporter.sendMail({
      from: `"Verification" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Verification Code",
      html: htmlContent,
    });

    res.json({ success: true, message: "Code sent to your email!" });
  } catch (err) {
    console.error("Error sending email:", err);
    res.json({ success: false, message: "Error sending email!" });
  }
};

// بررسی کد تأیید
export const verfycode = async (req: Request, res: Response): Promise<void> => {
  const { email, code } = req.body;
  if (codes[email] && codes[email] === code.toUpperCase()) {
    res.json({ success: true, message: "✅ Code is correct!" });
    delete codes[email];
  } else {
    res.json({ success: false, message: "❌ Code is incorrect." });
  }
};
