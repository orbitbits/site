// Equivalents of the text filters the previous templates relied on.

export function stripHtml(value: string): string {
  return value
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]*>/g, '');
}

export function truncate(value: string, length: number): string {
  return value.length > length ? `${value.slice(0, length - 3)}...` : value;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Parses "2026-04-26 19:27:05 -0300" keeping the author's local date and offset. */
export function parseDate(value: string) {
  const match = /^(\d{4})-(\d\d)-(\d\d)(?:[ T](\d\d):(\d\d):(\d\d)(?:\s*([+-]\d\d):?(\d\d))?)?/.exec(
    String(value).trim(),
  );
  if (!match) throw new Error(`Unsupported date: ${value}`);
  const [, year, month, day, hour = '00', minute = '00', second = '00', tzh = '+00', tzm = '00'] = match;
  const monthName = MONTHS[Number(month) - 1];
  const iso = `${year}-${month}-${day}T${hour}:${minute}:${second}${tzh}:${tzm}`;
  return {
    iso,
    day,
    monthShortUpper: monthName.slice(0, 3).toUpperCase(),
    long: `${monthName} ${Number(day)}, ${year}`,
    short: `${monthName.slice(0, 3)} ${Number(day)}, ${year}`,
    time: new Date(iso).getTime(),
  };
}

export function readingTime(html: string, config: Record<string, any>): string {
  if (!config?.enable) return '';
  const words = html.replace(/<\/?[^>]*>/g, '').split(/\s+/).filter(Boolean).length;
  const minutes = Math.ceil(words / 180);
  if (minutes <= 1) return config.equal_1_min ?? '1 min read';
  return String(config.equal_more_plural ?? '{n} min read').replace('{n}', String(minutes));
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface TocItem {
  depth: number;
  slug: string;
  text: string;
}

export function bannerPath(banner?: string): string | undefined {
  if (!banner) return undefined;
  if (banner.includes('://') || banner.startsWith('/')) return banner;
  return `/assets/images/blog/posts/${banner}`;
}

export function avatarPath(avatar?: string): string | undefined {
  if (!avatar) return undefined;
  if (avatar.includes('://') || avatar.startsWith('/')) return avatar;
  return `/assets/images/blog/authors/${avatar}`;
}
