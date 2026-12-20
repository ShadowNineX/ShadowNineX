// Receives the same eligible public projects used by the workbench updater.
// Counts repositories by their primary language, not lines of code or bytes.
export function summarizeProjects(projects) {
  if (!projects.length) throw new Error('No public projects returned; keeping the existing chaos ledger.');
  const languages = new Map();
  for (const project of projects) {
    const language = typeof project.language === 'string' && project.language.trim()
      ? project.language.trim() : 'Unspecified';
    languages.set(language, (languages.get(language) ?? 0) + 1);
  }
  return {
    total: projects.length,
    languages: [...languages].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
  };
}

const xml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
})[char]);

export function renderFlightLog(summary, { dark = false, compact = false } = {}) {
  const palette = dark
    ? { bg: '#0e0a0f', ink: '#f6e9ec', muted: '#b9a3ab', honey: '#e11d48', orange: '#ff6b81', line: '#3a1f2a', mint: '#8b93a6' }
    : { bg: '#fff0f2', ink: '#2a1118', muted: '#7a4a55', honey: '#a8123b', orange: '#c93a52', line: '#e6c6cd', mint: '#5a6474' };
  const width = compact ? 480 : 1000;
  const rows = summary.languages.slice(0, 5);
  const remaining = summary.languages.slice(5).reduce((sum, [, count]) => sum + count, 0);
  if (remaining) rows.push(['Other languages', remaining]);
  const height = compact ? 256 + rows.length * 59 : 158 + rows.length * 47;
  const chartX = compact ? 28 : 370;
  const chartWidth = compact ? 424 : 590;
  const firstY = compact ? 207 : 94;
  const colors = [palette.honey, palette.orange, palette.mint];
  const max = Math.max(...rows.map(([, count]) => count));
  const languageRows = rows.map(([name, count], index) => {
    const y = firstY + index * (compact ? 59 : 47);
    const label = name.length > 25 ? `${name.slice(0, 24)}…` : name;
    return `<g>
      <title>${xml(name)}: ${count} ${count === 1 ? 'repository' : 'repositories'}</title>
      <text x="${chartX}" y="${y}" font-size="${compact ? 20 : 21}" fill="${palette.ink}">${xml(label)}</text>
      <text x="${chartX + chartWidth}" y="${y}" text-anchor="end" font-size="20" fill="${palette.muted}">${count}</text>
      <rect x="${chartX}" y="${y + 11}" width="${chartWidth}" height="7" rx="3.5" fill="${palette.line}"/>
      <rect x="${chartX}" y="${y + 11}" width="${(count / max * chartWidth).toFixed(1)}" height="7" rx="3.5" fill="${colors[index % colors.length]}"/>
    </g>`;
  }).join('\n');
  const breakdown = summary.languages.map(([name, count]) => `${name}: ${count}`).join('; ');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
  <title id="title">ShadowNine's chaos ledger — ${summary.total} public projects</title>
  <desc id="desc">Primary languages by repository count. ${xml(breakdown)}. Excludes forks, archived or disabled repositories, and the profile repository.</desc>
  <rect width="${width}" height="${height}" rx="22" fill="${palette.bg}"/>
  <g font-family="Trebuchet MS, Verdana, sans-serif">
    <rect x="${compact ? 28 : 40}" y="${compact ? 30 : 34}" width="${compact ? 36 : 40}" height="4" fill="${palette.honey}"/>
    <text x="${compact ? 28 : 40}" y="${compact ? 60 : 64}" font-size="26" font-weight="700" letter-spacing="4" fill="${palette.ink}">CHAOS LEDGER</text>
    <line x1="${compact ? 28 : 40}" y1="${compact ? 74 : 78}" x2="${compact ? 452 : 330}" y2="${compact ? 74 : 78}" stroke="${palette.line}" stroke-width="1"/>
    <text x="${compact ? 28 : 40}" y="${compact ? 131 : 176}" font-size="${compact ? 58 : 86}" font-weight="700" fill="${palette.honey}">${summary.total}</text>
    <text x="${compact ? 115 : 40}" y="${compact ? 127 : 212}" font-size="${compact ? 22 : 25}" fill="${palette.ink}">public projects</text>
    ${languageRows}
    <text x="${compact ? 28 : 40}" y="${height - 29}" font-size="${compact ? 14 : 15}" letter-spacing="1" fill="${palette.muted}">PRIMARY LANGUAGES · ORIGINALS ONLY</text>
    ${compact ? '' : `<text x="${width - 40}" y="${height - 29}" text-anchor="end" font-size="15" letter-spacing="2" fill="${palette.honey}" fill-opacity=".75">SHADOWNINE</text>`}
  </g>
</svg>
`;
}
