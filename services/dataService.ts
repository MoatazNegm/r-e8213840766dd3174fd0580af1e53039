// STAND-IN (types only) for code outside this part: use it, do not edit it.
export interface Supplier { id?: string; name: string }
type Line = { partNumber: string; description: string; cost: number | string; price: number | string; quantity: number | string; unit?: string; supplierId: string };
const outside = async (): Promise<any> => { throw new Error('outside this part'); };
export const dataService = {
  getSuppliers: (): Promise<Supplier[]> => outside(),
  getInventory: (): Promise<any[]> => outside(),
  getInventoryOpening: (): Promise<any> => outside(),
  addInventoryOpening: (_line: Line): Promise<any> => outside(),
  updateInventoryOpening: (_id: string, _changes: Partial<Line>): Promise<any> => outside(),
  removeInventoryOpening: (_id: string): Promise<any> => outside(),
};
