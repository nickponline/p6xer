import { ResourceRate } from './classes/rsrcrate.js';

/**
 * ResourceRates collection class
 */
export class ResourceRates {
  constructor() {
    this._rsrcrates = [];
  }

  add(params) {
    this._rsrcrates.push(new ResourceRate(params));
  }

  getTsv() {
    if (this._rsrcrates.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'RSRCRATE']);
    tsv.push(['%F', 'rsrc_rate_id', 'rsrc_id', 'max_qty_per_hr',
      'cost_per_qty', 'cost_per_qty2', 'cost_per_qty3', 'cost_per_qty4',
      'cost_per_qty5', 'start_date', 'shift_period_id']);
    for (const rr of this._rsrcrates) {
      tsv.push(rr.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._rsrcrates.filter(x => x.rsrcRateId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._rsrcrates.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const rrs = this._rsrcrates;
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
