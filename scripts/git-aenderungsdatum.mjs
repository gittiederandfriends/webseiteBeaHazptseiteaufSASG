import { execFileSync } from 'node:child_process';

export function gitAenderungsdatumLeser(root) {
  const git = (...args) => execFileSync('git', args, {
    cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();

  // Ein flacher Checkout kann ein zu junges Datum vortäuschen.
  let historieVollstaendig = false;
  try { historieVollstaendig = git('rev-parse', '--is-shallow-repository') === 'false'; } catch { /* kein Git */ }

  return (...quellen) => {
    if (!historieVollstaendig || quellen.length === 0) return null;
    try {
      const datum = git('log', '-1', '--format=%cs', '--', ...quellen);
      return /^\d{4}-\d{2}-\d{2}$/.test(datum) ? datum : null;
    } catch { return null; }
  };
}
