/**
 * Project class represents a P6 project
 */
export class Project {
  constructor(params, data) {
    this.projId = params.proj_id ? parseInt(params.proj_id.trim()) : null;
    this.fyStartMonthNum = params.fy_start_month_num ? params.fy_start_month_num.trim() : null;
    this.rsrcSelfAddFlag = params.rsrc_self_add_flag ? params.rsrc_self_add_flag.trim() : null;
    this.allowCompleteFlag = params.allow_complete_flag ? params.allow_complete_flag.trim() : null;
    this.rsrcMultiAssignFlag = params.rsrc_multi_assign_flag ? params.rsrc_multi_assign_flag.trim() : null;
    this.checkoutFlag = params.checkout_flag ? params.checkout_flag.trim() : null;
    this.projectFlag = params.project_flag ? params.project_flag.trim() : null;
    this.stepCompleteFlag = params.step_complete_flag ? params.step_complete_flag.trim() : null;
    this.costQtyRecalcFlag = params.cost_qty_recalc_flag ? params.cost_qty_recalc_flag.trim() : null;
    this.batchSumFlag = params.batch_sum_flag ? params.batch_sum_flag.trim() : null;
    this.nameSepChar = params.name_sep_char ? params.name_sep_char.trim() : null;
    this.defCompletePctType = params.def_complete_pct_type ? params.def_complete_pct_type.trim() : null;
    this.projShortName = params.proj_short_name ? params.proj_short_name.trim() : null;
    this.acctId = params.acct_id ? params.acct_id.trim() : null;
    this.origProjId = params.orig_proj_id ? params.orig_proj_id.trim() : null;
    this.sourceProjId = params.source_proj_id ? params.source_proj_id.trim() : null;
    this.baseTypeId = params.base_type_id ? params.base_type_id.trim() : null;
    this.clndrId = params.clndr_id ? params.clndr_id.trim() : null;
    this.sumBaseProjId = params.sum_base_proj_id ? params.sum_base_proj_id.trim() : null;
    this.taskCodeBase = params.task_code_base ? params.task_code_base.trim() : null;
    this.taskCodeStep = params.task_code_step ? params.task_code_step.trim() : null;
    this.priorityNum = params.priority_num ? params.priority_num.trim() : null;
    this.wbsMaxSumLevel = params.wbs_max_sum_level ? params.wbs_max_sum_level.trim() : null;
    this.strgyPriorityNum = params.strgy_priority_num ? params.strgy_priority_num.trim() : null;
    this.lastChecksum = params.last_checksum ? params.last_checksum.trim() : null;
    this.criticalDrtnHrCnt = params.critical_drtn_hr_cnt ? params.critical_drtn_hr_cnt.trim() : null;
    this.defCostPerQty = params.def_cost_per_qty ? params.def_cost_per_qty.trim() : null;
    this.lastRecalcDate = params.last_recalc_date && params.last_recalc_date.trim() ? params.last_recalc_date.trim() : null;
    this.planStartDate = params.plan_start_date && params.plan_start_date.trim() ? params.plan_start_date.trim() : null;
    this.planEndDate = params.plan_end_date && params.plan_end_date.trim() ? params.plan_end_date.trim() : null;
    this.scdEndDate = params.scd_end_date && params.scd_end_date.trim() ? params.scd_end_date.trim() : null;

    try {
      this.addDate = params.add_date && params.add_date.trim() ? new Date(params.add_date.trim().replace(' ', 'T')) : null;
    } catch {
      this.addDate = null;
    }

    this.lastTasksumDate = params.last_tasksum_date && params.last_tasksum_date.trim() ? params.last_tasksum_date.trim() : null;
    this.fcstStartDate = params.fcst_start_date && params.fcst_start_date.trim() ? params.fcst_start_date.trim() : null;
    this.defDurationType = params.def_duration_type ? params.def_duration_type.trim() : null;
    this.taskCodePrefix = params.task_code_prefix ? params.task_code_prefix.trim() : null;
    this.guid = params.guid ? params.guid.trim() : null;
    this.defQtyType = params.def_qty_type ? params.def_qty_type.trim() : null;
    this.addByName = params.add_by_name ? params.add_by_name.trim() : null;
    this.webLocalRootPath = params.web_local_root_path ? params.web_local_root_path.trim() : null;
    this.projUrl = params.proj_url ? params.proj_url.trim() : null;
    this.defRateType = params.def_rate_type ? params.def_rate_type.trim() : null;
    this.addActRemainFlag = params.add_act_remain_flag ? params.add_act_remain_flag.trim() : null;
    this.actThisPerLinkFlag = params.act_this_per_link_flag ? params.act_this_per_link_flag.trim() : null;
    this.defTaskType = params.def_task_type ? params.def_task_type.trim() : null;
    this.actPctLinkFlag = params.act_pct_link_flag ? params.act_pct_link_flag.trim() : null;
    this.criticalPathType = params.critical_path_type ? params.critical_path_type.trim() : null;
    this.taskCodePrefixFlag = params.task_code_prefix_flag ? params.task_code_prefix_flag.trim() : null;
    this.defRollupDatesFlag = params.def_rollup_dates_flag ? params.def_rollup_dates_flag.trim() : null;
    this.useProjectBaselineFlag = params.use_project_baseline_flag ? params.use_project_baseline_flag.trim() : null;
    this.remTargetLinkFlag = params.rem_target_link_flag ? params.rem_target_link_flag.trim() : null;
    this.resetPlannedFlag = params.reset_planned_flag ? params.reset_planned_flag.trim() : null;
    this.allowNegActFlag = params.allow_neg_act_flag ? params.allow_neg_act_flag.trim() : null;
    this.sumAssignLevel = params.sum_assign_level ? params.sum_assign_level.trim() : null;
    this.lastFinDatesId = params.last_fin_dates_id ? params.last_fin_dates_id.trim() : null;
    this.lastBaselineUpdateDate = params.last_fin_dates_id ? params.last_fin_dates_id.trim() : null;
    this.crExternalKey = params.cr_external_key ? params.cr_external_key.trim() : null;
    this.applyActualsDate = params.apply_actuals_date ? params.apply_actuals_date.trim() : null;
    this.locationId = params.location_id || null;
    this.loadedScopeLevel = params.loaded_scope_level ? params.loaded_scope_level.trim() : null;
    this.exportFlag = params.export_flag ? params.export_flag.trim() : null;
    this.newFinDatesId = params.new_fin_dates_id ? params.new_fin_dates_id.trim() : null;
    this.baselinesToExport = params.baselines_to_export ? params.baselines_to_export.trim() : null;
    this.baselineNamesToExport = params.baseline_names_to_export ? params.baseline_names_to_export.trim() : null;
    this.nextDataDate = params.next_data_date ? params.next_data_date.trim() : null;
    this.closePeriodFlag = params.close_period_flag ? params.close_period_flag.trim() : null;
    this.sumRefreshDate = params.sum_refresh_date ? params.sum_refresh_date.trim() : null;
    this.trsrcsumLoaded = params.trsrcsum_loaded ? params.trsrcsum_loaded.trim() : null;
    this.fintmplId = params.fintmpl_id ? parseInt(params.fintmpl_id.trim()) : null;
    this.sumtaskLoaded = params.sumtask_loaded ? params.sumtask_loaded.trim() : null;
    this.data = data;
  }

