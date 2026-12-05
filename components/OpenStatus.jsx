"use client";

import { useEffect, useState } from "react";

// Minute of the day in Saudi time (Asia/Riyadh, UTC+3, no daylight saving), whatever the visitor's own time zone.
const saudiMinutes = () => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Riyadh",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return get("hour") * 60 + get("minute");
};

const toMin = (s) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

// schedule: "24h" or { all: ["HH:MM-HH:MM", ...] }, the same every day. A window whose close is earlier
// than its open runs past midnight, so it also covers the early hours carried over from the day before.
export const isOpenAt = (schedule, minutes) => {
  if (schedule === "24h") return true;
  return schedule.all.some((w) => {
    const [opens, closes] = w.split("-");
    const start = toMin(opens);
    const end = toMin(closes);
    return start < end ? minutes >= start && minutes < end : minutes >= start || minutes < end;
  });
};

export default function OpenStatus({ schedule, openLabel, closedLabel }) {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const update = () => setOpen(isOpenAt(schedule, saudiMinutes()));
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, [schedule]);

  // Until the browser has worked out the status, reserve the space without showing a guess.
  if (open === null) {
    return <span className="invisible font-bold" aria-hidden="true">{closedLabel}</span>;
  }

  return (
    <span className={`${open ? "text-[#25D366]" : "text-[#FFD700]"} font-bold`}>
      {open ? openLabel : closedLabel}
    </span>
  );
}
