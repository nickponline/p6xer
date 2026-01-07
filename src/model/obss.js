import { OBS } from './classes/obs.js';

/**
 * OBSs collection class
 */
export class OBSs {
  constructor() {
    this._obss = [];
  }

  add(params) {
    this._obss.push(new OBS(params));
  }

  getTsv() {
    if (this._obss.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'OBS']);
    tsv.push(['%F', 'obs_id', 'parent_obs_id', 'guid',
      'seq_num', 'obs_name', 'obs_descr']);
    for (const obs of this._obss) {
      tsv.push(obs.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._obss.filter(x => x.obsId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._obss.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const obss = this._obss;
    return {
      next() {
        if (index < obss.length) {
          return { value: obss[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
