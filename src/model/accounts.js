import { Account } from './classes/account.js';

/**
 * Accounts collection class
 */
export class Accounts {
  constructor() {
    this._accounts = [];
  }

  add(params) {
    this._accounts.push(new Account(params));
  }

  getTsv() {
    if (this._accounts.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'ACCOUNT']);
    tsv.push(['%F', 'acct_id', 'parent_acct_id', 'acct_seq_num',
      'acct_name', 'acct_short_name', 'acct_descr']);
    for (const acct of this._accounts) {
      tsv.push(acct.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._accounts.filter(x => x.acctId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._accounts.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const accts = this._accounts;
    return {
      next() {
        if (index < accts.length) {
          return { value: accts[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
