import { envVars } from '../../config/env.ts';
import type { IEmailProvider, SendEmailOptions } from './email.type.ts';
import { SmtpEmailProvider } from './providers/smtp.provider.ts';

// Active provider instance (can be swapped at runtime)
let activeProvider: IEmailProvider = new SmtpEmailProvider();

export const setEmailProvider = (provider: IEmailProvider): void => {
  activeProvider = provider;
};

export const getEmailProvider = (): IEmailProvider => {
  return activeProvider;
};

export const sendEmail = async (to: string | string[], subject: string, html: string, text?: string): Promise<void> => {
  const options: SendEmailOptions = {
    to,
    subject,
    html,
    ...(text !== undefined ? { text } : {}),
  };
  await activeProvider.sendEmail(options);
};

export const sendResetPasswordEmail = async (to: string, resetToken: string): Promise<void> => {
  const resetPasswordUrl = `${envVars.FRONTEND_BASEURL}/auth/reset-password?token=${resetToken}`;
  const subject = 'Reset Password';
  const html = `
    <h1>Reset Password</h1>
    <p>Click the link below to reset your password:</p>
    <a href="${resetPasswordUrl}">${resetPasswordUrl}</a>
  `;
  await sendEmail(to, subject, html);
};
