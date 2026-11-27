export function calendarCellSize(diameter: number, weeks: number): number {
  return Math.max(3, Math.min(13, (diameter - 30) / Math.max(1, weeks)));
}