  get id() {
    return this.projId;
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
    return ['%R', this.projId, this.fyStartMonthNum, this.rsrcSelfAddFlag,
      this.allowCompleteFlag, this.rsrcMultiAssignFlag, this.checkoutFlag,
      this.projectFlag, this.stepCompleteFlag, this.costQtyRecalcFlag,
      this.batchSumFlag, this.nameSepChar, this.defCompletePctType, this.projShortName,
      this.acctId, this.origProjId, this.sourceProjId, this.baseTypeId, this.clndrId,
      this.sumBaseProjId, this.taskCodeBase, this.taskCodeStep, this.priorityNum,
      this.wbsMaxSumLevel, this.strgyPriorityNum, this.lastChecksum, this.criticalDrtnHrCnt,
      this.defCostPerQty, this.lastRecalcDate, this.planStartDate, this.planEndDate,
      this.scdEndDate, this._formatDate(this.addDate), this.lastTasksumDate, this.fcstStartDate,
      this.defDurationType, this.taskCodePrefix, this.guid, this.defQtyType, this.addByName,
      this.webLocalRootPath, this.projUrl, this.defRateType, this.addActRemainFlag,
      this.actThisPerLinkFlag, this.defTaskType, this.actPctLinkFlag, this.criticalPathType,
      this.taskCodePrefixFlag, this.defRollupDatesFlag, this.useProjectBaselineFlag,
      this.remTargetLinkFlag, this.resetPlannedFlag, this.allowNegActFlag, this.sumAssignLevel,
      this.lastFinDatesId, this.lastBaselineUpdateDate, this.crExternalKey, this.applyActualsDate,
      this.fintmplId, this.locationId, this.loadedScopeLevel, this.exportFlag, this.newFinDatesId,
      this.baselinesToExport, this.baselineNamesToExport, this.nextDataDate, this.closePeriodFlag,
      this.sumRefreshDate, this.trsrcsumLoaded, this.sumtaskLoaded];
  }

  get activities() {
    return this.data.tasks.getByProject(this.projId);
  }

  get wbss() {
    return this.data.wbss.getByProject(this.projId);
  }

  toString() {
    return this.projShortName;
  }
}
