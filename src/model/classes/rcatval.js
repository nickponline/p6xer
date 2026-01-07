/**
 * RCatVal class represents a resource category value
 */
export class RCatVal {
  static objList = [];

  constructor(params) {
    this.rsrcCatId = params.rsrc_cat_id ? parseInt(params.rsrc_cat_id.trim()) : null;
    this.rsrcCatTypeId = params.rsrc_cat_type_id ? parseInt(params.rsrc_cat_type_id.trim()) : null;
    this.parentRsrcCatId = params.parent_rsrc_cat_id ? parseInt(params.parent_rsrc_cat_id.trim()) : null;
    this.seqNum = params.seq_num ? params.seq_num.trim() : null;
    this.rsrcCatShortName = params.rsrc_cat_short_name ? params.rsrc_cat_short_name.trim() : null;
    this.rsrcCatName = params.rsrc_cat_name ? params.rsrc_cat_name.trim() : null;

    RCatVal.objList.push(this);
  }

  getId() {
    return this.rsrcCatId;
  }

  getTsv() {
    return ['%R', this.rsrcCatId, this.rsrcCatTypeId, this.parentRsrcCatId,
      this.seqNum, this.rsrcCatShortName, this.rsrcCatName];
  }

  static findById(id) {
    const obj = RCatVal.objList.filter(x => x.rsrcCatId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.rsrcCatName;
  }
}
