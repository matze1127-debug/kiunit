import type { Database } from '../../db/index.js';
import { ApiError } from '../../shared/errors.js';
import { resolveIntegratedMailEnabled } from '../../config/integrated-mail.js';
import { assertFreshStepUp, type StepUpCaller } from './step-up-service.js';

/** In the core profile, recovery is an interactive, recently verified
 * administrator action. API tokens and impersonated sessions cannot reset
 * another user's credentials even if their normal API scope allows writes.
 */
export async function assertCoreAccountRecovery(db: Database, caller: StepUpCaller): Promise<void> {
  if (resolveIntegratedMailEnabled(process.env.KIUNIT_INTEGRATED_MAIL_ENABLED)) return;
  if (caller.apiToken || caller.impersonatedBy) {
    throw new ApiError('OPERATION_NOT_ALLOWED', 'Account recovery requires a direct interactive session', 403);
  }
  await assertFreshStepUp(db, caller, 'account_recovery');
}
