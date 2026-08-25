import { describe, expect, it } from '@jest/globals';
import { CleanupJobName, EmailJobName, NotificationJobName, QueueNames, ReportJobName } from './name.ts';

describe('queue and job names', () => {
  it('exposes stable queue names', () => {
    expect(QueueNames).toEqual({
      EMAIL: 'email-queue',
      NOTIFICATION: 'notification-queue',
      REPORT: 'report-queue',
      CLEANUP: 'cleanup-queue',
    });
  });

  it('exposes email job names', () => {
    expect(EmailJobName.SEND_VERIFICATION).toBe('send-verification');
    expect(EmailJobName.SEND_RESET_PASSWORD).toBe('send-reset-password');
    expect(EmailJobName.SEND_WELCOME).toBe('send-welcome');
  });

  it('exposes other job names', () => {
    expect(NotificationJobName.SEND).toBe('send-notification');
    expect(ReportJobName.GENERATE).toBe('generate-report');
    expect(CleanupJobName.RUN).toBe('run-cleanup');
  });
});
