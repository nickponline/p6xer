/**
 * RoleRate class represents rate information for a role
 */
export class RoleRate {
  static objList = [];

  constructor(params) {
    this.roleRateId = params.role_rate_id ? parseInt(params.role_rate_id.trim()) : null;
    this.roleId = params.role_id ? parseInt(params.role_id.trim()) : null;
    this.costPerQty = params.cost_per_qty ? params.cost_per_qty.trim() : null;
    this.costPerQty2 = params.cost_per_qty2 ? params.cost_per_qty2.trim() : null;
    this.costPerQty3 = params.cost_per_qty3 ? params.cost_per_qty3.trim() : null;
    this.costPerQty4 = params.cost_per_qty4 ? params.cost_per_qty4.trim() : null;
    this.costPerQty5 = params.cost_per_qty5 ? params.cost_per_qty5.trim() : null;
    this.startDate = params.start_date ? params.start_date.trim() : null;
    this.maxQtyPerHr = params.max_qty_per_hr ? params.max_qty_per_hr.trim() : null;

    RoleRate.objList.push(this);
  }

  getId() {
    return this.roleRateId;
  }

  getTsv() {
    return ['%R', this.roleRateId, this.roleId, this.costPerQty,
      this.costPerQty2, this.costPerQty3, this.costPerQty4, this.costPerQty5,
      this.startDate, this.maxQtyPerHr];
  }

  static findById(id) {
    const obj = RoleRate.objList.filter(x => x.roleRateId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return `RoleRate ${this.roleRateId} for role ${this.roleId}`;
  }
}
