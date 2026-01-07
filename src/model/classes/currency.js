/**
 * Currency class represents a currency type
 */
export class Currency {
  static objList = [];

  constructor(params) {
    this.currId = params.curr_id ? parseInt(params.curr_id.trim()) : null;
    this.decimalDigitCnt = params.decimal_digit_cnt ? params.decimal_digit_cnt.trim() : null;
    this.currSymbol = params.curr_symbol ? params.curr_symbol.trim() : null;
    this.decimalSymbol = params.decimal_symbol ? params.decimal_symbol.trim() : null;
    this.digitGroupSymbol = params.digit_group_symbol ? params.digit_group_symbol.trim() : null;
    this.posCurrFmtType = params.pos_curr_fmt_type ? params.pos_curr_fmt_type.trim() : null;
    this.negCurrFmtType = params.neg_curr_fmt_type ? params.neg_curr_fmt_type.trim() : null;
    this.currType = params.curr_type ? params.curr_type.trim() : null;
    this.currShortName = params.curr_short_name ? params.curr_short_name.trim() : null;
    this.groupDigitCnt = params.group_digit_cnt ? params.group_digit_cnt.trim() : null;
    this.baseExchRate = params.base_exch_rate ? params.base_exch_rate.trim() : null;

    Currency.objList.push(this);
  }

  getId() {
    return this.currId;
  }

  getTsv() {
    return ['%R', this.currId, this.decimalDigitCnt, this.currSymbol,
      this.decimalSymbol, this.digitGroupSymbol, this.posCurrFmtType,
      this.negCurrFmtType, this.currType, this.currShortName,
      this.groupDigitCnt, this.baseExchRate];
  }

  static findById(id) {
    const obj = Currency.objList.filter(x => x.currId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return `${this.currShortName} (${this.currSymbol})`;
  }
}
