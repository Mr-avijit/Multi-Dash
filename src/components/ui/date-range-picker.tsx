"use client";

import * as React from "react";
import { 
  endOfMonth, 
  endOfYear, 
  startOfMonth, 
  startOfYear, 
  subDays, 
  subMonths, 
  subYears,
  format,
  isSameDay
} from "date-fns";
import { Calendar as CalendarIcon, ChevronDown, Check } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { motion, AnimatePresence } from "motion/react";

interface DateRangePickerProps {
  className?: string;
  onApply?: (range: DateRange | undefined) => void;
  mode?: "default" | "year-only";
}

export function DateRangePicker({ className, onApply, mode = "default" }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const today = new Date();
  
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: subDays(today, 7),
    to: today,
  });
  const [month, setMonth] = React.useState(today);

  const presets = [
    {
      label: "Today",
      range: { from: today, to: today },
    },
    {
      label: "Yesterday",
      range: { from: subDays(today, 1), to: subDays(today, 1) },
    },
    {
      label: "Last 7 days",
      range: { from: subDays(today, 6), to: today },
    },
    {
      label: "Last 30 days",
      range: { from: subDays(today, 29), to: today },
    },
    {
      label: "Month to date",
      range: { from: startOfMonth(today), to: today },
    },
    {
      label: "Last month",
      range: { from: startOfMonth(subMonths(today, 1)), to: endOfMonth(subMonths(today, 1)) },
    },
    {
      label: "Year to date",
      range: { from: startOfYear(today), to: today },
    },
    {
      label: "Last year",
      range: { from: startOfYear(subYears(today, 1)), to: endOfYear(subYears(today, 1)) },
    },
  ];

  const yearPresets = Array.from({ length: 5 }, (_, i) => {
    const year = today.getFullYear() - i;
    const start = new Date(year, 0, 1);
    const end = new Date(year, 11, 31);
    return {
      label: `${year}`,
      range: { from: start, to: end },
    };
  });

  const activePresets = mode === "year-only" ? yearPresets : presets;

  const handleApply = () => {
    onApply?.(date);
    setIsOpen(false);
  };

  return (
    <div className={cn("relative", className)}>
      <Button
        variant="outline"
        size="sm"
        className={cn(
          "justify-start text-left font-normal border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-xl h-9 px-3 gap-2",
          !date && "text-muted-foreground"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <CalendarIcon className="h-4 w-4 text-slate-500" />
        {date?.from ? (
          date.to ? (
            <>
              {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
            </>
          ) : (
            format(date.from, "LLL dd, y")
          )
        ) : (
          <span>Pick a date</span>
        )}
        <ChevronDown className={cn("h-4 w-4 text-slate-400 transition-transform", isOpen && "rotate-180")} />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)} 
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 z-50 bg-white dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="border-b sm:border-b-0 sm:border-r border-slate-100 dark:border-neutral-800 p-2 min-w-[160px]">
                  <div className="flex flex-col gap-1">
                    {activePresets.map((preset) => {
                      const isActive = date?.from && date?.to && 
                        isSameDay(date.from, preset.range.from) && 
                        isSameDay(date.to, preset.range.to);
                      
                      return (
                        <Button
                          key={preset.label}
                          variant="ghost"
                          size="sm"
                          className={cn(
                            "justify-start font-medium text-xs rounded-lg px-3 py-2 h-auto",
                            isActive ? "bg-slate-100 dark:bg-neutral-800 text-blue-600 dark:text-blue-400" : "text-slate-600 dark:text-slate-400"
                          )}
                          onClick={() => {
                            setDate(preset.range);
                            setMonth(preset.range.to || today);
                          }}
                        >
                          {preset.label}
                          {isActive && <Check className="ml-auto h-3 w-3" />}
                        </Button>
                      );
                    })}
                  </div>
                </div>
                <div className="p-2">
                  <Calendar
                    mode="range"
                    selected={date}
                    onSelect={setDate}
                    month={month}
                    onMonthChange={setMonth}
                    initialFocus
                    className="p-0"
                    disabled={mode === "year-only" ? undefined : { after: today }}
                  />
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-neutral-800 flex items-center justify-between gap-4">
                    <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                      {date?.from && format(date.from, "MMM dd")} 
                      {date?.to && ` - ${format(date.to, "MMM dd")}`}
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-xs h-8 rounded-lg"
                        onClick={() => setIsOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button 
                        size="sm" 
                        className="text-xs h-8 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4"
                        onClick={handleApply}
                      >
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
