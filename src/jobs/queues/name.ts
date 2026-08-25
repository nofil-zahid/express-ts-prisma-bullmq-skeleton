export const QueueNames = {
  EMAIL: 'email-queue',
  NOTIFICATION: 'notification-queue',
  REPORT: 'report-queue',
  CLEANUP: 'cleanup-queue',
} as const;

export const EmailJobName = {
  SEND_RESET_PASSWORD: 'send-reset-password',
  SEND_VERIFICATION: 'send-verification',
  SEND_WELCOME: 'send-welcome',
  SEND_PASSWORD_CHANGED: 'send-password-changed',
  SEND_INVITATION: 'send-invitation',
  SEND: 'send-email',
} as const;

export const NotificationJobName = {
  SEND: 'send-notification',
} as const;

export const ReportJobName = {
  GENERATE: 'generate-report',
} as const;

export const CleanupJobName = {
  RUN: 'run-cleanup',
} as const;
