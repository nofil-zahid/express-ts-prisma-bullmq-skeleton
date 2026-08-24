export const resetPasswordTemplate = ({ resetPasswordUrl }: { resetPasswordUrl: string }) => {
  const html = `
    <h1>Reset Password</h1>
    <p>Click the link below to reset your password:</p>
    <a href="${resetPasswordUrl}">${resetPasswordUrl}</a>
  `;
  return html;
};

export const verifyEmailTemplate = ({ verifyEmailUrl }: { verifyEmailUrl: string }) => {
  const html = `
    <h1>Verify Email</h1>
    <p>Click the link below to verify your email:</p>
    <a href="${verifyEmailUrl}">${verifyEmailUrl}</a>
  `;
  return html;
};
