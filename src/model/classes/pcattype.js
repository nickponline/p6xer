/**
 * PCatType class represents a project category type
 */
export class PCatType {
  static objList = [];

  constructor(params) {
    this.projCatTypeId = params.proj_cat_type_id ? parseInt(params.proj_cat_type_id.trim()) : null;
    this.projCatShortLen = params.proj_cat_short_len ? params.proj_cat_short_len.trim() : null;
    this.seqNum = params.seq_num ? params.seq_num.trim() : null;
    this.projCatType = params.proj_cat_type ? params.proj_cat_type.trim() : null;

    PCatType.objList.push(this);
  }

  getId() {
    return this.projCatTypeId;
  }

  getTsv() {
    return ['%R', this.projCatTypeId, this.projCatShortLen, this.seqNum, this.projCatType];
  }

  static findById(id) {
    const obj = PCatType.objList.filter(x => x.projCatTypeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.projCatType;
  }
}
