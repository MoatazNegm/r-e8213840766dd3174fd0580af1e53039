// EXTRACT of a large file. Only the marked regions are real; edit inside them only, keep the marker lines.
// Everything else of the file exists unchanged around them (do not redefine names used but not shown here).

// ==== BEGIN r00 (stock-record) ====
export interface InventoryItem {
  id: string;
  sku: string;
  description: string;
  category: string;
  quantityInStock: number;
  quantityReserved?: number;
  unit: string;
  lastCost: number;
  location?: string;
  poNumber?: string;
  orderRef?: string;
  logs?: LogEntry[];
  sellingPrice?: number; // R50: price per unit entered with the inventory opening balance
  openingLots?: { id: string; partNumber: string; description: string; cost: number; price: number; quantity: number; unit: string; user: string; date: string; editedBy?: string; editedAt?: string; edits?: number; createdPart?: boolean; supplierId?: string; supplierName?: string }[]; // R50, server-owned
  openingBaseline?: number; // R50: on hand right after the last opening change (server-owned)
  supplierLots?: { supplierId: string | null; supplierName: string; quantity: number; reserved: number }[]; // stock per supplier, read only; absent = no recorded supplier
}
// ==== END r00 ====
