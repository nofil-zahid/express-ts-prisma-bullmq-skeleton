import nodemailer, { type Transporter } from 'nodemailer';
import { envVars } from '../../../config/env.ts';
import type { IEmailProvider, SendEmailOptions } from '../email.type.ts';

export class SmtpEmailProvider implements IEmailProvider {
  readonly name = 'SMTP (Nodemailer)';
  private transporter: Transporter;
  // private defaultFrom: string;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: envVars.SMTP_HOST,
      port: envVars.SMTP_PORT,
      secure: envVars.SMTP_PORT === 465,
      auth: {
        user: envVars.SMTP_USERNAME,
        pass: envVars.SMTP_PASSWORD,
      },
    });

    if (envVars.NODE_ENV !== 'test') {
      this.verifyConnection().catch((error: unknown) => {
        console.warn('[SMTP]: Connection verification failed', this.formatSmtpError(error));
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

  private formatSmtpError(error: unknown) {
    if (!(error instanceof Error)) {
      return { name: 'UnknownError' };
    }

    const smtpError = error as Error & {
      code?: unknown;
      command?: unknown;
      responseCode?: unknown;
    };

    return {
      name: smtpError.name,
      code: typeof smtpError.code === 'string' ? smtpError.code : undefined,
      command: typeof smtpError.command === 'string' ? smtpError.command : undefined,
      responseCode: typeof smtpError.responseCode === 'number' ? smtpError.responseCode : undefined,
    };
  }
}
