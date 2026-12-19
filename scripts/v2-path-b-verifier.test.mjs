import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyPathBCertificationGate } from './v2-path-b-verifier.mjs';

test('verifyPathBCertificationGate blocks unpinned versions and fake empty gates', () => {
  const ok = verifyPathBCertificationGate({
    repo: 'PerryLink/dsh-fast',
    headSha: 'abc123',
    workflowPinnedVersion: '1.8.1',
    hasEmptyTestGate: false,
  });
  assert.equal(ok.passed, true);
  assert.equal(ok.cacheKey, 'PerryLink/dsh-fast@abc123');

  const bad = verifyPathBCertificationGate({
    repo: 'PerryLink/x',
    headSha: 'def456',
    workflowPinnedVersion: 'latest',
    hasEmptyTestGate: true,
  });
  assert.equal(bad.passed, false);
  assert.equal(bad.errors.length, 2);
});
