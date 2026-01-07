import { NonWork } from './classes/nonwork.js';

/**
 * NonWorks collection class
 */
export class NonWorks {
  constructor() {
    this._nonworks = [];
  }

  add(params) {
    this._nonworks.push(new NonWork(params));
  }

  getTsv() {
    if (this._nonworks.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'NONWORK']);
    tsv.push(['%F', 'nonwork_type_id', 'seq_num', 'nonwork_code', 'nonwork_type']);
    for (const nw of this._nonworks) {
      tsv.push(nw.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._nonworks.filter(x => x.nonworkTypeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._nonworks.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const nws = this._nonworks;
    return {
      next() {
        if (index < nws.length) {
          return { value: nws[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
