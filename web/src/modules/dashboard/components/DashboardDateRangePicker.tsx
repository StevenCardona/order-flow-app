import { useState } from 'react';
import { es } from 'date-fns/locale';
import { CalendarIcon } from 'lucide-react';
import type { DateRange } from 'react-day-picker';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import type { DashboardDateRange } from '../types/Dashboard';
import {
  DATE_RANGE_PRESETS,
  formatRangeLabel,
  getPresetRange,
  matchPreset,
  parseIsoDate,
} from '../utils/date-range-presets';

type DashboardDateRangePickerProps = {
  value: DashboardDateRange;
  onChange: (range: DashboardDateRange) => void;
};

function toCalendarRange(value: DashboardDateRange): DateRange {
  return {
    from: parseIsoDate(value.startDate),
    to: parseIsoDate(value.endDate),
  };
}

function fromCalendarRange(range: DateRange | undefined): DashboardDateRange | null {
  if (!range?.from) return null;
  const startDate = formatYmd(range.from);
  const endDate = formatYmd(range.to ?? range.from);
  return startDate <= endDate
    ? { startDate, endDate }
    : { startDate: endDate, endDate: startDate };
}

function formatYmd(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function DashboardDateRangePicker({ value, onChange }: DashboardDateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange | undefined>(() => toCalendarRange(value));
  const activePreset = matchPreset(value);

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setDraft(toCalendarRange(value));
      }}
    >
      <PopoverTrigger
        render={<Button variant="outline" className="min-w-48 justify-start gap-2 font-normal" />}
      >
        <CalendarIcon />
        {formatRangeLabel(value)}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto max-w-none flex-row gap-0 p-0">
        <div className="flex min-w-44 flex-col border-r p-2">
          {DATE_RANGE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={cn(
                'rounded-md px-2.5 py-1.5 text-left text-sm hover:bg-muted',
                activePreset === preset.id && 'bg-muted font-medium',
              )}
              onClick={() => {
                onChange(getPresetRange(preset.id));
                setOpen(false);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="p-2">
          <Calendar
            mode="range"
            locale={es}
            numberOfMonths={2}
            selected={draft}
            onSelect={setDraft}
            required={false}
            defaultMonth={draft?.from}
          />
          <div className="flex justify-end gap-2 border-t pt-2">
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button
              size="sm"
              disabled={!draft?.from}
              onClick={() => {
                const next = fromCalendarRange(draft);
                if (!next) return;
                onChange(next);
                setOpen(false);
              }}
            >
              Aplicar
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
