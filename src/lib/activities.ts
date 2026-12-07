export interface ActivitySession {
  date: string;
  speaker?: string;
  image?: string;
  profile_url?: string;
  title?: string;
  affiliation?: string;
  presentation_url?: string;
  topic?: string;
  abstract?: string;
  about?: string;
  description?: string;
}

export function academicYear(date: string): number {
  const parsed = new Date(`${date}T12:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    throw new Error(`Invalid activity date: ${date}. Use YYYY-MM-DD.`);
  }
  return parsed.getUTCFullYear() - (parsed.getUTCMonth() < 8 ? 1 : 0);
}

export function activitySeasons(sessions: ActivitySession[]) {
  const seasons = new Map<number, ActivitySession[]>();
  for (const session of sessions) {
    const year = academicYear(session.date);
    const items = seasons.get(year) || [];
    items.push(session);
    seasons.set(year, items);
  }
  return [...seasons.entries()].sort(([a], [b]) => b - a).map(([year, items]) => ({
    year,
    label: `${year}–${year + 1}`,
    sessions: [...items].sort((a, b) => b.date.localeCompare(a.date)),
  }));
}
