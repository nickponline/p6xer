import { ProjCat } from './classes/projcat.js';

/**
 * ProjCats collection class
 */
export class ProjCats {
  constructor() {
    this._projcats = [];
  }

  add(params) {
    this._projcats.push(new ProjCat(params));
  }

  getTsv() {
    if (this._projcats.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'PROJPCAT']);
    tsv.push(['%F', 'proj_id', 'proj_cat_type_id', 'proj_catval_id']);
    for (const pc of this._projcats) {
      tsv.push(pc.getTsv());
    }
    return tsv;
  }

  get length() {
    return this._projcats.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const pcs = this._projcats;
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
