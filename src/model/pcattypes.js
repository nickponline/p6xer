import { PCatType } from './classes/pcattype.js';

/**
 * PCatTypes collection class
 */
export class PCatTypes {
  constructor() {
    this._pcattypes = [];
  }

  add(params) {
    this._pcattypes.push(new PCatType(params));
  }

  getTsv() {
    if (this._pcattypes.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'PCATTYPE']);
    tsv.push(['%F', 'proj_cat_type_id', 'proj_cat_short_len', 'seq_num', 'proj_cat_type']);
    for (const pc of this._pcattypes) {
      tsv.push(pc.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._pcattypes.filter(x => x.projCatTypeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._pcattypes.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const pcs = this._pcattypes;
    return {
      next() {
        if (index < pcs.length) {
          return { value: pcs[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
