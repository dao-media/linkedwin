"use client";

import { LocalTime, useTimeZone } from "@/components/TimeZoneProvider";
import { formatCalendarDateChip } from "@/lib/calendar-format";
import { inZone } from "@/lib/time-zone";

export function LocalDateChip({ iso }: { iso: string }) {
  return <LocalTime>{formatCalendarDateChip(inZone(iso, useTimeZone()))}</LocalTime>;
}
