/**
 * Role class represents a resource role
 */
export class Role {
  static objList = [];

  constructor(params) {
    this.roleId = params.role_id ? parseInt(params.role_id.trim()) : null;
    this.parentRoleId = params.parent_role_id ? parseInt(params.parent_role_id.trim()) : null;
    this.seqNum = params.seq_num ? params.seq_num.trim() : null;
    this.roleShortName = params.role_short_name ? params.role_short_name.trim() : null;
    this.roleName = params.role_name ? params.role_name.trim() : null;
    this.respType = params.resp_type ? params.resp_type.trim() : null;
    this.pobsId = params.pobs_id ? params.pobs_id.trim() : null;
    this.defCostQtyLinkFlag = params.def_cost_qty_link_flag ? params.def_cost_qty_link_flag.trim() : null;
    this.costQtyType = params.cost_qty_type ? params.cost_qty_type.trim() : null;
    this.roleDescr = params.role_descr ? params.role_descr.trim() : null;
    this.guid = params.guid ? params.guid.trim() : null;

    Role.objList.push(this);
  }

  getId() {
    return this.roleId;
  }

  getTsv() {
    return ['%R', this.roleId, this.parentRoleId, this.seqNum,
      this.roleShortName, this.roleName, this.respType, this.pobsId,
      this.defCostQtyLinkFlag, this.costQtyType, this.roleDescr, this.guid];
  }

  static findById(id) {
    const obj = Role.objList.filter(x => x.roleId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.roleName;
  }
}
