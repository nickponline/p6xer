import { ResourceCat } from './classes/rsrcrcat.js';

/**
 * ResourceCategories collection class
 */
export class ResourceCategories {
  constructor() {
    this._rsrccats = [];
  }

  add(params) {
    this._rsrccats.push(new ResourceCat(params));
  }

  getTsv() {
    if (this._rsrccats.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'RSRCRCAT']);
    tsv.push(['%F', 'rsrc_id', 'rsrc_cat_type_id', 'rsrc_cat_id']);
    for (const rc of this._rsrccats) {
      tsv.push(rc.getTsv());
    }
    return tsv;
  }

  get length() {
    return this._rsrccats.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const rcs = this._rsrccats;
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
