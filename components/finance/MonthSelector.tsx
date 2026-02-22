'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';

interface MonthSelectorProps {
  month: number;
  year: number;
  onMonthChange: (month: number, year: number) => void;
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function MonthSelector({
  month,
  year,
  onMonthChange,
}: MonthSelectorProps) {
  const handleMonthChange = (value: string) => {
    const [newMonth, newYear] = value.split('-').map(Number);
    onMonthChange(newMonth, newYear);
  };

  // Generate year options (current year and previous year)
  const currentYear = new Date().getFullYear();
  const yearOptions = [currentYear - 1, currentYear, currentYear + 1];

  return (
    <Card className="p-5 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Month Selector */}
        <div className="space-y-3">
          <label htmlFor="month" className="text-sm font-semibold text-foreground block">
            Month
          </label>
          <Select
            value={`${month}-${year}`}
            onValueChange={handleMonthChange}
          >
            <SelectTrigger id="month" className="bg-input border-border text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((m, idx) => (
                <SelectItem key={m} value={`${idx + 1}-${year}`}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Year Selector */}
        <div className="space-y-3">
          <label htmlFor="year" className="text-sm font-semibold text-foreground block">
            Year
          </label>
          <Select
            value={`${month}-${year}`}
            onValueChange={handleMonthChange}
          >
            <SelectTrigger id="year" className="bg-input border-border text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {yearOptions.map((y) => (
                <SelectItem key={y} value={`${month}-${y}`}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
