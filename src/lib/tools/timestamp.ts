export function timestampToDate(ts: number): { utc: string; local: string; iso: string; relative: string } {
  const ms = ts > 10000000000 ? ts : ts * 1000;
  const date = new Date(ms);

  return {
    utc: date.toUTCString(),
    local: date.toString(),
    iso: date.toISOString(),
    relative: getRelativeTime(date),
  };
}

export function dateToTimestamp(dateStr: string): { unix: number; unixMs: number; iso: string } {
  const date = new Date(dateStr);
  return {
    unix: Math.floor(date.getTime() / 1000),
    unixMs: date.getTime(),
    iso: date.toISOString(),
  };
}

export function getCurrentTimestamp(): { unix: number; utc: string; local: string } {
  const now = new Date();
  return {
    unix: Math.floor(now.getTime() / 1000),
    utc: now.toUTCString(),
    local: now.toString(),
  };
}

function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.abs(Math.floor(diffMs / 1000));
  const suffix = diffMs < 0 ? "from now" : "ago";

  if (diffSec < 60) return `${diffSec}s ${suffix}`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ${suffix}`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ${suffix}`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `${diffDay}d ${suffix}`;
  const diffMonth = Math.floor(diffDay / 30);
  if (diffMonth < 12) return `${diffMonth}mo ${suffix}`;
  return `${Math.floor(diffMonth / 12)}y ${suffix}`;
}
