"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Weekday and minutes since midnight, in the shop's own time zone. */
function shopClock(now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: siteConfig.contact.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function hoursFor(day: number) {
  return siteConfig.contact.schedule.find((slot) => (slot.days as readonly number[]).includes(day));
}

function status(now: Date) {
  const { day, minutes } = shopClock(now);
  const today = hoursFor(day);

  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    const closingSoon = toMinutes(today.close) - minutes <= 60;
    return { open: true, text: closingSoon ? `Open now — closes soon, at ${today.close}` : `Open now — until ${today.close}` };
  }
  if (today && minutes < toMinutes(today.open)) {
    return { open: false, text: `Closed — opens today at ${today.open}` };
  }
  for (let ahead = 1; ahead <= 7; ahead++) {
    const next = (day + ahead) % 7;
    const slot = hoursFor(next);
    if (slot) {
      const when = ahead === 1 ? "tomorrow" : DAY_NAMES[next];
      return { open: false, text: `Closed — opens ${when} at ${slot.open}` };
    }
  }
  return null;
}

/**
 * A live "Open now / Closed" line. Telling someone the door is open right now
 * is often what turns "maybe later" into a visit or a call. Rendered only in
 * the browser — the server cannot know the visitor's current time — and
 * refreshed every minute.
 */
export function OpenStatus({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const [state, setState] = React.useState<ReturnType<typeof status>>(null);

  React.useEffect(() => {
    const tick = () => setState(status(new Date()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (!state) return null;

  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium",
        tone === "dark" ? "bg-white/10 text-white" : "bg-secondary text-foreground",
        className,
      )}
    >
      <span className="relative flex h-2 w-2" aria-hidden>
        {state.open ? (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        ) : null}
        <span
          className={cn("relative inline-flex h-2 w-2 rounded-full", state.open ? "bg-emerald-400" : "bg-gold-400")}
        />
      </span>
      {state.text}
    </p>
  );
}
