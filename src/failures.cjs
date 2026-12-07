const { redact } = require('./diagnostics.cjs');
function classify(error, { phase = 'run', task, output = '', values = [] } = {}) {
  const message = redact(error?.message || String(error), values);
  const text = message + '\n' + redact(output, values);
  const rules = [
    ['receiver-runtime', /Receiver runtime is (?:unavailable|damaged|incompatible)/i, 'The app receiver needs repair', 'Re-download the complete Unsloppable.io app, then create again. Your source and earlier exports are retained.'],
    ['source-updating', /Source files changed while|Project changed while bundling/i, 'Project files are still changing', 'Let your coding tool finish saving, then create again. The earlier app and original project are retained.'],
    ['cancelled', /cancelled|canceled|aborted|AbortError/i, 'Operation cancelled', 'Run the project again when you are ready.'],
    ['workspace-busy', /Another AppDock operation|operation lease/i, 'Project is already being prepared', 'Stop the existing operation before retrying.'],
    ['godot-tools', /Godot.*(?:editor|template).*(?:not found|missing|choose|unavailable|required|needs)|(?:choose|install|missing|matching).*Godot.*(?:editor|template)/i, 'Godot authoring tools need attention', 'Open Export options and select the Godot 4 editor and matching release export template. A completed engine export can be packaged separately.'],
    ['output-too-large', /(?:2\s*(?:GiB|GB)|2147483648|single.file).*(?:limit|exceed|large)|(?:exceed|larger).*2\s*(?:GiB|GB)/i, 'The app exceeds the single-file size limit', 'Choose the runnable app folder instead of a whole workspace. Remove unnecessary generated archives from that project, then create again. Keep your original assets and source.'],
    ['unsupported-export', /standalone packaging adapter|cannot be exported as a standalone|qualified application.bundle packager|choose its completed.*build/i, 'This project needs a different export path', 'Choose a supported runnable project or a completed engine build with its neighbouring assets. Detection alone does not establish standalone support.'],
    ['missing-runtime', /Missing executable|Install or configure|Missing cached|No cached|SDK is unavailable/i, 'A required runtime is unavailable', 'Allow private runtime setup or install the named runtime, then retry.'],
    ['missing-credential', /Set environment variable|Missing recipe value: env\./i, 'A required variable is missing', 'Add the named variable in project settings. Keep its value out of source files.'],
    ['port-in-use', /EADDRINUSE|address already in use|port.*already.*use/i, 'The application port is occupied', 'Stop the other instance or make the application use its allocated PORT.'],
    ['dependency-conflict', /ERESOLVE|peer dependency|version solving failed|ResolutionImpossible|failed to select a version/i, 'Dependencies conflict', 'Review the conflicting versions in the project. The previous verified environment has been retained.'],
    ['network', /\b(?:ENOTFOUND|ECONNRESET|ETIMEDOUT)\b|fetch failed|Download failed|proxy authentication|certificate.*(?:verify|expired)/i, 'A download or service is unreachable', 'Check connectivity, proxy and certificate settings. Retry setup when the named endpoint is reachable.'],
    ['disk-full', /ENOSPC|no space left|disk.*full|not enough (?:free |disk )?space/i, 'There is not enough disk space', 'Free space on the temporary/runtime storage drive and the output drive, or choose another save location in Export options. Your original project and existing apps are retained.'],
    ['permissions', /EACCES|EPERM|access is denied|permission denied/i, 'Access was denied', 'Check access to the named path and whether another process has locked it.'],
    ['verification', /did not become ready|verification failed|before it became ready/i, 'The application did not pass its readiness check', 'Inspect the application output and its expected endpoint. A listening port alone does not prove the application is usable.'],
    ['timeout', /timed out|exceeded .*seconds|deadline/i, 'The operation exceeded its deadline', 'Inspect the last output for stalled work before retrying.'],
  ];
  const selected = rules.find(([, pattern]) => pattern.test(text));
  const [code, , title, nextAction] = selected || [phase === 'build' ? 'build-failed' : phase === 'setup' ? 'setup-failed' : 'application-failed', null, 'The ' + phase + ' step failed', 'Review the final output for the application error. Retry after correcting the project.'];
  return { code, phase, task: task || error?.task || null, title, message, nextAction, retryable: ['network', 'port-in-use', 'workspace-busy', 'cancelled'].includes(code) };
}
module.exports = { classify };
