import { UDFValue } from './classes/udfvalue.js';

/**
 * UDFValues collection class
 */
export class UDFValues {
  constructor() {
    this._udfvalues = [];
  }

  add(params) {
    this._udfvalues.push(new UDFValue(params));
  }

  getTsv() {
    if (this._udfvalues.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'UDFVALUE']);
    tsv.push(['%F', 'udf_type_id', 'fk_id', 'proj_id',
      'udf_date', 'udf_number', 'udf_text', 'udf_code_id']);
    for (const udf of this._udfvalues) {
      tsv.push(udf.getTsv());
    }
    return tsv;
  }

  get length() {
    return this._udfvalues.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const udfs = this._udfvalues;
    return {
      next() {
        if (index < udfs.length) {
          return { value: udfs[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
