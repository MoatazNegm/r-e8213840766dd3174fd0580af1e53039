# Task: opening balance screen: figures, supplier list, types

The screen `components/InventoryOpeningBalance.tsx` works. Three things are left. Write the four functions of `utils/openingFigures.ts`
and use them in the screen. Change only these two files and add `test/`. CONTRACT.md is fixed. `types.ts` is ready: leave it.
Stand-ins for code outside this part, do not edit: `utils/lotView.ts`, `services/dataService.ts`, `contexts/LanguageContext.ts`.

1. Type error: `dataService.getSuppliers()` gives entries whose `id` may be missing, the screen's list needs `{id, name}`.
   `supplierChoices(list)` returns only the entries that have an `id`, as `{id, name}` (no name: the id is shown). Anything that is not a
   list gives an empty list. Store its result in the state `suppliers`, so a supplier without an id is offered nowhere.
2. Type of the add call: the screen sends `supplierId` in `addInventoryOpening`. The type outside this part is being widened; it is right
   in the stand-in. Leave the call as it is.
   Do not hide a type error: no `any` casts, no `@ts-ignore`.
3. Decimal quantities: every sum and every remainder is rounded to 3 decimals before it is compared or shown (`round3` of
   `utils/lotView.ts`, never -0).
   - `shownStock(line, stock, filter)`: `{onHand, reserved}` of a line. Without a filter the line's own two figures, rounded. With one, that
     supplier's (`supplierStock`) of the record whose `id` is the line's `inventoryItemId`; both `null` when there is no such record,
     never the whole part's figures. A record that holds nothing of the supplier gives 0 and 0.
   - `openingTotals(lines)`: `{lines, quantity, cost}` of the shown lines; `cost` is the sum of cost x quantity, rounded too.
   - `onHandAfter(onHand, quantity)`: on hand after saving; `quantity` is the text of the form, a text that is no number counts 0.
   - In the screen: the rows and the totals under a search or filter use them; without either the server's totals are shown, their
     quantity rounded. The review text uses `onHandAfter` and rounded figures.
   Cases: 2.2 + 1.1 = 3.3; 0.1 + 0.7 = 0.8; 0.1 + 0.2 shows 0.3.

Everything else on the screen stays as it is: texts, `data-testid`s, the supplier choice, search, filter, the advice to edit a line.

## Success
`test/openingFigures.test.mjs` holds at least 5 scenarios for `utils/openingFigures.ts`, all passing with `node test/openingFigures.test.mjs` (node 24): a supplier without an
id; the decimal cases; filter with and without a stock record; totals; text that is no number. If you have `tsc`, the screen has no
type error against the stand-ins (`tsc -p .`; it needs the React types).
