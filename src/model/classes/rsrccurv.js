/**
 * ResourceCurve class represents a resource distribution curve
 */
export class ResourceCurve {
  static objList = [];

  constructor(params) {
    this.curvId = params.curv_id ? parseInt(params.curv_id.trim()) : null;
    this.curvName = params.curv_name ? params.curv_name.trim() : null;
    this.defaultFlag = params.default_flag ? params.default_flag.trim() : null;
    this.pctUsageArr = params.pct_usage_arr ? params.pct_usage_arr.trim() : null;

    ResourceCurve.objList.push(this);
  }

  getId() {
    return this.curvId;
  }

  getTsv() {
    return ['%R', this.curvId, this.curvName, this.defaultFlag, this.pctUsageArr];
  }

  static findById(id) {
    const obj = ResourceCurve.objList.filter(x => x.curvId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.curvName;
  }
}
