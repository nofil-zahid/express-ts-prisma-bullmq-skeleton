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

/** Actually delivers mail (called by the email worker). */
export const sendEmail = async (to: string | string[], subject: string, html: string, text?: string): Promise<void> => {
  const options: SendEmailOptions = {
    to,
    subject,
    html,
    ...(text !== undefined ? { text } : {}),
  };
  await activeProvider.sendEmail(options);
};

export const buildVerificationEmail = (verifyToken: string): Pick<SendEmailOptions, 'subject' | 'html'> => {
  const verifyEmailUrl = URL.BE.VERIFY_EMAIL(verifyToken);
  return {
    subject: 'Verify Email',
    html: authTemplates.verifyEmailTemplate({ verifyEmailUrl }),
  };
};

export const buildResetPasswordEmail = (resetToken: string): Pick<SendEmailOptions, 'subject' | 'html'> => {
  const resetPasswordUrl = URL.FE.RESET_PASSWORD(resetToken);
  return {
    subject: 'Reset Password',
    html: authTemplates.resetPasswordTemplate({ resetPasswordUrl }),
  };
};
