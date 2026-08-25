import { describe, expect, it } from '@jest/globals';
import { resetPasswordTemplate, verifyEmailTemplate } from './auth.ts';

describe('auth email templates', () => {
  it('embeds the reset password url', () => {
    const resetPasswordUrl = 'https://app.example.com/reset?token=abc';
    const html = resetPasswordTemplate({ resetPasswordUrl });

    expect(html).toContain('<h1>Reset Password</h1>');
    expect(html).toContain(`href="${resetPasswordUrl}"`);
    expect(html).toContain(resetPasswordUrl);
  });

  it('embeds the verify email url', () => {
    const verifyEmailUrl = 'https://api.example.com/auth/verify-email?token=xyz';
    const html = verifyEmailTemplate({ verifyEmailUrl });

    expect(html).toContain('<h1>Verify Email</h1>');
    expect(html).toContain(`href="${verifyEmailUrl}"`);
    expect(html).toContain(verifyEmailUrl);
  });
});
