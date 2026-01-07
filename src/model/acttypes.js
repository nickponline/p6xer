import { ActType } from './classes/acttype.js';

/**
 * ActTypes collection class
 */
export class ActTypes {
  constructor() {
    this._acttypes = [];
  }

  add(params) {
    this._acttypes.push(new ActType(params));
  }

  getTsv() {
    if (this._acttypes.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'ACTVTYPE']);
    tsv.push(['%F', 'actv_code_type_id', 'actv_short_len', 'seq_num',
      'actv_code_type', 'proj_id', 'wbs_id', 'actv_code_type_name',
      'super_flag', 'actv_code_type_scope']);
    for (const at of this._acttypes) {
      tsv.push(at.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._acttypes.filter(x => x.actvCodeTypeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._acttypes.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const ats = this._acttypes;
    return {
      next() {
        if (index < ats.length) {
          return { value: ats[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
