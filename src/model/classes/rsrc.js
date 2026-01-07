/**
 * Resource class represents a labor or material resource
 */
export class Resource {
  static objList = [];

  constructor(params) {
    this.rsrcId = params.rsrc_id ? parseInt(params.rsrc_id.trim()) : null;
    this.parentRsrcId = params.parent_rsrc_id ? parseInt(params.parent_rsrc_id.trim()) : null;
    this.clndrId = params.clndr_id ? parseInt(params.clndr_id.trim()) : null;
    this.roleId = params.role_id ? parseInt(params.role_id.trim()) : null;
    this.shiftId = params.shift_id ? params.shift_id.trim() : null;
    this.userId = params.user_id ? params.user_id.trim() : null;
    this.pobsId = params.pobs_id ? params.pobs_id.trim() : null;
    this.guid = params.guid ? params.guid.trim() : null;
    this.rsrcSeqNum = params.rsrc_seq_num ? params.rsrc_seq_num.trim() : null;
    this.emailAddr = params.email_addr ? params.email_addr.trim() : null;
    this.employeeCode = params.employee_code ? params.employee_code.trim() : null;
    this.officePhone = params.office_phone ? params.office_phone.trim() : null;
    this.otherPhone = params.other_phone ? params.other_phone.trim() : null;
    this.rsrcName = params.rsrc_name ? params.rsrc_name.trim() : null;
    this.rsrcShortName = params.rsrc_short_name ? params.rsrc_short_name.trim() : null;
    this.rsrcTitleName = params.rsrc_title_name ? params.rsrc_title_name.trim() : null;
    this.defQtyPerHr = params.def_qty_per_hr ? params.def_qty_per_hr.trim() : null;
    this.costQtyType = params.cost_qty_type ? params.cost_qty_type.trim() : null;
    this.otFactor = params.ot_factor ? params.ot_factor.trim() : null;
    this.activeFlag = params.active_flag ? params.active_flag.trim() : null;
    this.autoComputeActFlag = params.auto_compute_act_flag ? params.auto_compute_act_flag.trim() : null;
    this.defCostQtyLinkFlag = params.def_cost_qty_link_flag ? params.def_cost_qty_link_flag.trim() : null;
    this.otFlag = params.ot_flag ? params.ot_flag.trim() : null;
    this.currId = params.curr_id ? parseInt(params.curr_id.trim()) : null;
    this.unitId = params.unit_id ? parseInt(params.unit_id.trim()) : null;
    this.rsrcType = params.rsrc_type ? params.rsrc_type.trim() : null;
    this.locationId = params.location_id ? parseInt(params.location_id.trim()) : null;
    this.rsrcNotes = params.rsrc_notes ? params.rsrc_notes.trim() : null;
    this.loadTasksFlag = params.load_tasks_flag ? params.load_tasks_flag.trim() : null;
    this.levelFlag = params.level_flag ? params.level_flag.trim() : null;
    this.lastChecksum = params.level_flag ? params.level_flag.trim() : null;

    Resource.objList.push(this);
  }

  getId() {
    return this.rsrcId;
  }

  getTsv() {
    return ['%R', this.rsrcId, this.parentRsrcId, this.clndrId,
      this.roleId, this.shiftId, this.userId, this.pobsId,
      this.guid, this.rsrcSeqNum, this.emailAddr, this.employeeCode,
      this.officePhone, this.otherPhone, this.rsrcName, this.rsrcShortName,
      this.rsrcTitleName, this.defQtyPerHr, this.costQtyType, this.otFactor,
      this.activeFlag, this.autoComputeActFlag, this.defCostQtyLinkFlag,
      this.otFlag, this.currId, this.unitId, this.rsrcType, this.locationId, this.rsrcNotes,
      this.loadTasksFlag, this.levelFlag, this.lastChecksum];
  }

  static findById(id) {
    const obj = Resource.objList.filter(x => x.rsrcId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get parent() {
    return this.parentRsrcId;
  }

  toString() {
    return this.rsrcName;
  }

  toJson() {
    return JSON.stringify(this);
  }
}
