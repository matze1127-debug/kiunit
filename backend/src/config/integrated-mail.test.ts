import { describe, expect, it } from 'vitest';
import { resolveIntegratedMailEnabled } from './integrated-mail.js';

describe('integrated mail compatibility switch', () => {
  it('keeps existing deployments compatible when unset', () => {
    expect(resolveIntegratedMailEnabled(undefined)).toBe(true);
    expect(resolveIntegratedMailEnabled('true')).toBe(true);
  });
  it('allows the experimental core profile to opt out', () => {
    expect(resolveIntegratedMailEnabled('false')).toBe(false);
  });
  it('rejects ambiguous values rather than silently changing behavior', () => {
    for (const value of ['', '0', 'FALSE', 'off']) {
      expect(() => resolveIntegratedMailEnabled(value)).toThrow();
    }
  });
});
