// import { envVars } from '../../../config/env.ts';
import type { IEmailProvider, SendEmailOptions } from '../email.type.ts';

/**
 * Brevo (formerly Sendinblue) Email Provider
 *
 * Uses Brevo Transactional Email REST API via native fetch (no extra packages needed).
 *
 * Usage:
 * ```typescript
 * import { setEmailProvider } from '../email.service.ts';
 * import { BrevoEmailProvider } from './brevo.provider.ts';
 *
 * // Switch provider to Brevo:
 * setEmailProvider(new BrevoEmailProvider({ apiKey: process.env.BREVO_API_KEY }));
 * ```
 */
export interface BrevoProviderConfig {
  apiKey?: string | undefined;
  defaultFrom?: { name?: string; email: string } | undefined;
}

export class BrevoEmailProvider implements IEmailProvider {
  readonly name = 'Brevo (Sendinblue)';
  private apiKey: string;
  // private defaultFrom: { name?: string; email: string };

  constructor(config?: BrevoProviderConfig) {
    this.apiKey = config?.apiKey || process.env.BREVO_API_KEY || '';
    // this.defaultFrom = config?.defaultFrom || {
    //   email: envVars.EMAIL_FROM,
    //   name: 'App Support',
    // };
  }

  async sendEmail(options: SendEmailOptions): Promise<void> {
    try {
      const recipients = Array.isArray(options.to) ? options.to.map((email) => ({ email })) : [{ email: options.to }];

      // const sender = options.from ? { email: options.from } : this.defaultFrom;

      const payload = {
        // sender,
        to: recipients,
        subject: options.subject,
        htmlContent: options.html,
        ...(options.text ? { textContent: options.text } : {}),
      };

      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          'api-key': this.apiKey,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`Brevo API error (${response.status}): ${JSON.stringify(errorData)}`);
      }
    } catch (error) {
      console.error(`[${this.name}]: Failed to send email:`, error);
      throw new Error('Failed to send email via Brevo');
    }
  }
}
