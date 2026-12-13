// Cheap check of the Git index, not a secret scanner or a history audit.
// Never print filenames or matching text: they may themselves be sensitive.
import { execFileSync } from 'node:child_process';

const privatePath = /(?:^|\/)(?:\.local|\.codex|sessions|archived_sessions|reports|exports)(?:\/|$)|(?:^|\/)\.env(?:\.|$)|\.(?:jsonl|ndjson)(?:\.|$)|\.(?:pem|key|pfx|p12|log|sqlite3?|db)$/i;
const rawTypes = new Set(['session_meta', 'turn_context', 'event_msg', 'response_item', 'token_usage_record', 'compacted']);
const isRawRow = row => Boolean(row && typeof row === 'object' && rawTypes.has(row.type)
    && typeof row.timestamp === 'string' && row.payload && typeof row.payload === 'object');
const isReport = row => Boolean(row && typeof row === 'object' && row.version === 1
    && Array.isArray(row.sessions) && Array.isArray(row.rateLimits) && row.sources && row.outcomes);
function hasPrivateStructure(source) {
    const data = source.trimStart();
    if (!data.startsWith('{') && !data.startsWith('[')) return false;
    try {
        const value = JSON.parse(data);
        if (Array.isArray(value) ? value.some(isRawRow) : isRawRow(value) || isReport(value)) return true;
    } catch {
        // JSONL is normally not a single valid JSON document.
    }
    return data.split(/\r?\n/).some(line => {
        if (!line.trimStart().startsWith('{')) return false;
        try { return isRawRow(JSON.parse(line)); } catch { return false; }
    });
}

try {
    const git = args => execFileSync('git', args, { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 16 * 1024 * 1024 });
    const entries = git(['ls-files', '--stage', '-z']).toString('utf8').split('\0').filter(Boolean);
    let blockedPath = 0, blockedData = 0;
    for (const entry of entries) {
        const tab = entry.indexOf('\t');
        const [mode, object] = entry.slice(0, tab).split(' ');
        const path = entry.slice(tab + 1);
        if (privatePath.test(path)) blockedPath++;
        else if (mode === '100644' || mode === '100755') {
            const source = git(['cat-file', 'blob', object]);
            if (!source.includes(0) && hasPrivateStructure(source.toString('utf8'))) blockedData++;
        }
    }
    if (blockedPath || blockedData) {
        console.error(`Public-input check blocked ${blockedPath} private-path and ${blockedData} session/report structure entries. Review the staged files locally.`);
        process.exitCode = 1;
    } else console.log(`Public-input check passed (${entries.length} indexed entries).`);
} catch {
    console.error('Public-input check could not read the Git index or a blob. Check the checkout and file sizes.');
    process.exitCode = 1;
}
