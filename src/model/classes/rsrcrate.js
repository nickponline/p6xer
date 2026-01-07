/**
 * ResourceRate class represents rate information for a resource
 */
export class ResourceRate {
  static objList = [];

  constructor(params) {
    this.rsrcRateId = params.rsrc_rate_id ? parseInt(params.rsrc_rate_id.trim()) : null;
    this.rsrcId = params.rsrc_id ? parseInt(params.rsrc_id.trim()) : null;
    this.maxQtyPerHr = params.max_qty_per_hr ? params.max_qty_per_hr.trim() : null;
    this.costPerQty = params.cost_per_qty ? params.cost_per_qty.trim() : null;
    this.costPerQty2 = params.cost_per_qty2 ? params.cost_per_qty2.trim() : null;
    this.costPerQty3 = params.cost_per_qty3 ? params.cost_per_qty3.trim() : null;
    this.costPerQty4 = params.cost_per_qty4 ? params.cost_per_qty4.trim() : null;
    this.costPerQty5 = params.cost_per_qty5 ? params.cost_per_qty5.trim() : null;
    this.startDate = params.start_date ? params.start_date.trim() : null;
    this.shiftPeriodId = params.shift_period_id ? params.shift_period_id.trim() : null;

    ResourceRate.objList.push(this);
  }

  getId() {
    return this.rsrcRateId;
  }

  getTsv() {
    return ['%R', this.rsrcRateId, this.rsrcId, this.maxQtyPerHr,
      this.costPerQty, this.costPerQty2, this.costPerQty3, this.costPerQty4,
      this.costPerQty5, this.startDate, this.shiftPeriodId];
  }

  static findById(id) {
    const obj = ResourceRate.objList.filter(x => x.rsrcRateId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return `ResourceRate ${this.rsrcRateId} for resource ${this.rsrcId}`;
  }
}
