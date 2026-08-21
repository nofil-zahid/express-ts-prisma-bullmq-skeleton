export const URL = {
  FE: {
    FORGOT_PASSWORD: (token: string) => `${process.env.FRONTEND_BASEURL}/auth/forgot-password?token=${token}`,
    RESET_PASSWORD: (token: string) => `${process.env.FRONTEND_BASEURL}/auth/reset-password?token=${token}`,
    VERIFY_EMAIL: (token: string) => `${process.env.BACKEND_BASEURL}/auth/verify-email?token=${token}`,
  },
};
