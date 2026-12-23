import googleSecrets from '@ugrc/vite-plugin-google-secrets';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import config from './vite.config';

vi.mock('@ugrc/vite-plugin-google-secrets', () => ({
  default: vi.fn(() => ({ name: 'google-secrets' })),
}));

describe('Vite configuration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not fetch secrets for CI builds', () => {
    config({ command: 'build', mode: 'ci' });

    expect(googleSecrets).not.toHaveBeenCalled();
  });

  it('keeps secret fetching enabled for normal builds', () => {
    config({ command: 'build', mode: 'production' });

    expect(googleSecrets).toHaveBeenCalledOnce();
  });
});
