const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\r?\n/g, "\\n");

export function calendar(events: { id: string; date: string; title: string }[], stamp = new Date()) {
  const dt = stamp.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//RenewAlert//EN",
    ...events.flatMap((e) => ["BEGIN:VEVENT", `UID:${e.id}@renewalert`, `DTSTAMP:${dt}`, `DTSTART;VALUE=DATE:${e.date.replaceAll("-", "")}`,
      `SUMMARY:${esc(e.title)}`, "BEGIN:VALARM", "TRIGGER:-P7D", "ACTION:DISPLAY", `DESCRIPTION:${esc(e.title)}`, "END:VALARM", "END:VEVENT"]),
    "END:VCALENDAR", ""].join("\r\n");
}
