import { UDFType } from './classes/udftype.js';

/**
 * UDFTypes collection class
 */
export class UDFTypes {
  constructor() {
    this._udftypes = [];
  }

  add(params) {
    this._udftypes.push(new UDFType(params));
  }

  getTsv() {
    if (this._udftypes.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'UDFTYPE']);
    tsv.push(['%F', 'udf_type_id', 'table_name', 'udf_type_name',
      'udf_type_label', 'logical_data_type', 'super_flag',
      'indicator_expression', 'summary_indicator_expression']);
    for (const udf of this._udftypes) {
      tsv.push(udf.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._udftypes.filter(x => x.udfTypeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._udftypes.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const udfs = this._udftypes;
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
