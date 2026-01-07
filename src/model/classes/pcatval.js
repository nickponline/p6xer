/**
 * PCatVal class represents a project category value
 */
export class PCatVal {
  static objList = [];

  constructor(params) {
    this.projCatvalId = params.proj_catval_id ? parseInt(params.proj_catval_id.trim()) : null;
    this.projCatTypeId = params.proj_cat_type_id ? parseInt(params.proj_cat_type_id.trim()) : null;
    this.parentProjCatvalId = params.parent_proj_catval_id ? parseInt(params.parent_proj_catval_id.trim()) : null;
    this.seqNum = params.seq_num ? params.seq_num.trim() : null;
    this.projCatvalShortName = params.proj_catval_short_name ? params.proj_catval_short_name.trim() : null;
    this.projCatvalName = params.proj_catval_name ? params.proj_catval_name.trim() : null;

    PCatVal.objList.push(this);
  }

  getId() {
    return this.projCatvalId;
  }

  getTsv() {
    return ['%R', this.projCatvalId, this.projCatTypeId, this.parentProjCatvalId,
      this.seqNum, this.projCatvalShortName, this.projCatvalName];
  }

  static findById(id) {
    const obj = PCatVal.objList.filter(x => x.projCatvalId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.projCatvalName;
  }
}
