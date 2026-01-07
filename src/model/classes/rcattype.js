/**
 * RCatType class represents a resource category type
 */
export class RCatType {
  static objList = [];

  constructor(params) {
    this.rsrcCatTypeId = params.rsrc_cat_type_id ? parseInt(params.rsrc_cat_type_id.trim()) : null;
    this.rsrcCatShortLen = params.rsrc_cat_short_len ? params.rsrc_cat_short_len.trim() : null;
    this.seqNum = params.seq_num ? params.seq_num.trim() : null;
    this.rsrcCatType = params.rsrc_cat_type ? params.rsrc_cat_type.trim() : null;

    RCatType.objList.push(this);
  }

  getId() {
    return this.rsrcCatTypeId;
  }

  getTsv() {
    return ['%R', this.rsrcCatTypeId, this.rsrcCatShortLen, this.seqNum, this.rsrcCatType];
  }

  static findById(id) {
    const obj = RCatType.objList.filter(x => x.rsrcCatTypeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.rsrcCatType;
  }
}
