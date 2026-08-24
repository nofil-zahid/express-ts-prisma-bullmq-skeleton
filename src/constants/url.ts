import { envVars } from '../config/env.ts';

const routes = {
  FE: {
    FORGOT_PASSWORD: (token: string) => `${envVars.FRONTEND_BASEURL}/auth/forgot-password?token=${token}`,
    RESET_PASSWORD: (token: string) => `${envVars.FRONTEND_BASEURL}/auth/reset-password?token=${token}`,
  },
  BE: {
    VERIFY_EMAIL: (token: string) => `${envVars.BACKEND_BASEURL}/auth/verify-email?token=${token}`,
  },
} as const;

export const URL = new Proxy(routes, {
  get(target, namespace) {
    const value = target[namespace as keyof typeof target];

    if (typeof value !== 'object') {
      return value;
    }

    return new Proxy(value, {
      get(target, callableName) {
        const fn = target[callableName as keyof typeof target];

        if (typeof fn !== 'function') {
          return fn;
        }

        const callable = fn as (...args: unknown[]) => string;
        return (...args: unknown[]) => {
          const url = callable(...args);
          if (envVars.NODE_ENV === 'development') {
            console.log(`[${String(namespace)}.${String(callableName)}]: ${url}`);
          }
          return url;
        };
      },
    });
  },
});
