// Figures of the opening balance screen, apart from the screen. The stock logic is in ./lotView (import it as './lotView.ts').

export interface SupplierChoice { id: string; name: string }

/** The suppliers that can be chosen: only entries with an id; one without a name shows its id. */
export function supplierChoices(list: unknown): SupplierChoice[] { throw new Error('not written'); }

/** On hand and reserved of an opening line for the supplier filter; null = the stock record cannot be read. */
export function shownStock(line: any, stock: any[], filter: string): { onHand: number | null; reserved: number | null } { throw new Error('not written'); }

/** Totals of the shown lines. */
export function openingTotals(lines: any[]): { lines: number; quantity: number; cost: number } { throw new Error('not written'); }

/** On hand after an opening quantity is added to it. */
export function onHandAfter(onHand: unknown, quantity: unknown): number { throw new Error('not written'); }
