/**
 * NonWork class represents a non-work period type
 */
export class NonWork {
  static objList = [];

  constructor(params) {
    this.nonworkTypeId = params.nonwork_type_id ? parseInt(params.nonwork_type_id.trim()) : null;
    this.seqNum = params.seq_num ? params.seq_num.trim() : null;
    this.nonworkCode = params.nonwork_code ? params.nonwork_code.trim() : null;
    this.nonworkType = params.nonwork_type ? params.nonwork_type.trim() : null;

    NonWork.objList.push(this);
  }

  getId() {
    return this.nonworkTypeId;
  }

  getTsv() {
    return ['%R', this.nonworkTypeId, this.seqNum, this.nonworkCode, this.nonworkType];
  }

  static findById(id) {
    const obj = NonWork.objList.filter(x => x.nonworkTypeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return `${this.nonworkCode}: ${this.nonworkType}`;
  }
}
