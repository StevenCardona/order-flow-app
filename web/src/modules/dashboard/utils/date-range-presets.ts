export const DASHBOARD_TIMEZONE = 'America/Bogota';

export type DateRangeValue = {
  startDate: string;
  endDate: string;
};

export type DateRangePresetId =
  | 'today'
  | 'last-3-days'
  | 'last-week'
  | 'last-15-days'
  | 'this-month'
  | 'last-month';

export const DATE_RANGE_PRESETS: { id: DateRangePresetId; label: string }[] = [
  { id: 'today', label: 'Día actual' },
  { id: 'last-3-days', label: 'Últimos 3 días' },
  { id: 'last-week', label: 'Última semana' },
  { id: 'last-15-days', label: 'Últimos 15 días' },
  { id: 'this-month', label: 'Este mes' },
  { id: 'last-month', label: 'Mes pasado' },
];

export function todayInBogota(): string {
  return formatIsoDate(new Date());
}

export function formatIsoDate(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: DASHBOARD_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export function parseIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDaysIso(isoDate: string, days: number): string {
  const date = parseIsoDate(isoDate);
  date.setDate(date.getDate() + days);
  return formatLocalIso(date);
}

function formatLocalIso(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getPresetRange(id: DateRangePresetId, today = todayInBogota()): DateRangeValue {
  const current = parseIsoDate(today);

  switch (id) {
    case 'today':
      return { startDate: today, endDate: today };
    case 'last-3-days':
      return { startDate: addDaysIso(today, -2), endDate: today };
    case 'last-week':
      return { startDate: addDaysIso(today, -6), endDate: today };
    case 'last-15-days':
      return { startDate: addDaysIso(today, -14), endDate: today };
    case 'this-month': {
      const start = formatLocalIso(new Date(current.getFullYear(), current.getMonth(), 1));
      return { startDate: start, endDate: today };
    }
    case 'last-month': {
      const start = formatLocalIso(new Date(current.getFullYear(), current.getMonth() - 1, 1));
      const end = formatLocalIso(new Date(current.getFullYear(), current.getMonth(), 0));
      return { startDate: start, endDate: end };
    }
  }
}

export function matchPreset(range: DateRangeValue, today = todayInBogota()): DateRangePresetId | null {
  for (const preset of DATE_RANGE_PRESETS) {
    const candidate = getPresetRange(preset.id, today);
    if (candidate.startDate === range.startDate && candidate.endDate === range.endDate) {
      return preset.id;
    }
  }
  return null;
}

export function formatRangeLabel(range: DateRangeValue, today = todayInBogota()): string {
  const preset = matchPreset(range, today);
  if (preset) {
    return DATE_RANGE_PRESETS.find((item) => item.id === preset)?.label ?? range.startDate;
  }

  const formatter = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short' });
  if (range.startDate === range.endDate) {
    return formatter.format(parseIsoDate(range.startDate));
  }

  return `${formatter.format(parseIsoDate(range.startDate))} – ${formatter.format(parseIsoDate(range.endDate))}`;
}

export function defaultDashboardRange(): DateRangeValue {
  return getPresetRange('today');
}
