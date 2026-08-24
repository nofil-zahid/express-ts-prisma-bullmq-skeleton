import { URL } from '../../constants/url.ts';
import type { IEmailProvider, SendEmailOptions } from './email.type.ts';
import { SmtpEmailProvider } from './providers/smtp.provider.ts';
import { authTemplates } from './templates/index.ts';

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
  const subject = 'Reset Password';
  const html = authTemplates.resetPasswordTemplate({ resetPasswordUrl });
  await sendEmail(to, subject, html);
};

export const sendVerificationEmail = async (to: string, verifyToken: string): Promise<void> => {
  const verifyEmailUrl = URL.BE.VERIFY_EMAIL(verifyToken);
  const subject = 'Verify Email';
  const html = authTemplates.verifyEmailTemplate({ verifyEmailUrl });
  await sendEmail(to, subject, html);
};
