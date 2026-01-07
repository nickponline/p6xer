import { Calendar } from './calendar.js';

/**
 * Task class represents a schedule activity
 */
export class Task {
  static objList = [];

  constructor(params, data) {
    this.taskId = params.task_id ? parseInt(params.task_id) : null;
    this.projId = params.proj_id ? parseInt(params.proj_id) : null;
    this.wbsId = params.wbs_id ? parseInt(params.wbs_id) : null;
    this.clndrId = params.clndr_id ? parseInt(params.clndr_id) : null;
    this.physCompletePct = params.phys_complete_pct ? parseFloat(params.phys_complete_pct) : null;
    this.revFdbkFlag = params.rev_fdbk_flag || null;
    this.estWt = params.est_wt && params.est_wt.trim() !== '' ? parseFloat(params.est_wt.trim()) : null;
    this.lockPlanFlag = params.lock_plan_flag || null;
    this.autoComputeActFlag = params.auto_compute_act_flag || null;
    this.completePctType = params.complete_pct_type ? params.complete_pct_type.trim() : null;
    this.taskType = params.task_type ? params.task_type.trim() : null;
    this.durationType = params.duration_type ? params.duration_type.trim() : null;
    this.statusCode = params.status_code ? params.status_code.trim() : null;
    this.taskCode = params.task_code ? params.task_code.trim() : null;
    this.taskName = params.task_name ? params.task_name.trim() : null;
    this.rsrcId = params.rsrc_id ? parseInt(params.rsrc_id.trim()) : null;
    this.totalFloatHrCnt = params.total_float_hr_cnt && params.total_float_hr_cnt.trim() !== '' ? parseFloat(params.total_float_hr_cnt.trim()) : null;
    this.freeFloatHrCnt = params.free_float_hr_cnt ? parseFloat(params.free_float_hr_cnt) : null;
    this.remainDrtnHrCnt = params.remain_drtn_hr_cnt ? parseFloat(params.remain_drtn_hr_cnt.trim()) : 0;
    this.actWorkQty = params.act_work_qty ? parseFloat(params.act_work_qty) : null;
    this.remainWorkQty = params.remain_work_qty ? parseFloat(params.remain_work_qty) : null;
    this.targetWorkQty = params.target_work_qty ? parseFloat(params.target_work_qty) : null;
    this.targetDrtnHrCnt = params.target_drtn_hr_cnt ? parseFloat(params.target_drtn_hr_cnt.trim()) : null;
    this.targetEquipQty = params.target_equip_qty ? parseFloat(params.target_equip_qty) : null;
    this.actEquipQty = params.act_equip_qty ? parseFloat(params.act_equip_qty) : null;
    this.remainEquipQty = params.remain_equip_qty ? parseFloat(params.remain_equip_qty) : null;

    // Date fields
    this.cstrDate = this._parseDate(params.cstr_date);
    this.actStartDate = this._parseDate(params.act_start_date);
    this.actEndDate = this._parseDate(params.act_end_date);
    this.lateStartDate = this._parseDate(params.late_start_date);
    this.lateEndDate = this._parseDate(params.late_end_date);
    this.expectEndDate = this._parseDate(params.expect_end_date);
    this.earlyStartDate = this._parseDate(params.early_start_date);
    this.earlyEndDate = this._parseDate(params.early_end_date);
    this.restartDate = this._parseDate(params.restart_date);
    this.reendDate = this._parseDate(params.reend_date);
    this.targetStartDate = this._parseDate(params.target_start_date);
    this.targetEndDate = this._parseDate(params.target_end_date);
    this.remLateStartDate = this._parseDate(params.rem_late_start_date);
    this.remLateEndDate = this._parseDate(params.rem_late_end_date);

    this.cstrType = params.cstr_type ? params.cstr_type.trim() : null;
    this.priorityType = params.priority_type ? params.priority_type.trim() : null;
    this.suspendDate = this._parseDate(params.suspend_date);
    this.resumeDate = this._parseDate(params.resume_date);
    this.floatPath = params.float_path ? params.float_path.trim() : null;
    this.floatPathOrder = params.float_path_order ? params.float_path_order.trim() : null;
    this.guid = params.guid ? params.guid.trim() : null;
    this.tmplGuid = params.tmpl_guid ? params.tmpl_guid.trim() : null;
    this.cstrDate2 = this._parseDate(params.cstr_date2);
    this.cstrType2 = params.cstr_type2 ? params.cstr_type2.trim() : null;
    this.drivingPathFlag = params.driving_path_flag || null;
    this.actThisPerWorkQty = params.act_this_per_work_qty ? parseFloat(params.act_this_per_work_qty) : null;
    this.actThisPerEquipQty = params.act_this_per_equip_qty ? parseFloat(params.act_this_per_equip_qty) : null;

    try {
      this.externalEarlyStartDate = this._parseDate(params.external_early_start_date);
      this.externalLateEndDate = this._parseDate(params.external_late_end_date);
    } catch {
      this.externalEarlyStartDate = null;
      this.externalLateEndDate = null;
    }

    this.createDate = this._parseDate(params.create_date);
    this.updateDate = this._parseDate(params.update_date);
    this.createUser = params.create_user ? params.create_user.trim() : null;
    this.updateUser = params.update_user ? params.update_user.trim() : null;
    this.locationId = params.location_id ? params.location_id.trim() : null;

    this.calendar = Calendar.findById(this.clndrId);
    this.data = data;
  }

