"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const TimeZoneContext = createContext<string | undefined>(undefined);
const subscribe = () => () => {};

/** `timeZone` is the one picked in Settings; leave it out to follow the viewer's device. */
export function TimeZoneProvider({
  timeZone,
  children,
}: {
  timeZone?: string;
  children: React.ReactNode;
}) {
  return <TimeZoneContext value={timeZone}>{children}</TimeZoneContext>;
}

/** False on the server and during hydration, while the device's time zone isn't known yet. */
function useTimeZoneKnown() {
  const picked = useContext(TimeZoneContext);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return Boolean(picked) || hydrated;
}

/**
 * Time zone for every date shown or entered; undefined means the device's own.
 * UTC until that's known, so the server and browser render the same text.
 */
export function useTimeZone(): string | undefined {
  const picked = useContext(TimeZoneContext);
  return useTimeZoneKnown() ? picked : "UTC";
}

/** Keeps date text hidden, but its space reserved, until it's in the right time zone. */
export function LocalTime({ children }: { children: React.ReactNode }) {
  return <span className={useTimeZoneKnown() ? undefined : "invisible"}>{children}</span>;
}
