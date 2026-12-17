import type { NotificationChannelId } from '@insula/api-contracts';

// Reviewed operational events only. Never copy account-recovery tokens or
// arbitrary email content into the panel. Keep external recipients separate.
const durableOperationalCategories = new Set([
  'admin.node_down', 'admin.node_rebooting', 'admin.node_startup_complete',
  'admin.node_back_online', 'admin.node_event', 'admin.slo_alert_critical',
  'admin.slo_alert_warning', 'admin.slo_alert_resolved', 'tenant.workloads_down',
]);

export function coreNotificationChannels(
  channels: readonly NotificationChannelId[],
  categoryId: string,
  smtpConfigured: boolean,
): readonly NotificationChannelId[] {
  const result = channels.filter(channel => channel !== 'email' || smtpConfigured);
  // A panel receipt is visible after recovery, not an outage-time alert.
  // Retain configured out-of-band channels; never add a broadcast channel.
  if (!smtpConfigured && channels.length > 0 && durableOperationalCategories.has(categoryId)
      && !result.includes('in_app')) result.unshift('in_app');
  return result;
}
