import { describe, expect, it } from 'vitest';
import { coreNotificationChannels } from './core-channels.js';

describe('kiunit optional SMTP routing', () => {
  it('retains configured SMTP and out-of-band routes', () => {
    expect(coreNotificationChannels(['email', 'ntfy'], 'admin.node_down', true)).toEqual(['email', 'ntfy']);
  });
  it('keeps a durable receipt for reviewed availability events without SMTP', () => {
    expect(coreNotificationChannels(['email', 'ntfy'], 'admin.node_down', false)).toEqual(['in_app', 'ntfy']);
    expect(coreNotificationChannels(['email'], 'tenant.workloads_down', false)).toEqual(['in_app']);
  });
  it('keeps ordinary existing panel notifications without queuing email', () => {
    expect(coreNotificationChannels(['in_app', 'email'], 'admin.backup_failed', false)).toEqual(['in_app']);
  });
  it('never promotes an email-only reset or unreviewed message to in-app', () => {
    expect(coreNotificationChannels(['email'], 'security.password_reset', false)).toEqual([]);
    expect(coreNotificationChannels(['email'], 'unknown.category', false)).toEqual([]);
    expect(coreNotificationChannels([], 'admin.node_down', false)).toEqual([]);
  });
  it('does not duplicate receipts or add a broadcast leg', () => {
    expect(coreNotificationChannels(['in_app', 'email'], 'admin.node_down', false)).toEqual(['in_app']);
  });
});
