/** Transitional switch. Existing Insula deployments retain legacy behavior
 * when unset; the isolated kiunit experiment opts out explicitly.
 * This is not a migration or a complete mail-free installation contract.
 */
export function resolveIntegratedMailEnabled(value: string | undefined): boolean {
  if (value === undefined || value === 'true') return true;
  if (value === 'false') return false;
  throw new Error('KIUNIT_INTEGRATED_MAIL_ENABLED must be true or false');
}
