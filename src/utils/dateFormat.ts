/**
 * Utilitários nativos de formatação e conversão de datas/horários locais
 * sem dependência de bibliotecas externas e sem deslocamento UTC indevido.
 */

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function getTodayLocalInput(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

export function addDaysLocalInput(baseYmd: string, days: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(baseYmd);
  const d = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function formatDateBR(dateValue: string | undefined | null): string {
  if (!dateValue) return '—';
  const ymdOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateValue.trim());
  if (ymdOnly) {
    return `${ymdOnly[3]}/${ymdOnly[2]}/${ymdOnly[1]}`;
  }
  const isoPrefix = /^(\d{4})-(\d{2})-(\d{2})T/.exec(dateValue.trim());
  if (isoPrefix) {
    const parsed = new Date(dateValue);
    if (!Number.isNaN(parsed.getTime())) {
      return `${pad2(parsed.getDate())}/${pad2(parsed.getMonth() + 1)}/${parsed.getFullYear()}`;
    }
    return `${isoPrefix[3]}/${isoPrefix[2]}/${isoPrefix[1]}`;
  }
  const parsed = new Date(dateValue);
  if (!Number.isNaN(parsed.getTime())) {
    return `${pad2(parsed.getDate())}/${pad2(parsed.getMonth() + 1)}/${parsed.getFullYear()}`;
  }
  return dateValue;
}

export function formatDateTimeBR(dateValue: string | undefined | null): string {
  if (!dateValue) return '—';
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) {
    return formatDateBR(dateValue);
  }
  return `${pad2(parsed.getDate())}/${pad2(parsed.getMonth() + 1)}/${parsed.getFullYear()} às ${pad2(parsed.getHours())}:${pad2(parsed.getMinutes())}`;
}

export function parseApiIsoToLocalDateAndTime(
  isoValue: string | undefined | null,
  fallbackDate = '',
  fallbackTime = '08:00'
): { date: string; time: string } {
  if (!isoValue) {
    return { date: fallbackDate, time: fallbackTime };
  }
  const ymdOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoValue.trim());
  if (ymdOnly) {
    return { date: isoValue.trim(), time: fallbackTime };
  }
  const parsed = new Date(isoValue);
  if (Number.isNaN(parsed.getTime())) {
    return { date: fallbackDate, time: fallbackTime };
  }
  return {
    date: `${parsed.getFullYear()}-${pad2(parsed.getMonth() + 1)}-${pad2(parsed.getDate())}`,
    time: `${pad2(parsed.getHours())}:${pad2(parsed.getMinutes())}`,
  };
}

export function toApiIsoDateTime(dateYmd: string, timeHm: string): string {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateYmd.trim());
  const timeMatch = /^(\d{2}):(\d{2})/.exec((timeHm || '08:00').trim());
  if (!dateMatch) return dateYmd;
  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]) - 1;
  const day = Number(dateMatch[3]);
  const hour = timeMatch ? Number(timeMatch[1]) : 8;
  const minute = timeMatch ? Number(timeMatch[2]) : 0;
  const localDate = new Date(year, month, day, hour, minute, 0, 0);
  return localDate.toISOString();
}

export function formatEventSchedule(item: {
  dataInicio: string;
  horaInicio?: string;
  dataFim: string;
  horaFim?: string;
}): string {
  if (!item.dataInicio) return 'Data a definir';
  const start = formatDateBR(item.dataInicio);
  const end = formatDateBR(item.dataFim || item.dataInicio);
  const timeRange =
    item.horaInicio && item.horaFim
      ? ` • ${item.horaInicio}–${item.horaFim}`
      : item.horaInicio
        ? ` • ${item.horaInicio}`
        : '';

  if (item.dataInicio === item.dataFim || !item.dataFim) {
    return `${start}${timeRange}`;
  }
  return `${start} a ${end}${timeRange}`;
}

export function formatWorkloadFromMinutes(minutes: number | undefined | null): string {
  const total = typeof minutes === 'number' && Number.isFinite(minutes) ? minutes : 0;
  if (total <= 0) return '0h';
  const hours = total / 60;
  if (Number.isInteger(hours)) {
    return `${hours}h`;
  }
  return `${hours.toFixed(1).replace('.', ',')}h (${total} min)`;
}
