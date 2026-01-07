import { RCatType } from './classes/rcattype.js';

/**
 * RCatTypes collection class
 */
export class RCatTypes {
  constructor() {
    this._rcattypes = [];
  }

  add(params) {
    this._rcattypes.push(new RCatType(params));
  }

  getTsv() {
    if (this._rcattypes.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'RCATTYPE']);
    tsv.push(['%F', 'rsrc_cat_type_id', 'rsrc_cat_short_len', 'seq_num', 'rsrc_cat_type']);
    for (const rc of this._rcattypes) {
      tsv.push(rc.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._rcattypes.filter(x => x.rsrcCatTypeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._rcattypes.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const rcs = this._rcattypes;
    return {
      next() {
        if (index < rcs.length) {
          return { value: rcs[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
