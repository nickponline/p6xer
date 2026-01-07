/**
 * ActType class represents an activity code type definition
 */
export class ActType {
  static objList = [];

  constructor(params) {
    this.actvCodeTypeId = params.actv_code_type_id ? parseInt(params.actv_code_type_id.trim()) : null;
    this.actvShortLen = params.actv_short_len ? params.actv_short_len.trim() : null;
    this.seqNum = params.seq_num ? params.seq_num.trim() : null;
    this.actvCodeType = params.actv_code_type ? params.actv_code_type.trim() : null;
    this.projId = params.proj_id ? params.proj_id.trim() : null;
    this.wbsId = params.wbs_id ? params.wbs_id.trim() : null;
    this.actvCodeTypeName = params.actv_code_type_name ? params.actv_code_type_name.trim() : null;
    this.superFlag = params.super_flag ? params.super_flag.trim() : null;
    this.actvCodeTypeScope = params.actv_code_type_scope ? params.actv_code_type_scope.trim() : null;

    ActType.objList.push(this);
  }

  getId() {
    return this.actvCodeTypeId;
  }

  getTsv() {
    return ['%R', this.actvCodeTypeId, this.actvShortLen, this.seqNum,
      this.actvCodeType, this.projId, this.wbsId, this.actvCodeTypeName,
      this.superFlag, this.actvCodeTypeScope];
  }

  static findById(id) {
    const obj = ActType.objList.filter(x => x.actvCodeTypeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.actvCodeTypeName;
  }
}
