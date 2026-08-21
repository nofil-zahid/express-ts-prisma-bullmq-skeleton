import { URL } from '../../constants/url.ts';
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
  const resetPasswordUrl = URL.FE.RESET_PASSWORD(resetToken);
  console.info(`[Reset Password URL]: ${resetPasswordUrl}`);
  const subject = 'Reset Password';
  const html = `
    <h1>Reset Password</h1>
    <p>Click the link below to reset your password:</p>
    <a href="${resetPasswordUrl}">${resetPasswordUrl}</a>
  `;
  await sendEmail(to, subject, html);
};

export const sendVerificationEmail = async (to: string, verifyToken: string): Promise<void> => {
  const verifyEmailUrl = URL.FE.VERIFY_EMAIL(verifyToken);
  console.info(`[Email Verification URL]: ${verifyEmailUrl}`);
  const subject = 'Verify Email';
  const html = `
    <h1>Verify Email</h1>
    <p>Click the link below to verify your email:</p>
    <a href="${verifyEmailUrl}">${verifyEmailUrl}</a>
  `;
  await sendEmail(to, subject, html);
};
