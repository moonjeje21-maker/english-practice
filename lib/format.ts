const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** "2026-12-27" → "2026년 12월 27일" */
export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate));
}
