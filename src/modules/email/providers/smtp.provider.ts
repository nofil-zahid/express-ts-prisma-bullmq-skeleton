import nodemailer, { type Transporter } from 'nodemailer';
import { envVars } from '../../../config/env.ts';
import type { IEmailProvider, SendEmailOptions } from '../email.type.ts';

export class SmtpEmailProvider implements IEmailProvider {
  readonly name = 'SMTP (Nodemailer)';
  private transporter: Transporter;
  // private defaultFrom: string;

  constructor() {
    // this.defaultFrom = envVars.EMAIL_FROM;
    this.transporter = nodemailer.createTransport({
      host: envVars.SMTP_HOST,
      port: envVars.SMTP_PORT,
      auth: {
        user: envVars.SMTP_USERNAME,
        pass: envVars.SMTP_PASSWORD,
      },
    });

    if (envVars.NODE_ENV !== 'test') {
      this.verifyConnection().catch(() => {
        console.warn('[SMTP]: Unable to connect to email server. Make sure you have configured the SMTP options in .env');
      });
    }
  }

  async verifyConnection(): Promise<void> {
    await this.transporter.verify();
    console.info('[SMTP]: Connected to email server');
  }

  async sendEmail(options: SendEmailOptions): Promise<void> {
    try {
      await this.transporter.sendMail({
        // from: options.from || this.defaultFrom,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
      });
    } catch (error) {
      console.error(`[${this.name}]: Failed to send email:`, error);
      throw new Error('Failed to send email');
    }
  }
}
