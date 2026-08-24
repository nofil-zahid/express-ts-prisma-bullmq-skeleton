import { sendEmail } from '../../modules/email/email.service.ts';
import type { SendEmailOptions } from '../../modules/email/email.type.ts';

export const processSendEmail = async (data: SendEmailOptions) => {
  await sendEmail(data.to, data.subject, data.html, data.text);
};
