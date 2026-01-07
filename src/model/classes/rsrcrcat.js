/**
 * ResourceCat class represents a resource category assignment
 */
export class ResourceCat {
  static objList = [];

  constructor(params) {
    this.rsrcId = params.rsrc_id ? parseInt(params.rsrc_id.trim()) : null;
    this.rsrcCatTypeId = params.rsrc_cat_type_id ? parseInt(params.rsrc_cat_type_id.trim()) : null;
    this.rsrcCatId = params.rsrc_cat_id ? parseInt(params.rsrc_cat_id.trim()) : null;

    ResourceCat.objList.push(this);
  }

  getTsv() {
    return ['%R', this.rsrcId, this.rsrcCatTypeId, this.rsrcCatId];
  }

  toString() {
    return `Resource ${this.rsrcId} -> Category ${this.rsrcCatId}`;
  }
}