  _parseDate(dateStr) {
    if (!dateStr || dateStr.trim() === '') return null;
    try {
      const trimmed = dateStr.trim();
      return new Date(trimmed.replace(' ', 'T'));
    } catch {
      return null;
    }
  }

  _formatDate(date) {
    if (!date) return null;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  }

  getTsv() {
    return ['%R', this.taskId, this.projId, this.wbsId, this.clndrId, this.physCompletePct,
      this.revFdbkFlag, this.estWt, this.lockPlanFlag, this.autoComputeActFlag,
      this.completePctType, this.taskType, this.durationType, this.statusCode,
      this.taskCode, this.taskName, this.rsrcId, this.totalFloatHrCnt, this.freeFloatHrCnt,
      this.remainDrtnHrCnt, this.actWorkQty, this.remainWorkQty, this.targetWorkQty,
      this.targetDrtnHrCnt, this.targetEquipQty, this.actEquipQty, this.remainEquipQty,
      this._formatDate(this.cstrDate), this._formatDate(this.actStartDate),
      this._formatDate(this.actEndDate), this._formatDate(this.lateStartDate),
      this._formatDate(this.lateEndDate), this._formatDate(this.expectEndDate),
      this._formatDate(this.earlyStartDate), this._formatDate(this.earlyEndDate),
      this._formatDate(this.restartDate), this._formatDate(this.reendDate),
      this._formatDate(this.targetStartDate), this._formatDate(this.targetEndDate),
      this._formatDate(this.remLateStartDate), this._formatDate(this.remLateEndDate),
      this.cstrType, this.priorityType, this._formatDate(this.suspendDate),
      this._formatDate(this.resumeDate), this.floatPath, this.floatPathOrder,
      this.guid, this.tmplGuid, this._formatDate(this.cstrDate2), this.cstrType2,
      this.drivingPathFlag, this.actThisPerWorkQty, this.actThisPerEquipQty,
      this._formatDate(this.externalEarlyStartDate), this._formatDate(this.externalLateEndDate),
      this._formatDate(this.createDate), this._formatDate(this.updateDate),
      this.createUser, this.updateUser, this.locationId];
  }

  get id() {
    return this.taskId;
  }

  get totalFloat() {
    if (this.totalFloatHrCnt) {
      return this.totalFloatHrCnt / 8.0;
    }
    return null;
  }

  get resources() {
    return this.data.taskresource.findByActivityId(this.taskId);
  }

  get activitycodes() {
    return this.data.taskactvcodes.findByActivityId(this.taskId);
  }

  get duration() {
    if (this.targetDrtnHrCnt) {
      if (this.calendar && this.calendar.dayHrCnt) {
        return this.targetDrtnHrCnt / this.calendar.dayHrCnt;
      }
      return this.targetDrtnHrCnt / 8.0;
    }
    return 0.0;
  }

  get constraints() {
    if (!this.cstrType || !this.cstrDate) {
      return null;
    }
    return {
      ConstraintType: this.cstrType,
      ConstraintDate: this.cstrDate
    };
  }

  get startDate() {
    return this.actStartDate || this.targetStartDate;
  }

  get endDate() {
    return this.actEndDate || this.targetEndDate;
  }

  get successors() {
    return this.data.predecessors.getSuccessors(this.taskId);
  }

  get predecessors() {
    return this.data.predecessors.getPredecessors(this.taskId);
  }

  static findByWbsId(wbsId) {
    return Task.objList.filter(v => v.wbsId === wbsId);
  }

  toString() {
    return this.taskCode;
  }
}
