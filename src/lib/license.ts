// Product license texts are embedded from each repository at build time. A fetch
// failure stops the build so that an empty license page is never published.
export async function fetchLicense(product: string): Promise<string> {
  const url = `https://raw.githubusercontent.com/orbitbits/${product}/refs/heads/main/LICENSE`;
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`Could not fetch ${url}: HTTP ${response.status}`);
  const text = (await response.text()).replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const license = text
    .split(/(?<=\n)/)
    .filter((line) => !line.trim().startsWith('SPDX-License-Identifier:'))
    .join('');
  if (!license.trim()) throw new Error(`Empty license: ${url}`);
  return license;
}
