import nodemailer, { Transporter } from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export interface EmailOptions {
  to: string;
  fromName: string;
  fromEmail: string;
  replyTo: string;
  subject?: string;
  text?: string;
  html?: string;
}

export class EmailService {
  private transporter: Transporter | null = null;

  constructor() {
    this.initializeTransporter();
  }

  private initializeTransporter() {
    // Check if using SendGrid (via SMTP)
    if (process.env.SENDGRID_API_KEY) {
      this.transporter = nodemailer.createTransport({
        host: 'smtp.sendgrid.net',
        port: 587,
        secure: false,
        auth: {
          user: 'apikey',
          pass: process.env.SENDGRID_API_KEY,
        },
      });
      return;
    }

    // Check if using Mailgun
    if (process.env.MAILGUN_API_KEY && process.env.MAILGUN_DOMAIN) {
      this.transporter = nodemailer.createTransport({
        host: `smtp.mailgun.org`,
        port: 587,
        secure: false,
        auth: {
          user: process.env.MAILGUN_USER || `postmaster@${process.env.MAILGUN_DOMAIN}`,
          pass: process.env.MAILGUN_API_KEY,
        },
      });
      return;
    }

    // Check if using Gmail SMTP (for development/testing)
    if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
      this.transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      });
      return;
    }

    // Default: Use SMTP configuration from env
    if (process.env.SMTP_HOST) {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true',
        auth: process.env.SMTP_USER && process.env.SMTP_PASS ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        } : undefined,
      });
      return;
    }

    // Fallback: Create a test account (for development only)
    console.warn('⚠️  No email configuration found. Using test account. Emails will not be sent in production.');
    this.transporter = null;
  }

  /**
   * Send an email
   */
  async sendEmail(options: EmailOptions): Promise<{ success: boolean; error?: string }> {
    if (!this.transporter) {
      console.warn('Email transporter not configured. Skipping email send.');
      return { success: false, error: 'Email service not configured' };
    }

    try {
      const mailOptions = {
        from: `"${options.fromName}" <${this.getFromAddress(options.fromEmail)}>`,
        to: options.to,
        replyTo: options.replyTo,
        subject: options.subject || 'Business Card Contact',
        text: options.text,
        html: options.html || options.text?.replace(/\n/g, '<br>'),
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('Email sent successfully:', info.messageId);
      return { success: true };
    } catch (error: any) {
      console.error('Email send failed:', error);
      return {
        success: false,
        error: error.message || 'Failed to send email',
      };
    }
  }

  /**
   * Get the from address based on configuration
   */
  private getFromAddress(userEmail: string): string {
    // If using a service provider, use their domain
    if (process.env.SENDGRID_FROM_EMAIL) {
      return process.env.SENDGRID_FROM_EMAIL;
    }
    if (process.env.MAILGUN_FROM_EMAIL) {
      return process.env.MAILGUN_FROM_EMAIL;
    }
    if (process.env.SMTP_FROM_EMAIL) {
      return process.env.SMTP_FROM_EMAIL;
    }

    // For Gmail or direct SMTP, try to use user's email if configured
    // Otherwise use a default no-reply address
    return process.env.DEFAULT_FROM_EMAIL || `no-reply@businesscardmanager.com`;
  }

  /**
   * Send introduction email when a business card is saved
   */
  async sendIntroductionEmail(
    recipientEmail: string,
    senderName: string,
    senderEmail: string
  ): Promise<{ success: boolean; error?: string }> {
    const message = `Hello,\n\nI'm adding your business card to my contacts. Great to meet you!\n\nBest regards,\n${senderName}`;

    return this.sendEmail({
      to: recipientEmail,
      fromName: senderName,
      fromEmail: senderEmail,
      replyTo: senderEmail,
      subject: 'Adding you to my contacts',
      text: message,
    });
  }

  /**
   * Check if email service is configured
   */
  isConfigured(): boolean {
    return this.transporter !== null;
  }
}

export const emailService = new EmailService();

