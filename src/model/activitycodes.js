import { ActivityCode } from './classes/activitycode.js';

/**
 * ActivityCodes collection class
 */
export class ActivityCodes {
  constructor() {
    this._codes = [];
  }

  add(params) {
    this._codes.push(new ActivityCode(params));
  }

  getTsv() {
    if (this._codes.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'ACTVCODE']);
    tsv.push(['%F', 'actv_code_type_id', 'actv_code_id', 'parent_actv_code_id',
      'seq_num', 'actv_code_name', 'short_name', 'color']);
    for (const code of this._codes) {
      tsv.push(code.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._codes.filter(x => x.actvCodeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._codes.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const codes = this._codes;
    return {
      next() {
        if (index < codes.length) {
          return { value: codes[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
