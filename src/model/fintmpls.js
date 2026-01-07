import { FinTmpl } from './classes/fintmpl.js';

/**
 * FinTmpls collection class
 */
export class FinTmpls {
  constructor() {
    this._fintmpls = [];
  }

  add(params) {
    this._fintmpls.push(new FinTmpl(params));
  }

  getTsv() {
    if (this._fintmpls.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'FINTMPL']);
    tsv.push(['%F', 'fintmpl_id', 'fintmpl_name', 'default_flag']);
    for (const ft of this._fintmpls) {
      tsv.push(ft.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._fintmpls.filter(x => x.fintmplId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._fintmpls.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const fts = this._fintmpls;
    return {
      next() {
        if (index < fts.length) {
          return { value: fts[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
