/**
 * Account class represents a cost account
 */
export class Account {
  static objList = [];

  constructor(params) {
    this.acctId = params.acct_id ? parseInt(params.acct_id.trim()) : null;
    this.parentAcctId = params.parent_acct_id ? parseInt(params.parent_acct_id.trim()) : null;
    this.acctSeqNum = params.acct_seq_num ? params.acct_seq_num.trim() : null;
    this.acctName = params.acct_name ? params.acct_name.trim() : null;
    this.acctShortName = params.acct_short_name ? params.acct_short_name.trim() : null;
    this.acctDescr = params.acct_descr ? params.acct_descr.trim() : null;

    Account.objList.push(this);
  }

  getId() {
    return this.acctId;
  }

  getTsv() {
    return ['%R', this.acctId, this.parentAcctId, this.acctSeqNum,
      this.acctName, this.acctShortName, this.acctDescr];
  }

  static findById(id) {
    const obj = Account.objList.filter(x => x.acctId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.acctName;
  }
}
