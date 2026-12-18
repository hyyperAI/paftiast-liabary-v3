import { useState } from 'react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, isBefore, addDays, startOfWeek, endOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
}

const Calendar = ({ selectedDate, onDateSelect }: CalendarProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const getNextWorkingDays = (count: number): Date[] => {
    const workingDays: Date[] = [];
    let current = new Date();

    while (workingDays.length < count) {
      const dayOfWeek = current.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        workingDays.push(new Date(current));
      }
      current = addDays(current, 1);
    }

    return workingDays;
  };

  const allowedDates = getNextWorkingDays(3);

  const isDateClickable = (date: Date): boolean => {
    return allowedDates.some(d => isSameDay(d, date));
  };

  const isWeekend = (date: Date): boolean => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  const isPastDate = (date: Date): boolean => {
    return isBefore(date, new Date()) && !isToday(date);
  };

  const getDateClassName = (date: Date) => {
    const baseClasses = 'size-9 rounded-md text-sm flex items-center justify-center cursor-pointer transition-colors hover:bg-accent';

    if (!isSameMonth(date, currentMonth)) {
      return cn(baseClasses, 'text-muted-foreground/50 cursor-not-allowed hover:bg-transparent');
    }

    if (isPastDate(date)) {
      return cn(baseClasses, 'text-muted-foreground/50 cursor-not-allowed hover:bg-transparent');
    }

    if (isWeekend(date)) {
      return cn(baseClasses, 'text-destructive/60 cursor-not-allowed hover:bg-transparent');
    }

    if (isDateClickable(date)) {
      if (selectedDate && isSameDay(date, selectedDate)) {
        return cn(baseClasses, 'bg-primary text-primary-foreground font-medium hover:bg-primary');
      }
      if (isToday(date)) {
        return cn(baseClasses, 'bg-accent text-foreground font-medium');
      }
      return cn(baseClasses, 'text-foreground');
    }

    return cn(baseClasses, 'text-muted-foreground/50 cursor-not-allowed hover:bg-transparent');
  };

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <Card role="region" aria-label="Calendar">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="outline"
            size="icon"
            onClick={prevMonth}
            aria-label={`Previous month, ${format(currentMonth, 'MMMM yyyy')}`}
          >
            <ChevronLeft className="size-4" />
          </Button>

          <h2 className="text-lg font-semibold text-foreground" aria-live="polite">
            {format(currentMonth, 'MMMM yyyy')}
          </h2>

          <Button
            variant="outline"
            size="icon"
            onClick={nextMonth}
            aria-label={`Next month, ${format(currentMonth, 'MMMM yyyy')}`}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2" role="row" aria-hidden="true">
          {weekdays.map((day) => (
            <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1" role="grid" aria-label={`Calendar for ${format(currentMonth, 'MMMM yyyy')}`}>
          {days.map((day) => {
            const isClickableDate = isDateClickable(day) && !isWeekend(day) && !isPastDate(day);
            const isSelected = selectedDate && isSameDay(day, selectedDate);
            const isCurrentDay = isToday(day);
            const dayNumber = format(day, 'd');

            return (
              <div
                key={day.toString()}
                className={getDateClassName(day)}
                onClick={() => isClickableDate && onDateSelect(day)}
                role="gridcell"
                aria-label={`${format(day, 'EEEE, MMMM d, yyyy')}${isSelected ? ', selected' : ''}${isCurrentDay ? ', today' : ''}${isWeekend(day) ? ', weekend' : ''}${isPastDate(day) ? ', past date' : ''}${isClickableDate ? ', clickable' : ', not clickable'}`}
                aria-selected={isSelected || false}
                aria-disabled={!isClickableDate}
                tabIndex={isClickableDate ? 0 : -1}
                onKeyDown={(e) => {
                  if (isClickableDate && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onDateSelect(day);
                  }
                }}
              >
                {dayNumber}
              </div>
            );
          })}
        </div>

        <div className="mt-4 text-xs text-muted-foreground" role="note" aria-label="Calendar legend">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-primary rounded-full" aria-hidden="true"></div>
              <span>Clickable</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-accent rounded-full" aria-hidden="true"></div>
              <span>Today</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-destructive/60 rounded-full" aria-hidden="true"></div>
              <span>Weekend</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Calendar;
