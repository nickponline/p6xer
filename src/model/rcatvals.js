import { RCatVal } from './classes/rcatval.js';

/**
 * RCatVals collection class
 */
export class RCatVals {
  constructor() {
    this._rcatvals = [];
  }

  add(params) {
    this._rcatvals.push(new RCatVal(params));
  }

  getTsv() {
    if (this._rcatvals.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'RCATVAL']);
    tsv.push(['%F', 'rsrc_cat_id', 'rsrc_cat_type_id', 'parent_rsrc_cat_id',
      'seq_num', 'rsrc_cat_short_name', 'rsrc_cat_name']);
    for (const rv of this._rcatvals) {
      tsv.push(rv.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._rcatvals.filter(x => x.rsrcCatId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._rcatvals.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const rvs = this._rcatvals;
    return {
      next() {
        if (index < rvs.length) {
          return { value: rvs[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
