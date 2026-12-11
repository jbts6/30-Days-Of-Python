/** 将当前有效的补给试配投影到货架，不更改学习存档。 */
import type { Check, SupplyState } from '../shared/contracts.js';
export function supplyDisplay(id: string, state: SupplyState, check: Check | undefined, completed: string[], ruleSatisfied: boolean) {
  const stock = { ...state.stock };
  const inputs = check?.inputs;
  const recorded = inputs?.stock;
  const current = recorded !== null && typeof recorded === 'object' && !Array.isArray(recorded) && inputs?.requested_item === state.requested_item
    && Object.keys(stock).every(good => recorded[good] === stock[good]);
  const verified = !!check?.passed && ruleSatisfied && current;
  const packed = id === 'packing' && verified && inputs.quantity === state.quantity
    && /^\d{1,2}$/.test(check.actual)
    && Number(check.actual) === stock[state.requested_item] - state.quantity;
  if (packed) stock[state.requested_item] = Number(check.actual);
  return {
    stock, packed,
    organized: completed.includes('stockroom') || (id === 'stockroom' && verified),
  };
}
