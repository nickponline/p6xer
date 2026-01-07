/**
 * FinTmpl class represents a financial template
 */
export class FinTmpl {
  static objList = [];

  constructor(params) {
    this.fintmplId = params.fintmpl_id ? parseInt(params.fintmpl_id.trim()) : null;
    this.fintmplName = params.fintmpl_name ? params.fintmpl_name.trim() : null;
    this.defaultFlag = params.default_flag ? params.default_flag.trim() : null;

    FinTmpl.objList.push(this);
  }

  getId() {
    return this.fintmplId;
  }

  getTsv() {
    return ['%R', this.fintmplId, this.fintmplName, this.defaultFlag];
  }

  static findById(id) {
    const obj = FinTmpl.objList.filter(x => x.fintmplId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.fintmplName;
  }
}
