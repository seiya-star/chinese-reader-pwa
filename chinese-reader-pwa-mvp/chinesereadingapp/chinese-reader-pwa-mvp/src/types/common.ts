export function createId(prefix: string): string { return `${prefix}_${crypto.randomUUID()}`; }
export function nowIso(): string { return new Date().toISOString(); }
export function addDays(date: Date, days: number): Date { const d = new Date(date); d.setDate(d.getDate()+days); return d; }
