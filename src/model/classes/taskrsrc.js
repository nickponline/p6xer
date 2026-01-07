/**
 * TaskRsrc class represents a resource assignment to an activity
 */
export class TaskRsrc {
  constructor(params, data = null) {
    this.taskrsrcId = params.taskrsrc_id ? parseInt(params.taskrsrc_id.trim()) : null;
    this.taskId = params.task_id ? parseInt(params.task_id.trim()) : null;
    this.projId = params.proj_id ? params.proj_id.trim() : null;
    this.costQtyLinkFlag = params.cost_qty_link_flag ? params.cost_qty_link_flag.trim() : null;
    this.roleId = params.role_id ? params.role_id.trim() : null;
    this.acctId = params.acct_id ? params.acct_id.trim() : null;
    this.rsrcId = params.rsrc_id ? parseInt(params.rsrc_id.trim()) : null;
    this.pobsId = params.pobs_id ? params.pobs_id.trim() : null;
    this.skillLevel = params.skill_level ? params.skill_level.trim() : null;
    this.remainQty = params.remain_qty ? parseFloat(params.remain_qty.trim()) : null;
    this.targetQty = params.target_qty ? parseFloat(params.target_qty.trim()) : null;
    this.remainQtyPerHr = params.remain_qty_per_hr ? parseFloat(params.remain_qty_per_hr.trim()) : null;
    this.targetLagDrtnHrCnt = params.target_lag_drtn_hr_cnt ? parseFloat(params.target_lag_drtn_hr_cnt.trim()) : null;
    this.targetQtyPerHr = params.target_qty_per_hr ? params.target_qty_per_hr.trim() : null;
    this.actOtQty = params.act_ot_qty ? params.act_ot_qty.trim() : null;
    this.actRegQty = params.act_reg_qty ? params.act_reg_qty.trim() : null;
    this.relagDrtnHrCnt = params.relag_drtn_hr_cnt ? params.relag_drtn_hr_cnt.trim() : null;
    this.otFactor = params.ot_factor ? params.ot_factor.trim() : null;
    this.costPerQty = params.cost_per_qty ? params.cost_per_qty.trim() : null;
    this.targetCost = params.target_cost ? params.target_cost.trim() : null;
    this.actRegCost = params.act_reg_cost ? parseFloat(params.act_reg_cost.trim()) : null;
    this.actOtCost = params.act_ot_cost ? params.act_ot_cost.trim() : null;
    this.remainCost = params.remain_cost ? params.remain_cost.trim() : null;
    this.actStartDate = params.act_start_date ? params.act_start_date.trim() : null;
    this.actEndDate = params.act_end_date ? params.act_end_date.trim() : null;
    this.restartDate = params.restart_date ? params.restart_date.trim() : null;
    this.reendDate = params.reend_date ? params.reend_date.trim() : null;
    this.targetStartDate = params.target_start_date ? params.target_start_date.trim() : null;
    this.targetEndDate = params.target_end_date ? params.target_end_date.trim() : null;
    this.remLateStartDate = params.rem_late_start_date ? params.rem_late_start_date.trim() : null;
    this.remLateEndDate = params.rem_late_end_date ? params.rem_late_end_date.trim() : null;
    this.rollupDatesFlag = params.rollup_dates_flag ? params.rollup_dates_flag.trim() : null;
    this.targetCrv = params.target_crv ? params.target_crv.trim() : null;
    this.remainCrv = params.remain_crv ? params.remain_crv.trim() : null;
    this.actualCrv = params.actual_crv ? params.actual_crv.trim() : null;
    this.tsPendActEndFlag = params.ts_pend_act_end_flag ? params.ts_pend_act_end_flag.trim() : null;
    this.guid = params.guid ? params.guid.trim() : null;
    this.rateType = params.rate_type ? params.rate_type.trim() : null;
    this.actThisPerCost = params.act_this_per_cost ? params.act_this_per_cost.trim() : null;
    this.actThisPerQty = params.act_this_per_cost ? params.act_this_per_cost.trim() : null;
    this.curvId = params.curv_id ? params.curv_id.trim() : null;
    this.rsrcType = params.rsrc_type ? params.rsrc_type.trim() : null;
    this.costPerQtySourceType = params.cost_per_qty_source_type ? params.cost_per_qty_source_type.trim() : null;
    this.createUser = params.create_user ? params.create_user.trim() : null;
    this.createDate = params.create_date ? params.create_date.trim() : null;
    this.cbsId = params.cbs_id ? params.cbs_id.trim() : null;
    this.hasRsrchours = params.has_rsrchours ? params.has_rsrchours.trim() : null;
    this.taskrsrcSumId = params.taskrsrc_sum_id ? params.taskrsrc_sum_id.trim() : null;
    this.data = data;
  }

  getId() {
    return this.taskrsrcId;
  }

  get resource() {
    return this.data.resources.getResourceById(this.rsrcId);
  }

  getTsv() {
    return ['%R', this.taskrsrcId, this.taskId, this.projId, this.costQtyLinkFlag,
      this.roleId, this.acctId, this.rsrcId, this.pobsId, this.skillLevel,
      this.remainQty, this.targetQty, this.remainQtyPerHr, this.targetLagDrtnHrCnt,
      this.targetQtyPerHr, this.actOtQty, this.actRegQty, this.relagDrtnHrCnt,
      this.otFactor, this.costPerQty, this.targetCost, this.actRegCost, this.actOtCost,
      this.remainCost, this.actStartDate, this.actEndDate, this.restartDate,
      this.reendDate, this.targetStartDate, this.targetEndDate, this.remLateStartDate,
      this.remLateEndDate, this.rollupDatesFlag, this.targetCrv, this.remainCrv,
      this.actualCrv, this.tsPendActEndFlag, this.guid, this.rateType,
      this.actThisPerCost, this.actThisPerQty, this.curvId, this.rsrcType,
      this.costPerQtySourceType, this.createUser, this.createDate, this.cbsId,
      this.hasRsrchours, this.taskrsrcSumId];
  }

  toString() {
    return `${this.taskId} -> ${this.rsrcId} = ${this.targetQty}`;
  }
}
