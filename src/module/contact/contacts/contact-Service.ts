// import transporter from "@config/nodemailer";

import { transporter } from "@/common/config/mailer";

export async function sendEmail(
  name: string,
  email: string,
  subject: string,
  message: string
) {
  return transporter.sendMail({
    from: email,
    to: "yourdestination@mail.com", // مقصد ایمیل
    subject: subject || "New Contact Form Submission",
    html: `
      <div style="font-family: Arial, sans-serif; color: #333; padding: 20px;">
        <h2 style="color: #4CAF50;">📩 پیام جدید از ${name}</h2>
        <p><strong>ایمیل فرستنده:</strong> ${email}</p>
        <p style="font-size: 16px; line-height: 1.5;">
          ${message}
        </p>
        <hr style="margin:20px 0;">
        <p style="font-size: 12px; color: #999;">
          این ایمیل از فرم تماس شما ارسال شده است.
        </p>
      </div>
    `,
  });
}
