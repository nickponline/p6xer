/**
 * ProjCat class represents a project category assignment
 */
export class ProjCat {
  static objList = [];

  constructor(params) {
    this.projId = params.proj_id ? parseInt(params.proj_id.trim()) : null;
    this.projCatTypeId = params.proj_cat_type_id ? parseInt(params.proj_cat_type_id.trim()) : null;
    this.projCatvalId = params.proj_catval_id ? parseInt(params.proj_catval_id.trim()) : null;

    ProjCat.objList.push(this);
  }

  getTsv() {
    return ['%R', this.projId, this.projCatTypeId, this.projCatvalId];
  }

  toString() {
    return `Project ${this.projId} -> Category ${this.projCatvalId}`;
  }
}
