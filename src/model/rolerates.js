import { RoleRate } from './classes/rolerate.js';

/**
 * RoleRates collection class
 */
export class RoleRates {
  constructor() {
    this._rolerates = [];
  }

  add(params) {
    this._rolerates.push(new RoleRate(params));
  }

  getTsv() {
    if (this._rolerates.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'ROLERATE']);
    tsv.push(['%F', 'role_rate_id', 'role_id', 'cost_per_qty',
      'cost_per_qty2', 'cost_per_qty3', 'cost_per_qty4', 'cost_per_qty5',
      'start_date', 'max_qty_per_hr']);
    for (const rr of this._rolerates) {
      tsv.push(rr.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._rolerates.filter(x => x.roleRateId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._rolerates.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const rrs = this._rolerates;
    return {
      next() {
        if (index < rrs.length) {
          return { value: rrs[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
