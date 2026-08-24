export const QueueNames = {
  EMAIL: 'email-queue',
  NOTIFICATION: 'notification-queue',
  REPORT: 'report-queue',
  CLEANUP: 'cleanup-queue',
} as const;

export const EmailJobName = {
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
