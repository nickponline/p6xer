import { Currency } from './classes/currency.js';

/**
 * Currencies collection class
 */
export class Currencies {
  constructor() {
    this._currencies = [];
  }

  add(params) {
    this._currencies.push(new Currency(params));
  }

  getTsv() {
    if (this._currencies.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'CURRTYPE']);
    tsv.push(['%F', 'curr_id', 'decimal_digit_cnt', 'curr_symbol',
      'decimal_symbol', 'digit_group_symbol', 'pos_curr_fmt_type',
      'neg_curr_fmt_type', 'curr_type', 'curr_short_name',
      'group_digit_cnt', 'base_exch_rate']);
    for (const curr of this._currencies) {
      tsv.push(curr.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._currencies.filter(x => x.currId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._currencies.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const currs = this._currencies;
    return {
      next() {
        if (index < currs.length) {
          return { value: currs[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
