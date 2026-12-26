import nodemailer from "nodemailer";
import { env } from "../config/env.js";

let transporter = null;

const isSmtpConfigured = () =>
  Boolean(env.smtp.host && env.smtp.user && env.smtp.pass);

const getTransporter = () => {
  if (!transporter && isSmtpConfigured()) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.port === 465,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });
  }
  return transporter;
};

export const sendPasswordResetEmail = async ({ to, name, resetUrl }) => {
  const mailTransporter = getTransporter();

  if (!mailTransporter) {
    if (env.nodeEnv === "development") {
      console.log(`[DEV Password Reset] ${to} -> ${resetUrl}`);
    } else {
      console.warn(
        `SMTP is not configured; password reset email skipped for ${to}.`
      );
    }
    return { sent: false, reason: "smtp_not_configured" };
  }

  await mailTransporter.sendMail({
    from: env.smtp.from,
    to,
    subject: "Reset your PSC Mate password",
    text: `Hi ${name},\n\nUse the link below to reset your PSC Mate password (valid for ${env.resetTokenExpiresMin} minutes):\n\n${resetUrl}\n\nIf you did not request this, you can safely ignore this email.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; color: #1e293b;">
        <h2 style="color: #4f46e5; margin-bottom: 12px;">PSC Mate — Password Reset</h2>
        <p>Hi ${name},</p>
        <p>We received a request to reset your PSC Mate account password. This link expires in <strong>${env.resetTokenExpiresMin} minutes</strong>.</p>
        <p style="margin: 24px 0;">
          <a href="${resetUrl}" style="background: #4f46e5; color: #ffffff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: bold;">Reset Password</a>
        </p>
        <p style="font-size: 12px; color: #64748b;">If the button doesn't work, copy and paste this URL:<br/>${resetUrl}</p>
      </div>
    `,
  });

  return { sent: true };
};
