import { ResourceCurve } from './classes/rsrccurv.js';

/**
 * ResourceCurves collection class
 */
export class ResourceCurves {
  constructor() {
    this._rsrccurves = [];
  }

  add(params) {
    this._rsrccurves.push(new ResourceCurve(params));
  }

  getTsv() {
    if (this._rsrccurves.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'RSRCCURVDATA']);
    tsv.push(['%F', 'curv_id', 'curv_name', 'default_flag', 'pct_usage_arr']);
    for (const rc of this._rsrccurves) {
      tsv.push(rc.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._rsrccurves.filter(x => x.curvId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._rsrccurves.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const rcs = this._rsrccurves;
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
