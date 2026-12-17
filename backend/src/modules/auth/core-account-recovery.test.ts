import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Database } from '../../db/index.js';
import { assertFreshStepUp } from './step-up-service.js';
import { assertCoreAccountRecovery } from './core-account-recovery.js';

vi.mock('./step-up-service.js', () => ({ assertFreshStepUp: vi.fn() }));
const db = {} as Database;
const caller = { sub: 'actor', sid: 'session' };
afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });
describe('core account recovery', () => {
  it('uses the existing short step-up window for interactive recovery', async () => {
    vi.stubEnv('KIUNIT_INTEGRATED_MAIL_ENABLED', 'false');
    await assertCoreAccountRecovery(db, caller);
    expect(assertFreshStepUp).toHaveBeenCalledWith(db, caller, 'account_recovery');
  });
  it('rejects API tokens and impersonated sessions before the step-up bypass', async () => {
    vi.stubEnv('KIUNIT_INTEGRATED_MAIL_ENABLED', 'false');
    await expect(assertCoreAccountRecovery(db, { ...caller, apiToken: {} })).rejects.toMatchObject({ code: 'OPERATION_NOT_ALLOWED' });
    await expect(assertCoreAccountRecovery(db, { ...caller, impersonatedBy: 'staff' })).rejects.toMatchObject({ code: 'OPERATION_NOT_ALLOWED' });
    expect(assertFreshStepUp).not.toHaveBeenCalled();
  });
  it('leaves legacy installations unchanged', async () => {
    vi.stubEnv('KIUNIT_INTEGRATED_MAIL_ENABLED', 'true');
    await assertCoreAccountRecovery(db, caller);
    expect(assertFreshStepUp).not.toHaveBeenCalled();
  });
});
