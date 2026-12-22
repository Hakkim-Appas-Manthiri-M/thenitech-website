import nodemailer from 'nodemailer';
import { env, isSmtpConfigured } from '../config/env.js';
import { EmailDeliveryStatus, IContactInquiry } from '../models/ContactInquiry.js';

const escapeHtml = (str: string): string =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const sendInquiryEmails = async (
  inquiry: IContactInquiry
): Promise<EmailDeliveryStatus> => {
  if (!isSmtpConfigured()) {
    console.info(
      `[Email] SMTP not configured. Inquiry ${inquiry._id} saved in MongoDB; email delivery skipped.`
    );
    return 'skipped_not_configured';
  }

  try {
    const transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });

    const fromAddress = `"${env.smtp.fromName}" <${env.smtp.fromEmail || env.smtp.user}>`;
    const companyTarget = env.smtp.companyNotificationEmail || env.smtp.user;
    const typeLabel =
      inquiry.inquiryType === 'consultation' ? 'Project Consultation Request' : 'Contact Inquiry';

    // 1. Company notification email
    await transporter.sendMail({
      from: fromAddress,
      to: companyTarget,
      replyTo: inquiry.email,
      subject: `[TheniTech] New ${typeLabel}: ${inquiry.service} — ${inquiry.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #14243B; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">
          <div style="background: #071426; color: #F8FAFC; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 18px;">New ${escapeHtml(typeLabel)}</h2>
            <p style="margin: 6px 0 0; color: #A9B9CE; font-size: 13px;">TheniTech IT Services & Consultancy</p>
          </div>
          <div style="padding: 24px; background: #FFFFFF;">
            <p><strong>Full Name:</strong> ${escapeHtml(inquiry.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(inquiry.email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(inquiry.phone)}</p>
            ${inquiry.company ? `<p><strong>Company:</strong> ${escapeHtml(inquiry.company)}</p>` : ''}
            <p><strong>Service Required:</strong> ${escapeHtml(inquiry.service)}</p>
            ${inquiry.budget ? `<p><strong>Budget Range:</strong> ${escapeHtml(inquiry.budget)}</p>` : ''}
            ${inquiry.timeline ? `<p><strong>Timeline:</strong> ${escapeHtml(inquiry.timeline)}</p>` : ''}
            <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 16px 0;" />
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background: #F3F7FC; padding: 12px; border-radius: 6px;">${escapeHtml(inquiry.message)}</p>
          </div>
        </div>
      `,
    });

    // 2. Visitor confirmation email
    await transporter.sendMail({
      from: fromAddress,
      to: inquiry.email,
      subject: 'We received your request — TheniTech IT Services & Consultancy',
      html: `
        <div style="font-family: Arial, sans-serif; color: #14243B; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">
          <div style="background: #071426; color: #F8FAFC; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 18px;">Thank You, ${escapeHtml(inquiry.name)}</h2>
            <p style="margin: 6px 0 0; color: #22D3EE; font-size: 13px;">Engineering Digital Possibilities. Building Tomorrow.</p>
          </div>
          <div style="padding: 24px; background: #FFFFFF; line-height: 1.6;">
            <p>We have received your ${escapeHtml(typeLabel.toLowerCase())} regarding <strong>${escapeHtml(inquiry.service)}</strong>.</p>
            <p>Our team will review your project details and respond shortly to discuss next steps.</p>
            <p style="margin-top: 24px; font-size: 13px; color: #64748B;">
              Best regards,<br/>
              <strong>TheniTech Team</strong>
            </p>
          </div>
        </div>
      `,
    });

    console.info(`[Email] Notification & confirmation sent for inquiry ${inquiry._id}.`);
    return 'sent';
  } catch (error) {
    console.error('[Email] Failed to send inquiry emails:', (error as Error).message);
    return 'failed';
  }
};
