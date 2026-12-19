/**
 * Path B anti-fake-gate verifier: ensures audited repos pin real checker versions
 * and caches GitHub GraphQL lookups by `(repo, headSha)` instead of ETag.
 * @param {{ repo: string, headSha: string, workflowPinnedVersion?: string, hasEmptyTestGate?: boolean }} input
 */
export function verifyPathBCertificationGate({ repo, headSha, workflowPinnedVersion, hasEmptyTestGate = false }) {
  const errors = [];
  if (!workflowPinnedVersion || workflowPinnedVersion === 'latest') {
    errors.push('unpinned_checker_version');
  }
  if (hasEmptyTestGate) {
    errors.push('fake_empty_test_gate_detected');
  }
  return {
    passed: errors.length === 0,
    cacheKey: `${repo}@${headSha}`,
    errors,
  };
}
