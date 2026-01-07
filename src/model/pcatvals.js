import { PCatVal } from './classes/pcatval.js';

/**
 * PCatVals collection class
 */
export class PCatVals {
  constructor() {
    this._pcatvals = [];
  }

  add(params) {
    this._pcatvals.push(new PCatVal(params));
  }

  getTsv() {
    if (this._pcatvals.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'PCATVAL']);
    tsv.push(['%F', 'proj_catval_id', 'proj_cat_type_id', 'parent_proj_catval_id',
      'seq_num', 'proj_catval_short_name', 'proj_catval_name']);
    for (const pv of this._pcatvals) {
      tsv.push(pv.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._pcatvals.filter(x => x.projCatvalId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._pcatvals.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const pvs = this._pcatvals;
    return {
      next() {
        if (index < pvs.length) {
          return { value: pvs[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
