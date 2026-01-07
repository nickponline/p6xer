/**
 * ActivityCode class represents an activity code type
 */
export class ActivityCode {
  static objList = [];

  constructor(params) {
    this.actvCodeTypeId = params.actv_code_type_id ? parseInt(params.actv_code_type_id.trim()) : null;
    this.actvCodeId = params.actv_code_id ? parseInt(params.actv_code_id.trim()) : null;
    this.parentActvCodeId = params.parent_actv_code_id ? parseInt(params.parent_actv_code_id.trim()) : null;
    this.seqNum = params.seq_num ? params.seq_num.trim() : null;
    this.actvCodeName = params.actv_code_name ? params.actv_code_name.trim() : null;
    this.shortName = params.short_name ? params.short_name.trim() : null;
    this.color = params.color ? params.color.trim() : null;

    ActivityCode.objList.push(this);
  }

  getId() {
    return this.actvCodeId;
  }

  getTsv() {
    return ['%R', this.actvCodeTypeId, this.actvCodeId, this.parentActvCodeId,
      this.seqNum, this.actvCodeName, this.shortName, this.color];
  }

  static findById(id) {
    const obj = ActivityCode.objList.filter(x => x.actvCodeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.actvCodeName;
  }
}
